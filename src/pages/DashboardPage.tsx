import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Dashboard } from "@/components/Dashboard";

const DashboardPage = () => {
  const { role } = useParams<{ role: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    // Vérification que le rôle est valide
    if (!role || !["student", "professor", "gerant_entreprise"].includes(role)) {
      navigate("/login");
      return;
    }
  }, [role, navigate]);

  if (!role || !["student", "professor", "gerant_entreprise"].includes(role)) {
    return null;
  }

  return <Dashboard userRole={role as "student" | "professor" | "gerant_entreprise"} />;
};

export default DashboardPage;