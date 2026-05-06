import React, { useState } from 'react';
import { LogOut, Users, FileText, Settings, Mail, BarChart3, Menu, X, Edit, Trash2, Plus, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('overview');

  // Mock data for demonstration
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce solution',
      status: 'completed',
      tech: ['React', 'Node.js', 'MongoDB'],
      github: 'https://github.com',
      demo: 'https://demo.example.com'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management',
      status: 'in-progress',
      tech: ['React', 'TypeScript', 'PostgreSQL'],
      github: 'https://github.com',
      demo: 'https://demo.example.com'
    }
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john@example.com',
      message: 'Great portfolio! Would like to discuss a project.',
      date: '2024-01-15',
      read: false
    }
  ]);

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 size={20} /> },
    { id: 'projects', label: 'Projects', icon: <FileText size={20} /> },
    { id: 'messages', label: 'Messages', icon: <Mail size={20} /> },
    { id: 'users', label: 'Users', icon: <Users size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> }
  ];

  const handleLogout = () => {
    logout();
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold gradient-text">Dashboard Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="glass-effect rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <FileText className="text-accent-50" size={24} />
                  <span className="text-xs text-gray-400">Total</span>
                </div>
                <div className="text-3xl font-bold gradient-text">12</div>
                <div className="text-gray-400 text-sm">Projects</div>
              </div>
              
              <div className="glass-effect rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Mail className="text-accent-50" size={24} />
                  <span className="text-xs text-gray-400">New</span>
                </div>
                <div className="text-3xl font-bold gradient-text">5</div>
                <div className="text-gray-400 text-sm">Messages</div>
              </div>
              
              <div className="glass-effect rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="text-accent-50" size={24} />
                  <span className="text-xs text-gray-400">Active</span>
                </div>
                <div className="text-3xl font-bold gradient-text">89</div>
                <div className="text-gray-400 text-sm">Visitors</div>
              </div>
              
              <div className="glass-effect rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <BarChart3 className="text-accent-50" size={24} />
                  <span className="text-xs text-gray-400">Growth</span>
                </div>
                <div className="text-3xl font-bold gradient-text">+24%</div>
                <div className="text-gray-400 text-sm">This Month</div>
              </div>
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold gradient-text">Manage Projects</h2>
              <button className="btn-primary bg-gradient-to-r from-accent-50 to-accent-100 text-white flex items-center space-x-2">
                <Plus size={20} />
                <span>Add Project</span>
              </button>
            </div>
            
            <div className="glass-effect rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-primary-300/30">
                    <tr>
                      <th className="text-left p-4 text-gray-300">Title</th>
                      <th className="text-left p-4 text-gray-300">Status</th>
                      <th className="text-left p-4 text-gray-300">Tech Stack</th>
                      <th className="text-left p-4 text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project) => (
                      <tr key={project.id} className="border-b border-primary-300/20 hover:bg-white/5 transition-colors duration-200">
                        <td className="p-4">
                          <div>
                            <div className="font-medium text-gray-200">{project.title}</div>
                            <div className="text-sm text-gray-400">{project.description}</div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            project.status === 'completed' 
                              ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                              : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                          }`}>
                            {project.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech, index) => (
                              <span key={index} className="tech-badge text-xs">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex space-x-2">
                            <button className="p-2 rounded-lg glass-effect hover:bg-accent-50/10 transition-colors duration-200">
                              <Eye size={16} className="text-gray-400" />
                            </button>
                            <button className="p-2 rounded-lg glass-effect hover:bg-accent-50/10 transition-colors duration-200">
                              <Edit size={16} className="text-gray-400" />
                            </button>
                            <button className="p-2 rounded-lg glass-effect hover:bg-red-500/20 transition-colors duration-200">
                              <Trash2 size={16} className="text-gray-400" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'messages':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold gradient-text">Contact Messages</h2>
            
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="glass-effect rounded-xl p-6 hover-lift">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-semibold text-accent-50">{message.name}</div>
                      <div className="text-sm text-gray-400">{message.email}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400">{message.date}</div>
                      {!message.read && (
                        <span className="inline-block mt-1 px-2 py-1 bg-accent-50/20 text-accent-50 text-xs rounded-full">
                          New
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-300">{message.message}</p>
                  <div className="mt-4 flex space-x-3">
                    <button className="btn-secondary text-sm">Reply</button>
                    <button className="btn-secondary text-sm">Archive</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold gradient-text">Settings</h2>
            
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-lg font-semibold text-accent-50 mb-4">Profile Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    defaultValue={user?.name || 'BAKOMEJE N NOEL'}
                    className="w-full px-4 py-2 rounded-lg bg-primary-100/50 border border-primary-300/30 text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-50 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue={user?.email || 'admin@example.com'}
                    className="w-full px-4 py-2 rounded-lg bg-primary-100/50 border border-primary-300/30 text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-50 focus:border-transparent"
                  />
                </div>
                <button className="btn-primary bg-gradient-to-r from-accent-50 to-accent-100 text-white">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-primary-100 to-primary-50">
      {/* Header */}
      <header className="glass-effect border-b border-primary-300/30">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-300 hover:text-accent-50 transition-colors duration-200"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-xl font-bold gradient-text">Admin Dashboard</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm font-medium text-gray-200">{user?.name || 'Admin User'}</div>
              <div className="text-xs text-gray-400">{user?.email || 'admin@example.com'}</div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg glass-effect hover:bg-red-500/20 transition-colors duration-200 text-gray-300 hover:text-red-300"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 overflow-hidden glass-effect border-r border-primary-300/30 min-h-[calc(100vh-73px)]`}>
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-accent-50/20 to-accent-100/20 text-accent-50 border border-accent-50/30'
                    : 'text-gray-300 hover:bg-white/10 hover:text-accent-50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
