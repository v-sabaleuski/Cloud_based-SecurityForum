import { createRoute } from '@tanstack/react-router';
import { rootRoute } from './__root.jsx';
import Index from './index.jsx';
import Login from './login.jsx';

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

const routeTree = rootRoute.addChildren([indexRoute, loginRoute]);
export default routeTree;
