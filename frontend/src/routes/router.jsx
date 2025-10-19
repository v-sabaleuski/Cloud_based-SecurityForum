import { createRoute } from '@tanstack/react-router';
import { rootRoute } from './__root.jsx';
import Index from './index.jsx';
import Login from './login.jsx';
import PostDetails from './post.$postId.jsx';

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

const postRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/post/$postId',
    component: PostDetails,
});

const routeTree = rootRoute.addChildren([indexRoute, loginRoute, postRoute]);
export default routeTree;
