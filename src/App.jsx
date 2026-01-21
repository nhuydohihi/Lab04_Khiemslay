import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PostDetail from './pages/PostDetail';
import './App.css';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Layout bọc ngoài cùng (có thể chứa Navbar nếu muốn hiện ở cả Login)
    children: [
      {
        index: true,
        element: <Login />
      },
      {
        path: "dashboard",
        element: <ProtectedRoute />, // Bảo vệ toàn bộ path con của dashboard
        children: [
          { index: true, element: <Dashboard /> },
          { path: "post/:postId", element: <PostDetail /> }
        ]
      },
      {
        path: "*",
        element: <div style={{textAlign: 'center', marginTop: '50px'}}>404 Not Found</div>
      }
    ]
  }
]);

function App() {
  return (
    // Bọc Theme và Auth Provider ở ngoài cùng
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;