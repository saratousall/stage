import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { apiPost } from "@/lib/apiClient";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "student" as "student" | "professor" | "gerant_entreprise",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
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
      }>("/auth/login/", {
        username: formData.username,
        password: formData.password,
      });

      // Stocker le token dans localStorage
      localStorage.setItem("access", response.access);
      localStorage.setItem("refresh", response.refresh);
      
      // Stocker les infos utilisateur si nécessaire
      if (response.user) {
        localStorage.setItem("user", JSON.stringify(response.user));
      }

      toast({
        title: "Connexion réussie",
        description: `Bienvenue ${response.user?.first_name || response.user?.username} !`,
      });

      // Redirection vers le dashboard selon le rôle
      const userRole = response.user?.role || "student";
      navigate(`/dashboard/${userRole}`);
    } catch (err: any) {
      const message =
        typeof err?.message === "string"
          ? err.message
          : "Erreur lors de la connexion. Vérifiez vos identifiants.";
      toast({
        title: "Erreur de connexion",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </Link>
          
          <h1 className="text-3xl font-bold text-white mb-2">Connexion</h1>
          <p className="text-white/80">Accédez à votre espace EduStage</p>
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
                disabled={isLoading}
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
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="votre_nom_utilisateur"
                required
                className="mt-2"
                disabled={isLoading}
              />
            </div>

            <div>
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative mt-2">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  required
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

            <div className="flex items-center justify-between text-sm">
              <Link
                to="/register"
                className="text-primary hover:underline"
              >
                Pas de compte ? S'inscrire
              </Link>
              <Link
                to="/forgot-password"
                className="text-muted-foreground hover:text-primary hover:underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-primary hover:opacity-90 text-white font-semibold py-3"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? "Connexion..." : "Se connecter"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Login;