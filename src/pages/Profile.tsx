import React from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, Shield, ArrowLeft, Edit3, MapPin, Calendar, LogOut } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { PORTALS } from '../constants';

export const Profile: React.FC = () => {
  const { userProfile, setCurrentView, logout, updateProfile } = useAppContext();
  const [isEditing, setIsEditing] = React.useState(false);
  const [editData, setEditData] = React.useState({ email: '', phone: '' });
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (userProfile) {
      setEditData({
        email: userProfile.email || '',
        phone: userProfile.phone || ''
      });
    }
  }, [userProfile]);

  if (!userProfile) {
    return (
      <div className="pt-32 pb-24 flex flex-col items-center justify-center min-h-[60vh]">
        <Shield className="w-12 h-12 text-amber mb-4" />
        <h2 className="text-2xl font-display text-forest">Please sign in to view your profile</h2>
        <button 
          onClick={() => setCurrentView('login')}
          className="mt-6 px-8 py-3 bg-forest text-white rounded-2xl font-bold hover:bg-amber hover:text-forest transition-all"
        >
          Sign In
        </button>
      </div>
    );
  }

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProfile(editData);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setLoading(false);
    }
  };

  const portal = PORTALS.find(p => p.id === userProfile.role);

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen grain-overlay">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Back Button */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className="flex items-center gap-2 text-forest/40 hover:text-forest transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold text-sm uppercase tracking-widest">Back to Dashboard</span>
          </button>

          <button 
            onClick={logout}
            className="flex items-center gap-2 text-red-500 hover:text-red-600 transition-colors font-bold text-sm uppercase tracking-widest"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>

        {/* Profile Header */}
        <div className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-forest/5 border border-forest/5 relative overflow-hidden mb-12">
          {/* Decorative Background Element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="relative group">
              <div className="w-40 h-40 bg-forest text-amber rounded-[2.5rem] flex items-center justify-center text-6xl font-display shadow-2xl shadow-forest/20 group-hover:scale-105 transition-transform duration-500">
                {userProfile.name?.[0] || 'U'}
              </div>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="absolute -bottom-2 -right-2 w-12 h-12 bg-amber text-forest rounded-2xl flex items-center justify-center shadow-xl hover:scale-110 transition-transform border-4 border-white"
              >
                <Edit3 className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center md:text-left space-y-4">
              <div className="space-y-1">
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-amber font-bold tracking-widest uppercase text-xs block"
                >
                  {portal?.title || 'Member'}
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl md:text-6xl text-forest font-display"
                >
                  {userProfile.name || 'AgroNexus User'}
                </motion.h1>
              </div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap justify-center md:justify-start gap-4"
              >
                <div className="flex items-center gap-2 text-forest/60 text-sm bg-forest/5 px-4 py-2 rounded-xl">
                  <MapPin className="w-4 h-4" />
                  India
                </div>
                <div className="flex items-center gap-2 text-forest/60 text-sm bg-forest/5 px-4 py-2 rounded-xl">
                  <Calendar className="w-4 h-4" />
                  Joined Feb 2026
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Profile Details Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <ProfileCard 
            icon={<User className="w-6 h-6" />} 
            label="Full Name" 
            value={userProfile.name || 'Not provided'} 
          />
          
          {isEditing ? (
            <div className="bg-white p-8 rounded-[2rem] border border-amber/30 shadow-xl shadow-amber/5 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2"><Mail className="w-3 h-3" /> Email</label>
                <input 
                  type="email"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  className="w-full bg-forest/5 border border-forest/10 rounded-xl py-3 px-4 focus:outline-none focus:border-amber"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2"><Phone className="w-3 h-3" /> Phone</label>
                <input 
                  type="tel"
                  value={editData.phone}
                  onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                  className="w-full bg-forest/5 border border-forest/10 rounded-xl py-3 px-4 focus:outline-none focus:border-amber"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 bg-forest text-white py-3 rounded-xl font-bold text-sm hover:bg-amber hover:text-forest transition-all disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Save'}
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="flex-1 border border-forest/10 text-forest py-3 rounded-xl font-bold text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <ProfileCard 
                icon={<Mail className="w-6 h-6" />} 
                label="Email Address" 
                value={userProfile.email} 
              />
              <ProfileCard 
                icon={<Phone className="w-6 h-6" />} 
                label="Phone Number" 
                value={userProfile.phone || 'Not provided'} 
              />
            </>
          )}
          
          <ProfileCard 
            icon={<Shield className="w-6 h-6" />} 
            label="Registration Category" 
            value={portal?.title || 'General User'} 
          />
        </div>

        {/* Role Specific Info */}
        {(userProfile.specialization || userProfile.machineType || userProfile.landSize) && (
          <div className="mt-12">
            <h2 className="text-2xl font-display text-forest mb-8">Role Details</h2>
            <div className="bg-white rounded-[2.5rem] p-10 border border-forest/5 shadow-sm">
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                {userProfile.specialization && (
                  <DetailItem label="Specialization" value={userProfile.specialization} />
                )}
                {userProfile.machineType && (
                  <DetailItem label="Machine Type" value={userProfile.machineType} />
                )}
                {userProfile.landSize && (
                  <DetailItem label="Land Size" value={userProfile.landSize} />
                )}
                {userProfile.soilType && (
                  <DetailItem label="Soil Type" value={userProfile.soilType} />
                )}
                {userProfile.waterSource && (
                  <DetailItem label="Water Source" value={userProfile.waterSource} />
                )}
                {userProfile.crop && (
                  <DetailItem label="Primary Crop" value={userProfile.crop} />
                )}
              </div>
            </div>
          </div>
        )}

        {/* Change Account Category */}
        <div className="mt-12">
          <h2 className="text-2xl font-display text-forest mb-8">Change Account <span className="italic text-amber">Category</span></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PORTALS.map((p) => (
              <button
                key={p.id}
                onClick={async () => {
                  if (window.confirm(`Are you sure you want to change your account category to ${p.title}?`)) {
                    setLoading(true);
                    try {
                      await updateProfile({ role: p.id });
                    } catch (err) {
                      console.error("Failed to update role", err);
                    } finally {
                      setLoading(false);
                    }
                  }
                }}
                disabled={loading || userProfile.role === p.id}
                className={`p-6 rounded-2xl border transition-all text-left flex flex-col gap-3 group ${
                  userProfile.role === p.id 
                    ? 'bg-forest text-white border-forest shadow-xl shadow-forest/20' 
                    : 'bg-white text-forest border-forest/5 hover:border-amber hover:shadow-lg hover:shadow-forest/5'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  userProfile.role === p.id ? 'bg-amber text-forest' : 'bg-forest/5 text-forest group-hover:bg-amber'
                }`}>
                  {p.icon}
                </div>
                <div>
                  <p className="font-bold text-sm">{p.title}</p>
                  <p className={`text-[10px] uppercase tracking-widest font-bold opacity-40 ${
                    userProfile.role === p.id ? 'text-white' : 'text-forest'
                  }`}>
                    {userProfile.role === p.id ? 'Current Role' : 'Select Role'}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Account Actions */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <button className="flex-1 py-5 bg-forest text-white rounded-2xl font-bold hover:bg-amber hover:text-forest transition-all shadow-xl shadow-forest/10">
            Edit Profile Information
          </button>
          <button className="flex-1 py-5 border border-forest/10 text-forest font-bold rounded-2xl hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all">
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
};

const ProfileCard: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-8 rounded-[2rem] border border-forest/5 shadow-sm hover:shadow-xl hover:shadow-forest/5 transition-all duration-500 group"
  >
    <div className="w-12 h-12 bg-forest/5 text-forest rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber group-hover:text-forest transition-colors">
      {icon}
    </div>
    <p className="text-xs font-bold text-forest/40 uppercase tracking-widest mb-1">{label}</p>
    <h3 className="text-xl font-bold text-forest">{value}</h3>
  </motion.div>
);

const DetailItem: React.FC<{ label: string, value: string | number }> = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-xs font-bold text-forest/40 uppercase tracking-widest">{label}</p>
    <p className="text-lg font-medium text-forest">{value}</p>
  </div>
);
