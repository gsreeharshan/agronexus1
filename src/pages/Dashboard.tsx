import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Tractor, 
  Map, 
  MessageSquare, 
  Settings, 
  LogOut,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Users,
  Calendar
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { PORTALS } from '../constants';

export const Dashboard: React.FC = () => {
  const { userProfile, logout, setCurrentView, chats } = useAppContext();

  if (!userProfile) {
    return (
      <div className="pt-32 pb-24 flex flex-col items-center justify-center min-h-[60vh]">
        <AlertCircle className="w-12 h-12 text-amber mb-4" />
        <h2 className="text-2xl font-display text-forest">Please sign in to view your dashboard</h2>
      </div>
    );
  }

  const portal = PORTALS.find(p => p.id === userProfile.role);

  const renderRoleContent = () => {
    switch (userProfile.role) {
      case 'laborer':
        return <LaborerDashboard />;
      case 'recruiter':
        return <RecruiterDashboard />;
      case 'machinery-owner':
        return <MachineryOwnerDashboard />;
      case 'machinery-renter':
        return <MachineryRenterDashboard />;
      case 'land-owner':
        return <LandOwnerDashboard />;
      case 'land-seeker':
        return <LandSeekerDashboard />;
      default:
        return <div>Select a role to see your dashboard</div>;
    }
  };

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 text-amber font-bold tracking-widest uppercase text-xs mb-3"
            >
              <LayoutDashboard className="w-4 h-4" />
              Personal Dashboard
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl text-forest font-display"
            >
              Welcome back, <span className="italic text-amber">{userProfile.name || 'Farmer'}</span>
            </motion.h1>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4"
          >
            <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border border-forest/5 shadow-sm">
              <div className="w-10 h-10 bg-forest text-amber rounded-xl flex items-center justify-center font-bold">
                {userProfile.name?.[0] || 'U'}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-forest/40 uppercase tracking-widest leading-none mb-1">Portal</p>
                <p className="text-sm font-bold text-forest leading-none">{portal?.title || 'User'}</p>
              </div>
            </div>
            <button 
              onClick={logout}
              className="p-4 bg-white text-forest/40 hover:text-red-500 rounded-2xl border border-forest/5 shadow-sm transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 space-y-2">
            <DashboardNavItem icon={<LayoutDashboard className="w-5 h-5" />} label="Overview" active />
            <DashboardNavItem 
              icon={<MessageSquare className="w-5 h-5" />} 
              label="Messages" 
              badge={chats.length > 0 ? chats.length : undefined} 
              onClick={() => setCurrentView('chat')}
            />
            <DashboardNavItem 
              icon={<Settings className="w-5 h-5" />} 
              label="Profile Settings" 
              onClick={() => setCurrentView('profile')}
            />
          </div>

          {/* Dynamic Content Area */}
          <div className="lg:col-span-3">
            {renderRoleContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardNavItem: React.FC<{ icon: React.ReactNode, label: string, active?: boolean, badge?: number, onClick?: () => void }> = ({ icon, label, active, badge, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${active ? 'bg-forest text-white shadow-xl shadow-forest/10' : 'text-forest/60 hover:bg-white hover:text-forest'}`}
  >
    <div className="flex items-center gap-4">
      {icon}
      <span className="font-bold text-sm tracking-wide">{label}</span>
    </div>
    {badge && (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${active ? 'bg-amber text-forest' : 'bg-amber/20 text-amber'}`}>
        {badge}
      </span>
    )}
  </button>
);

const StatCard: React.FC<{ label: string, value: string, icon: React.ReactNode, trend?: string }> = ({ label, value, icon, trend }) => (
  <div className="bg-white p-8 rounded-[2rem] border border-forest/5 shadow-sm hover:shadow-xl hover:shadow-forest/5 transition-all duration-500">
    <div className="flex items-center justify-between mb-6">
      <div className="w-12 h-12 bg-forest/5 text-forest rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      {trend && (
        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> {trend}
        </span>
      )}
    </div>
    <p className="text-xs font-bold text-forest/40 uppercase tracking-widest mb-1">{label}</p>
    <h3 className="text-3xl font-display text-forest">{value}</h3>
  </div>
);

const SectionHeader: React.FC<{ title: string, action?: string, onActionClick?: () => void }> = ({ title, action, onActionClick }) => (
  <div className="flex items-center justify-between mb-8">
    <h2 className="text-2xl font-display text-forest">{title}</h2>
    {action && (
      <button 
        onClick={onActionClick}
        className="text-sm font-bold text-amber hover:underline flex items-center gap-2"
      >
        {action}
      </button>
    )}
  </div>
);

// Role Specific Dashboards

