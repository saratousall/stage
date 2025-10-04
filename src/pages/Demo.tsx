import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Play, GraduationCap, Users, Building2, Monitor, Smartphone, Tablet } from "lucide-react";

const Demo = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8 max-w-6xl">
        <Link
          to="/"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour à l'accueil
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Play className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Démonstration EduStage</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Découvrez comment EduStage révolutionne la gestion des stages pour étudiants, professeurs et entreprises
          </p>
        </div>

        {/* Video placeholder */}
        <Card className="p-8 bg-gradient-card border-0 text-center mb-12">
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-6">
            <div className="text-center">
              <Monitor className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Vidéo de démonstration</h3>
              <p className="text-muted-foreground mb-4">Découvrez toutes les fonctionnalités d'EduStage en 5 minutes</p>
              <Button className="bg-gradient-primary">
                <Play className="w-4 h-4 mr-2" />
                Lancer la démo
              </Button>
            </div>
          </div>
          <p className="text-muted-foreground">
            Cette démonstration vous présente l'interface utilisateur, les fonctionnalités principales 
            et les avantages d'EduStage pour chaque type d'utilisateur.
          </p>
        </Card>

        {/* Features showcase */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="p-6 bg-gradient-card border-0">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Interface Étudiants</h3>
            <p className="text-muted-foreground mb-4">
              Candidatures simplifiées, suivi des missions, carnet de bord numérique et évaluations en temps réel.
            </p>
            <Link to="/login">
              <Button variant="outline" className="w-full">Tester l'interface</Button>
            </Link>
          </Card>

          <Card className="p-6 bg-gradient-card border-0">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Espace Professeurs</h3>
            <p className="text-muted-foreground mb-4">
              Supervision multi-étudiants, validations automatisées et grilles d'évaluation personnalisées.
            </p>
            <Link to="/login">
              <Button variant="outline" className="w-full">Découvrir l'espace</Button>
            </Link>
          </Card>

          <Card className="p-6 bg-gradient-card border-0">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Portail Entreprises</h3>
            <p className="text-muted-foreground mb-4">
              Gestion des offres, sélection de candidats, attribution de missions et analytics RH.
            </p>
            <Link to="/login">
              <Button variant="outline" className="w-full">Explorer le portail</Button>
            </Link>
          </Card>
        </div>

        {/* Platform compatibility */}
        <Card className="p-8 bg-gradient-card border-0 text-center mb-12">
          <h3 className="text-2xl font-semibold text-foreground mb-6">Compatible sur tous vos appareils</h3>
          <div className="flex justify-center items-center space-x-12 mb-6">
            <div className="text-center">
              <Monitor className="w-12 h-12 mx-auto mb-2 text-primary" />
              <span className="text-sm text-muted-foreground">Desktop</span>
            </div>
            <div className="text-center">
              <Tablet className="w-12 h-12 mx-auto mb-2 text-primary" />
              <span className="text-sm text-muted-foreground">Tablette</span>
            </div>
            <div className="text-center">
              <Smartphone className="w-12 h-12 mx-auto mb-2 text-primary" />
              <span className="text-sm text-muted-foreground">Mobile</span>
            </div>
          </div>
          <p className="text-muted-foreground">
            Accédez à EduStage depuis n'importe quel appareil avec une expérience utilisateur optimisée
          </p>
        </Card>

        {/* Call to action */}
        <Card className="p-8 bg-gradient-hero text-white text-center border-0">
          <h3 className="text-2xl font-semibold mb-4">Convaincu ? Commencez dès maintenant !</h3>
          <p className="mb-6 opacity-90">
            Rejoignez les milliers d'utilisateurs qui font déjà confiance à EduStage
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
                Inscription gratuite
              </Button>
            </Link>
            <Link to="/contact-tutor">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Demander une démo personnalisée
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Demo;