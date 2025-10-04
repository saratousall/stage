import { useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Target, Clock, CheckCircle, AlertCircle, Calendar } from "lucide-react";

const ViewMissions = () => {
  const [selectedStatus, setSelectedStatus] = useState("all");

  const missions = [
    {
      id: 1,
      title: "Développement interface utilisateur",
      description: "Créer une interface responsive pour l'application mobile en React Native",
      assignedBy: "Coumba Ndiaye - Tuteur entreprise",
      priority: "high" as const,
      status: "in-progress" as const,
      progress: 75,
      dueDate: "2024-12-20",
      createdDate: "2024-12-10",
      estimatedHours: 40,
      actualHours: 30,
      tags: ["React Native", "UI/UX", "Mobile"]
    },
    {
      id: 2,
      title: "Tests unitaires module API",
      description: "Écrire des tests unitaires complets pour le module de gestion des utilisateurs",
      assignedBy: "Jean Martin - Lead Developer",
      priority: "medium" as const,
      status: "pending" as const,
      progress: 50,
      dueDate: "2024-12-25",
      createdDate: "2024-12-12",
      estimatedHours: 20,
      actualHours: 10,
      tags: ["Tests", "Jest", "API"]
    },
    {
      id: 3,
      title: "Documentation technique",
      description: "Rédiger la documentation technique complète du projet",
      assignedBy: "Sophie Laurent - Chef de projet",
      priority: "low" as const,
      status: "completed" as const,
      progress: 100,
      dueDate: "2024-12-15",
      createdDate: "2024-12-08",
      estimatedHours: 15,
      actualHours: 12,
      tags: ["Documentation", "Markdown"]
    },
    {
      id: 4,
      title: "Optimisation base de données",
      description: "Analyser et optimiser les requêtes SQL pour améliorer les performances",
      assignedBy: "Paul Bernard - DBA",
      priority: "high" as const,
      status: "overdue" as const,
      progress: 25,
      dueDate: "2024-12-18",
      createdDate: "2024-12-05",
      estimatedHours: 30,
      actualHours: 8,
      tags: ["SQL", "Performance", "Base de données"]
    }
  ];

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

  const filteredMissions = selectedStatus === "all" 
    ? missions 
    : missions.filter(mission => mission.status === selectedStatus);

  const stats = {
    total: missions.length,
    completed: missions.filter(m => m.status === "completed").length,
    inProgress: missions.filter(m => m.status === "in-progress").length,
    overdue: missions.filter(m => m.status === "overdue").length
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="mb-8">
          <Link
            to="/dashboard/student"
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au tableau de bord
          </Link>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mr-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Mes missions</h1>
                <p className="text-muted-foreground">Suivez l'avancement de vos missions de stage</p>
              </div>
            </div>
          </div>
          
          {/* Statistiques */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="p-4 bg-gradient-card border-0">
              <div className="text-2xl font-bold text-foreground">{stats.total}</div>
              <div className="text-sm text-muted-foreground">Total</div>
            </Card>
            <Card className="p-4 bg-gradient-card border-0">
              <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
              <div className="text-sm text-muted-foreground">Terminées</div>
            </Card>
            <Card className="p-4 bg-gradient-card border-0">
              <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
              <div className="text-sm text-muted-foreground">En cours</div>
            </Card>
            <Card className="p-4 bg-gradient-card border-0">
              <div className="text-2xl font-bold text-red-600">{stats.overdue}</div>
              <div className="text-sm text-muted-foreground">En retard</div>
            </Card>
          </div>

          {/* Filtres */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Button
              variant={selectedStatus === "all" ? "default" : "outline"}
              onClick={() => setSelectedStatus("all")}
              size="sm"
            >
              Toutes
            </Button>
            <Button
              variant={selectedStatus === "in-progress" ? "default" : "outline"}
              onClick={() => setSelectedStatus("in-progress")}
              size="sm"
            >
              En cours
            </Button>
            <Button
              variant={selectedStatus === "pending" ? "default" : "outline"}
              onClick={() => setSelectedStatus("pending")}
              size="sm"
            >
              En attente
            </Button>
            <Button
              variant={selectedStatus === "completed" ? "default" : "outline"}
              onClick={() => setSelectedStatus("completed")}
              size="sm"
            >
              Terminées
            </Button>
            <Button
              variant={selectedStatus === "overdue" ? "default" : "outline"}
              onClick={() => setSelectedStatus("overdue")}
              size="sm"
            >
              En retard
            </Button>
          </div>
        </div>

        {/* Liste des missions */}
        <div className="space-y-6">
          {filteredMissions.map((mission) => (
            <Card key={mission.id} className="p-6 bg-gradient-card border-0 shadow-medium hover:shadow-strong transition-all duration-300">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-2">{mission.title}</h3>
                      <p className="text-muted-foreground mb-3">{mission.description}</p>
                      <p className="text-sm text-muted-foreground mb-3">
                        Assigné par : <span className="font-medium">{mission.assignedBy}</span>
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(mission.status)}`}></div>
                      <Badge variant={getPriorityColor(mission.priority)}>
                        {getPriorityLabel(mission.priority)}
                      </Badge>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {mission.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Progression */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progression</span>
                      <span className="font-medium">{mission.progress}%</span>
                    </div>
                    <Progress value={mission.progress} className="h-2" />
                    
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                        <span className="text-muted-foreground">Échéance : {new Date(mission.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {mission.actualHours}h / {mission.estimatedHours}h
                        </span>
                      </div>
                      <div className="flex items-center">
                        {mission.status === "completed" ? (
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                        ) : mission.status === "overdue" ? (
                          <AlertCircle className="w-4 h-4 mr-2 text-red-500" />
                        ) : (
                          <Clock className="w-4 h-4 mr-2 text-blue-500" />
                        )}
                        <span className="text-muted-foreground">{getStatusLabel(mission.status)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2">
                  <Button variant="default" size="sm" className="w-full lg:w-auto" onClick={() => window.location.href = `/mission-details/${mission.id}`}>
                    Voir détails
                  </Button>
                  {mission.status === "in-progress" && (
                    <Button variant="outline" size="sm" className="w-full lg:w-auto" onClick={() => window.location.href = `/update-mission/${mission.id}`}>
                      Mettre à jour
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredMissions.length === 0 && (
          <Card className="p-12 bg-gradient-card border-0 text-center">
            <Target className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Aucune mission trouvée</h3>
            <p className="text-muted-foreground">
              {selectedStatus === "all" 
                ? "Vous n'avez pas encore de missions assignées."
                : `Aucune mission ${getStatusLabel(selectedStatus).toLowerCase()} pour le moment.`
              }
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ViewMissions;