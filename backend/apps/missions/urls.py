from django.urls import path
from . import views

urlpatterns = [
    # URLs pour les missions
    path('', views.MissionListView.as_view(), name='mission_list'),
    path('<int:pk>/', views.MissionDetailView.as_view(), name='mission_detail'),
    path('create/', views.MissionCreateView.as_view(), name='mission_create'),
    path('<int:pk>/update/', views.MissionUpdateView.as_view(), name='mission_update'),
    path('<int:pk>/apply/', views.ApplicationCreateView.as_view(), name='mission_apply'),
    path('applications/', views.ApplicationListView.as_view(), name='application_list'),
]
