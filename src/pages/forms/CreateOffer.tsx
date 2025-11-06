import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, Plus } from "lucide-react";

const CreateOffer = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    company: "",
    location: "",
    duration: "",
    requirements: "",
    benefits: "",
    type: "",
    salary: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici vous pouvez traiter les données du formulaire
    toast({
      title: "Offre créée avec succès !",
      description: `L'offre "${formData.title}" a été publiée.`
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
            Créer une nouvelle offre de stage
          </h1>
          <p className="text-muted-foreground">
            Remplissez les détails de votre offre de stage
          </p>
        </div>

        <Card className="p-8 bg-gradient-card border-0">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title">Titre du poste *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="Ex: Développeur Full Stack"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="company">Entreprise *</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  placeholder="Nom de votre entreprise"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="location">Localisation *</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  placeholder="Ex: Dakar, Sénégal"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="duration">Durée du stage *</Label>
                <Select onValueChange={(value) => handleChange('duration', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner la durée" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-month">1 mois</SelectItem>
                    <SelectItem value="2-months">2 mois</SelectItem>
                    <SelectItem value="3-months">3 mois</SelectItem>
                    <SelectItem value="6-months">6 mois</SelectItem>
                    <SelectItem value="12-months">12 mois</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="type">Type de stage</Label>
                <Select onValueChange={(value) => handleChange('type', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type de stage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="paid">Rémunéré</SelectItem>
                    <SelectItem value="unpaid">Non rémunéré</SelectItem>
                    <SelectItem value="academic">Conventionné</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="salary">Rémunération (optionnel)</Label>
                <Input
                  id="salary"
                  value={formData.salary}
                  onChange={(e) => handleChange('salary', e.target.value)}
                  placeholder="Ex: 200,000 FCFA/mois"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description du poste *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Décrivez les responsabilités et missions du stagiaire..."
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requirements">Prérequis et compétences requises</Label>
              <Textarea
                id="requirements"
                value={formData.requirements}
                onChange={(e) => handleChange('requirements', e.target.value)}
                placeholder="Listez les compétences techniques et soft skills requises..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="benefits">Avantages offerts</Label>
              <Textarea
                id="benefits"
                value={formData.benefits}
                onChange={(e) => handleChange('benefits', e.target.value)}
                placeholder="Formation, mentorat, possibilité d'embauche..."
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
                Publier l'offre
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default CreateOffer;