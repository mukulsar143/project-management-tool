from rest_framework import serializers

from apps.projects.models import Project
from .models import Task


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ("id", "project", "title", "description", "status", "due_date", "created_at", "updated_at")
        read_only_fields = ("id", "created_at", "updated_at")

    def validate_title(self, value):
        if not value.strip():
            raise serializers.ValidationError("Task title cannot be blank.")
        return value.strip()

    def validate_project(self, project):
        request = self.context.get("request")
        if not request or not request.user.is_authenticated:
            raise serializers.ValidationError("Authentication is required.")
        if project.owner_id != request.user.id:
            raise serializers.ValidationError("Selected project does not exist.")
        return project

    def get_fields(self):
        fields = super().get_fields()
        request = self.context.get("request")
        if request and request.user.is_authenticated:
            fields["project"].queryset = Project.objects.filter(owner=request.user)
        else:
            fields["project"].queryset = Project.objects.none()
        return fields
