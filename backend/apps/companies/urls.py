from django.urls import path
from . import views

urlpatterns = [
    # URLs pour les entreprises
    path('profile/', views.CompanyProfileView.as_view(), name='company_profile'),
    path('offers/', views.CompanyOffersView.as_view(), name='company_offers'),
    path('applications/', views.CompanyApplicationsView.as_view(), name='company_applications'),
]
