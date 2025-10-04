from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import Report, LogbookEntry
from .serializers import ReportSerializer, LogbookEntrySerializer


class ReportListView(generics.ListCreateAPIView):
    """
    Vue pour lister et créer des rapports
    """
    serializer_class = ReportSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Report.objects.filter(student=self.request.user)


class ReportDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    Vue pour consulter, modifier et supprimer un rapport
    """
    serializer_class = ReportSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Report.objects.filter(student=self.request.user)


class ReportCreateView(generics.CreateAPIView):
    """
    Vue pour créer un nouveau rapport
    """
    serializer_class = ReportSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(student=self.request.user)


class ReportUpdateView(generics.UpdateAPIView):
    """
    Vue pour modifier un rapport
    """
    serializer_class = ReportSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Report.objects.filter(student=self.request.user)


class ReportSubmitView(generics.UpdateAPIView):
    """
    Vue pour soumettre un rapport
    """
    serializer_class = ReportSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Report.objects.filter(student=self.request.user)
    
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.status = 'submitted'
        instance.save()
        return Response({'message': 'Rapport soumis avec succès'})


class LogbookEntryListView(generics.ListCreateAPIView):
    """
    Vue pour lister et créer des entrées du journal de bord
    """
    serializer_class = LogbookEntrySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return LogbookEntry.objects.filter(student=self.request.user)


class LogbookEntryDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    Vue pour consulter, modifier et supprimer une entrée du journal de bord
    """
    serializer_class = LogbookEntrySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return LogbookEntry.objects.filter(student=self.request.user)


class LogbookEntryCreateView(generics.CreateAPIView):
    """
    Vue pour créer une nouvelle entrée du journal de bord
    """
    serializer_class = LogbookEntrySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(student=self.request.user)


class LogbookEntryUpdateView(generics.UpdateAPIView):
    """
    Vue pour modifier une entrée du journal de bord
    """
    serializer_class = LogbookEntrySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return LogbookEntry.objects.filter(student=self.request.user)
