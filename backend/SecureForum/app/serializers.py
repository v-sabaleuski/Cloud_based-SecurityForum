from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Post, Comment, Like, UserProfile

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model"""
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'date_joined']
        read_only_fields = ['id', 'date_joined']


class UserProfileSerializer(serializers.ModelSerializer):
    """Serializer for UserProfile model"""
    user = UserSerializer(read_only=True)
    avatar = serializers.ImageField(required=False, allow_null=True)
    avatar_url = serializers.SerializerMethodField(read_only=True)
    
    role = serializers.ChoiceField(
        choices=[('user', 'User'), ('moderator', 'Moderator'), ('admin', 'Admin')],
        default='user',
        read_only=True
    )
    bio = serializers.CharField(
        max_length=1000,
        allow_blank=True,
        required=False,
        style={'base_template': 'textarea.html'}
    )
    
    class Meta:
        model = UserProfile
        fields = ['id', 'user', 'avatar', 'avatar_url', 'role', 'bio']
        read_only_fields = ['id', 'user', 'role']
    
    def get_avatar_url(self, obj):
        """Get absolute URL for avatar"""
        if obj.avatar:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.avatar.url)
            return obj.avatar.url
        return None
    
    def validate_avatar(self, value):
        """Validate avatar upload"""
        if value:
            max_size = 5 * 1024 * 1024
            if value.size > max_size:
                raise serializers.ValidationError("Avatar file size cannot exceed 5MB")
            
            allowed_types = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
            if value.content_type not in allowed_types:
                raise serializers.ValidationError(
                    "Only JPEG, PNG, GIF, and WebP images are allowed"
                )
        
        return value

class CommentSerializer(serializers.ModelSerializer):
    """Serializer for Comment model"""
    author = UserSerializer(read_only=True)
    author_id = serializers.IntegerField(write_only=True, required=False)

    class Meta:
        model = Comment
        fields = ['id', 'post', 'author', 'author_id', 'body', 'created_at']
        read_only_fields = ['id', 'created_at', 'author', 'post']


class LikeSerializer(serializers.ModelSerializer):
    """Serializer for Like model"""
    user = UserSerializer(read_only=True)

    class Meta:
        model = Like
        fields = ['id', 'post', 'user', 'created_at']
        read_only_fields = ['id', 'created_at', 'user']


class PostSerializer(serializers.ModelSerializer):
    """Serializer for Post model with nested comments and likes"""
    author = UserSerializer(read_only=True)
    comments = CommentSerializer(many=True, read_only=True)
    likes = LikeSerializer(many=True, read_only=True)
    like_count = serializers.IntegerField(source='likes.count', read_only=True)
    is_liked = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = ['id', 'author', 'title', 'body', 'created_at',
                  'comments', 'likes', 'like_count', 'is_liked']
        read_only_fields = ['id', 'created_at', 'author']

    def get_is_liked(self, obj):
        """Check if the current user has liked this post"""
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.likes.filter(user=request.user).exists()
        return False


class PostListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for listing posts"""
    author = UserSerializer(read_only=True)
    comment_count = serializers.IntegerField(source='comments.count', read_only=True)
    like_count = serializers.IntegerField(source='likes.count', read_only=True)
    is_liked = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = ['id', 'author', 'title', 'body', 'created_at',
                  'comment_count', 'like_count', 'is_liked']
        read_only_fields = ['id', 'created_at', 'author']

    def get_is_liked(self, obj) -> bool:
        """Check if the current user has liked this post"""
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.likes.filter(user=request.user).exists()
        return False
