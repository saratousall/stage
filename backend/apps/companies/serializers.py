from rest_framework import serializers
from .models import CompanyProfile


class CompanyProfileSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour le profil entreprise
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = CompanyProfile
        fields = [
            'id', 'user', 'company_name', 'company_type', 'industry',
            'size', 'website', 'address', 'city', 'country',
            'description', 'logo', 'is_verified', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
