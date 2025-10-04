from django.db import models
from django.conf import settings


class ProfessorProfile(models.Model):
    """
    Profil étendu pour les professeurs
    """
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='professor_profile'
    )
    
    employee_id = models.CharField(
        max_length=20,
        unique=True,
        help_text="Numéro d'employé"
    )
    
    department = models.CharField(
        max_length=100,
        help_text="Département"
    )
    
    title = models.CharField(
        max_length=100,
        help_text="Titre académique (Professeur, Maître de conférences, etc.)"
    )
    
    specialization = models.CharField(
        max_length=200,
        help_text="Spécialisation"
    )
    
    university = models.CharField(
        max_length=100,
        help_text="Université ou école"
    )
    
    office_location = models.CharField(
        max_length=100,
        blank=True,
        help_text="Localisation du bureau"
    )
    
    office_hours = models.CharField(
        max_length=200,
        blank=True,
        help_text="Heures de bureau"
    )
    
    bio = models.TextField(
        blank=True,
        help_text="Biographie"
    )
    
    research_interests = models.TextField(
        blank=True,
        help_text="Intérêts de recherche"
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Profil Professeur"
        verbose_name_plural = "Profils Professeurs"
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.get_full_name()} - {self.title}"
