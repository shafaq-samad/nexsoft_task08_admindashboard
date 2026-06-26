import { useState } from 'react';
import {
  FileText,
  Download,
  Trash2,
  Filter,
  Plus,
  RefreshCw,
  Mail,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GeneratedReport } from '../types';

const INITIAL_REPORTS: GeneratedReport[] = [
  { id: '1', name: 'Q2_Corporate_Security_Audit', type: 'Security', format: 'PDF', date: '2026-06-20', size: '2.4 MB', status: 'Completed' },
  { id: '2', name: 'Annual_Financial_System_Revenues', type: 'Financial', format: 'XLSX', date: '2026-06-15', size: '15.8 MB', status: 'Completed' },
  { id: '3', name: 'Database_Latency_Replication_Overhead', type: 'Performance', format: 'CSV', date: '2026-06-10', size: '512 KB', status: 'Completed' },
  { id: '4', name: 'Infrastructure_Capacity_Node_Forecast', type: 'Inventory', format: 'PDF', date: '2026-06-05', size: '1.2 MB', status: 'Completed' },
  { id: '5', name: 'Compliance_And_Access_Control_List', type: 'Security', format: 'PDF', date: '2026-06-25', size: '0 KB', status: 'Processing' },
];

export function ReportsView() {
  const [reports, setReports] = useState<GeneratedReport[]>(INITIAL_REPORTS);
  const [filterType, setFilterType] = useState('All');
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handleDeleteReport = (id: string) => {
    if (confirm('Delete this report from your archived list?')) {
      setReports(reports.filter((r) => r.id !== id));
    }
  };

  const handleRequestReport = () => {
    const reportNames = [
      'Edge_Routing_Failover_Statistics',
      'Container_CPU_Peak_Overload',
      'User_Lifecycle_And_Retention_KPIs',
      'Global_Inbound_API_Latency_Index',
    ];
    const types: GeneratedReport['type'][] = ['Performance', 'Performance', 'Financial', 'Security'];
    const formats: GeneratedReport['format'][] = ['CSV', 'PDF', 'XLSX', 'PDF'];

    const randomIndex = Math.floor(Math.random() * reportNames.length);

    const newReport: GeneratedReport = {
      id: Date.now().toString(),
      name: `${reportNames[randomIndex]}_${new Date().getFullYear()}`,
      type: types[randomIndex],
      format: formats[randomIndex],
      date: new Date().toISOString().split('T')[0],
      size: '0 KB',
      status: 'Processing',
    };

    setReports([newReport, ...reports]);
    setToastMsg('Report generation initialized in background node');
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      // Simulate completed state after 5 seconds
      setReports((prev) =>
        prev.map((r) =>
          r.id === newReport.id
            ? { ...r, size: `${(Math.random() * 5 + 1).toFixed(1)} MB`, status: 'Completed' as const }
            : r
        )
      );
    }, 5000);
  };

  const handleDownloadReport = (name: string, format: string) => {
    setToastMsg(`Downloading ${name}.${format.toLowerCase()}`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const handleEmailReport = (name: string) => {
    setToastMsg(`Dispatched secure link for ${name} to support@corpadmin.com`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const filteredReports = reports.filter((r) => filterType === 'All' || r.type === filterType);

  return (
    <div className="space-y-6">
      {/* Header and Add Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-sans text-stone-900 dark:text-white tracking-tight">System Reports</h1>
          <p className="text-sm text-slate-500 dark:text-neutral-400">Generate on-demand analytical reviews, security audits, and budget matrices.</p>
        </div>
        <button
          onClick={handleRequestReport}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs font-bold rounded-lg shadow-md transition-all self-start sm:self-center cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Request New Report</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="bg-white dark:bg-neutral-900 p-4 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-stone-400 font-semibold uppercase tracking-wider">Report Type</span>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-750 dark:text-slate-350 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="All">All Types</option>
            <option value="Performance">Performance</option>
            <option value="Financial">Financial</option>
            <option value="Security">Security</option>
            <option value="Inventory">Inventory</option>
          </select>
        </div>

        <button
          onClick={() => {
            setReports(INITIAL_REPORTS);
            setToastMsg('Registry logs synchronized with storage bucket');
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2000);
          }}
          className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Registry</span>
        </button>
      </div>

      {/* Reports Grid / Table */}
      <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-stone-50/50 dark:bg-neutral-950/40 border-b border-stone-100 dark:border-neutral-800 text-[11px] text-slate-400 font-bold uppercase tracking-wider font-mono">
                <th className="py-4 px-6">Report Name</th>
                <th className="py-4 px-6">Classification</th>
                <th className="py-4 px-6">Format</th>
                <th className="py-4 px-6">Generated Date</th>
                <th className="py-4 px-6">Size</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-neutral-800 text-xs">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-stone-50/50 dark:hover:bg-neutral-950/20 transition-colors">
                  {/* Name with File Icon */}
                  <td className="py-4 px-6 font-semibold">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-stone-100 dark:bg-neutral-800 text-slate-500 rounded-lg">
                        <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <span className="text-stone-900 dark:text-white font-mono text-[12px]">{report.name}</span>
                    </div>
                  </td>

                  {/* Classification */}
                  <td className="py-4 px-6">
                    <span className="font-semibold text-[10px] text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-neutral-800 px-2 py-0.5 rounded uppercase tracking-wider">
                      {report.type}
                    </span>
                  </td>

                  {/* Format */}
                  <td className="py-4 px-6 text-slate-500 dark:text-slate-400 font-bold">
                    {report.format}
                  </td>

                  {/* Date */}
                  <td className="py-4 px-6 text-slate-500 dark:text-slate-400">
                    {report.date}
                  </td>

                  {/* Size */}
                  <td className="py-4 px-6 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                    {report.size}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-right">
                    {report.status === 'Processing' ? (
                      <span className="inline-flex items-center text-amber-500 text-[10px] font-bold uppercase tracking-wider font-mono select-none">
                        <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                        Generating
                      </span>
                    ) : (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleDownloadReport(report.name, report.format)}
                          className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-stone-50 dark:hover:bg-neutral-800/40 rounded-md transition-colors"
                          title="Download file"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleEmailReport(report.name)}
                          className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-stone-50 dark:hover:bg-neutral-800/40 rounded-md transition-colors"
                          title="Send to email list"
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteReport(report.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-stone-50 dark:hover:bg-neutral-800/40 rounded-md transition-colors"
                          title="Remove report record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-slate-800 dark:border-slate-200 z-50 text-xs font-bold"
          >
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
