from django.db import models
from django.conf import settings


class Report(models.Model):
    """
    Modèle pour les rapports de stage
    """
    REPORT_TYPE_CHOICES = [
        ('weekly', 'Rapport hebdomadaire'),
        ('monthly', 'Rapport mensuel'),
        ('final', 'Rapport final'),
    ]
    
    STATUS_CHOICES = [
        ('draft', 'Brouillon'),
        ('submitted', 'Soumis'),
        ('approved', 'Approuvé'),
        ('rejected', 'Rejeté'),
    ]
    
    title = models.CharField(max_length=200, help_text="Titre du rapport")
    content = models.TextField(help_text="Contenu du rapport")
    report_type = models.CharField(max_length=20, choices=REPORT_TYPE_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    
    # Relations
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='reports',
        limit_choices_to={'role': 'student'}
    )
    mission = models.ForeignKey('missions.Mission', on_delete=models.CASCADE, related_name='reports')
    professor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='reports_reviewed',
        limit_choices_to={'role': 'professor'},
        null=True,
        blank=True
    )
    
    # Dates
    period_start = models.DateField(help_text="Début de la période couverte")
    period_end = models.DateField(help_text="Fin de la période couverte")
    submitted_at = models.DateTimeField(null=True, blank=True, help_text="Date de soumission")
    reviewed_at = models.DateTimeField(null=True, blank=True, help_text="Date de révision")
    
    # Fichiers joints
    attachments = models.FileField(upload_to='report_attachments/', blank=True, null=True, help_text="Pièces jointes")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Rapport"
        verbose_name_plural = "Rapports"
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} - {self.student.get_full_name()}"


class LogbookEntry(models.Model):
    """
    Modèle pour les entrées du journal de bord
    """
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='logbook_entries',
        limit_choices_to={'role': 'student'}
    )
    mission = models.ForeignKey('missions.Mission', on_delete=models.CASCADE, related_name='logbook_entries')
    
    date = models.DateField(help_text="Date de l'entrée")
    title = models.CharField(max_length=200, help_text="Titre de l'activité")
    description = models.TextField(help_text="Description de l'activité")
    hours_worked = models.DecimalField(max_digits=4, decimal_places=2, help_text="Heures travaillées")
    skills_developed = models.TextField(blank=True, help_text="Compétences développées")
    challenges = models.TextField(blank=True, help_text="Défis rencontrés")
    next_steps = models.TextField(blank=True, help_text="Prochaines étapes")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Entrée Journal de Bord"
        verbose_name_plural = "Entrées Journal de Bord"
        ordering = ['-date', '-created_at']
    
    def __str__(self):
        return f"{self.title} - {self.student.get_full_name()} ({self.date})"
