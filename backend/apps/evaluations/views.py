from rest_framework import generics, permissions
from .models import Evaluation
from .serializers import EvaluationSerializer


class EvaluationListView(generics.ListCreateAPIView):
    """
    Vue pour lister et créer des évaluations
    """
    serializer_class = EvaluationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Evaluation.objects.all()


class EvaluationDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    Vue pour consulter, modifier et supprimer une évaluation
    """
    serializer_class = EvaluationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Evaluation.objects.all()


class EvaluationCreateView(generics.CreateAPIView):
    """
    Vue pour créer une nouvelle évaluation
    """
    serializer_class = EvaluationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(professor=self.request.user)


class EvaluationUpdateView(generics.UpdateAPIView):
    """
    Vue pour modifier une évaluation
    """
    serializer_class = EvaluationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Evaluation.objects.filter(professor=self.request.user)
