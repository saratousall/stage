from django.db import models
from django.conf import settings


class StudentProfile(models.Model):
    """
    Profil étendu pour les étudiants
    """
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='student_profile'
    )
    
    student_id = models.CharField(
        max_length=20,
        unique=True,
        help_text="Numéro d'étudiant"
    )
    
    level = models.CharField(
        max_length=50,
        help_text="Niveau d'études (L1, L2, L3, M1, M2, etc.)"
    )
    
    field_of_study = models.CharField(
        max_length=100,
        help_text="Domaine d'études"
    )
    
    university = models.CharField(
        max_length=100,
        help_text="Université ou école"
    )
    
    graduation_year = models.IntegerField(
        null=True,
        blank=True,
        help_text="Année de graduation prévue"
    )
    
    cv_file = models.FileField(
        upload_to='student_cvs/',
        blank=True,
        null=True,
        help_text="CV de l'étudiant"
    )
    
    cover_letter = models.TextField(
        blank=True,
        help_text="Lettre de motivation"
    )
    
    skills = models.TextField(
        blank=True,
        help_text="Compétences (séparées par des virgules)"
    )
    
    interests = models.TextField(
        blank=True,
        help_text="Centres d'intérêt"
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Profil Étudiant"
        verbose_name_plural = "Profils Étudiants"
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.get_full_name()} - {self.student_id}"
