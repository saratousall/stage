import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Target,
  CheckCircle,
  AlertCircle,
  Edit,
  FileText,
  MessageCircle
} from "lucide-react";

const MissionDetails = () => {
  const { id } = useParams();
  
  // Simulation des données de mission
  const mission = {
    id: 1,
    title: "Développement interface utilisateur",
    description: "Créer une interface responsive pour l'application mobile en React Native. L'interface doit être moderne, intuitive et respecter les guidelines de design de l'entreprise. Le projet inclut également la mise en place de tests automatisés.",
    assignedBy: "Coumba Ndiaye - Tuteur entreprise",
    priority: "high" as const,
    status: "in-progress" as const,
    progress: 75,
    dueDate: "2024-12-20",
    createdDate: "2024-12-10",
    estimatedHours: 40,
    actualHours: 30,
    tags: ["React Native", "UI/UX", "Mobile", "Tests"],
    objectives: [
      "Analyser les besoins utilisateur et créer les wireframes",
      "Développer les composants React Native réutilisables",
      "Implémenter la navigation entre les écrans",
      "Intégrer les API REST existantes",
      "Mettre en place les tests unitaires",
      "Optimiser les performances et la responsivité"
    ],
    completedObjectives: [
      "Analyser les besoins utilisateur et créer les wireframes",
      "Développer les composants React Native réutilisables", 
      "Implémenter la navigation entre les écrans",
      "Intégrer les API REST existantes"
    ],
    resources: [
      "Documentation React Native officielle",
      "Guidelines de design de l'entreprise",
      "Figma mockups - Interface mobile",
      "API documentation - endpoints utilisateurs"
    ],
    notes: "Excellente progression sur cette mission. L'étudiant fait preuve d'autonomie et de créativité dans ses solutions techniques."
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-500";
      case "in-progress": return "bg-blue-500";
      case "pending": return "bg-yellow-500";
      case "overdue": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed": return "Terminé";
      case "in-progress": return "En cours";
      case "pending": return "En attente";
      case "overdue": return "En retard";
      default: return status;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "outline";
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high": return "Urgent";
      case "medium": return "Moyen";
      case "low": return "Faible";
      default: return priority;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <Link
          to="/view-missions"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour aux missions
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center">
            <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mr-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{mission.title}</h1>
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(mission.status)}`}></div>
                <span className="text-muted-foreground">{getStatusLabel(mission.status)}</span>
                <Badge variant={getPriorityColor(mission.priority)}>
                  {getPriorityLabel(mission.priority)}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contacter
            </Button>
            <Link to={`/update-mission/${id}`}>
              <Button>
                <Edit className="w-4 h-4 mr-2" />
                Mettre à jour
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-xl font-semibold text-foreground mb-4">Description</h3>
              <p className="text-muted-foreground leading-relaxed">{mission.description}</p>
            </Card>

            {/* Objectifs */}
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-xl font-semibold text-foreground mb-4">Objectifs</h3>
              <div className="space-y-3">
                {mission.objectives.map((objective, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    {mission.completedObjectives.includes(objective) ? (
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-muted rounded-full mt-0.5" />
                    )}
                    <span className={`${mission.completedObjectives.includes(objective) 
                      ? 'text-foreground line-through' 
                      : 'text-muted-foreground'}`}>
                      {objective}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Ressources */}
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-xl font-semibold text-foreground mb-4">Ressources</h3>
              <div className="space-y-2">
                {mission.resources.map((resource, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">{resource}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Notes du tuteur */}
            {mission.notes && (
              <Card className="p-6 bg-gradient-card border-0">
                <h3 className="text-xl font-semibold text-foreground mb-4">Notes du tuteur</h3>
                <p className="text-muted-foreground leading-relaxed italic">{mission.notes}</p>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progression */}
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-lg font-semibold text-foreground mb-4">Progression</h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{mission.progress}%</div>
                  <Progress value={mission.progress} className="h-3" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-foreground">{mission.completedObjectives.length}</div>
                    <div className="text-muted-foreground">Complétés</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-foreground">{mission.objectives.length - mission.completedObjectives.length}</div>
                    <div className="text-muted-foreground">Restants</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Informations */}
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-lg font-semibold text-foreground mb-4">Informations</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Assigné par</div>
                    <div className="font-medium">{mission.assignedBy}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Échéance</div>
                    <div className="font-medium">{new Date(mission.dueDate).toLocaleDateString()}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Temps passé</div>
                    <div className="font-medium">{mission.actualHours}h / {mission.estimatedHours}h</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tags */}
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-lg font-semibold text-foreground mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {mission.tags.map((tag, index) => (
                  <Badge key={index} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionDetails;