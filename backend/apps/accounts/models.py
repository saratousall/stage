from django.contrib.auth.models import AbstractUser
from django.db import models
from django.core.validators import RegexValidator


class User(AbstractUser):
    """
    Modèle utilisateur personnalisé avec support des rôles
    """
    ROLE_CHOICES = [
        ('student', 'Étudiant'),
        ('professor', 'Professeur'),
        ('gerant_entreprise', 'Gérant d\'entreprise'),
    ]
    
    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default='student',
        help_text="Rôle de l'utilisateur dans le système"
    )
    
    phone_regex = RegexValidator(
        regex=r'^\+?1?\d{9,15}$',
        message="Le numéro de téléphone doit être au format: '+999999999'. Jusqu'à 15 chiffres autorisés."
    )
    phone_number = models.CharField(
        validators=[phone_regex],
        max_length=17,
        blank=True,
        null=True,
        help_text="Numéro de téléphone"
    )
    
    profile_picture = models.ImageField(
        upload_to='profile_pictures/',
        blank=True,
        null=True,
        help_text="Photo de profil"
    )
    
    is_verified = models.BooleanField(
        default=False,
        help_text="Indique si le compte est vérifié"
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Utilisateur"
        verbose_name_plural = "Utilisateur"
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.get_full_name()} ({self.get_role_display()})"
    
    def get_full_name(self):
        """Retourne le nom complet de l'utilisateur"""
        if self.first_name and self.last_name:
            return f"{self.first_name} {self.last_name}"
        return self.username
    
    def get_role_display(self):
        """Retourne l'affichage du rôle"""
        return dict(self.ROLE_CHOICES).get(self.role, self.role)
    
    @property
    def is_student(self):
        return self.role == 'student'
    
    @property
    def is_professor(self):
        return self.role == 'professor'
    
    @property
    def is_company(self):
        return self.role == 'gerant_entreprise'
    
    @property
    def is_gerant_entreprise(self):
        return self.role == 'gerant_entreprise'
