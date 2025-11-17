from rest_framework import permissions


class IsAuthenticatedOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        """
        Allow safe methods (GET, HEAD, OPTIONS) for everyone.
        Require authentication for unsafe methods (POST, PUT, PATCH, DELETE).
        """
        if request.method in permissions.SAFE_METHODS:
            return True

        return request.user and request.user.is_authenticated


class IsOwnerOrReadOnly(permissions.BasePermission):
    """
    Custom permission to allow only owners to edit/delete their objects.
    Non-owners can read (GET, HEAD, OPTIONS) but not modify.
    """

    def has_object_permission(self, request, view, obj):
        """
        Allow safe methods (GET, HEAD, OPTIONS) for everyone.
        Require authentication for unsafe methods (POST, PUT, PATCH, DELETE).
        """
        if request.method in permissions.SAFE_METHODS:
            return True

        if hasattr(obj, 'author'):
            return obj.author == request.user
        elif hasattr(obj, 'user'):
            return obj.user == request.user

        return False


class IsAuthenticatedForProfileActions(permissions.BasePermission):
    """
    Custom permission for UserProfile endpoints.
    - List and retrieve (GET) are public
    - The 'me' action requires authentication
    - Create, update, delete require authentication
    """

    def has_permission(self, request, view):
        """
        Allow GET for everyone, require auth for other methods.
        Special handling for 'me' action which always requires auth.
        """
        # The 'me' action always requires authentication
        if view.action == 'me':
            return request.user and request.user.is_authenticated

        if request.method in permissions.SAFE_METHODS:
            return True

        return request.user and request.user.is_authenticated

    def has_object_permission(self, request, view, obj):
        """
        Allow safe methods (GET, HEAD, OPTIONS) for everyone.
        Only allow user to modify their own profile.
        """
        if request.method in permissions.SAFE_METHODS:
            return True

        return obj.user == request.user
