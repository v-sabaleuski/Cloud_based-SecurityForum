from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from app.models import UserProfile, Post, Comment
from django.utils import timezone
import json


class Command(BaseCommand):
    help = 'Seed the database with mock data from JSON files'

    def add_arguments(self, parser):
        parser.add_argument(
            '--clear',
            action='store_true',
            help='Clear existing data before seeding',
        )

    def handle(self, *args, **options):
        if options['clear']:
            self.stdout.write(self.style.WARNING('Clearing existing data...'))
            Comment.objects.all().delete()
            Post.objects.all().delete()
            UserProfile.objects.all().delete()
            User.objects.all().delete()
            self.stdout.write(self.style.SUCCESS('Data cleared!'))

        self.stdout.write('Seeding database...')

        # Create users
        users_data = [
            {
                'id': 1,
                'username': 'admin',
                'password': 'admin123',
                'email': 'admin@secureforum.com',
                'is_superuser': True,
                'is_staff': True,
                'date_joined': '2024-01-01T00:00:00Z',
                'role': 'admin',
                'bio': 'System administrator and community manager. Ensuring SecureForum runs smoothly and securely.'
            },
            {
                'id': 2,
                'username': 'moderator',
                'password': 'mod123',
                'email': 'mod@secureforum.com',
                'is_superuser': False,
                'is_staff': False,
                'date_joined': '2024-01-15T00:00:00Z',
                'role': 'moderator',
                'bio': 'Community moderator helping to maintain a positive and productive environment.'
            },
            {
                'id': 3,
                'username': 'john_doe',
                'password': 'user123',
                'email': 'john@example.com',
                'is_superuser': False,
                'is_staff': False,
                'date_joined': '2024-02-01T00:00:00Z',
                'role': 'user',
                'bio': 'Software developer with 5+ years of experience. Passionate about security and privacy.'
            },
            {
                'id': 4,
                'username': 'securityguru',
                'password': 'secure456',
                'email': 'security@example.com',
                'is_superuser': False,
                'is_staff': False,
                'date_joined': '2024-02-10T00:00:00Z',
                'role': 'user',
                'bio': 'Security enthusiast and researcher. Specializing in cryptography and secure systems.'
            },
            {
                'id': 5,
                'username': 'deventhusiast',
                'password': 'dev789',
                'email': 'dev@example.com',
                'is_superuser': False,
                'is_staff': False,
                'date_joined': '2024-03-01T00:00:00Z',
                'role': 'user',
                'bio': 'Full-stack developer. Love learning new technologies and sharing knowledge.'
            }
        ]

        user_objects = {}
        for user_data in users_data:
            user = User.objects.create_user(
                username=user_data['username'],
                email=user_data['email'],
                password=user_data['password'],
                is_superuser=user_data['is_superuser'],
                is_staff=user_data['is_staff'],
                date_joined=user_data['date_joined']
            )
            user_objects[user_data['id']] = user

            # Create user profile
            UserProfile.objects.create(
                user=user,
                role=user_data['role'],
                bio=user_data['bio']
            )

        self.stdout.write(self.style.SUCCESS(f'Created {len(user_objects)} users'))

        # Create posts
        posts_data = [
            {
                'id': 1,
                'title': 'Welcome to SecureForum!',
                'body': '''This is the first post on our new secure forum platform. We're excited to have you here! This platform is designed with security and privacy in mind, ensuring that your discussions remain confidential and protected.

Feel free to explore the various categories and start engaging with the community. We have sections for general discussions, security topics, development tips, and more.

If you have any questions or need help getting started, don't hesitate to reach out to our moderators or post in the Help & Support category.

Welcome aboard, and we look forward to seeing your contributions!''',
                'author_id': 1,
                'created_at': '2025-01-15T10:00:00Z',
                'view_count': 1523,
                'is_pinned': True,
            },
            {
                'id': 2,
                'title': 'How to Create Your First Post',
                'body': '''Creating posts is easy! Simply click on the 'New Post' button located in the top right corner of any category page.

**Formatting Tips:**
- Use markdown for text formatting
- Add code snippets with proper syntax highlighting
- Include images by uploading or using URLs
- Use headers to organize your content

**Best Practices:**
1. Choose the appropriate category for your post
2. Write a clear and descriptive title
3. Be respectful to other members
4. Follow our community guidelines
5. Proofread before posting

Make sure to follow our community guidelines and be respectful to other members. We look forward to seeing your contributions!''',
                'author_id': 2,
                'created_at': '2025-01-16T14:30:00Z',
                'view_count': 892,
                'is_pinned': False,
            },
            {
                'id': 3,
                'title': 'Security Best Practices Discussion',
                'body': '''Let's discuss the best security practices for web applications. What are your thoughts on authentication methods?

**Topics to Consider:**

1. **Authentication Methods**
   - OAuth2 vs JWT tokens
   - Traditional session-based authentication
   - Multi-factor authentication (MFA)
   - Biometric authentication

2. **Data Protection**
   - Encryption at rest and in transit
   - Secure key management
   - Database security

3. **Common Vulnerabilities**
   - SQL Injection prevention
   - XSS and CSRF protection
   - Rate limiting and DDoS mitigation

Each approach has its pros and cons, and I'd love to hear your experiences and recommendations. What has worked well in your projects? What pitfalls should we avoid?''',
                'author_id': 4,
                'created_at': '2025-01-17T09:15:00Z',
                'view_count': 2341,
                'is_pinned': False,
            },
            {
                'id': 4,
                'title': 'Feature Request: Dark Mode Toggle',
                'body': '''Would love to see a dark mode toggle feature! The current dark theme is great, but having the option to switch between light and dark modes would be even better.

**Proposed Implementation:**
- Toggle button in the header
- User preference saved in localStorage
- Smooth transition between themes
- System preference detection

**Benefits:**
- Better accessibility
- Reduced eye strain in different lighting conditions
- User customization

This could be a user preference saved in localStorage or in user settings for logged-in users. What do others think? Would this be valuable to you?''',
                'author_id': 5,
                'created_at': '2025-01-18T11:45:00Z',
                'view_count': 567,
                'is_pinned': False,
            },
            {
                'id': 5,
                'title': 'Introducing Myself to the Community',
                'body': '''Hi everyone! I'm new here and excited to join this community.

**About Me:**
- Software developer with 5+ years of experience
- Passionate about security and privacy
- Love learning new technologies
- Interested in web development, cryptography, and system design

**My Goals:**
- Contribute to meaningful discussions
- Learn from experienced community members
- Share my knowledge and experiences
- Connect with like-minded developers

I'm looking forward to learning from all of you and contributing to meaningful discussions. Feel free to reach out if you want to connect or collaborate on projects!

What are some of the most valuable resources or discussions you've found here?''',
                'author_id': 3,
                'created_at': '2025-01-19T08:20:00Z',
                'view_count': 423,
                'is_pinned': False,
            },
            {
                'id': 6,
                'title': 'React 19 - What\'s New and Should You Upgrade?',
                'body': '''React 19 is officially here! Let's discuss the new features and whether it's worth upgrading your projects.

**Key Features:**
- React Compiler (formerly React Forget)
- Server Components improvements
- Better hydration and streaming
- Actions and useFormStatus hook
- Document metadata support

**Breaking Changes:**
- Some deprecated APIs removed
- Changes to ref handling
- Updated typing for TypeScript users

Has anyone started migrating? Share your experiences!''',
                'author_id': 5,
                'created_at': '2025-01-19T15:10:00Z',
                'view_count': 1876,
                'is_pinned': False,
            },
            {
                'id': 7,
                'title': 'Understanding Zero-Knowledge Proofs',
                'body': '''Zero-knowledge proofs are becoming increasingly important in privacy-preserving applications. Let's explore how they work!

**What are ZK Proofs?**
A cryptographic method where one party can prove to another that a statement is true without revealing any additional information.

**Use Cases:**
- Private cryptocurrency transactions (ZCash)
- Authentication without revealing passwords
- Blockchain scalability solutions (zkRollups)
- Secure voting systems

**Popular ZK Systems:**
- zk-SNARKs
- zk-STARKs
- Bulletproofs

Who's working with ZK proofs? What libraries or frameworks do you recommend?''',
                'author_id': 4,
                'created_at': '2025-01-20T10:05:00Z',
                'view_count': 1234,
                'is_pinned': False,
            },
            {
                'id': 8,
                'title': 'Weekly Challenge: Build a Markdown Parser',
                'body': '''This week's coding challenge: Build a basic Markdown parser!

**Requirements:**
- Parse headers (# ## ###)
- Bold and italic text
- Links and images
- Code blocks
- Lists (ordered and unordered)

**Bonus Points:**
- Syntax highlighting for code blocks
- Table support
- Custom extensions

**Rules:**
- Any language/framework
- No using existing markdown libraries (the point is to learn!)
- Share your solution by Friday

Good luck! Can't wait to see your implementations.''',
                'author_id': 2,
                'created_at': '2025-01-20T09:00:00Z',
                'view_count': 756,
                'is_pinned': True,
            }
        ]

        post_objects = {}
        for post_data in posts_data:
            post = Post.objects.create(
                title=post_data['title'],
                body=post_data['body'],
                author=user_objects[post_data['author_id']],
                created_at=post_data['created_at'],
                view_count=post_data['view_count'],
                is_pinned=post_data['is_pinned']
            )
            post_objects[post_data['id']] = post

        self.stdout.write(self.style.SUCCESS(f'Created {len(post_objects)} posts'))

        # Create comments
        comments_data = [
            {'post_id': 1, 'author_id': 3, 'body': 'This is exactly what we needed! Thanks for setting this up.', 'created_at': '2025-01-15T10:30:00Z'},
            {'post_id': 1, 'author_id': 4, 'body': 'Looking forward to the security discussions. Are there any plans for encryption workshops?', 'created_at': '2025-01-15T11:00:00Z'},
            {'post_id': 1, 'author_id': 1, 'body': 'Great question! We\'re planning to host monthly workshops. The first one will be on **symmetric vs asymmetric encryption**. Stay tuned for announcements!', 'created_at': '2025-01-15T11:30:00Z'},
            {'post_id': 1, 'author_id': 2, 'body': 'Welcome everyone! Please make sure to read our community guidelines before posting.', 'created_at': '2025-01-15T12:00:00Z'},
            {'post_id': 2, 'author_id': 5, 'body': 'Very helpful guide! Can we use HTML in posts or just Markdown?\n\n```html\n<div>Like this?</div>\n```', 'created_at': '2025-01-16T15:00:00Z'},
            {'post_id': 2, 'author_id': 2, 'body': 'Great question! We support **Markdown only** for security reasons. HTML is sanitized to prevent XSS attacks. You can use:\n\n- Headers\n- Lists\n- Code blocks\n- Links\n- Images\n- Tables\n\nCheck out the Markdown guide for more details!', 'created_at': '2025-01-16T15:30:00Z'},
            {'post_id': 3, 'author_id': 3, 'body': 'I prefer **JWT tokens** for stateless authentication. They work great with microservices architecture.\n\n**Pros:**\n- No server-side session storage needed\n- Easy to scale horizontally\n- Works across different domains\n\n**Cons:**\n- Cannot invalidate tokens before expiry\n- Token size can be large\n\nWhat do you all think?', 'created_at': '2025-01-17T10:00:00Z'},
            {'post_id': 3, 'author_id': 4, 'body': 'For sensitive applications, I always recommend implementing **MFA (Multi-Factor Authentication)**. The extra security is worth the slight UX friction.\n\nHere\'s what I typically use:\n\n1. TOTP (Time-based One-Time Password) - Google Authenticator, Authy\n2. SMS codes (less secure but more accessible)\n3. Hardware keys (YubiKey) - most secure option\n\nNever rely on passwords alone!', 'created_at': '2025-01-17T11:30:00Z'},
            {'post_id': 3, 'author_id': 5, 'body': 'I agree with the JWT approach for microservices. We\'ve been using them with refresh tokens to handle the invalidation issue.\n\nOur flow:\n1. Short-lived access token (15 min)\n2. Long-lived refresh token (7 days)\n3. Refresh tokens stored in secure HTTP-only cookies\n\nWorks beautifully!', 'created_at': '2025-01-17T12:15:00Z'},
            {'post_id': 3, 'author_id': 1, 'body': 'Excellent discussion! This is exactly the kind of knowledge-sharing we want to see. I\'m planning to write a detailed post about our authentication implementation soon.', 'created_at': '2025-01-17T14:00:00Z'},
            {'post_id': 4, 'author_id': 1, 'body': 'Great suggestion! This feature is already implemented. Check the theme toggle button in the header! 🌚🌞', 'created_at': '2025-01-18T12:00:00Z'},
            {'post_id': 4, 'author_id': 5, 'body': 'Oh wow, I completely missed that! Thanks for implementing it so quickly. The transition is really smooth too.', 'created_at': '2025-01-18T12:15:00Z'},
            {'post_id': 5, 'author_id': 1, 'body': 'Welcome to the community! Your background sounds impressive. Looking forward to your contributions!', 'created_at': '2025-01-19T08:45:00Z'},
            {'post_id': 5, 'author_id': 4, 'body': 'Welcome! If you\'re interested in cryptography, definitely check out the Zero-Knowledge Proofs thread. Would love to hear your thoughts!', 'created_at': '2025-01-19T09:00:00Z'},
            {'post_id': 6, 'author_id': 4, 'body': 'The React Compiler is a game-changer! I\'ve been testing it in a side project and the automatic memoization is incredible. No more manual `useMemo` and `useCallback` everywhere.', 'created_at': '2025-01-19T16:00:00Z'},
            {'post_id': 6, 'author_id': 3, 'body': 'Has anyone tried the new `use()` hook for data fetching? How does it compare to React Query or SWR?', 'created_at': '2025-01-19T17:30:00Z'},
            {'post_id': 6, 'author_id': 5, 'body': 'I\'m holding off on migration for now. Going to wait a few months for the ecosystem to catch up. A lot of popular libraries still need updates for React 19 compatibility.', 'created_at': '2025-01-19T18:45:00Z'},
            {'post_id': 7, 'author_id': 5, 'body': 'This is fascinating! I\'ve heard about zkRollups but never understood the underlying technology. Do you have any recommended resources for learning more?', 'created_at': '2025-01-20T11:00:00Z'},
            {'post_id': 7, 'author_id': 4, 'body': 'Absolutely! Here are my top recommendations:\n\n1. **ZKProof.org** - Great introductory materials\n2. **"A Graduate Course in Applied Cryptography"** by Boneh & Shoup\n3. **Circom** - Practical library for building ZK circuits\n\nStart with the basics of cryptographic commitments and work your way up!', 'created_at': '2025-01-20T11:30:00Z'},
            {'post_id': 8, 'author_id': 3, 'body': 'I\'m working on my solution in **TypeScript**! Currently handling headers and basic text formatting. Will share once I get links working properly.', 'created_at': '2025-01-20T10:30:00Z'},
            {'post_id': 8, 'author_id': 5, 'body': 'Quick question - are we allowed to use regex for parsing? Or should we do pure string manipulation?', 'created_at': '2025-01-20T11:00:00Z'},
            {'post_id': 8, 'author_id': 2, 'body': 'Regex is totally fine! Use whatever tools and techniques you want. The goal is to learn, so pick an approach that challenges you.', 'created_at': '2025-01-20T11:15:00Z'},
        ]

        comment_count = 0
        for comment_data in comments_data:
            Comment.objects.create(
                post=post_objects[comment_data['post_id']],
                author=user_objects[comment_data['author_id']],
                body=comment_data['body'],
                created_at=comment_data['created_at']
            )
            comment_count += 1

        self.stdout.write(self.style.SUCCESS(f'Created {comment_count} comments'))
        self.stdout.write(self.style.SUCCESS('Database seeded successfully!'))
        self.stdout.write(f'\nSummary:')
        self.stdout.write(f'  Users: {User.objects.count()}')
        self.stdout.write(f'  Profiles: {UserProfile.objects.count()}')
        self.stdout.write(f'  Posts: {Post.objects.count()}')
        self.stdout.write(f'  Comments: {Comment.objects.count()}')
