import React, { useState } from 'react';
import {
  Home,
  FolderOpen,
  Settings,
  ListTodo,
  Bell,
  Sun,
  Moon,
  User,
  Plus,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const mockData = {
  summary: {
    totalProjects: 18,
    earnings: 15200,
    tasksDue: 5,
  },
  monthlyEarnings: [
    { month: 'Jan', value: 800 },
    { month: 'Feb', value: 1200 },
    { month: 'Mar', value: 950 },
    { month: 'Apr', value: 1500 },
    { month: 'May', value: 1800 },
    { month: 'Jun', value: 2200 },
    { month: 'Jul', value: 1700 },
    { month: 'Aug', value: 2500 },
  ],
  recentActivity: [
    { id: 1, type: 'Project', title: 'Job Application Tracker Web App for client A', timestamp: '2 hours ago' },
    { id: 2, type: 'Task', title: 'Complete wireframes for client B', timestamp: '5 hours ago' },
    { id: 3, type: 'Payment', title: 'Received payment from client C', timestamp: '1 day ago' },
    { id: 4, type: 'Meeting', title: 'Client A Project Kickoff', timestamp: '2 days ago' },
    { id: 5, type: 'Task', title: 'Personal Blog App for client D', timestamp: '3 days ago' },
  ],
  projects: [
    { id: 1, name: 'Job Application Tracker Web App', status: 'Pending', deadline: '2025-08-15' },
    { id: 2, name: 'Personal Blog App', status: 'Completed', deadline: '2025-07-25' },
    { id: 3, name: 'Responsive Landing Page', status: 'Completed', deadline: '2025-08-01' },
    { id: 4, name: 'Real-Time Weather Dashboard', status: 'In Progress', deadline: '2025-08-10' },
    { id: 5, name: 'Task App Website', status: 'Completed', deadline: '2025-08-05' },
    { id: 6, name: 'Counter App', status: 'Completed', deadline: '2025-07-20' },
  ],
  tasks: [
    { id: 1, title: 'Build a Job Application Tracker Web App', project: 'Job Application Tracker', status: 'Pending', deadline: '2025-08-15' },
    { id: 2, title: 'Create a Personal Blog Homepage', project: 'Personal Blog App', status: 'Completed', deadline: '2025-07-25' },
    { id: 3, title: 'Build a Responsive Landing Page for a Tech Product', project: 'Responsive Landing Page', status: 'Completed', deadline: '2025-08-01' },
    { id: 4, title: 'Build a Real-Time Weather Dashboard Using an API', project: 'Real-Time Weather Dashboard', status: 'In Progress', deadline: '2025-08-10' },
    { id: 5, title: 'Build a One-Page Website for a Task App', project: 'Task App Website', status: 'Completed', deadline: '2025-08-05' },

  ],
  userProfile: {
    name: 'Demo User',
    email: 'demo.user@example.com',
    password: '• • • • • • • •',
  },
};

const App = () => {
  const [currentPage, setCurrentPage] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);
  // Default to a light theme as per the new color scheme
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage data={mockData} isDarkTheme={isDarkTheme} />;
      case 'projects':
        return <ProjectsPage data={mockData} isDarkTheme={isDarkTheme} />;
      case 'tasks':
        return <TasksPage data={mockData} isDarkTheme={isDarkTheme} />;
      case 'settings':
        return <SettingsPage data={mockData} isDarkTheme={isDarkTheme} />;
      default:
        return <OverviewPage data={mockData} isDarkTheme={isDarkTheme} />;
    }
  };

  return (
    <div className={`flex min-h-screen font-inter transition-colors duration-500 ${isDarkTheme ? 'bg-gray-950 text-white' : 'bg-gray-100 text-gray-900'}`}>
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} isDarkTheme={isDarkTheme} />
      <main className="flex-1 flex flex-col p-4 md:p-8 gap-6 md:gap-8">
        <Header 
          showNotifications={showNotifications} 
          setShowNotifications={setShowNotifications} 
          isDarkTheme={isDarkTheme} 
          toggleTheme={() => setIsDarkTheme(!isDarkTheme)} 
        />
        {renderPage()}
      </main>
    </div>
  );
};

