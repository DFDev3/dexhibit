import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import ProjectDetail from './pages/ProjectDetail';
import AdminDashboard from './pages/AdminDashboard';
import Layout from './components/Layout.tsx';

function App() {
  return (
    <Layout>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      
      <Route
        path="/admin"
        element={
            <AdminDashboard />
        }
      />
      <Route
        path="/projects/:id"
        element={
            <ProjectDetail />
        }
      />
    </Routes>
    </Layout>
  );
}

export default App;
