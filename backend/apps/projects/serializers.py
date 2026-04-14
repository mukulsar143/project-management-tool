from rest_framework import serializers

from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    task_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Project
        fields = ("id", "title", "description", "status", "task_count", "created_at", "updated_at")
        read_only_fields = ("id", "task_count", "created_at", "updated_at")

    def validate_title(self, value):
        if not value.strip():
            raise serializers.ValidationError("Project title cannot be blank.")
        return value.strip()
