import React, { useState } from 'react';
import AdminLayout from './AdminLayout';

const ManageUsers = () => {
  const [users] = useState([
    { id: 1, name: 'Ramesh Singh', email: 'ramesh@example.com', phone: '9876543210', role: 'Customer', status: 'Active' },
    { id: 2, name: 'Suresh Kumar', email: 'suresh@example.com', phone: '8765432109', role: 'Customer', status: 'Inactive' },
    { id: 3, name: 'EasyBuy Admin', email: 'admin@easybuy.com', phone: '9999999999', role: 'Admin', status: 'Active' }
  ]);

  return (
    <AdminLayout title="Manage Users">
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-900 font-bold uppercase text-xs">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email / Phone</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-bold text-gray-900">{user.name}</td>
                <td className="px-6 py-4"><div>{user.email}</div><div className="text-xs text-gray-400 mt-0.5">{user.phone}</div></td>
                <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${user.role === 'Admin' ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>{user.role}</span></td>
                <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-bold ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{user.status}</span></td>
                <td className="px-6 py-4 text-right space-x-3"><button className="text-[#2C5F2E] font-bold hover:underline">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};
export default ManageUsers;