from django.contrib import admin
from .models import Report, LogbookEntry


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = ['title', 'student', 'mission', 'report_type', 'status', 'submitted_at']
    list_filter = ['report_type', 'status', 'submitted_at']
    search_fields = ['title', 'student__username', 'mission__title']
    ordering = ['-created_at']


@admin.register(LogbookEntry)
class LogbookEntryAdmin(admin.ModelAdmin):
    list_display = ['title', 'student', 'mission', 'date', 'hours_worked']
    list_filter = ['date', 'hours_worked']
    search_fields = ['title', 'student__username', 'mission__title']
    ordering = ['-date']
