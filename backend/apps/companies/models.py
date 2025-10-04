from django.db import models
from django.conf import settings


class CompanyProfile(models.Model):
    """
    Profil étendu pour les entreprises
    """
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='company_profile'
    )
    
    company_name = models.CharField(
        max_length=200,
        help_text="Nom de l'entreprise"
    )
    
    company_type = models.CharField(
        max_length=100,
        help_text="Type d'entreprise (Startup, PME, Grande entreprise, etc.)"
    )
    
    industry = models.CharField(
        max_length=100,
        help_text="Secteur d'activité"
    )
    
    size = models.CharField(
        max_length=50,
        help_text="Taille de l'entreprise (nombre d'employés)"
    )
    
    website = models.URLField(
        blank=True,
        help_text="Site web de l'entreprise"
    )
    
    address = models.TextField(
        help_text="Adresse de l'entreprise"
    )
    
    city = models.CharField(
        max_length=100,
        help_text="Ville"
    )
    
    country = models.CharField(
        max_length=100,
        help_text="Pays"
    )
    
    description = models.TextField(
        help_text="Description de l'entreprise"
    )
    
    logo = models.ImageField(
        upload_to='company_logos/',
        blank=True,
        null=True,
        help_text="Logo de l'entreprise"
    )
    
    is_verified = models.BooleanField(
        default=False,
        help_text="Entreprise vérifiée"
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Profil Entreprise"
        verbose_name_plural = "Profils Entreprises"
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.company_name} - {self.user.get_full_name()}"
