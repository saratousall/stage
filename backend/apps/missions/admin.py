from django.contrib import admin
from .models import Mission, Application


@admin.register(Mission)
class MissionAdmin(admin.ModelAdmin):
    list_display = ['title', 'company', 'status', 'start_date', 'end_date']
    list_filter = ['status', 'is_remote', 'start_date']
    search_fields = ['title', 'company__username', 'description']
    ordering = ['-created_at']


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ['student', 'mission', 'status', 'applied_at']
    list_filter = ['status', 'applied_at']
    search_fields = ['student__username', 'mission__title']
    ordering = ['-applied_at']
