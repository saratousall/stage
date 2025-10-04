import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, Save, Calendar, Tag } from "lucide-react";

export const AddLogbookEntry = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "development",
    date: new Date().toISOString().split('T')[0]
  });

  const categories = [
    { value: "meeting", label: "Réunion", color: "default" },
    { value: "learning", label: "Formation", color: "secondary" },
    { value: "development", label: "Développement", color: "default" },
    { value: "bug", label: "Bug Fix", color: "destructive" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Entrée ajoutée",
      description: "Votre entrée a été ajoutée au carnet de bord avec succès"
    });
    
    navigate("/dashboard/student");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole="Étudiant" userName="John Doe" />
      
      <div className="p-6">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard/student")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au tableau de bord
          </Button>
          
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Ajouter une entrée au carnet de bord
          </h2>
          <p className="text-muted-foreground">
            Documentez vos activités et apprentissages
          </p>
        </div>

        <Card className="max-w-2xl mx-auto p-6 bg-gradient-card border-0">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Date <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Catégorie <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {categories.map((cat) => (
                  <Badge
                    key={cat.value}
                    variant={cat.color as any}
                    className={`cursor-pointer transition-opacity ${
                      formData.category === cat.value ? 'opacity-100' : 'opacity-50'
                    }`}
                    onClick={() => setFormData({ ...formData, category: cat.value })}
                  >
                    {cat.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Titre <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                placeholder="Ex: Réunion équipe projet, Formation React..."
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Description <span className="text-destructive">*</span>
              </label>
              <textarea
                placeholder="Décrivez en détail ce que vous avez fait, appris ou découvert..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={6}
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent resize-vertical"
                required
              />
              <p className="text-xs text-muted-foreground">
                Minimum 10 caractères. Soyez précis et détaillé pour un meilleur suivi.
              </p>
            </div>

            <div className="flex space-x-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/dashboard/student")}
                className="flex-1"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-primary"
              >
                <Save className="w-4 h-4 mr-2" />
                Enregistrer l'entrée
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};