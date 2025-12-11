import React from 'react';
import { PatientData } from '../types';
import { FileCheck, Printer, X } from 'lucide-react';

interface CompletionCardProps {
  data: PatientData;
  generatedId: string;
  onClose: () => void;
}

const CompletionCard: React.FC<CompletionCardProps> = ({ data, generatedId, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="bg-green-600 p-6 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
                <FileCheck className="w-6 h-6" />
            </div>
            <div>
                <h2 className="text-xl font-bold">Pendaftaran Berhasil</h2>
                <p className="text-green-100 text-xs">Dokumen Penerimaan Terbuat</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Ticket Content */}
        <div className="p-8 bg-slate-50">
            <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm mb-6">
                <div className="flex justify-between items-start mb-6 border-b border-slate-100 pb-4">
                    <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Rumah Sakit Umum</p>
                        <h3 className="font-bold text-slate-800 text-lg">Formulir Penerimaan</h3>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">ID Pasien</p>
                        <p className="font-mono font-bold text-xl text-blue-600">{generatedId}</p>
                    </div>
                </div>

                <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-3">
                        <span className="text-slate-500">Nama Lengkap</span>
                        <span className="col-span-2 font-medium text-slate-900">{data.fullName}</span>
                    </div>
                    <div className="grid grid-cols-3">
                        <span className="text-slate-500">Tanggal Lahir</span>
                        <span className="col-span-2 font-medium text-slate-900">{data.dob}</span>
                    </div>
                    <div className="grid grid-cols-3">
                        <span className="text-slate-500">Alamat</span>
                        <span className="col-span-2 font-medium text-slate-900">{data.address}</span>
                    </div>
                     <div className="grid grid-cols-3">
                        <span className="text-slate-500">Kontak</span>
                        <span className="col-span-2 font-medium text-slate-900">{data.contact}</span>
                    </div>
                </div>

                <div className="mt-6 pt-4 border-t border-dashed border-slate-300 text-center">
                    <p className="text-xs text-slate-400">Silakan menuju Poli Umum untuk pemeriksaan awal.</p>
                </div>
            </div>

            <button onClick={onClose} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors">
                <Printer className="w-4 h-4" />
                Cetak Dokumen
            </button>
        </div>

      </div>
    </div>
  );
};

export default CompletionCard;
