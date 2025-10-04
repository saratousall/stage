from django.contrib import admin
from .models import ProfessorProfile


@admin.register(ProfessorProfile)
class ProfessorProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'employee_id', 'title', 'department', 'university']
    list_filter = ['title', 'department', 'university']
    search_fields = ['user__username', 'user__email', 'employee_id']
    ordering = ['-created_at']
