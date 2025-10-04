from django.contrib import admin
from .models import CompanyProfile


@admin.register(CompanyProfile)
class CompanyProfileAdmin(admin.ModelAdmin):
    list_display = ['company_name', 'user', 'company_type', 'industry', 'is_verified']
    list_filter = ['company_type', 'industry', 'is_verified']
    search_fields = ['company_name', 'user__username', 'user__email']
    ordering = ['-created_at']
