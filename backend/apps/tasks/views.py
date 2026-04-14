from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Task
from .serializers import TaskSerializer


class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ["project", "status"]
    ordering_fields = ["due_date", "created_at", "updated_at", "title"]
    ordering = ["due_date", "-created_at"]

    def get_queryset(self):
        return Task.objects.filter(project__owner=self.request.user).select_related("project")
