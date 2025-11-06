from django.urls import path
from . import views

urlpatterns = [
    # URLs pour les étudiants
    path('profile/', views.StudentProfileView.as_view(), name='student_profile'),
    path('applications/', views.StudentApplicationsView.as_view(), name='student_applications'),
    path('missions/', views.StudentMissionsView.as_view(), name='student_missions'),
    path('evaluations/', views.StudentEvaluationsView.as_view(), name='student_evaluations'),
]
