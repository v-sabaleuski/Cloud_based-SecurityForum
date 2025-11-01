from django.urls import path
from . import views


app_name = 'forum'

urlpatterns = [
    path('', views.index, name='index'),
    path('post/<int:pk>/', views.post_detail, name='post_detail'),
    path('post/new/', views.create_post, name='create_post'),
    path('post/<int:pk>/comment/', views.add_comment, name='add_comment'),
    path('post/<int:pk>/like/', views.toggle_like, name='toggle_like'),
    path('post/<int:pk>/like_ajax/', views.like_ajax, name='like_ajax'),
    path('post/<int:pk>/detele', views.delete_post, name='delete_post'),
    path('post/<int:pk>/update/', views.update_post, name='update_post'),
]