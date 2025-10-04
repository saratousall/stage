from django.contrib import admin
from .models import StudentProfile


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'student_id', 'level', 'field_of_study', 'university']
    list_filter = ['level', 'field_of_study', 'university']
    search_fields = ['user__username', 'user__email', 'student_id']
    ordering = ['-created_at']
