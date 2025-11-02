from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from django.shortcuts import get_object_or_404

from .models import Post, Comment, Like
from .serializers import (
    PostSerializer,
    PostListSerializer,
    CommentSerializer,
    LikeSerializer
)


class PostViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing posts.
    Provides CRUD operations and custom actions for likes and comments.
    """
    queryset = Post.objects.select_related('author').prefetch_related(
        'comments__author', 'likes__user'
    ).all()
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated]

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
            return Response(
                {'error': 'You can only edit your own posts'},
                status=status.HTTP_403_FORBIDDEN
            )
        serializer.save()

    def perform_destroy(self, instance):
        """Only allow authors to delete their own posts"""
        if instance.author != self.request.user:
            return Response(
                {'error': 'You can only delete your own posts'},
                status=status.HTTP_403_FORBIDDEN
            )
        instance.delete()

    @action(detail=True, methods=['post'], url_path='like')
    def toggle_like(self, request, pk=None):
        """
        Toggle like on a post.
        POST /api/posts/{id}/like/
        """
        post = self.get_object()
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

    @action(detail=True, methods=['post'], url_path='comments')
    def add_comment(self, request, pk=None):
        """
        Add a comment to a post.
        POST /api/posts/{id}/comments/
        Body: {"body": "comment text"}
        """
        post = self.get_object()
        serializer = CommentSerializer(data=request.data, context={'request': request})

        if serializer.is_valid():
            serializer.save(author=request.user, post=post)
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CommentViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing comments.
    Provides CRUD operations for comments.
    """
    queryset = Comment.objects.select_related('author', 'post').all()
    serializer_class = CommentSerializer
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        """Set the author to the current user when creating a comment"""
        serializer.save(author=self.request.user)

    def perform_update(self, serializer):
        """Only allow authors to update their own comments"""
        if serializer.instance.author != self.request.user:
            return Response(
                {'error': 'You can only edit your own comments'},
                status=status.HTTP_403_FORBIDDEN
            )
        serializer.save()

    def perform_destroy(self, instance):
        """Only allow authors to delete their own comments"""
        if instance.author != self.request.user:
            return Response(
                {'error': 'You can only delete your own comments'},
                status=status.HTTP_403_FORBIDDEN
            )
        instance.delete()