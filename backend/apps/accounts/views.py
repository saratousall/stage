from rest_framework import status, generics, permissions
from rest_framework.authentication import SessionAuthentication
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth import login
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt

from .models import User
from .serializers import (
    UserRegistrationSerializer,
    UserLoginSerializer,
    UserProfileSerializer,
    UserUpdateSerializer,
    ChangePasswordSerializer
)


class CustomTokenObtainPairView(TokenObtainPairView):
    """
    Vue personnalisée pour l'obtention des tokens JWT
    """
    permission_classes = [permissions.AllowAny]
    authentication_classes = []  # Pas d'authentification requise pour le login
    
    def post(self, request, *args, **kwargs):
        serializer = UserLoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data['user']
            refresh = RefreshToken.for_user(user)
            
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserProfileSerializer(user).data
            }, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserRegistrationView(APIView):
    """
    Vue pour l'inscription des utilisateurs
    """
    permission_classes = [permissions.AllowAny]
    authentication_classes = []  # Pas d'authentification requise pour l'inscription
    
    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            
            return Response({
                'message': 'Inscription réussie',
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserProfileSerializer(user).data
            }, status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserProfileView(generics.RetrieveUpdateAPIView):
    """
    Vue pour consulter et modifier le profil utilisateur
    """
    serializer_class = UserProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        return self.request.user


class UserProfileUpdateView(generics.UpdateAPIView):
    """
    Vue pour mettre à jour le profil utilisateur
    """
    serializer_class = UserUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        return self.request.user


class ChangePasswordView(APIView):
    """
    Vue pour changer le mot de passe
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            user = request.user
            user.set_password(serializer.validated_data['new_password'])
            user.save()
            
            return Response({
                'message': 'Mot de passe modifié avec succès'
            }, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def user_dashboard_data(request):
    """
    Vue pour récupérer les données du tableau de bord selon le rôle
    """
    user = request.user
    
    # Données communes
    dashboard_data = {
        'user': UserProfileSerializer(user).data,
        'role': user.role,
        'role_display': user.get_role_display(),
    }
    
    # Données spécifiques au rôle
    if user.is_student:
        dashboard_data.update({
            'stats': {
                'missions_applied': 0,  # À implémenter avec les modèles missions
                'missions_accepted': 0,
                'reports_submitted': 0,
                'evaluations_pending': 0,
            },
            'recent_activity': [],
            'notifications': []
        })
    
    elif user.is_professor:
        dashboard_data.update({
            'stats': {
                'students_supervised': 0,  # À implémenter avec les modèles
                'missions_created': 0,
                'evaluations_pending': 0,
                'reports_reviewed': 0,
            },
            'recent_activity': [],
            'notifications': []
        })
    
    elif user.is_company:
        dashboard_data.update({
            'stats': {
                'offers_created': 0,  # À implémenter avec les modèles
                'applications_received': 0,
                'missions_active': 0,
                'students_hired': 0,
            },
            'recent_activity': [],
            'notifications': []
        })
    
    return Response(dashboard_data, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def logout_view(request):
    """
    Vue pour la déconnexion (blacklist du refresh token)
    """
    try:
        refresh_token = request.data["refresh"]
        token = RefreshToken(refresh_token)
        token.blacklist()
        
        return Response({
            'message': 'Déconnexion réussie'
        }, status=status.HTTP_200_OK)
    
    except Exception as e:
        return Response({
            'error': 'Token invalide'
        }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def user_roles(request):
    """
    Vue pour récupérer la liste des rôles disponibles
    """
    roles = [
        {'value': 'student', 'label': 'Étudiant'},
        {'value': 'professor', 'label': 'Professeur'},
        {'value': 'gerant_entreprise', 'label': 'Gérant d\'entreprise'},
    ]
    
    return Response(roles, status=status.HTTP_200_OK)
