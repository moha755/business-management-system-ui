import { useApp } from '../context/AppContext';
import { Users, ListTodo, CheckCircle2, Activity, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const { employees, tasks, companyInfo } = useApp();

  const activeEmployees = employees.filter(emp => emp.status === 'Active').length;
  const activeTasks = tasks.filter(task => task.status !== 'Done').length;
  const completedTasks = tasks.filter(task => task.status === 'Done').length;
  const totalTasks = tasks.length;

  const recentActivity = [
    { id: 1, action: 'New employee added', user: 'Sarah Johnson', time: '2 hours ago', type: 'employee' },
    { id: 2, action: 'Task completed', user: 'Mike Chen', time: '3 hours ago', type: 'task' },
    { id: 3, action: 'New task created', user: 'Emily Davis', time: '5 hours ago', type: 'task' },
    { id: 4, action: 'Employee status updated', user: 'James Wilson', time: '1 day ago', type: 'employee' },
  ];

  const stats = [
    {
      name: 'Total Employees',
      value: employees.length,
      active: activeEmployees,
      icon: Users,
      color: 'bg-blue-500',
      lightBg: 'bg-blue-50 dark:bg-blue-900/20',
      change: '+12%'
    },
    {
      name: 'Active Tasks',
      value: activeTasks,
      total: totalTasks,
      icon: ListTodo,
      color: 'bg-orange-500',
      lightBg: 'bg-orange-50 dark:bg-orange-900/20',
      change: '+8%'
    },
    {
      name: 'Completed Tasks',
      value: completedTasks,
      total: totalTasks,
      icon: CheckCircle2,
      color: 'bg-green-500',
      lightBg: 'bg-green-50 dark:bg-green-900/20',
      change: '+23%'
    },
    {
      name: 'Productivity',
      value: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) + '%' : '0%',
      icon: TrendingUp,
      color: 'bg-purple-500',
      lightBg: 'bg-purple-50 dark:bg-purple-900/20',
      change: '+5%'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Welcome back to {companyInfo?.name || 'Business Management System'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  {stat.name}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                {stat.active !== undefined && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {stat.active} active
                  </p>
                )}
                {stat.total !== undefined && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    of {stat.total} total
                  </p>
                )}
              </div>
              <div className={`${stat.lightBg} p-3 rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-600 dark:text-green-400">{stat.change}</span>
              <span className="text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Recent Activity
            </h2>
          </div>

          <div className="space-y-4">
            {recentActivity.length > 0 ? (
              recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'employee' 
                      ? 'bg-blue-100 dark:bg-blue-900/30' 
                      : 'bg-green-100 dark:bg-green-900/30'
                  }`}>
                    {activity.type === 'employee' ? (
                      <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <ListTodo className="w-4 h-4 text-green-600 dark:text-green-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {activity.action}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {activity.user}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {activity.time}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Activity className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400">No recent activity</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Quick Overview
          </h2>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <p className="text-sm opacity-90 mb-1">Task Completion Rate</p>
              <p className="text-2xl font-bold">
                {totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%
              </p>
              <div className="mt-3 bg-white/20 rounded-full h-2">
                <div 
                  className="bg-white rounded-full h-2 transition-all"
                  style={{ width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <span className="text-sm text-gray-600 dark:text-gray-400">To Do</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {tasks.filter(t => t.status === 'To Do').length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <span className="text-sm text-gray-600 dark:text-gray-400">In Progress</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {tasks.filter(t => t.status === 'In Progress').length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <span className="text-sm text-gray-600 dark:text-gray-400">Done</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {completedTasks}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
