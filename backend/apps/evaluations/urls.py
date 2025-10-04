from django.urls import path
from . import views

urlpatterns = [
    # URLs pour les évaluations
    path('', views.EvaluationListView.as_view(), name='evaluation_list'),
    path('<int:pk>/', views.EvaluationDetailView.as_view(), name='evaluation_detail'),
    path('create/', views.EvaluationCreateView.as_view(), name='evaluation_create'),
    path('<int:pk>/update/', views.EvaluationUpdateView.as_view(), name='evaluation_update'),
]
