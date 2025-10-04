import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/components/ui/use-toast";
import { 
  ArrowLeft, 
  Target,
  Save,
  Plus,
  X
} from "lucide-react";

const UpdateMission = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [progress, setProgress] = useState(75);
  const [actualHours, setActualHours] = useState(30);
  const [notes, setNotes] = useState("Avancement correct sur l'interface. Quelques difficultés sur l'intégration des tests mais en cours de résolution.");
  const [newNote, setNewNote] = useState("");
  const [completedTasks, setCompletedTasks] = useState([
    "Analyser les besoins utilisateur et créer les wireframes",
    "Développer les composants React Native réutilisables",
    "Implémenter la navigation entre les écrans",
    "Intégrer les API REST existantes"
  ]);

  const allTasks = [
    "Analyser les besoins utilisateur et créer les wireframes",
    "Développer les composants React Native réutilisables", 
    "Implémenter la navigation entre les écrans",
    "Intégrer les API REST existantes",
    "Mettre en place les tests unitaires",
    "Optimiser les performances et la responsivité"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulation de la sauvegarde
    toast({
      title: "Mission mise à jour",
      description: "Vos modifications ont été enregistrées avec succès.",
    });
    
    // Redirection vers les détails de la mission
    navigate(`/mission-details/${id}`);
  };

  const toggleTask = (task: string) => {
    if (completedTasks.includes(task)) {
      setCompletedTasks(completedTasks.filter(t => t !== task));
    } else {
      setCompletedTasks([...completedTasks, task]);
    }
  };

  const addNote = () => {
    if (newNote.trim()) {
      const timestamp = new Date().toLocaleDateString();
      const updatedNotes = notes + `\n\n[${timestamp}] ${newNote.trim()}`;
      setNotes(updatedNotes);
      setNewNote("");
      toast({
        title: "Note ajoutée",
        description: "Votre note a été ajoutée à la mission.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <Link
          to={`/mission-details/${id}`}
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour aux détails
        </Link>

        {/* Header */}
        <div className="flex items-center mb-8">
          <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mr-4">
            <Target className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Mettre à jour la mission</h1>
            <p className="text-muted-foreground">Développement interface utilisateur</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Progression et temps */}
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-xl font-semibold text-foreground mb-6">Progression</h3>
              
              <div className="space-y-6">
                <div>
                  <Label htmlFor="progress" className="text-sm font-medium">
                    Pourcentage d'avancement ({progress}%)
                  </Label>
                  <div className="mt-2 space-y-3">
                    <Progress value={progress} className="h-3" />
                    <Input
                      id="progress"
                      type="range"
                      min="0"
                      max="100"
                      value={progress}
                      onChange={(e) => setProgress(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="hours" className="text-sm font-medium">
                    Heures passées
                  </Label>
                  <Input
                    id="hours"
                    type="number"
                    min="0"
                    value={actualHours}
                    onChange={(e) => setActualHours(Number(e.target.value))}
                    className="mt-2"
                    placeholder="30"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Estimation initiale : 40 heures
                  </p>
                </div>
              </div>
            </Card>

            {/* Objectifs */}
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-xl font-semibold text-foreground mb-6">Objectifs</h3>
              
              <div className="space-y-3">
                {allTasks.map((task, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id={`task-${index}`}
                      checked={completedTasks.includes(task)}
                      onChange={() => toggleTask(task)}
                      className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <label
                      htmlFor={`task-${index}`}
                      className={`text-sm cursor-pointer ${
                        completedTasks.includes(task)
                          ? 'text-foreground line-through'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {task}
                    </label>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Progression calculée</div>
                <div className="text-lg font-semibold text-foreground">
                  {completedTasks.length} / {allTasks.length} tâches complétées
                </div>
              </div>
            </Card>
          </div>

          {/* Notes et commentaires */}
          <Card className="p-6 bg-gradient-card border-0">
            <h3 className="text-xl font-semibold text-foreground mb-6">Notes et commentaires</h3>
            
            <div className="space-y-6">
              <div>
                <Label htmlFor="notes" className="text-sm font-medium">
                  Notes existantes
                </Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  className="mt-2"
                  placeholder="Ajoutez vos notes sur l'avancement de la mission..."
                />
              </div>

              <div>
                <Label htmlFor="new-note" className="text-sm font-medium">
                  Ajouter une nouvelle note
                </Label>
                <div className="flex space-x-2 mt-2">
                  <Textarea
                    id="new-note"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    rows={2}
                    className="flex-1"
                    placeholder="Nouvelle observation ou difficulté rencontrée..."
                  />
                  <Button 
                    type="button" 
                    onClick={addNote}
                    variant="outline"
                    className="self-start"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="flex justify-end space-x-4">
            <Link to={`/mission-details/${id}`}>
              <Button type="button" variant="outline">
                <X className="w-4 h-4 mr-2" />
                Annuler
              </Button>
            </Link>
            <Button type="submit" className="bg-gradient-primary">
              <Save className="w-4 h-4 mr-2" />
              Enregistrer les modifications
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateMission;