import { useState } from 'react';
import { Bell, Calendar, Clipboard, Bed, DoorOpen, LogOut, MessageSquare, Users, Activity } from 'lucide-react';
import { AduanData } from './aduan-page';

// Definisikan tipe halaman yang dapat dinavigasi dari dasboard
type AdminPage =
  | 'admin-aduan'
  | 'jadwal-dokter'
  | 'rawat-jalan'
  | 'rawat-inap'
  | 'ketersediaan-kamar';

interface AdminDashboardPageProps {
  onLogout: () => void;
  aduanList: AduanData[];
  onManageJadwalDokter: () => void;
  onManageRawatJalan: () => void;
  onManageRawatInap: () => void;
  onManageKetersediaanKamar: () => void;
  onViewAduan: () => void;
}

export function AdminDashboardPage({
  onLogout,
  aduanList,
  onManageJadwalDokter,
  onManageRawatJalan,
  onManageRawatInap,
  onManageKetersediaanKamar,
  onViewAduan,
}: AdminDashboardPageProps) {
  const pendingAduan = aduanList.filter(a => a.status === 'pending').length;

  // --- FUNGSI SIMULASI NOTIFIKASI KE PASIEN ---
  const handleKirimNotifDarurat = () => {
    const dataUpdate = {
      dokter: "dr. ADWIN ALAMSYAPUTRA, Sp.JP",
      status: "Berhalangan",
      pesan: "Mohon maaf, dokter sedang ada tindakan darurat di IGD. Antrean dialihkan ke dokter pengganti."
    };
    
    // Simpan ke storage untuk memicu tab pasien
    localStorage.setItem('update_jadwal_dokter', JSON.stringify(dataUpdate));
    
    // Trigger event agar tab pasien langsung mendeteksi perubahan
    window.dispatchEvent(new Event('storage'));
    
    alert("✅ Notifikasi darurat telah dikirim ke semua tab pasien!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-white text-2xl mb-1">Dashboard Admin</h1>
            <p className="text-white/90 text-sm">RSUD dr. Rubini Mempawah</p>
          </div>
          <button
            onClick={onLogout}
            className="p-3 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
          >
            <LogOut className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/80 text-xs">Pasien Hari Ini</p>
                <p className="text-white text-xl">127</p>
              </div>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/30 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/80 text-xs">Rawat Inap</p>
                <p className="text-white text-xl">45</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notifikasi Aduan */}
      {pendingAduan > 0 && (
        <div className="mx-6 -mt-4 mb-4">
          <button
            onClick={onViewAduan}
            className="w-full bg-red-500 text-white rounded-xl p-4 flex items-center gap-3 shadow-lg hover:bg-red-600 transition-colors"
          >
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1 text-left">
              <p className="mb-0.5">{pendingAduan} Aduan Baru</p>
              <p className="text-white/90 text-sm">Perlu ditindaklanjuti</p>
            </div>
          </button>
        </div>
      )}

      {/* Management Menu */}
      <div className="px-6 py-4">
        <h2 className="text-gray-900 text-lg mb-4">Manajemen Data</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onManageJadwalDokter}
            className="bg-white rounded-xl p-5 flex flex-col items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
              <Calendar className="w-7 h-7 text-green-600" />
            </div>
            <span className="text-gray-700 text-center text-sm font-medium">Jadwal Dokter</span>
          </button>

          <button
            onClick={onManageRawatJalan}
            className="bg-white rounded-xl p-5 flex flex-col items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
              <Clipboard className="w-7 h-7 text-blue-600" />
            </div>
            <span className="text-gray-700 text-center text-sm font-medium">Rawat Jalan</span>
          </button>

          <button
            onClick={onManageRawatInap}
            className="bg-white rounded-xl p-5 flex flex-col items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
              <Bed className="w-7 h-7 text-purple-600" />
            </div>
            <span className="text-gray-700 text-center text-sm font-medium">Rawat Inap</span>
          </button>

          <button
            onClick={onManageKetersediaanKamar}
            className="bg-white rounded-xl p-5 flex flex-col items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center">
              <DoorOpen className="w-7 h-7 text-orange-600" />
            </div>
            <span className="text-gray-700 text-center text-sm font-medium">Ketersediaan Kamar</span>
          </button>

          <button
            onClick={onViewAduan}
            className="bg-white rounded-xl p-5 flex flex-col items-center gap-3 shadow-sm hover:shadow-md transition-shadow relative"
          >
            {pendingAduan > 0 && (
              <div className="absolute top-3 right-3 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {pendingAduan}
              </div>
            )}
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center">
              <MessageSquare className="w-7 h-7 text-red-600" />
            </div>
            <span className="text-gray-700 text-center text-sm font-medium">Aduan Pasien</span>
          </button>
        </div>
      </div>

      {/* Quick Info */}
      <div className="px-6 py-4">
        <h2 className="text-gray-900 text-lg mb-4">Informasi Cepat</h2>
        
        <div className="bg-white rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Total Dokter</span>
            <span className="text-gray-900 font-medium">24 dokter</span>
          </div>
          <div className="border-t border-gray-200"></div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Poliklinik Aktif</span>
            <span className="text-gray-900 font-medium">13 poliklinik</span>
          </div>
          <div className="border-t border-gray-200"></div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Kamar Tersedia</span>
            <span className="text-gray-900 font-medium">28 kamar</span>
          </div>
        </div>
      </div>

      {/* --- BAGIAN SIMULASI KONTROL DARURAT --- */}
      <div className="px-6 py-4 mb-8">
        <div className="bg-red-50 border border-red-100 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
              <Activity className="w-4 h-4 text-red-600" />
            </div>
            <h2 className="text-red-900 font-bold">Simulasi Kontrol Darurat</h2>
          </div>
          
          <p className="text-red-700 text-[11px] leading-relaxed mb-4">
            Gunakan tombol ini untuk simulasi saat dosen bertanya. Mengirim sinyal 
            perubahan jadwal dokter secara real-time ke aplikasi pasien.
          </p>

          <button
            onClick={handleKirimNotifDarurat}
            className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 active:scale-95 transition-all shadow-sm"
          >
            Trigger Notifikasi Dokter Berhalangan
          </button>
        </div>
      </div>

    </div>
  );
}