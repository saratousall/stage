import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, FileText, Upload, Building2, Calendar, MapPin } from "lucide-react";

const NewApplication = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    department: "",
    location: "",
    startDate: "",
    endDate: "",
    motivation: "",
    skills: "",
    availability: "",
    cv: null as File | null,
    coverLetter: null as File | null
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Candidature envoyée",
      description: "Votre candidature a été envoyée avec succès. Vous recevrez une confirmation par email.",
    });
    
    navigate("/dashboard/student");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'cv' | 'coverLetter') => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, [type]: e.target.files[0] });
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
          
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mr-4">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Nouvelle candidature</h1>
              <p className="text-muted-foreground">Postulez à une offre de stage</p>
            </div>
          </div>
        </div>

        <Card className="p-8 bg-gradient-card border-0 shadow-medium">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Informations sur l'entreprise */}
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <Building2 className="w-5 h-5 text-primary mr-2" />
                <h3 className="text-lg font-semibold text-foreground">Informations sur l'entreprise</h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="company">Nom de l'entreprise</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="TechCorp Solutions"
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="position">Poste visé</Label>
                  <Input
                    id="position"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="Développeur Full Stack"
                    required
                    className="mt-2"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="department">Département</Label>
                  <Input
                    id="department"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="Développement informatique"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="location">Lieu</Label>
                  <div className="relative mt-2">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Dakar, Sénégal"
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Période de stage */}
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <Calendar className="w-5 h-5 text-primary mr-2" />
                <h3 className="text-lg font-semibold text-foreground">Période de stage</h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="startDate">Date de début</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="endDate">Date de fin</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="availability">Disponibilité</Label>
                <Textarea
                  id="availability"
                  value={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  placeholder="Indiquez vos contraintes de planning, disponibilités particulières..."
                  rows={3}
                  className="mt-2"
                />
              </div>
            </div>

            {/* Motivation */}
            <div>
              <Label htmlFor="motivation">Lettre de motivation</Label>
              <Textarea
                id="motivation"
                value={formData.motivation}
                onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                placeholder="Expliquez votre motivation pour ce stage, vos objectifs et ce que vous pouvez apporter à l'entreprise..."
                rows={8}
                required
                className="mt-2"
              />
            </div>

            {/* Compétences */}
            <div>
              <Label htmlFor="skills">Compétences et expériences pertinentes</Label>
              <Textarea
                id="skills"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                placeholder="Listez vos compétences techniques, projets académiques, expériences professionnelles..."
                rows={6}
                className="mt-2"
              />
            </div>

            {/* Documents */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Documents requis</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="cv">CV (obligatoire)</Label>
                  <div className="mt-2">
                    <label
                      htmlFor="cv"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/80 transition-colors"
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          <span className="font-semibold">Télécharger votre CV</span>
                        </p>
                        <p className="text-xs text-muted-foreground">PDF (MAX. 5MB)</p>
                      </div>
                      <input
                        id="cv"
                        type="file"
                        accept=".pdf"
                        onChange={(e) => handleFileUpload(e, 'cv')}
                        className="hidden"
                        required
                      />
                    </label>
                    {formData.cv && (
                      <p className="mt-2 text-sm text-foreground flex items-center">
                        <FileText className="w-4 h-4 mr-2" />
                        {formData.cv.name}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="coverLetter">Lettre de motivation (optionnel)</Label>
                  <div className="mt-2">
                    <label
                      htmlFor="coverLetter"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/80 transition-colors"
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          <span className="font-semibold">Lettre de motivation</span>
                        </p>
                        <p className="text-xs text-muted-foreground">PDF (MAX. 5MB)</p>
                      </div>
                      <input
                        id="coverLetter"
                        type="file"
                        accept=".pdf"
                        onChange={(e) => handleFileUpload(e, 'coverLetter')}
                        className="hidden"
                      />
                    </label>
                    {formData.coverLetter && (
                      <p className="mt-2 text-sm text-foreground flex items-center">
                        <FileText className="w-4 h-4 mr-2" />
                        {formData.coverLetter.name}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                type="submit"
                className="flex-1 bg-gradient-primary hover:opacity-90 font-semibold py-3"
                size="lg"
              >
                Envoyer la candidature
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

export default NewApplication;