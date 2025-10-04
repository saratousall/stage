from django.urls import path
from . import views

urlpatterns = [
    # URLs pour les rapports
    path('', views.ReportListView.as_view(), name='report_list'),
    path('<int:pk>/', views.ReportDetailView.as_view(), name='report_detail'),
    path('create/', views.ReportCreateView.as_view(), name='report_create'),
    path('<int:pk>/update/', views.ReportUpdateView.as_view(), name='report_update'),
    path('<int:pk>/submit/', views.ReportSubmitView.as_view(), name='report_submit'),
    
    # URLs pour le journal de bord
    path('logbook/', views.LogbookEntryListView.as_view(), name='logbook_list'),
    path('logbook/<int:pk>/', views.LogbookEntryDetailView.as_view(), name='logbook_detail'),
    path('logbook/create/', views.LogbookEntryCreateView.as_view(), name='logbook_create'),
    path('logbook/<int:pk>/update/', views.LogbookEntryUpdateView.as_view(), name='logbook_update'),
]
