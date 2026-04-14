from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from apps.projects.models import Project

User = get_user_model()


class TaskTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(email="owner@example.com", password="StrongPass123!")
        self.other_user = User.objects.create_user(email="other@example.com", password="StrongPass123!")
        self.project = Project.objects.create(owner=self.user, title="Owned Project")
        self.other_project = Project.objects.create(owner=self.other_user, title="Other Project")
        self.client.force_authenticate(self.user)

    def test_user_can_create_task_for_own_project(self):
        response = self.client.post(
            reverse("task-list"),
            {"project": self.project.id, "title": "Write tests", "status": "todo"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_user_cannot_create_task_for_other_project(self):
        response = self.client.post(
            reverse("task-list"),
            {"project": self.other_project.id, "title": "Nope", "status": "todo"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
