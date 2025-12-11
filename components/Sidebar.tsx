import React from 'react';
import { PatientData, SystemState } from '../types';
import { CheckCircle2, Circle, ShieldCheck, Database, User, Calendar, MapPin, Phone } from 'lucide-react';

interface SidebarProps {
  data: PatientData;
  systemState: SystemState;
}

const Sidebar: React.FC<SidebarProps> = ({ data, systemState }) => {
  const fields = [
    { key: 'fullName', label: 'Nama Lengkap', icon: User, value: data.fullName },
    { key: 'dob', label: 'Tanggal Lahir', icon: Calendar, value: data.dob },
    { key: 'address', label: 'Alamat Domisili', icon: MapPin, value: data.address },
    { key: 'contact', label: 'Kontak', icon: Phone, value: data.contact },
  ];

  const progress = fields.filter(f => f.value).length / fields.length * 100;

  return (
    <div className="w-full lg:w-96 bg-white border-l border-slate-200 h-full flex flex-col shadow-xl z-20">
      <div className="p-6 bg-slate-900 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Database className="w-5 h-5 text-teal-400" />
          <h2 className="font-bold text-lg tracking-wide">SIMRS MONITOR</h2>
        </div>
        <p className="text-xs text-slate-400">Live Registration Data Stream</p>
      </div>

      {/* Compliance Badge */}
      <div className="bg-teal-50 p-4 border-b border-teal-100 flex items-start gap-3">
        <ShieldCheck className="w-6 h-6 text-teal-600 mt-1" />
        <div>
          <h3 className="text-sm font-bold text-teal-800">SDP Protocol Active</h3>
          <p className="text-xs text-teal-600 mt-1">
            Sistem secara otomatis menolak dan memfilter data klinis sensitif. Hanya data demografis yang diproses.
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="p-6">
        <div className="flex justify-between text-sm mb-2 font-medium text-slate-700">
          <span>Registration Status</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5">
          <div 
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Data Fields */}
      <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-4">
        {fields.map((field) => (
          <div key={field.key} className={`p-4 rounded-lg border transition-all duration-300 ${field.value ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-slate-500">
                <field.icon className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">{field.label}</span>
              </div>
              {field.value ? (
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
              ) : (
                <Circle className="w-4 h-4 text-slate-300" />
              )}
            </div>
            <div className={`text-sm font-medium ${field.value ? 'text-slate-900' : 'text-slate-400 italic'}`}>
              {field.value || "Menunggu input..."}
            </div>
          </div>
        ))}
      </div>

      {/* System Status Footer */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-col gap-1">
        <div className="flex justify-between">
            <span>System ID:</span>
            <span className="font-mono">SYS-REG-2024-X1</span>
        </div>
        <div className="flex justify-between">
            <span>Latency:</span>
            <span className="font-mono text-green-600">12ms</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
