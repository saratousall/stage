import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  GraduationCap, 
  Users, 
  Building2, 
  CheckCircle, 
  Shield, 
  Zap, 
  BarChart3,
  BookOpen,
  ArrowRight,
  Star
} from "lucide-react";
import heroImage from "@/assets/stage.jpg";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-foreground">EduStage</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {/* Navigation épurée - menus supprimés */}
            </div>
            
            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost" className="font-medium">
                  Connexion
                </Button>
              </Link>
              <Link to="/register">
                <Button className="bg-gradient-primary hover:opacity-90 font-medium">
                  Inscription gratuite
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        
        <div className="relative container mx-auto px-6 py-20 lg:py-32">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
                  🎓 Solution N°1 de gestion des stages
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent leading-tight">
                  Transformez votre avenir professionnel
                </h1>
                
                <p className="text-xl lg:text-2xl mb-6 opacity-90 leading-relaxed">
                  Bienvenue sur la plateforme qui <span className="text-accent font-semibold">révolutionne</span> les stages au Sénégal. 
                  Connectons talent, éducation et innovation pour bâtir ensemble le Sénégal de demain !
                </p>
                
                <p className="text-lg mb-10 opacity-75 max-w-2xl">
                  Ensemble, développons les compétences de nos jeunes talents et contribuons 
                  à l'émergence du Sénégal grâce à des stages de qualité et un accompagnement personnalisé.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                  <Link to="/register">
                    <Button 
                      size="lg" 
                      className="px-10 py-4 bg-white text-primary font-semibold rounded-xl hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-lg"
                    >
                      Commencer gratuitement
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link to="/demo">
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="px-10 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:scale-105 text-lg"
                    >
                      Voir la démo
                    </Button>
                  </Link>
                </div>
                
                <div className="mt-12 flex items-center justify-center lg:justify-start space-x-8 text-sm opacity-80">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span>Gratuit pendant 30 jours</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span>Support 24/7</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span>Installation en 5 min</span>
                  </div>
                </div>
              </div>
              
              <div className="relative animate-fade-in delay-300">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 z-10"></div>
                  <img 
                    src={heroImage} 
                    alt="Interface moderne de EduStage" 
                    className="w-full h-96 lg:h-[500px] object-cover"
                  />
                </div>
                
                {/* Floating success message */}
                <div className="absolute -bottom-8 -left-8 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl max-w-xs animate-scale-in delay-500">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    "Yëkëti bu baax ! Plateforme bi nekk na ci biir."
                  </p>
                  <p className="text-xs font-medium text-foreground">Coumba S. - UCAD Dakar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "10K+", label: "Étudiants actifs", icon: GraduationCap },
              { number: "500+", label: "Entreprises partenaires", icon: Building2 },
              { number: "1K+", label: "Professeurs", icon: Users },
              { number: "25K+", label: "Stages gérés", icon: BookOpen }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medium">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">{stat.number}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              🚀 Fonctionnalités avancées
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Tout ce dont vous avez besoin pour réussir
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez comment EduStage transforme la gestion des stages avec des outils 
              innovants adaptés à chaque profil utilisateur
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Sécurité renforcée",
                description: "Authentification multi-facteurs, chiffrement des données et conformité RGPD pour protéger vos informations sensibles.",
                icon: Shield,
                features: ["Chiffrement AES-256", "Authentification SSO", "Audit de sécurité", "Sauvegarde automatique"]
              },
              {
                title: "Performance optimale",
                description: "Interface ultra-rapide, synchronisation temps réel et disponibilité 99.9% pour une expérience utilisateur exceptionnelle.",
                icon: Zap,
                features: ["Temps de réponse < 200ms", "Sync temps réel", "API REST avancée", "Optimisation mobile"]
              },
              {
                title: "Analytics intelligents",
                description: "Tableaux de bord personnalisés, rapports détaillés et insights IA pour optimiser vos processus de stage.",
                icon: BarChart3,
                features: ["KPIs personnalisés", "Exports automatiques", "Prédictions IA", "Alertes intelligentes"]
              }
            ].map((feature, index) => (
              <Card key={index} className="p-8 bg-gradient-card border-0 hover:shadow-xl transition-all duration-500 group hover:-translate-y-2">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-medium">
                    <feature.icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>
                  
                  <div className="space-y-3">
                    {feature.features.map((feat, featIndex) => (
                      <div key={featIndex} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                        {feat}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Role-specific features */}
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                role: "Étudiants",
                icon: GraduationCap,
                color: "from-blue-500 to-blue-600",
                features: [
                  "Profil et portfolio numérique",
                  "Candidatures simplifiées", 
                  "Carnet de bord intelligent",
                  "Suivi des missions en temps réel",
                  "Évaluations détaillées"
                ]
              },
              {
                role: "Professeurs",
                icon: Users,
                color: "from-green-500 to-green-600",
                features: [
                  "Dashboard de supervision",
                  "Validation automatisée",
                  "Suivi multi-étudiants",
                  "Grilles d'évaluation personnalisées",
                  "Rapports de performance"
                ]
              },
              {
                role: "Entreprises",
                icon: Building2,
                color: "from-purple-500 to-purple-600",
                features: [
                  "Gestion des offres de stage",
                  "Sélection de candidats",
                  "Attribution de missions",
                  "Évaluation des performances",
                  "Analytics RH avancés"
                ]
              }
            ].map((roleFeature, index) => {
              const Icon = roleFeature.icon;
              return (
                <Card key={index} className="p-8 bg-gradient-card border-0 hover:shadow-xl transition-all duration-500 group">
                  <div className="text-center">
                    <div className={`w-16 h-16 bg-gradient-to-r ${roleFeature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-medium`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-6">{roleFeature.role}</h3>
                    
                    <div className="space-y-4 text-left">
                      {roleFeature.features.map((feature, featIndex) => (
                        <div key={featIndex} className="flex items-start">
                          <CheckCircle className="w-4 h-4 text-primary mr-3 mt-1 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Prêt à transformer votre gestion des stages ?
            </h2>
            <p className="text-xl lg:text-2xl opacity-90 mb-12 max-w-3xl mx-auto">
              Rejoignez les milliers d'établissements et d'entreprises qui font déjà confiance à EduStage 
              pour optimiser leurs programmes de stage
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <Link to="/register">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-12 py-4 text-lg rounded-xl">
                  Commencer maintenant
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact-tutor">
                <Button size="lg" variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 px-12 py-4 text-lg rounded-xl">
                  Demander une démo
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center justify-center space-x-8 text-sm opacity-80">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                <span>Essai gratuit 30 jours</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                <span>Aucune carte bancaire</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                <span>Support dédié</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-8 mb-8">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-foreground">EduStage</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                La solution complète pour révolutionner la gestion des stages et optimiser 
                la collaboration entre tous les acteurs de l'écosystème éducatif.
              </p>
              <div className="flex space-x-4">
                <Link to="/login">
                  <Button variant="outline">Connexion</Button>
                </Link>
                <Link to="/register">
                  <Button className="bg-gradient-primary">Inscription</Button>
                </Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Plateforme</h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <Link to="/features" className="block hover:text-foreground transition-colors">Fonctionnalités</Link>
                <Link to="/pricing" className="block hover:text-foreground transition-colors">Tarifs</Link>
                <Link to="/security" className="block hover:text-foreground transition-colors">Sécurité</Link>
                <Link to="/api" className="block hover:text-foreground transition-colors">API</Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <Link to="/help" className="block hover:text-foreground transition-colors">Centre d'aide</Link>
                <Link to="/contact" className="block hover:text-foreground transition-colors">Nous contacter</Link>
                <Link to="/status" className="block hover:text-foreground transition-colors">Statut système</Link>
                <Link to="/changelog" className="block hover:text-foreground transition-colors">Nouveautés</Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <div>© 2024 EduStage. Tous droits réservés.</div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/terms" className="hover:text-foreground transition-colors">Conditions d'utilisation</Link>
              <Link to="/privacy" className="hover:text-foreground transition-colors">Confidentialité</Link>
              <Link to="/cookies" className="hover:text-foreground transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;