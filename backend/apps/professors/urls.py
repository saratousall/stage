from django.urls import path
from . import views

urlpatterns = [
    # URLs pour les professeurs
    path('profile/', views.ProfessorProfileView.as_view(), name='professor_profile'),
    path('students/', views.ProfessorStudentsView.as_view(), name='professor_students'),
    path('missions/', views.ProfessorMissionsView.as_view(), name='professor_missions'),
]
