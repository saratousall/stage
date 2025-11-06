import { useNavigate, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Building2, MapPin, Clock, Users, Edit, Trash2 } from "lucide-react";

const ViewOfferDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Données simulées - dans une vraie app, vous récupéreriez les données via l'ID
  const offerData = {
    id: id || "1",
    title: "Développeur Full Stack",
    company: "TechCorp",
    location: "Dakar, Sénégal",
    duration: "3 mois",
    type: "Rémunéré",
    salary: "200,000 FCFA/mois",
    status: "active",
    candidates: 15,
    created: "10 Dec 2024",
    description: "Nous recherchons un stagiaire développeur full stack motivé pour rejoindre notre équipe de développement. Vous participerez au développement d'applications web modernes utilisant les dernières technologies.",
    requirements: "• Connaissance en React/Node.js\n• Maîtrise de JavaScript/TypeScript\n• Bases en bases de données SQL\n• Capacité à travailler en équipe\n• Motivation pour apprendre",
    benefits: "• Formation par des développeurs seniors\n• Mentorat personnalisé\n• Possibilité d'embauche en fin de stage\n• Participation aux projets clients\n• Environnement de travail moderne"
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/dashboard/gerant_entreprise')}
            className="mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au tableau de bord
          </Button>
          
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Modifier
            </Button>
            <Button variant="destructive" size="sm">
              <Trash2 className="w-4 h-4 mr-2" />
              Supprimer
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="p-8 bg-gradient-card border-0">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {offerData.title}
                </h1>
                <div className="flex items-center space-x-4 text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Building2 className="w-4 h-4 mr-1" />
                    {offerData.company}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {offerData.location}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {offerData.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {offerData.candidates} candidatures
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end space-y-2">
                <Badge variant={offerData.status === "active" ? "default" : "secondary"}>
                  {offerData.status === "active" ? "Active" : "Terminé"}
                </Badge>
                <div className="text-sm text-muted-foreground">
                  Créée le {offerData.created}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground">Type</div>
                <div className="text-foreground">{offerData.type}</div>
              </div>
              {offerData.salary && (
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">Rémunération</div>
                  <div className="text-foreground">{offerData.salary}</div>
                </div>
              )}
            </div>

            <Separator className="my-6" />

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {offerData.description}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Prérequis</h3>
                <div className="whitespace-pre-line text-muted-foreground">
                  {offerData.requirements}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Ce que nous offrons</h3>
                <div className="whitespace-pre-line text-muted-foreground">
                  {offerData.benefits}
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card border-0">
            <h3 className="text-xl font-semibold text-foreground mb-4">Actions</h3>
            <div className="flex space-x-4">
              <Button 
                className="bg-gradient-primary"
                onClick={() => navigate('/dashboard/gerant_entreprise')}
              >
                <Users className="w-4 h-4 mr-2" />
                Voir les candidatures ({offerData.candidates})
              </Button>
              <Button variant="outline">
                Dupliquer l'offre
              </Button>
              <Button variant="outline">
                Partager l'offre
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ViewOfferDetails;