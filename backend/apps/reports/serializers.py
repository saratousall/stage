from rest_framework import serializers
from .models import Report, LogbookEntry


class ReportSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour les rapports
    """
    student_name = serializers.CharField(source='student.get_full_name', read_only=True)
    mission_title = serializers.CharField(source='mission.title', read_only=True)
    professor_name = serializers.CharField(source='professor.get_full_name', read_only=True)
    
    class Meta:
        model = Report
        fields = [
            'id', 'title', 'content', 'report_type', 'status',
            'student', 'student_name', 'mission', 'mission_title',
            'professor', 'professor_name', 'period_start', 'period_end',
            'submitted_at', 'reviewed_at', 'attachments',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class LogbookEntrySerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour les entrées du journal de bord
    """
    student_name = serializers.CharField(source='student.get_full_name', read_only=True)
    mission_title = serializers.CharField(source='mission.title', read_only=True)
    
    class Meta:
        model = LogbookEntry
        fields = [
            'id', 'student', 'student_name', 'mission', 'mission_title',
            'date', 'title', 'description', 'hours_worked', 'skills_developed',
            'challenges', 'next_steps', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
