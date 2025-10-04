from django.db import models
from django.conf import settings


class Evaluation(models.Model):
    """
    Modèle pour les évaluations de stage
    """
    EVALUATION_TYPE_CHOICES = [
        ('midterm', 'Évaluation à mi-parcours'),
        ('final', 'Évaluation finale'),
    ]
    
    mission = models.ForeignKey('missions.Mission', on_delete=models.CASCADE, related_name='evaluations')
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='evaluations_received',
        limit_choices_to={'role': 'student'}
    )
    professor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='evaluations_given',
        limit_choices_to={'role': 'professor'}
    )
    evaluation_type = models.CharField(max_length=20, choices=EVALUATION_TYPE_CHOICES)
    
    # Notes sur différentes compétences
    technical_skills = models.IntegerField(help_text="Compétences techniques (1-5)")
    communication_skills = models.IntegerField(help_text="Compétences de communication (1-5)")
    teamwork = models.IntegerField(help_text="Travail en équipe (1-5)")
    initiative = models.IntegerField(help_text="Initiative (1-5)")
    punctuality = models.IntegerField(help_text="Ponctualité (1-5)")
    
    overall_rating = models.IntegerField(help_text="Note globale (1-5)")
    comments = models.TextField(help_text="Commentaires")
    recommendations = models.TextField(blank=True, help_text="Recommandations")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Évaluation"
        verbose_name_plural = "Évaluations"
        unique_together = ['mission', 'student', 'professor', 'evaluation_type']
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Évaluation {self.get_evaluation_type_display()} - {self.student.get_full_name()}"
