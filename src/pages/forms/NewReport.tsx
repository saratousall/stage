import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, Calendar, FileText, Upload } from "lucide-react";

const NewReport = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    date: new Date().toISOString().split('T')[0],
    duration: "",
    activities: "",
    achievements: "",
    difficulties: "",
    nextWeekPlans: "",
    attachments: [] as File[]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Rapport enregistré",
      description: "Votre rapport de stage a été enregistré avec succès.",
    });
    
    navigate("/dashboard/student");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({
        ...formData,
        attachments: Array.from(e.target.files)
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="mb-8">
          <Link
            to="/dashboard/student"
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au tableau de bord
          </Link>
          
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mr-4">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Nouveau rapport de stage</h1>
              <p className="text-muted-foreground">Rédigez votre rapport hebdomadaire</p>
            </div>
          </div>
        </div>

        <Card className="p-8 bg-gradient-card border-0 shadow-medium">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* En-tête du rapport */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="title">Titre du rapport</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Semaine du 9 au 15 décembre 2024"
                  required
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="date">Date du rapport</Label>
                <div className="relative mt-2">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="duration">Temps de travail (heures)</Label>
              <Input
                id="duration"
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="35"
                required
                className="mt-2"
              />
            </div>

            {/* Activités réalisées */}
            <div>
              <Label htmlFor="activities">Activités réalisées cette semaine</Label>
              <Textarea
                id="activities"
                value={formData.activities}
                onChange={(e) => setFormData({ ...formData, activities: e.target.value })}
                placeholder="Décrivez les tâches et missions que vous avez accomplies..."
                rows={6}
                required
                className="mt-2"
              />
            </div>

            {/* Réalisations et apprentissages */}
            <div>
              <Label htmlFor="achievements">Réalisations et apprentissages</Label>
              <Textarea
                id="achievements"
                value={formData.achievements}
                onChange={(e) => setFormData({ ...formData, achievements: e.target.value })}
                placeholder="Quelles sont vos principales réalisations ? Qu'avez-vous appris ?"
                rows={4}
                className="mt-2"
              />
            </div>

            {/* Difficultés rencontrées */}
            <div>
              <Label htmlFor="difficulties">Difficultés rencontrées</Label>
              <Textarea
                id="difficulties"
                value={formData.difficulties}
                onChange={(e) => setFormData({ ...formData, difficulties: e.target.value })}
                placeholder="Décrivez les obstacles rencontrés et comment vous les avez surmontés..."
                rows={4}
                className="mt-2"
              />
            </div>

            {/* Prévisions semaine suivante */}
            <div>
              <Label htmlFor="nextWeekPlans">Objectifs pour la semaine prochaine</Label>
              <Textarea
                id="nextWeekPlans"
                value={formData.nextWeekPlans}
                onChange={(e) => setFormData({ ...formData, nextWeekPlans: e.target.value })}
                placeholder="Quels sont vos objectifs et prévisions pour la semaine à venir ?"
                rows={4}
                className="mt-2"
              />
            </div>

            {/* Pièces jointes */}
            <div>
              <Label htmlFor="attachments">Pièces jointes (optionnel)</Label>
              <div className="mt-2">
                <div className="flex items-center justify-center w-full">
                  <label
                    htmlFor="attachments"
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/80 transition-colors"
                  >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-3 text-muted-foreground" />
                      <p className="mb-2 text-sm text-muted-foreground">
                        <span className="font-semibold">Cliquez pour télécharger</span> ou glissez-déposez
                      </p>
                      <p className="text-xs text-muted-foreground">PDF, DOC, JPG, PNG (MAX. 10MB)</p>
                    </div>
                    <input
                      id="attachments"
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                
                {formData.attachments.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-foreground mb-2">Fichiers sélectionnés :</p>
                    <ul className="space-y-1">
                      {formData.attachments.map((file, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-center">
                          <FileText className="w-4 h-4 mr-2" />
                          {file.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                type="submit"
                className="flex-1 bg-gradient-primary hover:opacity-90 font-semibold py-3"
                size="lg"
              >
                Enregistrer le rapport
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                size="lg"
                onClick={() => navigate("/dashboard/student")}
              >
                Annuler
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default NewReport;