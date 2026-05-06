import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminLayout = ({ children, title }) => {
  const location = useLocation();
  
  const links = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/products', label: 'Manage Products', icon: '📦' },
    { path: '/admin/users', label: 'Manage Users', icon: '👥' },
  ];

  const isActive = (path) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8 min-h-[70vh]">
      
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sticky top-24">
          <h2 className="font-extrabold text-gray-900 mb-6 px-4 text-lg">Admin Portal</h2>
          <nav className="flex flex-col gap-2">
            {links.map(link => (
              <Link key={link.path} to={link.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${isActive(link.path) ? 'bg-[#2C5F2E] text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                <span className="text-xl">{link.icon}</span> {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Admin Content */}
      <main className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-8">{title}</h1>
        {children}
      </main>
    </div>
  );
};
export default AdminLayout;