const LaborerDashboard = () => {
  const { setCurrentView } = useAppContext();
  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard label="Jobs Applied" value="12" icon={<Briefcase className="w-6 h-6" />} trend="+2 this week" />
        <StatCard label="Earnings" value="₹ 8,400" icon={<TrendingUp className="w-6 h-6" />} />
        <StatCard label="Rating" value="4.8/5" icon={<CheckCircle2 className="w-6 h-6" />} />
      </div>
      
      <div>
        <SectionHeader title="Available Jobs Near You" action="View All" onActionClick={() => setCurrentView('marketplace')} />
        <div className="space-y-4">
          {[
            { title: 'Sugarcane Harvesting', location: 'Kolhapur, MH', pay: '₹ 600/day', date: 'Starts tomorrow' },
            { title: 'Paddy Planting', location: 'Satara, MH', pay: '₹ 550/day', date: 'In 3 days' },
            { title: 'Tractor Operator', location: 'Sangli, MH', pay: '₹ 800/day', date: 'Immediate' },
          ].map((job, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-forest/5 flex items-center justify-between hover:border-amber/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber/10 text-amber rounded-xl flex items-center justify-center">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-forest">{job.title}</h4>
                  <p className="text-xs text-forest/50">{job.location} • {job.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-forest">{job.pay}</p>
                <button 
                  onClick={() => setCurrentView('marketplace')}
                  className="text-xs font-bold text-amber uppercase tracking-widest mt-1"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const RecruiterDashboard = () => {
  const { setCurrentView } = useAppContext();
  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard label="Active Postings" value="3" icon={<Briefcase className="w-6 h-6" />} />
        <StatCard label="Total Hired" value="45" icon={<Users className="w-6 h-6" />} />
        <StatCard label="Upcoming Work" value="2 Days" icon={<Calendar className="w-6 h-6" />} />
      </div>

      <div>
        <SectionHeader 
          title="Your Active Postings" 
          action="Create New" 
          onActionClick={() => setCurrentView('marketplace')}
        />
        <div className="bg-white rounded-[2rem] border border-forest/5 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-forest/5">
              <tr>
                <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-forest/40">Job Title</th>
                <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-forest/40">Applicants</th>
                <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-forest/40">Status</th>
                <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-forest/40">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/5">
              {[
                { title: 'Cotton Picking', applicants: 12, status: 'Active' },
                { title: 'Soil Preparation', applicants: 8, status: 'Filled' },
              ].map((post, i) => (
                <tr key={i} className="hover:bg-forest/[0.02] transition-colors">
                  <td className="px-8 py-6 font-bold text-forest">{post.title}</td>
                  <td className="px-8 py-6 text-forest/60">{post.applicants} People</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${post.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-forest/10 text-forest/40'}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <button className="text-amber font-bold text-sm">Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const MachineryOwnerDashboard = () => {
  const { setCurrentView } = useAppContext();
  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard label="Machines Listed" value="4" icon={<Tractor className="w-6 h-6" />} />
        <StatCard label="Rental Income" value="₹ 42,000" icon={<TrendingUp className="w-6 h-6" />} trend="+15%" />
        <StatCard label="Active Rentals" value="2" icon={<Clock className="w-6 h-6" />} />
      </div>

      <div>
        <SectionHeader 
          title="Recent Rental Requests" 
          action="List New Machine" 
          onActionClick={() => setCurrentView('marketplace')}
        />
        <div className="space-y-4">
          {[
            { machine: 'Mahindra Arjun Novo', requester: 'Ramesh Kumar', duration: '3 Days', total: '₹ 10,500' },
            { machine: 'Sonalika Harvester', requester: 'Suresh Singh', duration: '1 Day', total: '₹ 12,000' },
          ].map((req, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-forest/5 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-forest/5 text-forest rounded-2xl flex items-center justify-center">
                  <Tractor className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-display text-forest">{req.machine}</h4>
                  <p className="text-sm text-forest/50">Requested by <span className="text-forest font-bold">{req.requester}</span> • {req.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right mr-4">
                  <p className="text-xs font-bold text-forest/40 uppercase tracking-widest">Earnings</p>
                  <p className="text-xl font-bold text-forest">{req.total}</p>
                </div>
                <button className="px-6 py-3 bg-forest text-white rounded-xl font-bold text-sm hover:bg-amber hover:text-forest transition-all">Accept</button>
                <button className="px-6 py-3 border border-forest/10 text-forest/40 rounded-xl font-bold text-sm hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all">Decline</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const MachineryRenterDashboard = () => {
  const { setCurrentView } = useAppContext();
  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard label="Active Rentals" value="1" icon={<Clock className="w-6 h-6" />} />
        <StatCard label="Total Spent" value="₹ 15,400" icon={<TrendingUp className="w-6 h-6" />} />
        <StatCard label="Saved Items" value="8" icon={<CheckCircle2 className="w-6 h-6" />} />
      </div>

      <div>
        <SectionHeader title="Your Active Rentals" action="Rent More" onActionClick={() => setCurrentView('marketplace')} />
        <div className="bg-white p-8 rounded-[2rem] border border-forest/5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-forest/5 rounded-2xl overflow-hidden">
              <img src="https://picsum.photos/seed/tractor/200/200" alt="Tractor" className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="text-2xl font-display text-forest">John Deere 5050 D</h4>
              <p className="text-sm text-forest/50">Rented from <span className="text-forest font-bold">Punjab Machinery Hub</span></p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-xs font-bold text-amber bg-amber/10 px-3 py-1 rounded-full">Due in 2 days</span>
                <span className="text-xs font-bold text-forest/40">₹ 2,800 / day</span>
              </div>
            </div>
          </div>
          <button 
            onClick={() => setCurrentView('marketplace')}
            className="px-8 py-4 bg-forest text-white rounded-2xl font-bold hover:bg-amber hover:text-forest transition-all"
          >
            Extend Rental
          </button>
        </div>
      </div>
    </div>
  );
};

const LandOwnerDashboard = () => {
  const { setCurrentView } = useAppContext();
  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard label="Plots Listed" value="2" icon={<Map className="w-6 h-6" />} />
        <StatCard label="Lease Inquiries" value="15" icon={<MessageSquare className="w-6 h-6" />} trend="+5 new" />
        <StatCard label="Annual Revenue" value="₹ 2.5L" icon={<TrendingUp className="w-6 h-6" />} />
      </div>

      <div>
        <SectionHeader 
          title="Manage Your Land" 
          action="Add New Plot" 
          onActionClick={() => setCurrentView('marketplace')}
        />
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: 'Black Soil Plot', size: '20 Acres', location: 'Nagpur, MH', status: 'Leased' },
            { title: 'Red Soil Farm', size: '12 Acres', location: 'Mysuru, KA', status: 'Available' },
          ].map((land, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-forest/5 hover:shadow-xl transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-forest/5 text-forest rounded-2xl flex items-center justify-center group-hover:bg-amber group-hover:text-forest transition-colors">
                  <Map className="w-6 h-6" />
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${land.status === 'Leased' ? 'bg-forest/10 text-forest/40' : 'bg-emerald-50 text-emerald-600'}`}>
                  {land.status}
                </span>
              </div>
              <h4 className="text-2xl font-display text-forest mb-2">{land.title}</h4>
              <p className="text-sm text-forest/50 mb-6">{land.size} • {land.location}</p>
              <div className="flex items-center gap-3">
                <button className="flex-1 py-3 bg-forest text-white rounded-xl font-bold text-sm">Edit Details</button>
                <button className="flex-1 py-3 border border-forest/10 text-forest font-bold text-sm">View Inquiries</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LandSeekerDashboard = () => {
  const { setCurrentView } = useAppContext();
  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard label="Applications" value="4" icon={<Briefcase className="w-6 h-6" />} />
        <StatCard label="Saved Plots" value="12" icon={<CheckCircle2 className="w-6 h-6" />} />
        <StatCard label="Budget Range" value="₹ 1L - 2L" icon={<TrendingUp className="w-6 h-6" />} />
      </div>

      <div>
        <SectionHeader title="Your Applications" action="Find Land" onActionClick={() => setCurrentView('marketplace')} />
        <div className="space-y-4">
          {[
            { title: 'Fertile Black Soil Plot', owner: 'Vikram Singh', status: 'Under Review', date: 'Applied 3 days ago' },
            { title: 'Riverfront Farm Land', owner: 'Anil Deshmukh', status: 'Interview Scheduled', date: 'Applied 1 week ago' },
          ].map((app, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-forest/5 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-forest/5 text-forest rounded-2xl flex items-center justify-center">
                  <Map className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-display text-forest">{app.title}</h4>
                  <p className="text-sm text-forest/50">Owner: <span className="text-forest font-bold">{app.owner}</span> • {app.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className={`px-4 py-2 rounded-xl text-xs font-bold ${app.status === 'Under Review' ? 'bg-amber/10 text-amber' : 'bg-emerald-50 text-emerald-600'}`}>
                  {app.status}
                </span>
                <button 
                  onClick={() => setCurrentView('chat')}
                  className="text-forest/40 hover:text-forest transition-colors"
                >
                  <MessageSquare className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
