import { useState } from 'react';
import { 
  ChevronLeft, 
  Calendar, 
  Clock, 
  User, 
  X, 
  AlertCircle,
  Search,
  Stethoscope,
  Bed,
  CreditCard,
  BookOpen,
  Timer,
} from 'lucide-react';

interface RiwayatPageProps {
  onBack: () => void;
  pendaftaranList: PendaftaranData[];
  onBatalkan: (id: string) => void;
}

export interface PendaftaranData {
  id: string;
  nomorAntrian: string;
  tanggal: Date;
  waktu: string;
  poliklinik: string;
  dokter: string;
  caraBayar: string;
  status: 'aktif' | 'selesai' | 'dibatalkan' | 'waiting';
  createdAt: Date;
}

type ActivePage = 'booking' | 'ralan' | 'ranap' | 'billing';

const menuItems = [
  { id: 'booking', label: 'Booking', icon: BookOpen, color: 'text-green-600' }, 
  { id: 'ralan', label: 'Ralan', icon: Stethoscope, color: 'text-green-600' },
  { id: 'ranap', label: 'Ranap', icon: Bed, color: 'text-green-600' },
  { id: 'billing', label: 'Billing', icon: CreditCard, color: 'text-green-600' }, 
];

export function RiwayatPage({ onBack, pendaftaranList, onBatalkan }: RiwayatPageProps) {
  const [activePage, setActivePage] = useState<ActivePage>('booking');
  const [selectedTab, setSelectedTab] = useState<'aktif' | 'selesai'>('aktif');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedPendaftaran, setSelectedPendaftaran] = useState<PendaftaranData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);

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

  const handleResetData = () => {
    const confirmReset = window.confirm("DEMO: Hapus semua data pendaftaran di LocalStorage?");
    if (confirmReset) {
      localStorage.removeItem('pendaftaranList');
      window.location.reload();
    }
  };

  const formatTanggal = (date: Date) => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const dateObj = date instanceof Date ? date : new Date(date);
    return `${days[dateObj.getDay()]}, ${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
  };

  const getStatusBadge = (status: string, isKadaluarsa?: boolean) => {
    if (isKadaluarsa) {
      return <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">Kadaluarsa</span>;
    }
    switch (status) {
      case 'aktif':
        return <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">Terdaftar</span>;
      case 'waiting':
        return <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full font-medium animate-pulse">Menunggu Validasi</span>;
      case 'selesai':
        return <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">Selesai</span>;
      case 'dibatalkan':
        return <span className="inline-block px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium">Dibatalkan</span>;
      default:
        return null;
    }
  };

  // --- CEK APAKAH SUDAH MELEWATI 24 JAM SEJAK TANGGAL KUNJUNGAN ---
  const isKadaluarsa = (pendaftaran: PendaftaranData): boolean => {
    const now = new Date().getTime();
    const visitDate = new Date(pendaftaran.tanggal);
    visitDate.setHours(0, 0, 0, 0);
    // Tambahkan 24 jam ke tanggal kunjungan
    const deadlineTime = visitDate.getTime() + (24 * 60 * 60 * 1000);
    return now > deadlineTime;
  };

  // --- CEK GRACE PERIOD (30 menit setelah daftar) ---
  const isInGracePeriod = (pendaftaran: PendaftaranData): boolean => {
    const now = new Date().getTime();
    const registrationTime = pendaftaran.createdAt
      ? new Date(pendaftaran.createdAt).getTime()
      : Number(pendaftaran.id);
    const diffInMinutes = (now - registrationTime) / (1000 * 60);
    return diffInMinutes <= 30;
  };

  // --- CEK BATAS 24 JAM SEBELUM KUNJUNGAN ---
  const isBeforeDeadline = (pendaftaran: PendaftaranData): boolean => {
    const now = new Date().getTime();
    const visitDate = new Date(pendaftaran.tanggal);
    visitDate.setHours(0, 0, 0, 0);
    const hoursUntilVisit = (visitDate.getTime() - now) / (1000 * 60 * 60);
    return hoursUntilVisit >= 24;
  };

  // --- BOLEH BATALKAN ATAU TIDAK ---
  const canCancel = (pendaftaran: PendaftaranData): boolean => {
    return isInGracePeriod(pendaftaran) || isBeforeDeadline(pendaftaran);
  };

  const getFilteredData = () => {
    let pageFilteredData: PendaftaranData[] = [];

    if (activePage === 'booking') {
      pageFilteredData = pendaftaranList;
    } else if (activePage === 'ralan') {
      pageFilteredData = pendaftaranList.filter(p => p.poliklinik.includes('Umum'));
    } else if (activePage === 'ranap') {
      pageFilteredData = pendaftaranList.filter(p => p.poliklinik.includes('Bedah'));
    } else if (activePage === 'billing') {
      pageFilteredData = pendaftaranList;
    }

    let filtered = pageFilteredData.filter(p => {
      const kadaluarsa = isKadaluarsa(p);

      if (selectedTab === 'aktif') {
        // Tab AKTIF: hanya tampilkan yang aktif/waiting DAN belum kadaluarsa
        return (p.status === 'aktif' || p.status === 'waiting') && !kadaluarsa;
      } else {
        // Tab RIWAYAT: tampilkan yang selesai, dibatalkan, ATAU sudah kadaluarsa
        return p.status === 'selesai' || p.status === 'dibatalkan' || kadaluarsa;
      }
    });

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.dokter.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.nomorAntrian.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime() || 0;
      const timeB = new Date(b.createdAt).getTime() || 0;
      return timeB - timeA;
    });
  };

  const currentData = getFilteredData();
  const currentLabel = menuItems.find(item => item.id === activePage)?.label || 'Riwayat';
  const isAktifTab = selectedTab === 'aktif';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-20">
        <button onClick={onBack} className="text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1
          onDoubleClick={handleResetData}
          className="text-gray-900 text-xl cursor-default select-none font-bold"
        >
          Riwayat Pendaftaran
        </h1>
      </div>

      <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200">
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari dokter atau nomor antrian..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-3 pl-4 pr-12 text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
            />
            <Search className="w-6 h-6 text-gray-400 absolute right-4 top-1/2 transform -translate-y-1/2" />
          </div>
        </div>

        <div className="flex justify-between gap-2">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col items-center p-2 w-1/4 cursor-pointer transition-colors ${
                activePage === item.id ? 'bg-green-50 rounded-xl' : 'hover:bg-gray-50'
              }`}
              onClick={() => {
                setActivePage(item.id as ActivePage);
                setSelectedTab('aktif');
              }}
            >
              <div className={`p-3 rounded-xl ${activePage === item.id ? 'bg-green-100' : 'bg-green-50'}`}>
                <item.icon className={`w-6 h-6 ${activePage === item.id ? 'text-green-700' : item.color}`} />
              </div>
              <span className={`mt-2 text-[11px] font-bold text-center ${activePage === item.id ? 'text-green-600' : 'text-gray-800'}`}>
                {item.label.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border-b border-gray-200 flex">
        <button
          onClick={() => setSelectedTab('aktif')}
          className={`flex-1 py-4 text-center font-bold text-sm transition-colors ${
            selectedTab === 'aktif' ? 'text-green-600 border-b-4 border-green-600' : 'text-gray-500'
          }`}
        >
          AKTIF
        </button>
        <button
          onClick={() => setSelectedTab('selesai')}
          className={`flex-1 py-4 text-center font-bold text-sm transition-colors ${
            selectedTab === 'selesai' ? 'text-green-600 border-b-4 border-green-600' : 'text-gray-500'
          }`}
        >
          RIWAYAT
        </button>
      </div>

      <div className="px-6 py-4 space-y-4">
        <h2 className="text-lg font-bold text-gray-800 mb-2">
          {currentLabel} {isAktifTab ? 'Aktif' : 'Riwayat'}
        </h2>

        {currentData.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <Calendar className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400 font-medium">Data tidak ditemukan</p>
          </div>
        ) : (
          currentData.map((pendaftaran) => {
            const isUnlocked = unlockedIds.includes(pendaftaran.id);
            const graceActive = isInGracePeriod(pendaftaran);
            const cancelAllowed = canCancel(pendaftaran);
            const kadaluarsa = isKadaluarsa(pendaftaran);

            return (
              <div key={pendaftaran.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 transition-all active:scale-[0.98]">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">No. Antrian</span>
                      <span className="text-green-600 text-xl font-black">{pendaftaran.nomorAntrian}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(pendaftaran.status, kadaluarsa && pendaftaran.status === 'aktif')}
                      {isAktifTab && graceActive && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 text-[10px] rounded-full font-bold animate-pulse">
                          <Timer className="w-3 h-3" />
                          GRACE PERIOD
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 bg-gray-50 p-4 rounded-xl">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-400 text-[10px] font-bold uppercase">Tanggal Kunjungan</p>
                      <p className="text-gray-900 font-bold text-sm">{formatTanggal(pendaftaran.tanggal)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-400 text-[10px] font-bold uppercase">Jam Praktek</p>
                      <p className="text-gray-900 font-bold text-sm">{pendaftaran.waktu}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-400 text-[10px] font-bold uppercase">Dokter</p>
                      <p className="text-gray-900 font-bold text-sm">{pendaftaran.dokter}</p>
                    </div>
                  </div>
                </div>

                {/* Keterangan kadaluarsa di tab Riwayat */}
                {!isAktifTab && kadaluarsa && pendaftaran.status === 'aktif' && (
                  <div className="mt-4 bg-gray-50 border border-gray-200 rounded-xl p-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <p className="text-gray-600 text-[11px] font-medium">
                      Pendaftaran ini otomatis dipindahkan ke riwayat karena tanggal kunjungan sudah lewat 24 jam.
                    </p>
                  </div>
                )}

                {/* TOMBOL BATALKAN */}
                {(isAktifTab && pendaftaran.status === 'aktif' && (cancelAllowed || isUnlocked)) && (
                  <div className="mt-4">
                    {graceActive && (
                      <div className="mb-2 bg-blue-50 border border-blue-200 rounded-xl p-2 flex items-center gap-2">
                        <Timer className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <p className="text-blue-700 text-[11px] font-medium">
                          Anda masih dalam grace period 30 menit. Pembatalan gratis tanpa syarat.
                        </p>
                      </div>
                    )}
                    <button
                      onClick={() => handleBatalkanClick(pendaftaran)}
                      className="w-full py-4 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all flex items-center justify-center gap-2 font-bold shadow-lg shadow-red-100"
                    >
                      <X className="w-5 h-5" />
                      BATALKAN JANJI TEMU {isUnlocked && "(DEMO)"}
                    </button>
                  </div>
                )}

                {/* PERINGATAN — tidak bisa dibatalkan */}
                {(isAktifTab && pendaftaran.status === 'aktif' && !cancelAllowed && !isUnlocked) && (
                  <div className="mt-4">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex gap-2 shadow-sm">
                      <AlertCircle
                        className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5 cursor-pointer"
                        onDoubleClick={() => {
                          setUnlockedIds(prev => [...prev, pendaftaran.id]);
                          alert(`DEMO: Akses Pembatalan dibuka khusus untuk Antrian ${pendaftaran.nomorAntrian}!`);
                        }}
                      />
                      <p className="text-yellow-800 text-[11px] font-medium leading-relaxed">
                        Pembatalan hanya tersedia dalam 30 menit pertama setelah pendaftaran (grace period) atau minimal 24 jam sebelum tanggal kunjungan. Untuk pembatalan darurat, gunakan fitur Aduan atau hubungi loket.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Modal Konfirmasi */}
      {showCancelModal && selectedPendaftaran && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-gray-900 text-2xl font-black">Batalkan?</h2>
              <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                Pendaftaran Anda akan dihapus secara permanen dari sistem kami.
              </p>
            </div>
            <div className="flex gap-4">
              <button onClick={handleCancelBatal} className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all">
                TIDAK
              </button>
              <button onClick={handleConfirmBatal} className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-bold hover:bg-red-600 transition-all shadow-xl shadow-red-200">
                YA, BATAL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}