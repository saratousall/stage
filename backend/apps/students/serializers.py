from rest_framework import serializers
from .models import StudentProfile


class StudentProfileSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour le profil étudiant
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = StudentProfile
        fields = [
            'id', 'user', 'student_id', 'level', 'field_of_study',
            'university', 'graduation_year', 'cv_file', 'cover_letter',
            'skills', 'interests', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
