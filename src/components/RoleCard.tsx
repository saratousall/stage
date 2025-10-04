import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface RoleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  onSelect: () => void;
}

export const RoleCard = ({ title, description, icon: Icon, features, onSelect }: RoleCardProps) => {
  return (
    <Card className="p-8 hover:shadow-strong transition-all duration-500 bg-gradient-card border-0 group hover:-translate-y-2 cursor-pointer">
      <div className="text-center">
        <div className="mx-auto w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-medium">
          <Icon className="w-10 h-10 text-white" />
        </div>
        
        <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground mb-8 text-lg leading-relaxed">{description}</p>
        
        <div className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-gradient-primary rounded-full mr-4 shadow-soft"></div>
              {feature}
            </div>
          ))}
        </div>
        
        <Button 
          onClick={onSelect}
          variant="premium"
          size="lg"
          className="w-full px-8 py-4 text-lg font-semibold hover:scale-105 shadow-medium"
        >
          Commencer
        </Button>
      </div>
    </Card>
  );
};