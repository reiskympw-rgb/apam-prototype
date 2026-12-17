import { useState, useEffect } from 'react';
import { ChevronLeft, RefreshCw } from 'lucide-react';

interface KetersediaanKamarPageProps {
  onBack: () => void;
}

interface KamarData {
  id: number;
  type: string;
  total: number;
  occupied: number;
  available: number;
  color: string;
}

const initialKamarData: KamarData[] = [
  { id: 1, type: 'VIP', total: 10, occupied: 7, available: 3, color: 'purple' },
  { id: 2, type: 'Kelas 1', total: 20, occupied: 15, available: 5, color: 'blue' },
  { id: 3, type: 'Kelas 2', total: 30, occupied: 25, available: 5, color: 'green' },
  { id: 4, type: 'Kelas 3', total: 40, occupied: 38, available: 2, color: 'yellow' },
  { id: 5, type: 'ICU', total: 8, occupied: 8, available: 0, color: 'red' },
  { id: 6, type: 'Ruang Anak', total: 15, occupied: 10, available: 5, color: 'pink' },
  { id: 7, type: 'Isolasi', total: 12, occupied: 5, available: 7, color: 'orange' },
];

const colorClasses = {
  purple: { bg: 'bg-purple-500', light: 'bg-purple-100', text: 'text-purple-700' },
  blue: { bg: 'bg-blue-500', light: 'bg-blue-100', text: 'text-blue-700' },
  green: { bg: 'bg-green-500', light: 'bg-green-100', text: 'text-green-700' },
  yellow: { bg: 'bg-yellow-500', light: 'bg-yellow-100', text: 'text-yellow-700' },
  red: { bg: 'bg-red-500', light: 'bg-red-100', text: 'text-red-700' },
  pink: { bg: 'bg-pink-500', light: 'bg-pink-100', text: 'text-pink-700' },
  orange: { bg: 'bg-orange-500', light: 'bg-orange-100', text: 'text-orange-700' },
};

// Konstanta waktu refresh: 5 menit (300.000 milidetik)
const REFRESH_INTERVAL = 300000; 

export function KetersediaanKamarPage({ onBack }: KetersediaanKamarPageProps) {
  const [kamarData, setKamarData] = useState(initialKamarData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date()); 
  
  // STATE BARU: Waktu saat ini (berjalan setiap detik)
  const [currentTime, setCurrentTime] = useState(new Date()); 

  const totalKamar = kamarData.reduce((sum, kamar) => sum + kamar.total, 0);
  const totalTersedia = kamarData.reduce((sum, kamar) => sum + kamar.available, 0);
  const totalTerisi = kamarData.reduce((sum, kamar) => sum + kamar.occupied, 0);

  // FUNGSI FETCH DATA UTAMA
  const fetchKamarData = () => {
    setIsRefreshing(true);
    // Ganti logika setTimeout ini dengan pemanggilan API/backend real Anda
    setTimeout(() => {
      // Simulasi pembaruan data
      const updatedData = kamarData.map(kamar => {
        const randomChange = Math.floor(Math.random() * 3) - 1; 
        const newOccupied = Math.max(0, Math.min(kamar.total, kamar.occupied + randomChange)); 
        return {
          ...kamar,
          occupied: newOccupied,
          available: kamar.total - newOccupied,
        };
      });
      
      setKamarData(updatedData);
      setLastUpdated(new Date()); // Perbarui waktu update saat data benar-benar berubah
      setIsRefreshing(false);
    }, 1000); // Simulasi waktu tunda API
  };

  // 1. AUTO-REFRESH LOGIC (5 menit) - Tetap sama
  useEffect(() => {
    const intervalId = setInterval(() => {
      fetchKamarData();
    }, REFRESH_INTERVAL);

    return () => clearInterval(intervalId);
  }, [kamarData]); 

  // 2. LOGIKA JAM BERJALAN (1 detik) - BARU
  useEffect(() => {
    const clockId = setInterval(() => {
        setCurrentTime(new Date()); // Update state waktu saat ini setiap 1000ms (1 detik)
    }, 1000);

    return () => clearInterval(clockId);
  }, []); // [] memastikan jam berjalan terus tanpa memuat ulang

  // 3. MANUAL REFRESH
  const handleManualRefresh = () => {
      fetchKamarData();
  };

  // FUNGSI FORMAT WAKTU
  const formatTime = (date: Date) => {
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      const seconds = date.getSeconds().toString().padStart(2, '0');
      return `${hours}:${minutes}:${seconds}`;
  }
  
  // PERHITUNGAN HITUNGAN MUNDUR (COUNTDOWN)
  const timeUntilNextRefresh = new Date(lastUpdated.getTime() + REFRESH_INTERVAL);
  // Hitung selisih waktu antara waktu update berikutnya dengan waktu saat ini yang berjalan
  const remainingTimeInSeconds = Math.max(0, Math.floor((timeUntilNextRefresh.getTime() - currentTime.getTime()) / 1000));
  
  const remainingMinutes = Math.floor(remainingTimeInSeconds / 60);
  const remainingSeconds = remainingTimeInSeconds % 60;
  // Format menjadi MM:SS
  const remainingTimeString = `${remainingMinutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-gray-900">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-gray-900 text-xl">Ketersediaan Kamar</h1>
        </div>
        <button
          onClick={handleManualRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span className="text-sm">{isRefreshing ? 'Memuat...' : 'Refresh'}</span>
        </button>
      </div>

      {/* Summary */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 px-6 py-6 mx-6 my-4 rounded-xl shadow-sm">
        <h2 className="text-gray-900 mb-4">Ringkasan</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-gray-600 text-sm mb-1">Total Kamar</p>
            <p className="text-gray-900 text-2xl">{totalKamar}</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-gray-600 text-sm mb-1">Tersedia</p>
            <p className="text-green-600 text-2xl">{totalTersedia}</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-gray-600 text-sm mb-1">Terisi</p>
            <p className="text-red-600 text-2xl">{totalTerisi}</p>
          </div>
        </div>
      </div>

      {/* Kamar List */}
      <div className="px-6 py-4 space-y-4">
        {/* Pesan Auto-Refresh dengan Waktu Berjalan (Countdown) */}
        <div className="text-sm text-gray-500 italic mb-4">
            <p>Data ini diperbarui otomatis setiap 5 menit. Terakhir di-update: <span className='font-semibold text-gray-800'>{formatTime(lastUpdated)}</span></p>
            {/* Tampilkan hitungan mundur yang berjalan (MM:SS) */}
            <p className='mt-1 text-xs'>
                Update berikutnya dalam: <span className='font-bold text-green-600'>{remainingTimeString}</span>
            </p>
        </div>

        {kamarData.map((kamar) => {
          const percentage = (kamar.occupied / kamar.total) * 100;
          const colors = colorClasses[kamar.color as keyof typeof colorClasses];
          const isFull = kamar.available === 0;

          return (
            <div key={kamar.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-gray-900">{kamar.type}</h3>
                {isFull ? (
                  <span className="inline-block px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                    Penuh
                  </span>
                ) : (
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    Tersedia
                  </span>
                )}
              </div>

              <div className="mb-3">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Terisi: {kamar.occupied}</span>
                  <span>Tersedia: {kamar.available}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full ${colors.bg} transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total: {kamar.total} kamar</span>
                <span className={`${colors.text}`}>{percentage.toFixed(0)}% terisi</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}