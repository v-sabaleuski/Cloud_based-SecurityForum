from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from .models import Post, Comment, Like
from .forms import PostForm, CommentForm
from django.views.decorators.http import require_POST
from django.http import JsonResponse



@login_required
def index(request):
    posts = Post.objects.select_related('author').all()
    return render(request, 'forum/index.html', {'posts': posts})

@login_required
def post_detail(request, pk):
    post = get_object_or_404(Post, pk=pk)
    comment_form = CommentForm()

    liked = False
    if request.user.is_authenticated:
        liked = post.likes.filter(id=request.user.id).exists()

    return render(
        request,
        'forum/post_detail.html',
        {
            'post': post,
            'comment_form': comment_form,
            'liked': liked,
        }
    )

@login_required
def create_post(request):
    if request.method == 'POST':
        form = PostForm(request.POST)
        if form.is_valid():
            p = form.save(commit=False)
            p.author = request.user
            p.save()
            return redirect('forum:post_detail', pk=p.pk)
    else:
        form = PostForm()
    return render(request, 'forum/create_post.html', {'form': form})



@login_required
def delete_post(request, pk):
    post = get_object_or_404(Post, pk=pk)

    # Only the author can delete their post
    if post.author != request.user:
        return redirect('forum:index')  # or raise 403

    if request.method == "POST":
        post.delete()
        return redirect('forum:index')

    return render(request, 'forum/confirm_delete.html', {'post': post})


@login_required
def update_post(request, pk):
    post = get_object_or_404(Post, pk=pk)

    # Only the author can edit
    if post.author != request.user:
        return redirect('forum:index')

    if request.method == "POST":
        form = PostForm(request.POST, instance=post)
        if form.is_valid():
            form.save()
            return redirect('forum:post_detail', pk=post.pk)
    else:
        form = PostForm(instance=post)

    return render(request, 'forum/update_post.html', {'form': form, 'post': post})

@login_required
def add_comment(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if request.method == 'POST':
        form = CommentForm(request.POST)
        if form.is_valid():
            c = form.save(commit=False)
            c.post = post
            c.author = request.user
            c.save()
    return redirect('forum:post_detail', pk=pk)

@login_required
def toggle_like(request, pk):
    # This view toggles like/unlike and redirects back
    post = get_object_or_404(Post, pk=pk)
    like, created = Like.objects.get_or_create(post=post, user=request.user)
    if not created:
        like.delete()
    return redirect('forum:post_detail', pk=pk)


@require_POST
@login_required
def like_ajax(request, pk):
    post = get_object_or_404(Post, pk=pk)
    like, created = Like.objects.get_or_create(post=post, user=request.user)
    if not created:
        like.delete()
        liked = False
    else:
        liked = True
    return JsonResponse({'liked': liked, 'count': post.likes.count()})