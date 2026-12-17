// File: HistoryContent.tsx

import { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  X, 
  AlertCircle,
  Filter, 
} from 'lucide-react';

// Interfaces dipertahankan
export interface PendaftaranData {
  id: string;
  nomorAntrian: string;
  tanggal: Date;
  waktu: string;
  poliklinik: string;
  dokter: string;
  caraBayar: string;
  status: 'aktif' | 'selesai' | 'dibatalkan';
  createdAt: Date;
}

interface HistoryContentProps {
  type: string; // Contoh: 'Booking', 'Ralan', 'Ranap', 'Billing'
  pendaftaranList: PendaftaranData[]; // Diasumsikan data ini sudah difilter berdasarkan 'type'
  onBatalkan: (id: string) => void;
}

const formatTanggal = (date: Date) => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const dateObj = date instanceof Date ? date : new Date(date);
    return `${days[dateObj.getDay()]}, ${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
};

const getStatusBadge = (status: string) => {
    switch (status) {
      case 'aktif':
        return <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">Aktif</span>;
      case 'selesai':
        return <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">Selesai</span>;
      case 'dibatalkan':
        return <span className="inline-block px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium">Dibatalkan</span>;
      default:
        return null;
    }
};

const canCancel = (tanggal: Date) => {
    const now = new Date();
    const appointmentTime = new Date(tanggal);
    const hoursDiff = (appointmentTime.getTime() - now.getTime()) / (1000 * 60 * 60);
    return hoursDiff > 24;
};


export function HistoryContent({ type, pendaftaranList, onBatalkan }: HistoryContentProps) {
  const [selectedTab, setSelectedTab] = useState<'aktif' | 'selesai'>('aktif');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedPendaftaran, setSelectedPendaftaran] = useState<PendaftaranData | null>(null);

  const handleBatalkanClick = (pendaftaran: PendaftaranData) => {
    setSelectedPendaftaran(pendaftaran);
    setShowCancelModal(true);
  };

  const handleConfirmBatal = () => {
    if (selectedPendaftaran) {
      onBatalkan(selectedPendaftaran.id);
      setShowCancelModal(false);
      setSelectedPendaftaran(null);
    }
  };

  const handleCancelBatal = () => {
    setShowCancelModal(false);
    setSelectedPendaftaran(null);
  };

  const filteredList = pendaftaranList.filter(p => {
    if (selectedTab === 'aktif') {
      return p.status === 'aktif';
    }
    return p.status === 'selesai' || p.status === 'dibatalkan';
  });

  return (
    <>
      {/* Tabs (Aktif / Riwayat) */}
      <div className="bg-white border-b border-gray-200 flex">
        <button
          onClick={() => setSelectedTab('aktif')}
          className={`flex-1 py-4 text-center transition-colors ${
            selectedTab === 'aktif'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-500'
          }`}
        >
          Aktif
        </button>
        <button
          onClick={() => setSelectedTab('selesai')}
          className={`flex-1 py-4 text-center transition-colors ${
            selectedTab === 'selesai'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-500'
          }`}
        >
          Riwayat
        </button>
      </div>

      {/* List */}
      <div className="px-6 py-4 space-y-4">
        <div className="flex justify-between items-center mb-4 pt-2">
          <h2 className="text-xl font-semibold text-gray-900">Riwayat {type}</h2>
          <button className="text-gray-500 hover:text-green-600">
            <Filter className="w-6 h-6" />
          </button>
        </div>

        {filteredList.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Tidak ada {type} {selectedTab === 'aktif' ? 'aktif' : 'riwayat'}</p>
          </div>
        ) : (
          filteredList.map((pendaftaran) => (
            <div key={pendaftaran.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              {/* Konten Pendaftaran List (Sama seperti sebelumnya) */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gray-900">No. Antrian:</span>
                    <span className="text-green-600 font-bold">{pendaftaran.nomorAntrian}</span>
                  </div>
                  {getStatusBadge(pendaftaran.status)}
                </div>
              </div>
              {/* ... Detail, Tombol Batal, dll. ... */}
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-600 text-sm">Tanggal Kunjungan</p>
                    <p className="text-gray-900 font-medium">{formatTanggal(pendaftaran.tanggal)}</p>
                  </div>
                </div>
                {/* ... Detail lainnya ... */}
              </div>

              {pendaftaran.status === 'aktif' && canCancel(pendaftaran.tanggal) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleBatalkanClick(pendaftaran)}
                    className="w-full py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 font-medium"
                  >
                    <X className="w-5 h-5" />
                    Batalkan {type}
                  </button>
                </div>
              )}
               {pendaftaran.status === 'aktif' && !canCancel(pendaftaran.tanggal) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex gap-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-yellow-800 text-sm">
                      Pembatalan hanya dapat dilakukan minimal 24 jam sebelum jadwal kunjungan
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      
      {/* Cancel Modal */}
      {showCancelModal && selectedPendaftaran && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            {/* ... Modal Content ... */}
          </div>
        </div>
      )}
    </>
  );
}