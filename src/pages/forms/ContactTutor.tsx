import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, MessageCircle, User, Mail, Clock, Send } from "lucide-react";

const ContactTutor = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    recipient: "",
    subject: "",
    message: "",
    priority: "normal" as "low" | "normal" | "high",
    requestMeeting: false
  });

  const tutors = [
    { id: "tutor-academic", name: "Dr. Coumba Ndiaye", role: "Tuteur académique", email: "coumba.ndiaye@ucad.sn" },
    { id: "tutor-company", name: "Ousmane Diallo", role: "Tuteur entreprise", email: "ousmane.diallo@techcorp.sn" },
    { id: "coordinator", name: "Sophie Laurent", role: "Coordinatrice stages", email: "sophie.laurent@univ.fr" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Message envoyé",
      description: "Votre message a été envoyé avec succès. Vous recevrez une réponse sous 24h.",
    });
    
    navigate("/dashboard/student");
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
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Contacter mon tuteur</h1>
              <p className="text-muted-foreground">Envoyez un message à votre équipe d'encadrement</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Informations des tuteurs */}
          <Card className="p-6 bg-gradient-card border-0 shadow-medium">
            <h3 className="text-lg font-semibold text-foreground mb-4">Votre équipe d'encadrement</h3>
            <div className="space-y-4">
              {tutors.map((tutor) => (
                <div key={tutor.id} className="flex items-center space-x-3 p-3 rounded-lg bg-background/50">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{tutor.name}</div>
                    <div className="text-sm text-muted-foreground">{tutor.role}</div>
                    <div className="text-xs text-muted-foreground flex items-center mt-1">
                      <Mail className="w-3 h-3 mr-1" />
                      {tutor.email}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-900 dark:text-blue-100">
                  <strong>Temps de réponse moyen :</strong> 24h en semaine, 48h le weekend.
                </div>
              </div>
            </div>
          </Card>

          {/* Formulaire de contact */}
          <Card className="lg:col-span-2 p-8 bg-gradient-card border-0 shadow-medium">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="recipient">Destinataire</Label>
                <select
                  id="recipient"
                  value={formData.recipient}
                  onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                  required
                  className="w-full mt-2 px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Sélectionnez un destinataire</option>
                  {tutors.map((tutor) => (
                    <option key={tutor.id} value={tutor.id}>
                      {tutor.name} - {tutor.role}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="priority">Priorité</Label>
                <select
                  id="priority"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                  className="w-full mt-2 px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="low">Faible - Information générale</option>
                  <option value="normal">Normale - Question standard</option>
                  <option value="high">Urgente - Problème important</option>
                </select>
              </div>

              <div>
                <Label htmlFor="subject">Sujet</Label>
                <Input
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Objet de votre message"
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Décrivez votre question ou préoccupation en détail..."
                  rows={8}
                  required
                  className="mt-2"
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="requestMeeting"
                  checked={formData.requestMeeting}
                  onChange={(e) => setFormData({ ...formData, requestMeeting: e.target.checked })}
                  className="rounded border-input"
                />
                <Label htmlFor="requestMeeting" className="text-sm">
                  Je souhaite également programmer un rendez-vous
                </Label>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  type="submit"
                  className="flex-1 bg-gradient-primary hover:opacity-90 font-semibold py-3"
                  size="lg"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Envoyer le message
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

        {/* Messages rapides */}
        <Card className="mt-8 p-6 bg-gradient-card border-0 shadow-medium">
          <h3 className="text-lg font-semibold text-foreground mb-4">Messages types</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: "Demande de rendez-vous",
                content: "Bonjour, j'aimerais programmer un rendez-vous pour faire le point sur mon stage. Quand seriez-vous disponible ?"
              },
              {
                title: "Question sur une mission",
                content: "J'ai une question concernant la mission que vous m'avez confiée. Pourriez-vous me donner des précisions sur..."
              },
              {
                title: "Problème rencontré",
                content: "Je rencontre actuellement une difficulté dans mon stage et j'aimerais avoir votre conseil..."
              }
            ].map((template, index) => (
              <Card key={index} className="p-4 bg-background/50 border cursor-pointer hover:bg-background/70 transition-colors">
                <h4 className="font-medium text-foreground mb-2">{template.title}</h4>
                <p className="text-sm text-muted-foreground mb-3">{template.content}</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setFormData({ 
                    ...formData, 
                    subject: template.title,
                    message: template.content 
                  })}
                >
                  Utiliser ce modèle
                </Button>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ContactTutor;