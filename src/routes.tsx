import { Link, Outlet, type RouteObject } from 'react-router';
import App from './App';
import { Grid } from './Grid';

// ponytail: 데이터 라우터 없이 element 트리만. loader/action 필요해지면 그때 추가.
function Layout() {
  return (
    <>
      <nav style={{ display: 'flex', gap: 12, padding: 12 }}>
        <Link to="/">Home</Link>
        <Link to="/grid">grid</Link>
      </nav>
      <Outlet />
    </>
  );
}

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: App },
      { path: '/grid', Component: Grid },
      { path: '*', element: <h1>404</h1> },
    ],
  },
];