const Sidebar = ({ currentPage, onPageChange, isDarkTheme }) => {
  const navItems = [
    { name: 'Dashboard', icon: <Home />, page: 'overview' },
    { name: 'Projects', icon: <FolderOpen />, page: 'projects' },
    { name: 'Tasks', icon: <ListTodo />, page: 'tasks' },
    { name: 'Settings', icon: <Settings />, page: 'settings' },
  ];

  const profileNameColor = isDarkTheme ? 'text-white' : 'text-gray-900';
  const profileRoleColor = isDarkTheme ? 'text-gray-400' : 'text-gray-500';
  const borderClass = isDarkTheme ? 'border-gray-800' : 'border-gray-200';
  const backgroundClass = isDarkTheme ? 'bg-gray-900' : 'bg-white';
  const buttonHoverClass = isDarkTheme ? 'hover:bg-gray-800' : 'hover:bg-gray-100';
  const textHoverClass = isDarkTheme ? 'hover:text-[#6EE7B7]' : 'hover:text-[#6EE7B7]';
  const linkColor = isDarkTheme ? 'text-gray-400' : 'text-gray-600';
  
  return (
    <aside className={`w-64 p-6 shadow-xl z-20 transition-all duration-500 ease-in-out ${backgroundClass} border-r ${borderClass}`}>
      <div className="flex flex-col h-full">
        <h2 className="text-3xl font-extrabold text-[#6EE7B7] mb-8 tracking-wide animate-pulse">
          FreelanceHub
        </h2>
        <nav className="flex-1 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onPageChange(item.page)}
              className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ease-in-out w-full text-left
                ${currentPage === item.page
                ? `bg-gradient-to-r from-[#FF6B6B] to-[#6EE7B7] text-white shadow-lg transform scale-105`
                : `${buttonHoverClass} ${linkColor} ${textHoverClass}`
                }
              `}
            >
              {item.icon}
              <span className="font-semibold text-lg">{item.name}</span>
            </button>
          ))}
        </nav>
        <div className={`mt-auto pt-8 border-t ${borderClass}`}>
          <div className="flex items-center gap-3">
            <div className="bg-[#FF6B6B] rounded-full h-10 w-10 flex items-center justify-center text-white font-bold">
              JF
            </div>
            <div>
              <p className={`font-medium ${profileNameColor}`}>Demo User</p>
              <p className={`text-sm ${profileRoleColor}`}>Freelancer</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Header = ({ showNotifications, setShowNotifications, isDarkTheme, toggleTheme }) => {
  const headerClasses = isDarkTheme ? 'bg-gray-900 text-white border-gray-800' : 'bg-white text-gray-900 border-gray-200';
  const buttonHoverClasses = isDarkTheme ? 'hover:bg-gray-800' : 'hover:bg-gray-200';
  const toggleIconColor = isDarkTheme ? 'text-[#6EE7B7]' : 'text-[#FF6B6B]';

  return (
    <header className={`p-4 md:p-6 rounded-3xl flex justify-between items-center shadow-lg transition-colors duration-500 ease-in-out ${headerClasses} border`}>
      <h1 className="text-2xl font-bold md:text-3xl text-[#FF6B6B]">Dashboard</h1>
      <div className="flex items-center gap-4 relative">
        <button
          onClick={toggleTheme}
          className={`p-2 rounded-full transition-colors duration-300 ${buttonHoverClasses} ${toggleIconColor}`}
        >
          {isDarkTheme ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
        </button>
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className={`relative p-2 rounded-full transition-colors duration-300 ${buttonHoverClasses}`}
        >
          <Bell className="h-6 w-6 text-[#FF6B6B]" />
          <span className="absolute top-1 right-1 h-3 w-3 bg-[#6EE7B7] rounded-full border-2 border-current animate-pulse"></span>
        </button>
        {showNotifications && <NotificationsDropdown isDarkTheme={isDarkTheme} />}
      </div>
    </header>
  );
};

const NotificationsDropdown = ({ isDarkTheme }) => {
  const mockActivities = [
    { id: 1, title: 'New design for client A', timestamp: '2 hours ago' },
    { id: 2, title: 'Received payment from client C', timestamp: '1 day ago' },
    { id: 3, title: 'Complete wireframes for client B', timestamp: '5 hours ago' },
  ];
  const dropdownClasses = isDarkTheme ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';
  const hoverClasses = isDarkTheme ? 'hover:bg-gray-700' : 'hover:bg-gray-100';
  const dividerClasses = isDarkTheme ? 'divide-gray-700' : 'divide-gray-200';
  const textClasses = isDarkTheme ? 'text-white' : 'text-gray-900';
  const titleClasses = isDarkTheme ? 'text-teal-400' : 'text-[#FF6B6B]';

  return (
    <div className={`absolute right-0 top-16 w-80 rounded-xl shadow-2xl overflow-hidden animate-fade-in z-30 border ${dropdownClasses}`}>
      <div className={`p-4 border-b ${dividerClasses}`}>
        <h3 className={`text-xl font-bold ${textClasses}`}>Notifications</h3>
      </div>
      <ul className={`divide-y ${dividerClasses}`}>
        {mockActivities.map(activity => (
          <li key={activity.id} className={`p-4 ${hoverClasses} transition-colors duration-200`}>
            <p className={`text-sm font-semibold ${titleClasses}`}>{activity.title}</p>
            <p className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>{activity.timestamp}</p>
          </li>
        ))}
      </ul>
      <div className={`p-4 text-center ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors duration-200`}>
        <a href="#" className={`text-sm font-medium ${textClasses} hover:underline`}>
          View all notifications
        </a>
      </div>
    </div>
  );
};

const OverviewPage = ({ data, isDarkTheme }) => {
  const { summary, recentActivity, monthlyEarnings } = data;
  const cardAnimation = 'transition-transform duration-300 hover:scale-[1.02] hover:shadow-2xl';
  const cardClasses = isDarkTheme ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';
  const textClasses = isDarkTheme ? 'text-white' : 'text-gray-900';
  const dividerClasses = isDarkTheme ? 'divide-gray-700' : 'divide-gray-200';
  const hoverClasses = isDarkTheme ? 'hover:bg-gray-700' : 'hover:bg-gray-100';

  return (
    <div className="flex flex-col gap-6 md:gap-8 animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-extrabold text-[#FF6B6B] mb-2">Overview</h2>
      
      {/* Summary Cards with new colors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className={`p-6 rounded-3xl shadow-xl flex flex-col justify-between h-40 border ${cardClasses} ${cardAnimation}`}>
          <div className="flex justify-between items-start">
            <span className="text-sm uppercase font-semibold text-gray-500">Total Projects</span>
            <div className="p-2 rounded-full bg-[#6EE7B7] text-white">
              <FolderOpen className="h-6 w-6" />
            </div>
          </div>
          <p className="text-4xl font-extrabold text-[#6EE7B7]">{summary.totalProjects}</p>
        </div>

        <div className={`p-6 rounded-3xl shadow-xl flex flex-col justify-between h-40 border ${cardClasses} ${cardAnimation}`}>
          <div className="flex justify-between items-start">
            <span className="text-sm uppercase font-semibold text-gray-500">Earnings</span>
            <div className="p-2 rounded-full bg-[#FFB6C1] text-white">
              <Plus className="h-6 w-6" />
            </div>
          </div>
          <p className="text-4xl font-extrabold text-[#FFB6C1]">${summary.earnings.toLocaleString()}</p>
        </div>

        <div className={`p-6 rounded-3xl shadow-xl flex flex-col justify-between h-40 border ${cardClasses} ${cardAnimation}`}>
          <div className="flex justify-between items-start">
            <span className="text-sm uppercase font-semibold text-gray-500">Tasks Due</span>
            <div className="p-2 rounded-full bg-[#FF6B6B] text-white">
              <ListTodo className="h-6 w-6" />
            </div>
          </div>
          <p className="text-4xl font-extrabold text-[#FF6B6B]">{summary.tasksDue}</p>
        </div>
      </div>
      
      {/* Chart and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`p-6 rounded-3xl shadow-xl flex flex-col h-80 animate-fade-in border ${cardClasses}`}>
          <h3 className={`text-xl font-bold mb-4 ${textClasses}`}>Monthly Earnings</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyEarnings}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <XAxis dataKey="month" stroke={isDarkTheme ? '#4B5563' : '#9CA3AF'} />
              <YAxis stroke={isDarkTheme ? '#4B5563' : '#9CA3AF'} />
              <Tooltip />
              <Bar dataKey="value" fill="#6EE7B7" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className={`p-6 rounded-3xl shadow-xl flex flex-col h-80 animate-fade-in border ${cardClasses}`}>
          <h3 className={`text-xl font-bold mb-4 ${textClasses}`}>Recent Activity</h3>
          <ul className={`divide-y ${dividerClasses} overflow-y-auto custom-scrollbar`}>
            {recentActivity.map((item) => (
              <li key={item.id} className={`py-3 flex items-center gap-3 ${hoverClasses}`}>
                <span className={`p-2 rounded-full ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-100'} text-[#FF6B6B]`}>
                  <User className="h-5 w-5" />
                </span>
                <div>
                  <p className={`text-sm font-semibold ${textClasses}`}>{item.title}</p>
                  <p className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>{item.timestamp}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const ProjectsPage = ({ data, isDarkTheme }) => {
  const { projects } = data;
  const containerClasses = isDarkTheme ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const hoverClasses = isDarkTheme ? 'hover:bg-gray-800' : 'hover:bg-gray-100';
  const tableDividerClasses = isDarkTheme ? 'divide-gray-800' : 'divide-gray-200';
  const textClasses = isDarkTheme ? 'text-white' : 'text-gray-900';
  const secondaryTextClasses = isDarkTheme ? 'text-gray-400' : 'text-gray-500';

  const StatusBadge = ({ status }) => {
    let colorClass = '';
    let textColor = '';
    switch (status) {
      case 'Completed':
        colorClass = 'bg-[#6EE7B7]';
        textColor = 'text-white';
        break;
      case 'In Progress':
        colorClass = 'bg-[#FF6B6B]';
        textColor = 'text-white';
        break;
      case 'Pending':
        colorClass = 'bg-[#FFB6C1]';
        textColor = 'text-gray-900';
        break;
      default:
        colorClass = 'bg-gray-400';
        textColor = 'text-white';
    }
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${textColor} ${colorClass}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="flex flex-col gap-6 md:gap-8 animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-extrabold text-[#FF6B6B]">Projects</h2>
      
      {/* Desktop Table View */}
      <div className={`hidden md:block p-6 rounded-3xl shadow-xl overflow-x-auto border ${containerClasses}`}>
        <table className={`min-w-full divide-y ${tableDividerClasses}`}>
          <thead>
            <tr>
              <th className={`px-6 py-3 text-left text-xs font-medium ${secondaryTextClasses} uppercase tracking-wider`}>
                Project Name
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${secondaryTextClasses} uppercase tracking-wider`}>
                Status
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${secondaryTextClasses} uppercase tracking-wider`}>
                Deadline
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${secondaryTextClasses} uppercase tracking-wider`}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className={`divide-y ${tableDividerClasses}`}>
            {projects.map((project) => (
              <tr key={project.id} className={`${hoverClasses} transition-colors duration-200`}>
                <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${textClasses}`}>
                  {project.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={project.status} />
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${secondaryTextClasses}`}>
                  {project.deadline}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <a href="#" className="text-[#FF6B6B] hover:text-[#6EE7B7]">
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="block md:hidden grid grid-cols-1 gap-4">
        {projects.map((project) => (
          <div key={project.id} className={`p-6 rounded-3xl shadow-xl border ${containerClasses} animate-fade-in-mobile`}>
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-[#FF6B6B]">{project.name}</h4>
              <StatusBadge status={project.status} />
            </div>
            <p className={`text-sm ${secondaryTextClasses}`}>Deadline: <span className={`font-medium ${textClasses}`}>{project.deadline}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
};

const TasksPage = ({ data, isDarkTheme }) => {
  const { tasks } = data;
  const cardClasses = isDarkTheme ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const textClasses = isDarkTheme ? 'text-white' : 'text-gray-900';
  const secondaryTextClasses = isDarkTheme ? 'text-gray-400' : 'text-gray-500';
  
  const StatusBadge = ({ status }) => {
    let colorClass = '';
    let textColor = '';
    switch (status) {
      case 'Completed':
        colorClass = 'bg-[#6EE7B7]';
        textColor = 'text-white';
        break;
      case 'In Progress':
        colorClass = 'bg-[#FF6B6B]';
        textColor = 'text-white';
        break;
      case 'Pending':
        colorClass = 'bg-[#FFB6C1]';
        textColor = 'text-gray-900';
        break;
      default:
        colorClass = 'bg-gray-400';
        textColor = 'text-white';
    }
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${textColor} ${colorClass}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="flex flex-col gap-6 md:gap-8 animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-extrabold text-[#FF6B6B]">Tasks</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.map(task => (
          <div key={task.id} className={`p-6 rounded-3xl shadow-xl border ${cardClasses} flex flex-col gap-2`}>
            <div className="flex justify-between items-start">
              <h3 className={`text-lg font-bold ${textClasses}`}>{task.title}</h3>
              <StatusBadge status={task.status} />
            </div>
            <p className={`text-sm ${secondaryTextClasses}`}>Project: <span className={`font-medium ${isDarkTheme ? 'text-[#6EE7B7]' : 'text-[#FF6B6B]'}`}>{task.project}</span></p>
            <p className={`text-sm ${secondaryTextClasses}`}>Deadline: <span className={`font-medium ${textClasses}`}>{task.deadline}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
};

const SettingsPage = ({ data, isDarkTheme }) => {
  const [profile, setProfile] = useState(data.userProfile);
  const containerClasses = isDarkTheme ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const inputBgClasses = isDarkTheme ? 'bg-gray-800' : 'bg-gray-100';
  const inputBorderClasses = isDarkTheme ? 'border-gray-700' : 'border-gray-200';
  const inputTextClasses = isDarkTheme ? 'text-white' : 'text-gray-900';
  const labelTextClasses = isDarkTheme ? 'text-gray-400' : 'text-gray-500';
  const focusRingClasses = isDarkTheme ? 'focus:border-teal-400 focus:ring-teal-400' : 'focus:border-[#6EE7B7] focus:ring-[#6EE7B7]';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prevProfile => ({ ...prevProfile, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Profile updated:', profile);
  };

  return (
    <div className="flex flex-col gap-6 md:gap-8 animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-extrabold text-[#FF6B6B]">Profile Settings</h2>
      
      <div className={`p-6 rounded-3xl shadow-xl w-full max-w-2xl border ${containerClasses}`}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col">
            <label htmlFor="name" className={`text-sm font-semibold mb-1 ${labelTextClasses}`}>Full Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={profile.name}
              onChange={handleChange}
              className={`p-3 rounded-lg border focus:outline-none focus:ring-1 ${inputBgClasses} ${inputBorderClasses} ${focusRingClasses} ${inputTextClasses}`}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="email" className={`text-sm font-semibold mb-1 ${labelTextClasses}`}>Email Address</label>
            <input
              type="email"
              name="email"
              id="email"
              value={profile.email}
              onChange={handleChange}
              className={`p-3 rounded-lg border focus:outline-none focus:ring-1 ${inputBgClasses} ${inputBorderClasses} ${focusRingClasses} ${inputTextClasses}`}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="password" className={`text-sm font-semibold mb-1 ${labelTextClasses}`}>Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={profile.password}
              onChange={handleChange}
              className={`p-3 rounded-lg border focus:outline-none focus:ring-1 ${inputBgClasses} ${inputBorderClasses} ${focusRingClasses} ${inputTextClasses}`}
            />
          </div>
          <div className="mt-4">
            <button
              type="submit"
              className="px-6 py-3 font-bold rounded-xl bg-gradient-to-r from-[#FF6B6B] to-[#6EE7B7] text-white shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default App;
