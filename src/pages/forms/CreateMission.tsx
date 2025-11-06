import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, Plus, Calendar } from "lucide-react";

const CreateMission = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignee: "",
    deadline: "",
    priority: "",
    estimatedHours: "",
    skills: "",
    objectives: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mission créée avec succès !",
      description: `La mission "${formData.title}" a été assignée à ${formData.assignee}.`
    });
    navigate('/dashboard/gerant_entreprise');
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/dashboard/gerant_entreprise')}
            className="mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au tableau de bord
          </Button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Créer une nouvelle mission
          </h1>
          <p className="text-muted-foreground">
            Assignez une mission à un stagiaire
          </p>
        </div>

        <Card className="p-8 bg-gradient-card border-0">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title">Titre de la mission *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="Ex: Développement API REST"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="assignee">Assigné à *</Label>
                <Select onValueChange={(value) => handleChange('assignee', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un stagiaire" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emma-laurent">Emma Laurent</SelectItem>
                    <SelectItem value="thomas-petit">Thomas Petit</SelectItem>
                    <SelectItem value="marie-dubois">Marie Dubois</SelectItem>
                    <SelectItem value="paul-martin">Paul Martin</SelectItem>
                    <SelectItem value="claire-bernard">Claire Bernard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="deadline">Date d'échéance *</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => handleChange('deadline', e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="priority">Priorité *</Label>
                <Select onValueChange={(value) => handleChange('priority', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Niveau de priorité" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Faible</SelectItem>
                    <SelectItem value="medium">Moyen</SelectItem>
                    <SelectItem value="high">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="estimatedHours">Heures estimées</Label>
                <Input
                  id="estimatedHours"
                  type="number"
                  value={formData.estimatedHours}
                  onChange={(e) => handleChange('estimatedHours', e.target.value)}
                  placeholder="Ex: 40"
                  min="1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description détaillée *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Décrivez en détail la mission, les livrables attendus..."
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="objectives">Objectifs pédagogiques</Label>
              <Textarea
                id="objectives"
                value={formData.objectives}
                onChange={(e) => handleChange('objectives', e.target.value)}
                placeholder="Quelles compétences le stagiaire va-t-il développer ?"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">Compétences requises</Label>
              <Textarea
                id="skills"
                value={formData.skills}
                onChange={(e) => handleChange('skills', e.target.value)}
                placeholder="Technologies, outils, compétences nécessaires..."
                rows={3}
              />
            </div>

            <div className="flex justify-end space-x-4 pt-6">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => navigate('/dashboard/gerant_entreprise')}
              >
                Annuler
              </Button>
              <Button type="submit" className="bg-gradient-primary">
                <Plus className="w-4 h-4 mr-2" />
                Créer la mission
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default CreateMission;