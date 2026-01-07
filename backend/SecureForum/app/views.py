from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.exceptions import PermissionDenied
from django.shortcuts import get_object_or_404

from .models import Post, Comment, Like, UserProfile
from .serializers import (
    PostSerializer,
    PostListSerializer,
    CommentSerializer,
    LikeSerializer,
    UserProfileSerializer
)
from .permissions import (
    IsAuthenticatedOrReadOnly,
    IsOwnerOrReadOnly,
    IsAuthenticatedForProfileActions
)


class PostViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing posts.
    Provides CRUD operations and custom actions for likes and comments.
    Pinned posts appear first in the list.

    Permissions:
    - GET/HEAD/OPTIONS: Public (no authentication required)
    - POST/PUT/PATCH/DELETE: Authenticated users only
    - Update/Delete: Only post authors
    """
    queryset = Post.objects.select_related('author').prefetch_related(
        'comments__author', 'likes__user'
    ).all()
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]

    def get_serializer_class(self):
        """Use lightweight serializer for list view"""
        if self.action == 'list':
            return PostListSerializer
        return PostSerializer

    def perform_create(self, serializer):
        """Set the author to the current user when creating a post"""
        serializer.save(author=self.request.user)

    def perform_update(self, serializer):
        """Only allow authors to update their own posts"""
        if serializer.instance.author != self.request.user:
            raise PermissionDenied('You can only edit your own posts')
        serializer.save()

    def perform_destroy(self, instance):
        """Only allow authors to delete their own posts"""
        if instance.author != self.request.user:
            raise PermissionDenied('You can only delete your own posts')
        instance.delete()

    @action(detail=True, methods=['post'], url_path='like', permission_classes=[IsAuthenticated])
    def toggle_like(self, request, pk=None):
        """
        Toggle like on a post.
        POST /api/posts/{id}/like/
        """
        post = self.get_object()

        if post.is_locked:
            raise PermissionDenied('Cannot like a locked post')

        like, created = Like.objects.get_or_create(post=post, user=request.user)

        if not created:
            like.delete()
            liked = False
        else:
            liked = True

        return Response({
            'liked': liked,
            'like_count': post.likes.count()
        })

    @action(detail=True, methods=['get', 'post'], url_path='comments', permission_classes=[IsAuthenticatedOrReadOnly])
    def comments(self, request, pk=None):
        post = self.get_object()

        if request.method == 'GET':
            comments = post.comments.all()
            serializer = CommentSerializer(comments, many=True, context={'request': request})
            return Response(serializer.data, status=status.HTTP_200_OK)

        if post.is_locked:
            raise PermissionDenied('Cannot comment on a locked post')

        serializer = CommentSerializer(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        serializer.save(author=request.user, post=post)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class CommentViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing comments.
    Provides CRUD operations for comments.

    Permissions:
    - GET/HEAD/OPTIONS: Public (no authentication required)
    - POST/PUT/PATCH/DELETE: Authenticated users only
    - Update/Delete: Only comment authors
    """
    queryset = Comment.objects.select_related('author', 'post').all()
    serializer_class = CommentSerializer
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]

    def perform_create(self, serializer):
        """Set the author to the current user when creating a comment"""
        serializer.save(author=self.request.user)

    def perform_update(self, serializer):
        """Only allow authors to update their own comments"""
        if serializer.instance.author != self.request.user:
            raise PermissionDenied('You can only edit your own comments')
        serializer.save()

    def perform_destroy(self, instance):
        """Only allow authors to delete their own comments"""
        if instance.author != self.request.user:
            raise PermissionDenied('You can only delete your own comments')
        instance.delete()

    @action(detail=True, methods=['post'], url_path='like', permission_classes=[IsAuthenticated])
    def toggle_like(self, request, pk=None):
        """
        Toggle like on a comment.
        POST /api/comments/{id}/like/
        """
        comment = self.get_object()
        like, created = Like.objects.get_or_create(comment=comment, user=request.user)

        if not created:
            like.delete()
            liked = False
        else:
            liked = True

        return Response({
            'liked': liked,
            'like_count': comment.likes.count()
        })

# TODO: Stats
class UserProfileViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing user profiles.

    Permissions:
    - GET/HEAD/OPTIONS: Public (no authentication required)
    - POST/PUT/PATCH/DELETE: Authenticated users only
    - Update/Delete: Only profile owners
    - /me endpoint: Always requires authentication
    """
    queryset = UserProfile.objects.select_related('user').all()
    serializer_class = UserProfileSerializer
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticatedForProfileActions]

    def perform_create(self, serializer):
        """Prevent creating multiple profiles"""
        if UserProfile.objects.filter(user=self.request.user).exists():
            return Response(
                {'detail': 'Profile already exists.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        serializer.save(user=self.request.user)

    def perform_update(self, serializer):
        """Only allow users to update their own profile"""
        if serializer.instance.user != self.request.user:
            raise PermissionDenied('You can only edit your own profile')
        serializer.save()

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def me(self, request):
        """
        Get current user's profile.
        This endpoint always requires authentication.
        """
        profile = get_object_or_404(UserProfile, user=request.user)
        serializer = self.get_serializer(profile)
        return Response(serializer.data)
