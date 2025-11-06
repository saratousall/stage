from rest_framework import serializers
from .models import StudentProfile


class StudentProfileSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour le profil étudiant
    """
    user_id = serializers.IntegerField(source='user.id', read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)
    first_name = serializers.CharField(source='user.first_name', read_only=True)
    last_name = serializers.CharField(source='user.last_name', read_only=True)
    full_name = serializers.CharField(source='user.get_full_name', read_only=True)
    phone_number = serializers.CharField(source='user.phone_number', read_only=True)
    profile_picture = serializers.ImageField(source='user.profile_picture', read_only=True)
    
    class Meta:
        model = StudentProfile
        fields = [
            'id', 'user_id', 'username', 'email', 'first_name', 'last_name',
            'full_name', 'phone_number', 'profile_picture', 'student_id',
            'level', 'field_of_study', 'university', 'graduation_year',
            'cv_file', 'cover_letter', 'skills', 'interests',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user_id', 'username', 'email', 'first_name',
                          'last_name', 'full_name', 'phone_number', 'profile_picture',
                          'created_at', 'updated_at']
