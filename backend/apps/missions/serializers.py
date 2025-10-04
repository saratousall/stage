from rest_framework import serializers
from .models import Mission, Application


class MissionSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour les missions
    """
    company_name = serializers.CharField(source='company.get_full_name', read_only=True)
    
    class Meta:
        model = Mission
        fields = [
            'id', 'title', 'description', 'requirements', 'duration',
            'start_date', 'end_date', 'location', 'is_remote', 'salary',
            'status', 'company', 'company_name', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class ApplicationSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour les candidatures
    """
    student_name = serializers.CharField(source='student.get_full_name', read_only=True)
    mission_title = serializers.CharField(source='mission.title', read_only=True)
    
    class Meta:
        model = Application
        fields = [
            'id', 'mission', 'student', 'student_name', 'mission_title',
            'cover_letter', 'cv_file', 'status', 'applied_at'
        ]
        read_only_fields = ['id', 'applied_at']
