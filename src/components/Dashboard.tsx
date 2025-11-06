import { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { StatsCard } from "./StatsCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { 
  BookOpen, 
  Users, 
  Building2, 
  Calendar, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Plus,
  Eye,
  Edit,
  FileText,
  Target,
  Star,
  TrendingUp,
  Upload,
  MessageCircle,
  Settings
} from "lucide-react";
import { apiGet, DashboardStudentStats } from "@/lib/apiClient";

interface DashboardProps {
  userRole: "student" | "professor" | "gerant_entreprise";
}

export const Dashboard = ({ userRole }: DashboardProps) => {
  const [selectedTab, setSelectedTab] = useState("overview");
  const navigate = useNavigate();
  const [studentStats, setStudentStats] = useState<DashboardStudentStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);

  useEffect(() => {
    if (userRole !== "student") return;
    let mounted = true;
    (async () => {
      try {
        setStatsLoading(true);
        const data = await apiGet<any>("/auth/dashboard/");
        if (mounted) setStudentStats(data?.stats || null);
      } catch (e: any) {
        setStatsError(e?.message || "Impossible de charger les statistiques");
      } finally {
        setStatsLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [userRole]);

  const getStatsForRole = () => {
    switch (userRole) {
      case "student":
        return [
          { title: "Candidatures", value: String(studentStats?.missions_applied ?? "-"), icon: BookOpen, trend: "neutral" as const },
          { title: "Missions acceptées", value: String(studentStats?.missions_accepted ?? "-"), icon: Clock, trend: "neutral" as const },
          { title: "Rapports soumis", value: String(studentStats?.reports_submitted ?? "-"), icon: FileText, trend: "neutral" as const },
          { title: "Évaluations en attente", value: String(studentStats?.evaluations_pending ?? "-"), icon: CheckCircle, trend: "neutral" as const }
        ];
      case "professor":
        return [
          { title: "Étudiants suivis", value: "24", icon: Users, trend: "neutral" as const },
          { title: "Validations en attente", value: "8", icon: AlertCircle, trend: "down" as const, trendValue: "-2 aujourd'hui" },
          { title: "Stages validés", value: "16", icon: CheckCircle, trend: "up" as const, trendValue: "+4 cette semaine" },
          { title: "Évaluations complétées", value: "12", icon: BookOpen, trend: "up" as const }
        ];
      case "gerant_entreprise":
        return [
          { title: "Offres actives", value: "6", icon: Building2, trend: "up" as const, trendValue: "+2 ce mois" },
          { title: "Candidatures reçues", value: "45", icon: Users, trend: "up" as const, trendValue: "+12 cette semaine" },
          { title: "Stagiaires actuels", value: "8", icon: CheckCircle, trend: "neutral" as const },
          { title: "Missions créées", value: "28", icon: Calendar, trend: "up" as const, trendValue: "+5 récemment" }
        ];
      default:
        return [];
    }
  };

  const getTabsForRole = () => {
    switch (userRole) {
      case "student":
        return [
          { value: "overview", label: "Vue d'ensemble", icon: TrendingUp },
          { value: "applications", label: "Candidatures", icon: FileText },
          { value: "missions", label: "Missions", icon: Target },
          { value: "logbook", label: "Carnet de bord", icon: BookOpen },
          { value: "evaluations", label: "Évaluations", icon: Star }
        ];
      case "professor":
        return [
          { value: "overview", label: "Vue d'ensemble", icon: TrendingUp },
          { value: "students", label: "Étudiants", icon: Users },
          { value: "validations", label: "Validations", icon: CheckCircle },
          { value: "evaluations", label: "Évaluations", icon: Star },
          { value: "reports", label: "Rapports", icon: FileText }
        ];
      case "gerant_entreprise":
        return [
          { value: "overview", label: "Vue d'ensemble", icon: TrendingUp },
          { value: "offers", label: "Offres", icon: Building2 },
          { value: "candidates", label: "Candidats", icon: Users },
          { value: "interns", label: "Stagiaires", icon: CheckCircle },
          { value: "missions", label: "Missions", icon: Target },
          { value: "reports", label: "Rapports", icon: FileText },
          { value: "evaluations", label: "Évaluations", icon: Star }
        ];
      default:
        return [];
    }
  };

  const renderTabContent = (tabValue: string) => {
    switch (`${userRole}-${tabValue}`) {
      case "student-applications":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-semibold">Mes candidatures</h3>
              <Button
                className="bg-gradient-primary"
                onClick={() => navigate('/new-application')}
              >
                <Plus className="w-4 h-4 mr-2" />
                Nouvelle candidature
              </Button>
            </div>
            <div className="grid gap-4">
              {[
                { company: "TechCorp", position: "Développeur Frontend", status: "En cours", date: "15 Dec 2024" },
                { company: "DigitalFlow", position: "UX Designer", status: "Accepté", date: "12 Dec 2024" },
                { company: "StartupX", position: "Marketing Digital", status: "En attente", date: "10 Dec 2024" }
              ].map((app, index) => (
                <Card key={index} className="p-4 bg-gradient-card border-0">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-foreground">{app.position}</h4>
                      <p className="text-muted-foreground">{app.company}</p>
                      <p className="text-sm text-muted-foreground">{app.date}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={app.status === "Accepté" ? "secondary" : "default"}>
                        {app.status}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => navigate(`/student-application/${app.company.replace(/\s+/g, '-').toLowerCase()}`)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      
      case "student-missions":
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Mes missions</h3>
            <div className="grid gap-4">
              {[
                { title: "Développement interface utilisateur", progress: 75, deadline: "20 Dec 2024", priority: "high" },
                { title: "Tests unitaires module API", progress: 50, deadline: "25 Dec 2024", priority: "medium" },
                { title: "Documentation technique", progress: 25, deadline: "30 Dec 2024", priority: "low" }
              ].map((mission, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-0">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-semibold text-foreground">{mission.title}</h4>
                      <p className="text-sm text-muted-foreground">Échéance: {mission.deadline}</p>
                    </div>
                    <Badge variant={mission.priority === "high" ? "destructive" : mission.priority === "medium" ? "default" : "secondary"}>
                      {mission.priority === "high" ? "Urgent" : mission.priority === "medium" ? "Moyen" : "Faible"}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progression</span>
                      <span>{mission.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${mission.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "professor-students":
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Mes étudiants</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { name: "Coumba Ndiaye", company: "TechCorp", progress: 85, status: "Excellent" },
                { name: "Ousmane Diallo", company: "DigitalFlow", progress: 70, status: "Bien" },
                { name: "Paul Bernard", company: "StartupX", progress: 60, status: "Satisfaisant" },
                { name: "Emma Laurent", company: "InnoTech", progress: 90, status: "Excellent" }
              ].map((student, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-0">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-semibold text-foreground">{student.name}</h4>
                      <p className="text-muted-foreground">{student.company}</p>
                    </div>
                    <Badge variant="secondary">{student.status}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progression globale</span>
                      <span>{student.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${student.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-4">
                    <Button variant="outline" size="sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Contact
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/student-profile/${student.name.replace(/\s+/g, '-').toLowerCase()}`)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "professor-validations":
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Validations des rapports</h3>
            <div className="grid gap-4">
              {[
                { student: "Coumba Ndiaye", report: "Rapport hebdo #5", submitted: "12 Déc 2024" },
                { student: "Ousmane Diallo", report: "Rapport mi-parcours", submitted: "10 Déc 2024" },
                { student: "Sara Sall", report: "Rapport hebdo #4", submitted: "08 Déc 2024" }
              ].map((item, idx) => (
                <Card key={idx} className="p-6 bg-gradient-card border-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground">{item.report}</h4>
                      <p className="text-sm text-muted-foreground">{item.student} • Déposé le {item.submitted}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => toast({ title: 'Rapport validé', description: `${item.student} — ${item.report}` })}>
                        <CheckCircle className="w-4 h-4 mr-2" /> Valider
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => navigate('/contact-tutor')}>
                        <Edit className="w-4 h-4 mr-2" /> Demander correction
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "professor-evaluations":
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Créer une évaluation</h3>
            <Card className="p-6 bg-gradient-card border-0">
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast({ title: 'Évaluation créée', description: 'Votre évaluation a été enregistrée.' });
                }}
              >
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground">Étudiant</label>
                    <input className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2" placeholder="Sélectionner (ex: Coumba Ndiaye)" />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Titre</label>
                    <input className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2" placeholder="Évaluation mi-parcours" />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Note /20</label>
                    <input type="number" min={0} max={20} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2" placeholder="18" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Commentaires</label>
                  <textarea className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2" rows={4} placeholder="Points forts, axes d'amélioration..." />
                </div>
                <div className="flex justify-end">
                  <Button type="submit" className="bg-gradient-primary">
                    <Star className="w-4 h-4 mr-2" /> Enregistrer
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        );

      case "gerant_entreprise-offers":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-semibold">Mes offres de stage</h3>
              <Button
                className="bg-gradient-primary"
                onClick={() => navigate('/create-offer')}
              >
                <Plus className="w-4 h-4 mr-2" />
                Créer une offre
              </Button>
            </div>
            <div className="grid gap-4">
              {[
                { title: "Développeur Full Stack", candidates: 15, status: "active", created: "10 Dec 2024" },
                { title: "Designer UX/UI", candidates: 8, status: "active", created: "8 Dec 2024" },
                { title: "Marketing Digital", candidates: 22, status: "completed", created: "5 Dec 2024" }
              ].map((offer, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-0">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{offer.title}</h4>
                      <p className="text-muted-foreground">{offer.candidates} candidatures reçues</p>
                      <p className="text-sm text-muted-foreground">Créée le {offer.created}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={offer.status === "active" ? "default" : "secondary"}>
                        {offer.status === "active" ? "Active" : "Terminé"}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => navigate(`/offer-details/${offer.title.replace(/\s+/g, '-').toLowerCase()}`)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "gerant_entreprise-candidates":
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Candidatures reçues</h3>
            <div className="grid gap-4">
              {[
                { name: "Fatou Diop", position: "Développeur Full Stack", cv: "CV_Fatou_Diop.pdf", submitted: "12 Dec 2024", status: "new" },
                { name: "Mamadou Fall", position: "Designer UX/UI", cv: "CV_Mamadou_Fall.pdf", submitted: "11 Dec 2024", status: "reviewed" },
                { name: "Aïssatou Ba", position: "Marketing Digital", cv: "CV_Aissatou_Ba.pdf", submitted: "10 Dec 2024", status: "accepted" },
                { name: "Cheikh Sy", position: "Développeur Full Stack", cv: "CV_Cheikh_Sy.pdf", submitted: "9 Dec 2024", status: "rejected" }
              ].map((candidate, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-0">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{candidate.name}</h4>
                      <p className="text-muted-foreground">Candidature pour: {candidate.position}</p>
                      <p className="text-sm text-muted-foreground">CV: {candidate.cv} • Reçu le {candidate.submitted}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={
                        candidate.status === "new" ? "default" : 
                        candidate.status === "reviewed" ? "secondary" :
                        candidate.status === "accepted" ? "default" : 
                        "destructive"
                      }>
                        {candidate.status === "new" ? "Nouveau" : 
                         candidate.status === "reviewed" ? "Examiné" :
                         candidate.status === "accepted" ? "Accepté" : 
                         "Rejeté"}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => toast({ title: 'CV consulté', description: `Consultation du CV de ${candidate.name}` })}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      {candidate.status === "new" && (
                        <Button variant="outline" size="sm" onClick={() => toast({ title: 'Candidat accepté', description: `${candidate.name} a été accepté(e)` })}>
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "gerant_entreprise-missions":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-semibold">Gestion des missions</h3>
              <Button
                className="bg-gradient-primary"
                onClick={() => navigate('/create-mission')}
              >
                <Plus className="w-4 h-4 mr-2" />
                Créer une mission
              </Button>
            </div>
            <div className="grid gap-4">
              {[
                { title: "Développement API REST", assignee: "Emma Laurent", deadline: "20 Dec 2024", progress: 75, priority: "high" },
                { title: "Refonte interface utilisateur", assignee: "Thomas Petit", deadline: "25 Dec 2024", progress: 50, priority: "medium" },
                { title: "Tests de performance", assignee: "Marie Dubois", deadline: "30 Dec 2024", progress: 25, priority: "low" },
                { title: "Documentation technique", assignee: "Paul Martin", deadline: "15 Jan 2025", progress: 90, priority: "medium" }
              ].map((mission, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-0">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{mission.title}</h4>
                      <p className="text-muted-foreground">Assigné à: {mission.assignee}</p>
                      <p className="text-sm text-muted-foreground">Échéance: {mission.deadline}</p>
                    </div>
                    <Badge variant={mission.priority === "high" ? "destructive" : mission.priority === "medium" ? "default" : "secondary"}>
                      {mission.priority === "high" ? "Urgent" : mission.priority === "medium" ? "Moyen" : "Faible"}
                    </Badge>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span>Progression</span>
                      <span>{mission.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${mission.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/mission-details/${mission.title.replace(/\s+/g, '-').toLowerCase()}`)}>
                      <Eye className="w-4 h-4 mr-2" />
                      Voir
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => toast({ title: 'Mission modifiée', description: `${mission.title} mise à jour` })}>
                      <Edit className="w-4 h-4 mr-2" />
                      Modifier
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "student-logbook":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-semibold">Carnet de bord</h3>
              <Button
                className="bg-gradient-primary"
                onClick={() => navigate('/add-logbook-entry')}
              >
                <Plus className="w-4 h-4 mr-2" />
                Ajouter une entrée
              </Button>
            </div>
            <div className="grid gap-4">
              {[
                { date: "15 Dec 2024", title: "Réunion équipe projet", content: "Définition des objectifs pour la semaine", category: "meeting" },
                { date: "14 Dec 2024", title: "Formation React avancé", content: "Apprentissage des hooks personnalisés et context API", category: "learning" },
                { date: "13 Dec 2024", title: "Développement feature login", content: "Implémentation authentification JWT côté frontend", category: "development" },
                { date: "12 Dec 2024", title: "Bug fix API calls", content: "Résolution problèmes timeout et gestion erreurs", category: "bug" }
              ].map((entry, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-0">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant={
                          entry.category === "meeting" ? "default" : 
                          entry.category === "learning" ? "secondary" :
                          entry.category === "development" ? "default" : 
                          "destructive"
                        }>
                          {entry.category === "meeting" ? "Réunion" : 
                           entry.category === "learning" ? "Formation" :
                           entry.category === "development" ? "Développement" : 
                           "Bug Fix"}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{entry.date}</span>
                      </div>
                      <h4 className="font-semibold text-foreground">{entry.title}</h4>
                      <p className="text-muted-foreground mt-2">{entry.content}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "gerant_entreprise-reports":
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Consulter les rapports</h3>
            <div className="grid gap-4">
              {[
                { student: "Emma Laurent", report: "Rapport hebdomadaire #5", submitted: "15 Dec 2024", status: "validé" },
                { student: "Thomas Petit", report: "Rapport mi-parcours", submitted: "12 Dec 2024", status: "en_attente" },
                { student: "Marie Dubois", report: "Rapport hebdomadaire #4", submitted: "10 Dec 2024", status: "validé" },
                { student: "Paul Martin", report: "Rapport final", submitted: "8 Dec 2024", status: "validé" }
              ].map((item, idx) => (
                <Card key={idx} className="p-6 bg-gradient-card border-0">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{item.report}</h4>
                      <p className="text-muted-foreground">{item.student}</p>
                      <p className="text-sm text-muted-foreground">Soumis le {item.submitted}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={item.status === "validé" ? "secondary" : "default"}>
                        {item.status === "validé" ? "Validé" : "En attente"}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => toast({ title: 'Rapport consulté', description: `${item.student} — ${item.report}` })}>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "gerant_entreprise-evaluations":
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Évaluer les stagiaires</h3>
            <div className="grid gap-4">
              {[
                { name: "Emma Laurent", position: "Développeur Full Stack", duration: "3 mois", performance: 85, evaluated: false },
                { name: "Thomas Petit", position: "Designer UX/UI", duration: "4 mois", performance: 78, evaluated: true },
                { name: "Marie Dubois", position: "Marketing Digital", duration: "2 mois", performance: 92, evaluated: false },
                { name: "Paul Martin", position: "DevOps", duration: "3 mois", performance: 88, evaluated: true }
              ].map((intern, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-0">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{intern.name}</h4>
                      <p className="text-muted-foreground">{intern.position}</p>
                      <p className="text-sm text-muted-foreground">Durée: {intern.duration}</p>
                      {intern.evaluated && (
                        <div className="mt-2">
                          <span className="text-sm text-muted-foreground">Performance: </span>
                          <Badge variant="secondary">{intern.performance}/100</Badge>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      {!intern.evaluated ? (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => toast({ title: 'Évaluation créée', description: `Évaluation de ${intern.name} enregistrée` })}
                        >
                          <Star className="w-4 h-4 mr-2" />
                          Évaluer
                        </Button>
                      ) : (
                        <Badge variant="secondary">Évalué</Badge>
                      )}
                      <Button variant="ghost" size="sm" onClick={() => toast({ title: 'Profil consulté', description: `Consultation du profil de ${intern.name}` })}>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "gerant_entreprise-interns":
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Mes stagiaires</h3>
            <div className="grid gap-4">
              {[
                { name: "Emma Laurent", position: "Développeur Full Stack", startDate: "1 Oct 2024", endDate: "31 Dec 2024", status: "active" },
                { name: "Thomas Petit", position: "Designer UX/UI", startDate: "1 Sep 2024", endDate: "31 Dec 2024", status: "active" },
                { name: "Marie Dubois", position: "Marketing Digital", startDate: "1 Nov 2024", endDate: "28 Feb 2025", status: "active" },
                { name: "Paul Martin", position: "DevOps", startDate: "1 Aug 2024", endDate: "31 Oct 2024", status: "completed" }
              ].map((intern, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-0">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{intern.name}</h4>
                      <p className="text-muted-foreground">{intern.position}</p>
                      <p className="text-sm text-muted-foreground">
                        {intern.startDate} - {intern.endDate}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={intern.status === "active" ? "default" : "secondary"}>
                        {intern.status === "active" ? "Actif" : "Terminé"}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => toast({ title: 'Profil consulté', description: `Consultation du profil de ${intern.name}` })}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => navigate(`/mission-details/${intern.name.replace(/\s+/g, '-').toLowerCase()}`)}>
                        <FileText className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case "gerant_entreprise-overview":
      default:
        return (
          <div className="space-y-6">
            {/* Overview content - existing activities */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="p-6 bg-gradient-card border-0">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-foreground">Activités récentes</h3>
                    <Button variant="outline" size="sm" onClick={() => {
                      if (userRole === "student") {
                        navigate('/new-application');
                        toast({ title: 'Nouvelle candidature', description: 'Remplissez le formulaire pour postuler.' });
                      } else if (userRole === "professor") {
                        setSelectedTab('evaluations');
                        toast({ title: 'Créer une évaluation', description: 'Renseignez une nouvelle évaluation.' });
                      } else if (userRole === "gerant_entreprise") {
                        setSelectedTab('offers');
                        toast({ title: 'Créer une offre', description: 'Accédez à l\'onglet Offres.' });
                      }
                    }}>
                      <Plus className="w-4 h-4 mr-2" />
                      Nouveau
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {getRecentActivities().map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-background rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground">{activity.title}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge 
                              variant={activity.status === "En cours" ? "default" : 
                                      activity.status === "Complété" ? "secondary" : "outline"}
                            >
                              {activity.status}
                            </Badge>
                            <Badge 
                              variant={activity.priority === "high" ? "destructive" : 
                                      activity.priority === "medium" ? "default" : "secondary"}
                            >
                              {activity.priority === "high" ? "Urgent" : 
                               activity.priority === "medium" ? "Moyen" : "Faible"}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm" onClick={() => navigate(`/activity-details/${activity.title.replace(/\s+/g, '-').toLowerCase()}`)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="p-6 bg-gradient-card border-0">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Actions rapides</h3>
                  <div className="space-y-3">
                    {userRole === "student" && (
                      <>
                        <Button
                          className="w-full justify-start bg-gradient-primary"
                          onClick={() => navigate('/new-report')}
                        >
                          <BookOpen className="w-4 h-4 mr-2" />
                          Nouveau rapport
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => navigate('/view-missions')}
                        >
                          <Calendar className="w-4 h-4 mr-2" />
                          Voir les missions
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => navigate('/contact-tutor')}
                        >
                          <Users className="w-4 h-4 mr-2" />
                          Contacter tuteur
                        </Button>
                      </>
                    )}
                    
                    {userRole === "professor" && (
                      <>
                        <Button
                          className="w-full justify-start bg-gradient-primary"
                          onClick={() => {
                            setSelectedTab('validations');
                            toast({ title: 'Valider rapports', description: 'Accédez à l\'onglet Validations.' });
                          }}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Valider rapports
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => setSelectedTab('students')}
                        >
                          <Users className="w-4 h-4 mr-2" />
                          Suivre étudiants
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => setSelectedTab('evaluations')}
                        >
                          <BookOpen className="w-4 h-4 mr-2" />
                          Créer évaluation
                        </Button>
                      </>
                    )}
                    
                    {userRole === "gerant_entreprise" && (
                      <>
                        <Button
                          className="w-full justify-start bg-gradient-primary"
                          onClick={() => navigate('/create-offer')}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Créer offre
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => setSelectedTab('candidates')}
                        >
                          <Users className="w-4 h-4 mr-2" />
                          Voir candidatures
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => setSelectedTab('missions')}
                        >
                          <Calendar className="w-4 h-4 mr-2" />
                          Gérer missions
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => setSelectedTab('reports')}
                        >
                          <FileText className="w-4 h-4 mr-2" />
                          Consulter rapports
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => setSelectedTab('evaluations')}
                        >
                          <Star className="w-4 h-4 mr-2" />
                          Évaluer stagiaires
                        </Button>
                      </>
                    )}
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-card border-0">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Calendrier</h3>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">15</div>
                    <div className="text-sm text-muted-foreground">Décembre 2024</div>
                    <div className="mt-4 space-y-2">
                      <div className="text-sm text-foreground">• Réunion équipe - 14h</div>
                      <div className="text-sm text-foreground">• Soutenance - 16h</div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        );
    }
  };

  const getRecentActivities = () => {
    switch (userRole) {
      case "student":
        return [
          { type: "mission", title: "Développement module client", status: "En cours", priority: "high" },
          { type: "evaluation", title: "Évaluation mi-parcours", status: "Complété", priority: "medium" },
          { type: "report", title: "Rapport hebdomadaire #4", status: "À valider", priority: "medium" },
          { type: "meeting", title: "Réunion équipe", status: "Programmé", priority: "low" }
        ];
      case "professor":
        return [
          { type: "validation", title: "Validation rapport - Coumba Ndiaye", status: "En attente", priority: "high" },
          { type: "evaluation", title: "Évaluation finale - Ousmane Diallo", status: "À faire", priority: "high" },
          { type: "meeting", title: "Suivi étudiant - Paul Bernard", status: "Programmé", priority: "medium" },
          { type: "report", title: "Bilan mensuel stages", status: "Brouillon", priority: "low" }
        ];
      case "gerant_entreprise":
        return [
          { type: "application", title: "Nouvelle candidature - Stage DevOps", status: "Nouveau", priority: "high" },
          { type: "mission", title: "Mission API REST - Emma Laurent", status: "En cours", priority: "medium" },
          { type: "evaluation", title: "Évaluation Thomas Petit", status: "À faire", priority: "high" },
          { type: "offer", title: "Offre Stage Marketing Digital", status: "Publié", priority: "low" }
        ];
      default:
        return [];
    }
  };

  const roleNames = {
    student: "Étudiant",
    professor: "Professeur", 
    gerant_entreprise: "Gérant d'entreprise"
  };

  const stats = getStatsForRole();
  const tabs = getTabsForRole();

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole={roleNames[userRole]} userName="John Doe" />
      
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Tableau de bord
          </h2>
          <p className="text-muted-foreground">
            Vue d'ensemble de vos activités de stage
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Tabbed Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className={`grid w-full ${userRole === 'gerant_entreprise' ? 'grid-cols-7' : 'grid-cols-5'} mb-6`}>
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <TabsTrigger key={tab.value} value={tab.value} className="flex items-center gap-2">
                  <IconComponent className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>
          
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="mt-6">
              {renderTabContent(tab.value)}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};