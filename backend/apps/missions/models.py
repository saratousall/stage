from django.db import models
from django.conf import settings


class Mission(models.Model):
    """
    Modèle pour les missions de stage
    """
    STATUS_CHOICES = [
        ('draft', 'Brouillon'),
        ('published', 'Publiée'),
        ('closed', 'Fermée'),
        ('completed', 'Terminée'),
    ]
    
    title = models.CharField(max_length=200, help_text="Titre de la mission")
    description = models.TextField(help_text="Description détaillée de la mission")
    requirements = models.TextField(help_text="Exigences et compétences requises")
    duration = models.IntegerField(help_text="Durée en semaines")
    start_date = models.DateField(help_text="Date de début")
    end_date = models.DateField(help_text="Date de fin")
    location = models.CharField(max_length=200, help_text="Lieu de la mission")
    is_remote = models.BooleanField(default=False, help_text="Mission à distance")
    salary = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True, help_text="Salaire proposé")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    
    # Relations
    company = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='missions',
        limit_choices_to={'role': 'gerant_entreprise'}
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Mission"
        verbose_name_plural = "Missions"
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} - {self.company.get_full_name()}"


class Application(models.Model):
    """
    Modèle pour les candidatures aux missions
    """
    STATUS_CHOICES = [
        ('pending', 'En attente'),
        ('accepted', 'Acceptée'),
        ('rejected', 'Rejetée'),
        ('withdrawn', 'Retirée'),
    ]
    
    mission = models.ForeignKey(Mission, on_delete=models.CASCADE, related_name='applications')
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='applications',
        limit_choices_to={'role': 'student'}
    )
    cover_letter = models.TextField(help_text="Lettre de motivation")
    cv_file = models.FileField(upload_to='application_cvs/', help_text="CV du candidat")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    applied_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name = "Candidature"
        verbose_name_plural = "Candidatures"
        unique_together = ['mission', 'student']
        ordering = ['-applied_at']
    
    def __str__(self):
        return f"{self.student.get_full_name()} - {self.mission.title}"
