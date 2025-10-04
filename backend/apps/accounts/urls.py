from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    # Authentification
    path('login/', views.CustomTokenObtainPairView.as_view(), name='login'),
    path('register/', views.UserRegistrationView.as_view(), name='register'),
    path('logout/', views.logout_view, name='logout'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Profil utilisateur
    path('profile/', views.UserProfileView.as_view(), name='user_profile'),
    path('profile/update/', views.UserProfileUpdateView.as_view(), name='user_profile_update'),
    path('change-password/', views.ChangePasswordView.as_view(), name='change_password'),
    
    # Données du tableau de bord
    path('dashboard/', views.user_dashboard_data, name='user_dashboard'),
    
    # Utilitaires
    path('roles/', views.user_roles, name='user_roles'),
]
