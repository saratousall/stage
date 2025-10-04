from rest_framework import serializers
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from .models import User
from apps.students.models import StudentProfile


class UserRegistrationSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour l'inscription des utilisateurs
    """
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)
    # Champs spécifiques Étudiant (envoyés uniquement si role=student)
    student_id = serializers.CharField(write_only=True, required=False, allow_blank=False)
    field_of_study = serializers.CharField(write_only=True, required=False, allow_blank=False)
    level = serializers.CharField(write_only=True, required=False, allow_blank=False)
    
    class Meta:
        model = User
        fields = [
            'username', 'email', 'first_name', 'last_name', 
            'role', 'phone_number', 'password', 'password_confirm',
            'student_id', 'field_of_study', 'level'
        ]
        extra_kwargs = {
            'email': {'required': True},
            'first_name': {'required': True},
            'last_name': {'required': True},
        }
    
    def validate(self, attrs):
        """Validation des données d'inscription"""
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError({"password_confirm": "Les mots de passe ne correspondent pas."})
        
        # Validation du mot de passe
        try:
            validate_password(attrs['password'])
        except ValidationError as e:
            raise serializers.ValidationError({'password': e.messages})
        
        # Vérification de l'unicité de l'email
        if User.objects.filter(email=attrs['email']).exists():
            raise serializers.ValidationError({'email': 'Un utilisateur avec cet email existe déjà.'})
        
        # Vérification de l'unicité du nom d'utilisateur
        if User.objects.filter(username=attrs['username']).exists():
            raise serializers.ValidationError({'username': 'Ce nom d\'utilisateur est déjà pris.'})
        
        # Si rôle étudiant, vérifier la présence des champs obligatoires
        if attrs.get('role') == 'student':
            missing = []
            if not attrs.get('student_id'):
                missing.append('student_id')
            if not attrs.get('field_of_study'):
                missing.append('field_of_study')
            if not attrs.get('level'):
                missing.append('level')
            if missing:
                raise serializers.ValidationError({field: 'Ce champ est requis pour les étudiants.' for field in missing})
        
        return attrs
    
    def create(self, validated_data):
        """Création d'un nouvel utilisateur"""
        # Extraire champs non User
        password = validated_data.pop('password')
        validated_data.pop('password_confirm', None)
        student_id = validated_data.pop('student_id', None)
        field_of_study = validated_data.pop('field_of_study', None)
        level = validated_data.pop('level', None)

        user = User.objects.create_user(
            password=password,
            **validated_data
        )

        # Créer le profil étudiant si nécessaire
        if user.role == 'student':
            StudentProfile.objects.create(
                user=user,
                student_id=student_id or '',
                field_of_study=field_of_study or '',
                level=level or '',
                university=''
            )
        
        return user


class UserLoginSerializer(serializers.Serializer):
    """
    Sérialiseur pour la connexion des utilisateurs
    """
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)
    
    def validate(self, attrs):
        """Validation des données de connexion"""
        username = attrs.get('username')
        password = attrs.get('password')
        
        if username and password:
            user = authenticate(username=username, password=password)
            if not user:
                raise serializers.ValidationError('Identifiants invalides.')
            if not user.is_active:
                raise serializers.ValidationError('Ce compte est désactivé.')
            attrs['user'] = user
        else:
            raise serializers.ValidationError('Nom d\'utilisateur et mot de passe requis.')
        
        return attrs


class UserProfileSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour le profil utilisateur
    """
    full_name = serializers.SerializerMethodField()
    role_display = serializers.SerializerMethodField()
    
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name',
            'role', 'role_display', 'phone_number', 'profile_picture',
            'is_verified', 'date_joined', 'last_login', 'full_name'
        ]
        read_only_fields = ['id', 'date_joined', 'last_login', 'is_verified']
    
    def get_full_name(self, obj):
        return obj.get_full_name()
    
    def get_role_display(self, obj):
        return obj.get_role_display()


class UserUpdateSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour la mise à jour du profil utilisateur
    """
    class Meta:
        model = User
        fields = [
            'first_name', 'last_name', 'email', 'phone_number', 'profile_picture'
        ]
    
    def validate_email(self, value):
        """Validation de l'email lors de la mise à jour"""
        if self.instance and self.instance.email != value:
            if User.objects.filter(email=value).exists():
                raise serializers.ValidationError('Un utilisateur avec cet email existe déjà.')
        return value


class ChangePasswordSerializer(serializers.Serializer):
    """
    Sérialiseur pour le changement de mot de passe
    """
    old_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True, min_length=8)
    new_password_confirm = serializers.CharField(write_only=True)
    
    def validate(self, attrs):
        """Validation du changement de mot de passe"""
        if attrs['new_password'] != attrs['new_password_confirm']:
            raise serializers.ValidationError("Les nouveaux mots de passe ne correspondent pas.")
        
        # Validation du nouveau mot de passe
        try:
            validate_password(attrs['new_password'])
        except ValidationError as e:
            raise serializers.ValidationError({'new_password': e.messages})
        
        return attrs
    
    def validate_old_password(self, value):
        """Validation de l'ancien mot de passe"""
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError('L\'ancien mot de passe est incorrect.')
        return value
