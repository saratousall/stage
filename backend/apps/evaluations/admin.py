from django.contrib import admin
from .models import Evaluation


@admin.register(Evaluation)
class EvaluationAdmin(admin.ModelAdmin):
    list_display = ['student', 'professor', 'mission', 'evaluation_type', 'overall_rating']
    list_filter = ['evaluation_type', 'overall_rating']
    search_fields = ['student__username', 'professor__username', 'mission__title']
    ordering = ['-created_at']
