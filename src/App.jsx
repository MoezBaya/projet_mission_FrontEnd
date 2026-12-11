// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/App.jsx
import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './shared/auth/AuthContext.jsx';
import { router } from './router.jsx';
import ErrorBoundary from './shared/components/ErrorBoundary.jsx';

export default function App() {
  return <ErrorBoundary><AuthProvider><RouterProvider router={router} /></AuthProvider></ErrorBoundary>;
}
