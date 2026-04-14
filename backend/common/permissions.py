from rest_framework.permissions import BasePermission


class IsProjectOwner(BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.owner_id == request.user.id


class IsTaskProjectOwner(BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.project.owner_id == request.user.id
