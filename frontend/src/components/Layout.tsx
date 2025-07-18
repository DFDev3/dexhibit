// src/components/Layout.tsx
import { useState } from 'react';
import Sidebar from './Sidebar';
import './Layout.css';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const toggleSidebar = () => setSidebarVisible(prev => !prev);

  return (
    <div className="layout">
      {/* Permanent top-left toggle button */}
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        &#9776;
      </button>

      <Sidebar visible={sidebarVisible} />
      
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
