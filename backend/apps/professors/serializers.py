from rest_framework import serializers
from .models import ProfessorProfile


class ProfessorProfileSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour le profil professeur
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = ProfessorProfile
        fields = [
            'id', 'user', 'employee_id', 'department', 'title',
            'specialization', 'university', 'office_location',
            'office_hours', 'bio', 'research_interests',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
