import { useState } from 'react';
import { ChevronLeft, ChevronRight, User, Phone, Mail, MapPin, Calendar, CreditCard, Stethoscope, Palette, HelpCircle, LogOut, Edit2, Camera } from 'lucide-react';

interface AkunPageProps {
  onBack: () => void;
  onLogout: () => void;
  onNavigateToPanduan: () => void;
  userInfo?: {
    nama: string;
    noKartu: string;
    noKTP: string;
    tanggalLahir: string;
    jenisKelamin: string;
    alamat: string;
    noTelepon: string;
    email: string;
  };
}

export function AkunPage({ onBack, onLogout, onNavigateToPanduan, userInfo }: AkunPageProps) {
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showTelemedicine, setShowTelemedicine] = useState(false);
  const [showTampilan, setShowTampilan] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<'terang' | 'gelap' | 'otomatis'>('terang');

  // Default user info if not provided
  const defaultUserInfo = {
    nama: userInfo?.nama || 'Andi Wijaya',
    noKartu: userInfo?.noKartu || '1234567890',
    noKTP: userInfo?.noKTP || '6171234567890123',
    tanggalLahir: userInfo?.tanggalLahir || '15 Januari 1990',
    jenisKelamin: userInfo?.jenisKelamin || 'Laki-laki',
    alamat: userInfo?.alamat || 'Jl. Ahmad Yani No. 123, Mempawah, Kalimantan Barat',
    noTelepon: userInfo?.noTelepon || '081234567890',
    email: userInfo?.email || 'andi.wijaya@email.com',
  };

  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  if (showEditProfile) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
          <button onClick={() => setShowEditProfile(false)} className="text-gray-900">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-gray-900 text-xl">Edit Profil</h1>
        </div>

        <div className="px-6 py-6">
          {/* Profile Photo */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Nama Lengkap</label>
              <input
                type="text"
                defaultValue={defaultUserInfo.nama}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">No. Kartu Berobat</label>
              <input
                type="text"
                defaultValue={defaultUserInfo.noKartu}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100"
                disabled
              />
              <p className="text-gray-500 text-sm mt-1">Nomor kartu tidak dapat diubah</p>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">No. Telepon</label>
              <input
                type="tel"
                defaultValue={defaultUserInfo.noTelepon}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Email</label>
              <input
                type="email"
                defaultValue={defaultUserInfo.email}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Alamat</label>
              <textarea
                defaultValue={defaultUserInfo.alamat}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              />
            </div>

            <button className="w-full py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
              Simpan Perubahan
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showTelemedicine) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
          <button onClick={() => setShowTelemedicine(false)} className="text-gray-900">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-gray-900 text-xl">Telemedicine</h1>
        </div>

        <div className="px-6 py-6">
          {/* Info Banner */}
          <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-2xl p-6 text-white mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                <Stethoscope className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl mb-1">Konsultasi Online</h2>
                <p className="text-white/90 text-sm">Konsultasi dengan dokter dari rumah</p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="text-gray-900 mb-2">Chat dengan Dokter</h3>
              <p className="text-gray-600 text-sm mb-4">
                Konsultasi melalui chat dengan dokter umum dan spesialis
              </p>
              <button className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                Mulai Chat
              </button>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="text-gray-900 mb-2">Video Call Dokter</h3>
              <p className="text-gray-600 text-sm mb-4">
                Konsultasi tatap muka virtual dengan dokter pilihan Anda
              </p>
              <button className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                Buat Janji Video Call
              </button>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="text-gray-900 mb-2">Resep Digital</h3>
              <p className="text-gray-600 text-sm mb-4">
                Dapatkan resep obat digital dan pesan langsung ke farmasi
              </p>
              <button className="w-full py-3 border-2 border-green-500 text-green-500 rounded-lg hover:bg-green-50 transition-colors">
                Lihat Riwayat Resep
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-blue-900 mb-2">Catatan Penting:</h4>
            <ul className="text-blue-700 text-sm space-y-1 list-disc list-inside">
              <li>Layanan tersedia 24/7</li>
              <li>Biaya konsultasi mulai dari Rp 25.000</li>
              <li>Respon dokter dalam 15 menit</li>
              <li>Data dan privasi terjamin aman</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (showTampilan) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
          <button onClick={() => setShowTampilan(false)} className="text-gray-900">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-gray-900 text-xl">Pilih Tampilan</h1>
        </div>

        <div className="px-6 py-6">
          <p className="text-gray-600 mb-6">
            Pilih tampilan aplikasi yang sesuai dengan preferensi Anda
          </p>

          <div className="space-y-4">
            {/* Tema Terang */}
            <button
              onClick={() => setSelectedTheme('terang')}
              className={`w-full p-5 rounded-xl border-2 transition-all ${
                selectedTheme === 'terang'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white border border-gray-300 rounded-lg shadow-sm flex items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full"></div>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-gray-900 mb-1">Tema Terang</h3>
                  <p className="text-gray-600 text-sm">Tampilan cerah dan nyaman untuk siang hari</p>
                </div>
                {selectedTheme === 'terang' && (
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </button>

            {/* Tema Gelap */}
            <button
              onClick={() => setSelectedTheme('gelap')}
              className={`w-full p-5 rounded-xl border-2 transition-all ${
                selectedTheme === 'gelap'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-800 border border-gray-700 rounded-lg shadow-sm flex items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full"></div>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-gray-900 mb-1">Tema Gelap</h3>
                  <p className="text-gray-600 text-sm">Tampilan gelap untuk mengurangi kelelahan mata</p>
                </div>
                {selectedTheme === 'gelap' && (
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </button>

            {/* Otomatis */}
            <button
              onClick={() => setSelectedTheme('otomatis')}
              className={`w-full p-5 rounded-xl border-2 transition-all ${
                selectedTheme === 'otomatis'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-r from-white to-gray-800 border border-gray-300 rounded-lg shadow-sm flex items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full"></div>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-gray-900 mb-1">Otomatis</h3>
                  <p className="text-gray-600 text-sm">Sesuaikan dengan pengaturan sistem perangkat</p>
                </div>
                {selectedTheme === 'otomatis' && (
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </button>
          </div>

          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800 text-sm">
              💡 Tema gelap akan tersedia dalam update mendatang
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
        <button onClick={onBack} className="text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-gray-900 text-xl">Akun</h1>
      </div>

      {/* Profile Section */}
      <div className="bg-gradient-to-br from-green-400 to-green-600 px-6 py-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-white text-xl mb-1">{defaultUserInfo.nama}</h2>
            <p className="text-white/90 text-sm">No. Kartu: {defaultUserInfo.noKartu}</p>
          </div>
        </div>
        <button
          onClick={() => setShowEditProfile(true)}
          className="w-full py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors flex items-center justify-center gap-2"
        >
          <Edit2 className="w-4 h-4" />
          Edit Profil
        </button>
      </div>

      {/* Info Cards */}
      <div className="px-6 -mt-6 mb-6">
        <div className="bg-white rounded-2xl shadow-lg p-5 space-y-4">
          <div className="flex items-start gap-3">
            <CreditCard className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-600 text-sm">No. KTP</p>
              <p className="text-gray-900">{defaultUserInfo.noKTP}</p>
            </div>
          </div>
          
          <div className="border-t border-gray-200"></div>
          
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-600 text-sm">Tanggal Lahir</p>
              <p className="text-gray-900">{defaultUserInfo.tanggalLahir}</p>
            </div>
          </div>
          
          <div className="border-t border-gray-200"></div>
          
          <div className="flex items-start gap-3">
            <User className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-600 text-sm">Jenis Kelamin</p>
              <p className="text-gray-900">{defaultUserInfo.jenisKelamin}</p>
            </div>
          </div>
          
          <div className="border-t border-gray-200"></div>
          
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-600 text-sm">No. Telepon</p>
              <p className="text-gray-900">{defaultUserInfo.noTelepon}</p>
            </div>
          </div>
          
          <div className="border-t border-gray-200"></div>
          
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-600 text-sm">Email</p>
              <p className="text-gray-900">{defaultUserInfo.email}</p>
            </div>
          </div>
          
          <div className="border-t border-gray-200"></div>
          
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-600 text-sm">Alamat</p>
              <p className="text-gray-900">{defaultUserInfo.alamat}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-6 space-y-2">
        <h3 className="text-gray-500 text-sm mb-3">LAYANAN</h3>
        
        <button
          onClick={() => setShowTelemedicine(true)}
          className="w-full bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-green-600" />
          </div>
          <span className="flex-1 text-left text-gray-900">Layanan Telemedicine</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <h3 className="text-gray-500 text-sm mt-6 mb-3">PENGATURAN</h3>
        
        <button
          onClick={() => setShowTampilan(true)}
          className="w-full bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Palette className="w-5 h-5 text-purple-600" />
          </div>
          <span className="flex-1 text-left text-gray-900">Pilih Tampilan</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button
          onClick={onNavigateToPanduan}
          className="w-full bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-blue-600" />
          </div>
          <span className="flex-1 text-left text-gray-900">Panduan Penggunaan</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button
          onClick={() => setShowLogoutModal(true)}
          className="w-full bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow mt-4"
        >
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <LogOut className="w-5 h-5 text-red-600" />
          </div>
          <span className="flex-1 text-left text-red-600">Keluar</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* App Version */}
      <div className="px-6 py-6 text-center">
        <p className="text-gray-500 text-sm">Versi Aplikasi 1.0.0</p>
        <p className="text-gray-400 text-xs mt-1">© 2025 RSUD Sultan Syarif Mohamad Alkadrie</p>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <LogOut className="w-6 h-6 text-red-600" />
              </div>
              <h2 className="text-gray-900 text-xl">Keluar dari Akun?</h2>
            </div>

            <p className="text-gray-600 mb-6">
              Apakah Anda yakin ingin keluar dari akun Anda? Anda harus login kembali untuk mengakses aplikasi.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleLogoutConfirm}
                className="flex-1 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
