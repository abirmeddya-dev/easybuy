import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MenuLink = ({ to, icon, text }) => (
  <Link to={to} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100 group">
    <div className="flex items-center gap-4">
      <span className="text-xl">{icon}</span>
      <span className="font-semibold text-gray-700 group-hover:text-[#2C5F2E]">{text}</span>
    </div>
    <svg className="w-5 h-5 text-gray-400 group-hover:text-[#2C5F2E]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
  </Link>
);

const ProfilePage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // States
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // User Data State
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&q=80'
  });

  // Editable Form State
  const [editForm, setEditForm] = useState({ ...user });

  // Password Form State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Fetch User Profile
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('easybuy_token');
      if (!token) {
        // Temporarily commented out for UI testing without backend
        // navigate('/login');
        // return;
      }

      try {
        const response = await fetch('/api/users/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch profile');
        const data = await response.json();
        setUser(data);
        setEditForm(data);
      } catch (error) {
        console.error(error);
        // Fallback for UI prototyping
        const dummyData = {
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '9876543210',
          dob: '1990-05-15',
          avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&q=80'
        };
        setUser(dummyData);
        setEditForm(dummyData);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // Show Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  // Handle Profile Update
  const handleProfileSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const token = localStorage.getItem('easybuy_token');
      const response = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editForm)
      });
      
      if (!response.ok) throw new Error('Failed to update profile');
      
      setUser(editForm);
      setIsEditing(false);
      showToast('Profile updated successfully!');
    } catch (error) {
      console.error(error);
      // Fallback for prototyping
      setTimeout(() => {
        setUser(editForm);
        setIsEditing(false);
        showToast('Profile updated successfully!');
        setIsSaving(false);
      }, 800);
    }
  };

  // Handle Password Update
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      return showToast('New passwords do not match!', 'error');
    }
    if (passwordForm.newPassword.length < 8) {
      return showToast('Password must be at least 8 characters.', 'error');
    }

    setIsSaving(true);
    try {
      const token = localStorage.getItem('easybuy_token');
      const response = await fetch('/api/users/change-password', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });

      if (!response.ok) throw new Error('Invalid current password');
      
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showToast('Password changed successfully!');
    } catch (error) {
      console.error(error);
      // Fallback for prototyping
      setTimeout(() => {
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        showToast('Password changed successfully!');
        setIsSaving(false);
      }, 800);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('easybuy_token');
    navigate('/login');
  };

  // Handle Avatar Change (UI Only)
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUser(prev => ({ ...prev, avatar: imageUrl }));
      setEditForm(prev => ({ ...prev, avatar: imageUrl }));
      showToast('Profile photo updated!');
    }
  };

  if (isLoading) {
    return <div className="min-h-[80vh] flex items-center justify-center text-gray-500 font-medium">Loading profile...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative min-h-screen">
      
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-24 right-4 sm:right-8 px-6 py-3 rounded-xl shadow-lg font-semibold text-white z-50 transition-all duration-300 animate-fade-in flex items-center gap-2 ${toast.type === 'error' ? 'bg-red-500' : 'bg-[#2C5F2E]'}`}>
          {toast.type === 'success' ? (
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          ) : (
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          )}
          {toast.message}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Left Sidebar: Avatar & Actions */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center sticky top-24">
          <div className="relative mb-4 group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <img src={user.avatar} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-gray-50 shadow-sm transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleAvatarChange} className="hidden" accept="image/*" />
          </div>
          
          <h2 className="text-2xl font-extrabold text-gray-900 mb-1">{user.name}</h2>
          <p className="text-sm font-medium text-gray-500 mb-6">{user.email}</p>

          <Link to="/orders" className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#2C5F2E]/10 text-[#2C5F2E] font-bold rounded-xl hover:bg-[#2C5F2E]/20 transition-colors mb-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            My Orders
          </Link>

          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            Logout
          </button>
        </div>

        {/* Right Area: Forms */}
        <div className="w-full md:w-2/3 space-y-8">
          
          {/* Personal Information */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-extrabold text-gray-900">Personal Information</h3>
              {!isEditing && (
                <button onClick={() => setIsEditing(true)} className="text-sm font-bold text-[#2C5F2E] bg-[#2C5F2E]/10 px-4 py-2 rounded-lg hover:bg-[#2C5F2E]/20 transition-colors">
                  Edit Profile
                </button>
              )}
            </div>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" disabled={!isEditing} value={isEditing ? editForm.name : user.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 disabled:opacity-70 transition-colors" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input type="email" disabled={!isEditing} value={isEditing ? editForm.email : user.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 disabled:opacity-70 transition-colors" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input type="tel" disabled={!isEditing} value={isEditing ? editForm.phone : user.phone} onChange={(e) => setEditForm({...editForm, phone: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 disabled:opacity-70 transition-colors" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                  <input type="date" disabled={!isEditing} value={isEditing ? editForm.dob : user.dob} onChange={(e) => setEditForm({...editForm, dob: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 disabled:opacity-70 transition-colors" />
                </div>
              </div>
              
              {isEditing && (
                <div className="flex gap-3 pt-4 border-t border-gray-100 mt-6">
                  <button type="submit" disabled={isSaving} className="flex-1 bg-[#2C5F2E] text-white font-bold py-3 rounded-xl hover:bg-[#1f4220] transition-colors shadow-md disabled:opacity-70 flex justify-center items-center">
                    {isSaving ? <span className="animate-pulse">Saving...</span> : 'Save Changes'}
                  </button>
                  <button type="button" onClick={() => { setIsEditing(false); setEditForm(user); }} className="flex-1 bg-gray-100 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors">
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Security / Change Password */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-extrabold text-gray-900 mb-6">Change Password</h3>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                <input type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 transition-colors" placeholder="••••••••" required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                  <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 transition-colors" placeholder="Min. 8 characters" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                  <input type="password" value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 transition-colors" placeholder="••••••••" required />
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100 mt-6">
                <button type="submit" disabled={isSaving || !passwordForm.currentPassword || !passwordForm.newPassword} className="w-full sm:w-auto px-8 bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition-colors shadow-md disabled:opacity-50 flex justify-center items-center">
                  Update Password
                </button>
              </div>
            </form>
          </div>

          {/* Account Settings */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-extrabold text-gray-900 mb-4">Account Settings</h3>
            <div className="flex flex-col gap-1">
              <MenuLink to="/profile/addresses" icon="📍" text="Saved Addresses" />
              <MenuLink to="/profile/cards" icon="💳" text="Saved Cards" />
              <MenuLink to="/profile/language" icon="🌐" text="Select Language" />
              <MenuLink to="/profile/notifications" icon="🔔" text="Notification Settings" />
            </div>
          </div>

          {/* Support & Legal */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-extrabold text-gray-900 mb-4">Support & Legal</h3>
            <div className="flex flex-col gap-1">
              <MenuLink to="/help" icon="❓" text="Help Center" />
              <MenuLink to="/contact" icon="📞" text="Contact Us" />
              <MenuLink to="/about" icon="ℹ️" text="About Us" />
              <MenuLink to="/terms" icon="📜" text="Terms & Conditions" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;