import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'To Do' | 'In Progress' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
  assignedTo: string;
  createdAt: string;
}

export interface User {
  email: string;
  name: string;
  role?: string;
}

export interface CompanyInfo {
  name: string;
  businessType: string;
  companySize: string;
}

interface AppContextType {
  user: User | null;
  employees: Employee[];
  tasks: Task[];
  companyInfo: CompanyInfo | null;
  theme: 'light' | 'dark';
  notifications: boolean;
  isOnboarded: boolean;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string, name: string) => boolean;
  logout: () => void;
  completeOnboarding: (data: any) => void;
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, employee: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  updateCompanyInfo: (info: Partial<CompanyInfo>) => void;
  toggleTheme: () => void;
  toggleNotifications: () => void;
  resetApp: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USER: 'bms_user',
  EMPLOYEES: 'bms_employees',
  TASKS: 'bms_tasks',
  COMPANY_INFO: 'bms_company_info',
  THEME: 'bms_theme',
  NOTIFICATIONS: 'bms_notifications',
  ONBOARDED: 'bms_onboarded',
  USERS: 'bms_users'
};

const mockEmployees: Employee[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah@company.com', role: 'Designer', status: 'Active' },
  { id: '2', name: 'Mike Chen', email: 'mike@company.com', role: 'Developer', status: 'Active' },
  { id: '3', name: 'Emily Davis', email: 'emily@company.com', role: 'Manager', status: 'Active' },
  { id: '4', name: 'James Wilson', email: 'james@company.com', role: 'Developer', status: 'Inactive' },
];

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design landing page',
    description: 'Create mockups for the new landing page',
    status: 'In Progress',
    priority: 'High',
    assignedTo: '1',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Fix authentication bug',
    description: 'Users unable to login with special characters',
    status: 'To Do',
    priority: 'High',
    assignedTo: '2',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Update documentation',
    description: 'Add new API endpoints to docs',
    status: 'Done',
    priority: 'Low',
    assignedTo: '3',
    createdAt: new Date().toISOString()
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [notifications, setNotifications] = useState(true);
  const [isOnboarded, setIsOnboarded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
    const storedEmployees = localStorage.getItem(STORAGE_KEYS.EMPLOYEES);
    const storedTasks = localStorage.getItem(STORAGE_KEYS.TASKS);
    const storedCompany = localStorage.getItem(STORAGE_KEYS.COMPANY_INFO);
    const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    const storedNotifications = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    const storedOnboarded = localStorage.getItem(STORAGE_KEYS.ONBOARDED);

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedEmployees) {
      setEmployees(JSON.parse(storedEmployees));
    } else {
      setEmployees(mockEmployees);
    }
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      setTasks(mockTasks);
    }
    if (storedCompany) setCompanyInfo(JSON.parse(storedCompany));
    if (storedTheme) setTheme(JSON.parse(storedTheme));
    if (storedNotifications) setNotifications(JSON.parse(storedNotifications));
    if (storedOnboarded) setIsOnboarded(JSON.parse(storedOnboarded));
  }, []);

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const login = (email: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);
    
    if (foundUser) {
      const userData = { email: foundUser.email, name: foundUser.name };
      setUser(userData);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const register = (email: string, password: string, name: string): boolean => {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    
    if (users.find((u: any) => u.email === email)) {
      return false; // User already exists
    }
    
    users.push({ email, password, name });
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
  };

  const completeOnboarding = (data: any) => {
    const { companyName, businessType, companySize, adminName, adminEmail, adminRole, theme: selectedTheme, notifications: notifEnabled } = data;
    
    const company = {
      name: companyName,
      businessType,
      companySize
    };
    
    setCompanyInfo(company);
    setTheme(selectedTheme);
    setNotifications(notifEnabled);
    setIsOnboarded(true);
    
    if (user) {
      setUser({ ...user, name: adminName, role: adminRole });
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify({ ...user, name: adminName, role: adminRole }));
    }
    
    localStorage.setItem(STORAGE_KEYS.COMPANY_INFO, JSON.stringify(company));
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(selectedTheme));
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifEnabled));
    localStorage.setItem(STORAGE_KEYS.ONBOARDED, JSON.stringify(true));
  };

  const addEmployee = (employee: Omit<Employee, 'id'>) => {
    const newEmployee = { ...employee, id: Date.now().toString() };
    const updated = [...employees, newEmployee];
    setEmployees(updated);
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(updated));
  };

  const updateEmployee = (id: string, employee: Partial<Employee>) => {
    const updated = employees.map(emp => emp.id === id ? { ...emp, ...employee } : emp);
    setEmployees(updated);
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(updated));
  };

  const deleteEmployee = (id: string) => {
    const updated = employees.filter(emp => emp.id !== id);
    setEmployees(updated);
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(updated));
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask = { ...task, id: Date.now().toString(), createdAt: new Date().toISOString() };
    const updated = [...tasks, newTask];
    setTasks(updated);
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(updated));
  };

  const updateTask = (id: string, task: Partial<Task>) => {
    const updated = tasks.map(t => t.id === id ? { ...t, ...task } : t);
    setTasks(updated);
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(updated));
  };

  const deleteTask = (id: string) => {
    const updated = tasks.filter(t => t.id !== id);
    setTasks(updated);
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(updated));
  };

  const updateCompanyInfo = (info: Partial<CompanyInfo>) => {
    const updated = { ...companyInfo, ...info } as CompanyInfo;
    setCompanyInfo(updated);
    localStorage.setItem(STORAGE_KEYS.COMPANY_INFO, JSON.stringify(updated));
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(newTheme));
  };

  const toggleNotifications = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(newValue));
  };

  const resetApp = () => {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
    setEmployees(mockEmployees);
    setTasks(mockTasks);
    setCompanyInfo(null);
    setTheme('light');
    setNotifications(true);
    setIsOnboarded(false);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        employees,
        tasks,
        companyInfo,
        theme,
        notifications,
        isOnboarded,
        login,
        register,
        logout,
        completeOnboarding,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        addTask,
        updateTask,
        deleteTask,
        updateCompanyInfo,
        toggleTheme,
        toggleNotifications,
        resetApp
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
