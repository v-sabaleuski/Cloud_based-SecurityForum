import { createRoute } from '@tanstack/react-router';
import { rootRoute } from './__root.jsx';
import Index from './index.jsx';
import Login from './login.jsx';
import PostDetails from './post.$postId.jsx';
import User from './user.$userId.jsx';
import CreatePost from './create.jsx';

const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: Index,
});

const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/login',
    component: Login,
});

const createPostRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/create',
    component: CreatePost,
});

const postRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/post/$postId',
    component: PostDetails,
});

const userRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/user/$userId',
    component: User,
});

const routeTree = rootRoute.addChildren([indexRoute, loginRoute, createPostRoute, postRoute, userRoute]);
export default routeTree;
