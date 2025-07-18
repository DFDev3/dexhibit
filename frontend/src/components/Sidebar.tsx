// src/components/Sidebar.tsx
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ visible }: { visible: boolean }) => {
  return (
    <aside className={`sidebar ${visible ? 'visible' : 'hidden'}`}>
      <h2 className="sidebar-title">Dashboard</h2>
      <nav className="sidebar-nav">
        <ul>
          <li><Link to="/admin">AdminDashboard</Link></li>
          <li><Link to="/">Public Home</Link></li>
          <li><Link to="/login">Log In</Link></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
