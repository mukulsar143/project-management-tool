from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Project

User = get_user_model()


class ProjectTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(email="owner@example.com", password="StrongPass123!")
        self.other_user = User.objects.create_user(email="other@example.com", password="StrongPass123!")
        self.client.force_authenticate(self.user)

    def test_user_can_crud_own_projects(self):
        response = self.client.post(reverse("project-list"), {"title": "Launch", "status": "active"}, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        project_id = response.data["id"]
        detail_url = reverse("project-detail", args=[project_id])

        patch_response = self.client.patch(detail_url, {"status": "completed"}, format="json")
        self.assertEqual(patch_response.status_code, status.HTTP_200_OK)
        self.assertEqual(patch_response.data["status"], "completed")

        delete_response = self.client.delete(detail_url)
        self.assertEqual(delete_response.status_code, status.HTTP_204_NO_CONTENT)

    def test_user_cannot_see_other_users_project(self):
        project = Project.objects.create(owner=self.other_user, title="Private")
        response = self.client.get(reverse("project-detail", args=[project.id]))
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
