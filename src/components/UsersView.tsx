import React, { useState, useMemo, useImperativeHandle, forwardRef } from 'react';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  UserX,
  UserCheck,
  ChevronDown,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from '../types';

const INITIAL_USERS: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@corpadmin.com',
    role: 'Admin',
    status: 'Active',
    joinedDate: '2024-01-15',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=60',
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    email: 'sarah.j@enterprise.com',
    role: 'Editor',
    status: 'Active',
    joinedDate: '2024-03-22',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=60',
  },
  {
    id: '3',
    name: 'Marcus Vance',
    email: 'm.vance@corpadmin.io',
    role: 'Support',
    status: 'Offline',
    joinedDate: '2024-05-10',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=60',
  },
  {
    id: '4',
    name: 'Aiko Tanaka',
    email: 'a.tanaka@tokyo.net',
    role: 'Viewer',
    status: 'Active',
    joinedDate: '2024-06-18',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&auto=format&fit=crop&q=60',
  },
  {
    id: '5',
    name: 'David Foster',
    email: 'd.foster@analytics.org',
    role: 'Viewer',
    status: 'Suspended',
    joinedDate: '2024-02-05',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=60',
  },
];

export interface UsersViewRef {
  openAddUserModal: () => void;
}

export const UsersView = forwardRef<UsersViewRef, {}>((_, ref) => {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'name' | 'joinedDate'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Viewer' as User['role'],
    status: 'Active' as User['status'],
  });

  // Expose the modal trigger so the parent App/Navbar can trigger it!
  useImperativeHandle(ref, () => ({
    openAddUserModal() {
      handleOpenAddModal();
    },
  }));

  const handleOpenAddModal = () => {
    setEditingUser(null);
    setFormData({
      name: '',
      email: '',
      role: 'Viewer',
      status: 'Active',
    });
    setModalOpen(true);
  };

  const handleOpenEditModal = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    });
    setModalOpen(true);
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Are you sure you want to permanently delete this user?')) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const handleToggleSuspend = (id: string) => {
    setUsers(
      users.map((u) => {
        if (u.id === id) {
          const newStatus: User['status'] = u.status === 'Suspended' ? 'Active' : 'Suspended';
          return { ...u, status: newStatus };
        }
        return u;
      })
    );
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Please fill out all required fields');
      return;
    }

    if (editingUser) {
      // Edit mode
      setUsers(
        users.map((u) =>
          u.id === editingUser.id
            ? { ...u, name: formData.name, email: formData.email, role: formData.role, status: formData.status }
            : u
        )
      );
    } else {
      // Add mode
      const newUser: User = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        role: formData.role,
        status: formData.status,
        joinedDate: new Date().toISOString().split('T')[0],
        avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 500000)}?w=80&auto=format&fit=crop&q=60`,
      };
      setUsers([newUser, ...users]);
    }
    setModalOpen(false);
  };

  // Filter & Sort Logic
  const filteredUsers = useMemo(() => {
    return users
      .filter((u) => {
        const matchesSearch =
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase());
        const matchesRole = roleFilter === 'All' || u.role === roleFilter;
        const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
        return matchesSearch && matchesRole && matchesStatus;
      })
      .sort((a, b) => {
        let valueA = a[sortBy].toLowerCase();
        let valueB = b[sortBy].toLowerCase();

        if (sortOrder === 'asc') {
          return valueA.localeCompare(valueB);
        } else {
          return valueB.localeCompare(valueA);
        }
      });
  }, [users, search, roleFilter, statusFilter, sortBy, sortOrder]);

  const toggleSort = (field: 'name' | 'joinedDate') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Add Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-sans text-stone-900 dark:text-white tracking-tight">User Management</h1>
          <p className="text-sm text-stone-500 dark:text-neutral-400">Manage user accounts, roles, access levels, and security flags.</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs font-bold rounded-lg shadow-md transition-all self-start sm:self-center cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New User</span>
        </button>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="bg-white dark:bg-neutral-900 p-4 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search Input */}
        <div className="relative w-full md:max-w-xs group">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-emerald-500 transition-colors" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-800 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none dark:text-slate-200 transition-all"
          />
        </div>

        {/* Action Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Role Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-semibold uppercase tracking-wider">Role</span>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
              <option value="Support">Support</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-semibold uppercase tracking-wider">Status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Offline">Offline</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-stone-50/50 dark:bg-neutral-950/40 border-b border-stone-100 dark:border-neutral-800 text-[11px] text-slate-400 font-bold uppercase tracking-wider font-mono">
                <th className="py-4 px-6 select-none cursor-pointer hover:text-slate-600 dark:hover:text-slate-200" onClick={() => toggleSort('name')}>
                  <div className="flex items-center gap-1">
                    <span>User / ID</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${sortBy === 'name' && sortOrder === 'desc' ? 'rotate-180' : ''}`} />
                  </div>
                </th>
                <th className="py-4 px-6">Role</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 select-none cursor-pointer hover:text-slate-600 dark:hover:text-slate-200" onClick={() => toggleSort('joinedDate')}>
                  <div className="flex items-center gap-1">
                    <span>Joined Date</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${sortBy === 'joinedDate' && sortOrder === 'desc' ? 'rotate-180' : ''}`} />
                  </div>
                </th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-neutral-800 text-xs">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 dark:text-slate-500 font-medium">
                    No users matching criteria found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-stone-50/50 dark:hover:bg-neutral-950/20 transition-colors">
                    {/* User Name & Details */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-9 h-9 rounded-full object-cover bg-stone-100"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-stone-900 dark:text-white truncate">{user.name}</p>
                          <p className="text-[11px] text-stone-400 truncate">{user.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Role */}
                    <td className="py-4 px-6">
                      <span className="font-semibold text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-neutral-800 px-2 py-1 rounded text-[11px]">
                        {user.role}
                      </span>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          user.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400'
                            : user.status === 'Offline'
                            ? 'bg-stone-100 text-stone-600 dark:bg-neutral-850 dark:text-neutral-400'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-400'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                          user.status === 'Active' ? 'bg-emerald-500' : user.status === 'Offline' ? 'bg-stone-400' : 'bg-rose-500'
                        }`} />
                        {user.status}
                      </span>
                    </td>

                    {/* Joined Date */}
                    <td className="py-4 px-6 text-stone-500 dark:text-neutral-400 font-medium">
                      {user.joinedDate}
                    </td>

                    {/* Action buttons */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEditModal(user)}
                          className="p-1.5 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-neutral-800/40 rounded-md transition-colors"
                          title="Edit user"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleToggleSuspend(user.id)}
                          className="p-1.5 text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-neutral-800/40 rounded-md transition-colors"
                          title={user.status === 'Suspended' ? 'Unsuspend' : 'Suspend'}
                        >
                          {user.status === 'Suspended' ? (
                            <UserCheck className="w-3.5 h-3.5" />
                          ) : (
                            <UserX className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-neutral-800/40 rounded-md transition-colors"
                          title="Delete User"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800 w-full max-w-md rounded-xl shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-stone-100 dark:border-neutral-800 flex justify-between items-center bg-stone-50 dark:bg-neutral-950/40">
                <h3 className="font-bold text-sm text-stone-900 dark:text-white">
                  {editingUser ? 'Modify User Profile' : 'Add New Enterprise User'}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-stone-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveUser} className="p-6 space-y-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter name (e.g. John Doe)"
                    className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none dark:text-slate-200 transition-all"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john.doe@corp.com"
                    className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none dark:text-slate-200 transition-all"
                  />
                </div>

                {/* Role and Status Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Access Role</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as User['role'] })}
                      className="w-full bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 px-3 py-2 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-700 dark:text-slate-300"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Editor">Editor</option>
                      <option value="Viewer">Viewer</option>
                      <option value="Support">Support</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Current Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as User['status'] })}
                      className="w-full bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 px-3 py-2 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-700 dark:text-slate-300"
                    >
                      <option value="Active">Active</option>
                      <option value="Offline">Offline</option>
                      <option value="Suspended">Suspended</option>
                    </select>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="pt-4 border-t border-stone-100 dark:border-neutral-800 flex justify-end gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 bg-stone-100 hover:bg-stone-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 font-bold rounded-lg text-slate-600 dark:text-stone-300 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 font-bold rounded-lg text-white transition-colors cursor-pointer"
                  >
                    {editingUser ? 'Save Updates' : 'Register User'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
});
