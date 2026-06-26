import React, { useState, useMemo, useImperativeHandle, forwardRef } from 'react';
import {
  Search,
  Package,
  AlertTriangle,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  CheckCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { InventoryItem } from '../types';

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: '1', sku: 'CORP-SVR-09', name: 'Standard Virtual Instance Node', category: 'Computing', price: 129.0, stock: 154, status: 'In Stock' },
  { id: '2', sku: 'CORP-DB-REPL', name: 'Encrypted PostgreSQL Replication Host', category: 'Databases', price: 349.0, stock: 12, status: 'Low Stock' },
  { id: '3', sku: 'CORP-CDN-EDGE', name: 'Global Network Edge Container', category: 'Networking', price: 45.0, stock: 89, status: 'In Stock' },
  { id: '4', sku: 'CORP-SEC-AUTH', name: 'Hardware Security Key Module', category: 'Security', price: 12.5, stock: 0, status: 'Out of Stock' },
  { id: '5', sku: 'CORP-STR-S3EX', name: 'High-Throughput Block Storage Node', category: 'Storage', price: 89.0, stock: 6, status: 'Low Stock' },
];

export interface InventoryViewRef {
  openAddItemModal: () => void;
}

export const InventoryView = forwardRef<InventoryViewRef, {}>((_, ref) => {
  const [items, setItems] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    sku: '',
    name: '',
    category: 'Computing',
    price: 0,
    stock: 10,
  });

  useImperativeHandle(ref, () => ({
    openAddItemModal() {
      handleOpenAddModal();
    },
  }));

  const handleOpenAddModal = () => {
    setFormData({
      sku: '',
      name: '',
      category: 'Computing',
      price: 0,
      stock: 10,
    });
    setModalOpen(true);
  };

  const getStatus = (stock: number): InventoryItem['status'] => {
    if (stock <= 0) return 'Out of Stock';
    if (stock <= 15) return 'Low Stock';
    return 'In Stock';
  };

  const adjustStock = (id: string, amount: number) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const newStock = Math.max(0, item.stock + amount);
          return {
            ...item,
            stock: newStock,
            status: getStatus(newStock),
          };
        }
        return item;
      })
    );
  };

  const handleDeleteItem = (id: string) => {
    if (confirm('Delete this product from your inventory registry?')) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.sku.trim()) {
      alert('Fill out all fields');
      return;
    }

    const newItem: InventoryItem = {
      id: Date.now().toString(),
      sku: formData.sku,
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      stock: Number(formData.stock),
      status: getStatus(formData.stock),
    };

    setItems([newItem, ...items]);
    setModalOpen(false);
  };

  // Compute metrics
  const stats = useMemo(() => {
    let total = items.length;
    let inStock = items.filter((i) => i.status === 'In Stock').length;
    let lowStock = items.filter((i) => i.status === 'Low Stock').length;
    let outOfStock = items.filter((i) => i.status === 'Out of Stock').length;
    return { total, inStock, lowStock, outOfStock };
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [items, search, categoryFilter, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Header and Add Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-sans text-stone-900 dark:text-white tracking-tight">Infrastructure Inventory</h1>
          <p className="text-sm text-slate-500 dark:text-neutral-400">Track server nodes, databases replication blocks, and edge node distribution.</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs font-bold rounded-lg shadow-md transition-all self-start sm:self-center cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Node</span>
        </button>
      </div>

      {/* Stock Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-5 rounded-2xl shadow-xs flex items-center gap-4">
          <div className="p-3 bg-teal-50 dark:bg-teal-950/30 text-teal-500 rounded-lg">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Total Registries</p>
            <p className="text-xl font-bold text-stone-900 dark:text-white font-mono">{stats.total}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-5 rounded-2xl shadow-xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 rounded-lg">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Operational (In Stock)</p>
            <p className="text-xl font-bold text-stone-900 dark:text-white font-mono">{stats.inStock}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-5 rounded-2xl shadow-xs flex items-center gap-4">
          <div className="p-3 bg-amber-50 dark:bg-amber-950/30 text-amber-500 rounded-lg">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Critical Resource Warns</p>
            <p className="text-xl font-bold text-stone-900 dark:text-white font-mono">{stats.lowStock}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-5 rounded-2xl shadow-xs flex items-center gap-4">
          <div className="p-3 bg-rose-50 dark:bg-rose-950/30 text-rose-500 rounded-lg">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Exhausted Nodes (Out of Stock)</p>
            <p className="text-xl font-bold text-stone-900 dark:text-white font-mono">{stats.outOfStock}</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Row */}
      <div className="bg-white dark:bg-neutral-900 p-4 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full md:max-w-xs group">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-emerald-500 transition-colors" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or SKU..."
            className="w-full pl-10 pr-4 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-800 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none dark:text-slate-200 transition-all"
          />
        </div>

        {/* Filter Selection */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-stone-400 font-semibold uppercase tracking-wider">Category</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-stone-300 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="All">All Categories</option>
              <option value="Computing">Computing</option>
              <option value="Databases">Databases</option>
              <option value="Networking">Networking</option>
              <option value="Security">Security</option>
              <option value="Storage">Storage</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-stone-400 font-semibold uppercase tracking-wider">Status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-stone-300 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="All">All Status</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid inventory list */}
      <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-stone-50/50 dark:bg-neutral-950/40 border-b border-stone-100 dark:border-neutral-800 text-[11px] text-slate-400 font-bold uppercase tracking-wider font-mono">
                <th className="py-4 px-6">SKU / Item</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Avg Cost / mo</th>
                <th className="py-4 px-6">Node Allocation (Stock)</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-neutral-800 text-xs">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400 dark:text-slate-500 font-medium">
                    No items found matching filter parameters.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-50/50 dark:hover:bg-neutral-950/20 transition-colors">
                    {/* SKU / Name */}
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">{item.sku}</p>
                        <p className="font-bold text-stone-900 dark:text-white mt-0.5">{item.name}</p>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-6 text-slate-500 dark:text-slate-400 font-medium">
                      {item.category}
                    </td>

                    {/* Price */}
                    <td className="py-4 px-6 font-semibold text-stone-700 dark:text-slate-300">
                      ${item.price.toFixed(2)}
                    </td>

                    {/* Stock level controller */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => adjustStock(item.id, -1)}
                          disabled={item.stock <= 0}
                          className="p-1 border border-stone-200 dark:border-neutral-700 rounded-md hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-500 disabled:opacity-40 transition-colors"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono text-sm font-bold text-stone-900 dark:text-white w-8 text-center">{item.stock}</span>
                        <button
                          onClick={() => adjustStock(item.id, 1)}
                          className="p-1 border border-stone-200 dark:border-neutral-700 rounded-md hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-500 transition-colors"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === 'In Stock'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400'
                            : item.status === 'Low Stock'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-400'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    {/* Action Column */}
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-md transition-colors"
                        title="Remove registry Node"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Node Registry */}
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
                <h3 className="font-bold text-sm text-stone-900 dark:text-white">Register Infrastructure Node</h3>
              </div>
              <form onSubmit={handleSaveItem} className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">SKU Code Prefix *</label>
                  <input
                    type="text"
                    required
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value.toUpperCase() })}
                    placeholder="E.g. CORP-SVR-09"
                    className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none dark:text-slate-200 font-mono transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Resource Allocation Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Instance details (e.g. GPU Computing Core)"
                    className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none dark:text-slate-200 transition-all"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-1 space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 px-3 py-2 rounded-lg text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="Computing">Computing</option>
                      <option value="Databases">Databases</option>
                      <option value="Networking">Networking</option>
                      <option value="Security">Security</option>
                      <option value="Storage">Storage</option>
                    </select>
                  </div>

                  <div className="col-span-1 space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Cost / mo</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono text-slate-700 dark:text-slate-300"
                    />
                  </div>

                  <div className="col-span-1 space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Quantity</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono text-slate-700 dark:text-slate-300"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 dark:border-neutral-800 flex justify-end gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 bg-stone-100 hover:bg-stone-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 font-bold rounded-lg text-slate-600 dark:text-stone-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 font-bold rounded-lg text-white cursor-pointer"
                  >
                    Register Node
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
