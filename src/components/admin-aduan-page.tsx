import { useState } from 'react';
import { 
    ChevronLeft, 
    Clock, 
    User, 
    FileText, 
    CheckCircle, 
    AlertCircle, 
    CreditCard
} from 'lucide-react';
import { AduanData } from './aduan-page';

// --- Interface Props untuk AdminAduanPage ---
interface AdminAduanPageProps {
  onBack: () => void;
  aduanList: AduanData[];
  onUpdateStatus: (id: string, status: 'pending' | 'diproses' | 'selesai') => void; 
}

// --- Komponen Admin Aduan Page Utama ---
export function AdminAduanPage({ onBack, aduanList, onUpdateStatus }: AdminAduanPageProps) {
  const [selectedTab, setSelectedTab] = useState<'pending' | 'diproses' | 'selesai'>('pending');
  const [selectedAduan, setSelectedAduan] = useState<AduanData | null>(null);

  // Urutkan list berdasarkan tanggal terbaru (paling atas)
  const sortedAduanList = [...aduanList].sort((a, b) => b.tanggal.getTime() - a.tanggal.getTime());
  
  const filteredList = sortedAduanList.filter(a => a.status === selectedTab);

  const formatTanggal = (date: Date) => {
    // Format lengkap untuk detail
    return date.toLocaleDateString('id-ID', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTanggalRingkas = (date: Date) => {
    // Format ringkas untuk list
    return date.toLocaleDateString('id-ID', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="inline-block px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium">Menunggu</span>;
      case 'diproses':
        return <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium">Diproses</span>;
      case 'selesai':
        return <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">Selesai</span>;
      default:
        return null;
    }
  };

  const handleAduanClick = (aduan: AduanData) => {
    setSelectedAduan(aduan);
  };

  const handleUpdateStatus = (status: 'diproses' | 'selesai' | 'pending') => {
    if (selectedAduan) {
      onUpdateStatus(selectedAduan.id, status);
      setSelectedAduan(null); // Tutup detail setelah update
    }
  };

  // --- Tampilan Detail Aduan (selectedAduan !== null) ---
  if (selectedAduan) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header Detail */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10 shadow-sm">
          <button onClick={() => setSelectedAduan(null)} className="text-gray-900 p-1 rounded-full hover:bg-gray-100 transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-gray-900 text-xl font-bold">Detail Aduan #{selectedAduan.id.slice(-4)}</h1>
        </div>

        <div className="px-6 py-6 space-y-5">
          {/* Status */}
          <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 font-semibold">Status Saat Ini</span>
              {getStatusBadge(selectedAduan.status)}
            </div>
            <p className='text-xs text-gray-500 mt-1'>Tanggal Aduan: {formatTanggal(selectedAduan.tanggal)}</p>
          </div>

          {/* Info Pasien */}
          <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100 space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-3">Informasi Pelapor</h3>
            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-600 text-sm">Nama Lengkap</p>
                <p className="text-gray-900 font-semibold">{selectedAduan.nama}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-600 text-sm">No. Kartu Berobat</p>
                <p className="text-gray-900 font-semibold">{selectedAduan.noKartu}</p>
              </div>
            </div>
          </div>

          {/* Subjek & Pesan */}
          <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-3">Rincian Aduan</h3>

            <p className="text-gray-600 text-sm mb-1">Subjek:</p>
            <p className="text-gray-900 font-semibold mb-4 text-base">{selectedAduan.subjek}</p>
            
            <p className="text-gray-600 text-sm mb-1">Pesan Lengkap:</p>
            <p className="text-gray-700 leading-relaxed bg-gray-50 p-3 rounded-lg border">{selectedAduan.pesan}</p>
          </div>

          {/* Actions */}
          <div className='pt-2 space-y-3'>
            {selectedAduan.status === 'pending' && (
              <button
                onClick={() => handleUpdateStatus('diproses')}
                className="w-full py-4 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors flex items-center justify-center gap-2 font-semibold shadow-lg"
              >
                <AlertCircle className="w-5 h-5" />
                Ambil & Proses Aduan Ini
              </button>
            )}
            
            {(selectedAduan.status === 'pending' || selectedAduan.status === 'diproses') && (
              <button
                onClick={() => handleUpdateStatus('selesai')}
                className={`w-full py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2 font-semibold shadow-lg ${
                  selectedAduan.status === 'selesai' ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                disabled={selectedAduan.status === 'selesai'}
              >
                <CheckCircle className="w-5 h-5" />
                Tandai Telah Selesai Ditindaklanjuti
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- Tampilan Daftar Aduan (selectedAduan === null) ---
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Daftar */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10 shadow-sm">
        <button onClick={onBack} className="text-gray-900 p-1 rounded-full hover:bg-gray-100 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-gray-900 text-xl font-bold">Aduan Pasien</h1>
      </div>

      {/* Tabs Filter */}
      <div className="bg-white border-b border-gray-200 flex sticky top-[64px] z-10">
        {/* Tab Pending */}
        <button
          onClick={() => setSelectedTab('pending')}
          className={`flex-1 py-3 text-center transition-colors font-semibold ${
            selectedTab === 'pending'
              ? 'text-red-600 border-b-2 border-red-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Menunggu ({sortedAduanList.filter(a => a.status === 'pending').length})
        </button>

        {/* Tab Diproses */}
        <button
          onClick={() => setSelectedTab('diproses')}
          className={`flex-1 py-3 text-center transition-colors font-semibold ${
            selectedTab === 'diproses'
              ? 'text-yellow-600 border-b-2 border-yellow-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Diproses ({sortedAduanList.filter(a => a.status === 'diproses').length})
        </button>

        {/* Tab Selesai */}
        <button
          onClick={() => setSelectedTab('selesai')}
          className={`flex-1 py-3 text-center transition-colors font-semibold ${
            selectedTab === 'selesai'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Selesai ({sortedAduanList.filter(a => a.status === 'selesai').length})
        </button>
      </div>

      {/* List Aduan */}
      <div className="px-6 py-4 space-y-4">
        {filteredList.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Tidak ada aduan dengan status **{selectedTab === 'pending' ? 'Menunggu' : selectedTab === 'diproses' ? 'Diproses' : 'Selesai'}**.</p>
          </div>
        ) : (
          filteredList.map((aduan) => (
            <button
              key={aduan.id}
              onClick={() => handleAduanClick(aduan)}
              className="w-full bg-white rounded-xl p-5 shadow-md border border-gray-200 hover:border-green-400 transition-colors text-left"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{aduan.subjek}</h3>
                  <p className="text-gray-600 text-sm mt-0.5">Pengirim: {aduan.nama}</p>
                </div>
                {getStatusBadge(aduan.status)}
              </div>
              
              <p className="text-gray-600 text-sm mb-3 line-clamp-2 italic">"{aduan.pesan}"</p>
              
              <div className="flex items-center gap-2 text-gray-500 text-sm pt-2 border-t border-gray-100">
                <Clock className="w-4 h-4" />
                <span>Diajukan: {formatTanggalRingkas(aduan.tanggal)}</span>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}