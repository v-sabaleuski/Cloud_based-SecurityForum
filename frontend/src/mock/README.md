# Mock Data Documentation

This directory contains mock JSON data for testing and development purposes.

## Files

### `users.json`
Contains user accounts for testing login functionality.

**Test Credentials:**
- Admin: `admin` / `admin123`
- Moderator: `moderator` / `mod123`
- User: `john_doe` / `user123`
- User: `securityguru` / `secure456`
- User: `deventhusiast` / `dev789`

### `posts.json`
Contains forum posts with various content types and categories.

**Structure:**
- `posts`: Array of post objects
- `categories`: Array of forum categories

**Post Fields:**
- `id`: Unique post identifier
- `title`: Post title
- `content`: Full post content (supports markdown)
- `authorId`: Reference to user ID
- `authorName`: Display name of author
- `categoryId`: Reference to category
- `commentCount`: Number of comments
- `upvotes`: Number of upvotes
- `isPinned`: Whether post is pinned to top
- `isLocked`: Whether post is locked from new comments

### `comments.json`
Contains comments for posts with threading support.

**Comment Fields:**
- `id`: Unique comment identifier
- `postId`: Reference to parent post
- `authorId`: Reference to user ID
- `parentCommentId`: For threaded replies (null for top-level)
- `upvotes`: Number of upvotes

## Usage Example

```javascript
import users from './mock/users.json';
import posts from './mock/posts.json';
import comments from './mock/comments.json';

// Simulate login
const loginUser = (username, password) => {
  const user = users.users.find(
    u => u.username === username && u.password === password
  );
  return user ? { ...user, password: undefined } : null;
};

// Get posts for homepage
const getHomepagePosts = () => {
  return posts.posts
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

// Get comments for a post
const getPostComments = (postId) => {
  return comments.comments.filter(c => c.postId === postId);
};
```

## Notes

- Passwords are stored in plain text for development only
- Avatar URLs are null (will show initials)
- Dates are in ISO 8601 format
- All data is fictional
