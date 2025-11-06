import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/components/ui/use-toast";
import { Eye, EyeOff, ArrowLeft, User, Mail, Lock } from "lucide-react";
import { apiPost } from "@/lib/apiClient";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student" as "student" | "professor" | "gerant_entreprise",
    organization: "",
    // Champs Étudiant
    studentId: "",
    fieldOfStudy: "",
    level: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const usernameTrimmed = formData.username.trim();

    // Validation username (3-30, lettres/chiffres . _ - , sans espaces)
    if (!/^[a-zA-Z0-9._-]{3,30}$/.test(usernameTrimmed)) {
      toast({
        title: "Nom d'utilisateur invalide",
        description: "Utilisez 3-30 caractères: lettres, chiffres, . _ - (sans espaces)",
        variant: "destructive",
      });
      return;
    }

    // Validation mot de passe (≥ 8)
    if (formData.password.length < 8) {
      toast({
        title: "Mot de passe trop court",
        description: "Le mot de passe doit contenir au moins 8 caractères.",
        variant: "destructive",
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Erreur",
        description: "Les mots de passe ne correspondent pas",
        variant: "destructive",
      });
      return;
    }

    if (!agreedToTerms) {
      toast({
        title: "Erreur",
        description: "Vous devez accepter les conditions d'utilisation",
        variant: "destructive",
      });
      return;
    }

    try {
      const payload: any = {
        username: usernameTrimmed,
        email: formData.email,
        first_name: formData.firstName,
        last_name: formData.lastName,
        role: formData.role,
        password: formData.password,
        password_confirm: formData.confirmPassword,
      };
      if (formData.role === "student") {
        payload.student_id = formData.studentId;
        payload.field_of_study = formData.fieldOfStudy;
        payload.level = formData.level;
      }

      // Optionnel: organisation pour prof/company non encore utilisée côté backend
      // On pourrait l'envoyer dans un champ libre ou l'ignorer ici

      const response = await apiPost<{
        access: string;
        refresh: string;
        user: {
          id: number;
          username: string;
          email: string;
          role: string;
          first_name: string;
          last_name: string;
        };
      }>("/auth/register/", payload);

      // Stocker le token dans localStorage
      if (response.access) {
        localStorage.setItem("access", response.access);
        localStorage.setItem("refresh", response.refresh);
        
        // Stocker les infos utilisateur
        if (response.user) {
          localStorage.setItem("user", JSON.stringify(response.user));
        }

        toast({
          title: "Inscription réussie",
          description: `Bienvenue ${response.user?.first_name || response.user?.username} ! Vous êtes maintenant connecté.`,
        });

        // Redirection vers le dashboard selon le rôle
        const userRole = response.user?.role || "student";
        navigate(`/dashboard/${userRole}`);
      } else {
        toast({
          title: "Inscription réussie",
          description: "Votre compte a été créé. Connectez-vous pour accéder à votre espace.",
        });
        navigate("/login");
      }
    } catch (err: any) {
      const message = typeof err?.message === 'string' ? err.message : "Erreur lors de l'inscription";
      toast({ title: "Erreur d'inscription", description: message, variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </Link>
          
          <h1 className="text-3xl font-bold text-white mb-2">Inscription</h1>
          <p className="text-white/80">Créez votre compte EduStage</p>
        </div>

        <Card className="p-8 bg-white/95 backdrop-blur-sm border-0 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="role">Type de compte</Label>
              <select
                id="role"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                className="w-full mt-2 px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="student">Étudiant</option>
                <option value="professor">Professeur</option>
                <option value="gerant_entreprise">Gérant d'entreprise</option>
              </select>
            </div>

            <div>
              <Label htmlFor="username">Nom d'utilisateur</Label>
              <Input
                id="username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="ex: saratou_l1"
                required
                className="mt-2"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">Prénom</Label>
                <div className="relative mt-2">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="Sara"
                    required
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="lastName">Nom</Label>
                <div className="relative mt-2">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Sall"
                    required
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="sara.sall@email.com"
                  required
                  className="pl-10"
                />
              </div>
            </div>

            {formData.role === "student" && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="studentId">ID Étudiant</Label>
                  <Input
                    id="studentId"
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    placeholder="Matricule / Numéro d'étudiant"
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="fieldOfStudy">Filière</Label>
                  <Input
                    id="fieldOfStudy"
                    value={formData.fieldOfStudy}
                    onChange={(e) => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                    placeholder="Ex: Informatique, Gestion, ..."
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="level">Niveau d'étude</Label>
                  <Input
                    id="level"
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    placeholder="Ex: L3, M1, M2, ..."
                    required
                    className="mt-2"
                  />
                </div>
              </div>
            )}

            {(formData.role === "professor" || formData.role === "gerant_entreprise") && (
              <div>
                <Label htmlFor="organization">
                  {formData.role === "professor" ? "Établissement" : "Entreprise"}
                </Label>
                <Input
                  id="organization"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder={formData.role === "professor" ? "Université Cheikh Anta Diop" : "Nom de l'entreprise"}
                  required
                  className="mt-2"
                />
              </div>
            )}

            <div>
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  required
                  className="pl-10 pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                  required
                  className="pl-10 pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
              />
              <Label htmlFor="terms" className="text-sm leading-none">
                J'accepte les{" "}
                <Link to="/terms" className="text-primary hover:underline">
                  conditions d'utilisation
                </Link>{" "}
                et la{" "}
                <Link to="/privacy" className="text-primary hover:underline">
                  politique de confidentialité
                </Link>
              </Label>
            </div>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">Déjà un compte ? </span>
              <Link
                to="/login"
                className="text-primary hover:underline font-medium"
              >
                Se connecter
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-primary hover:opacity-90 text-white font-semibold py-3"
              size="lg"
            >
              Créer mon compte
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Register;