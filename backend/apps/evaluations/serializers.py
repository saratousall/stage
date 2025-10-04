from rest_framework import serializers
from .models import Evaluation


class EvaluationSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour les évaluations
    """
    student_name = serializers.CharField(source='student.get_full_name', read_only=True)
    professor_name = serializers.CharField(source='professor.get_full_name', read_only=True)
    mission_title = serializers.CharField(source='mission.title', read_only=True)
    
    class Meta:
        model = Evaluation
        fields = [
            'id', 'mission', 'student', 'student_name', 'professor', 'professor_name',
            'mission_title', 'evaluation_type', 'technical_skills', 'communication_skills',
            'teamwork', 'initiative', 'punctuality', 'overall_rating', 'comments',
            'recommendations', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
