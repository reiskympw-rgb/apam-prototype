import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import logoMempawah from 'figma:asset/e2021791cb2f98c468acb557adfead7faa925868.png';

interface LoginPageProps {
  onBack: () => void;
  onHubungiPetugas: () => void;
  onLogin: () => void;
}

// --- SIMULASI FUNGSI PANGGILAN API BACKEND ---
// Ganti fungsi ini dengan pemanggilan API nyata Anda (misalnya: axios.post('/api/login'))
const apiLogin = (kartu: string, ktp: string): Promise<boolean> => {
    return new Promise((resolve) => {
        // Tunda selama 1500ms untuk mensimulasikan latency jaringan
        setTimeout(() => {
            // Data valid yang disimulasikan di sistem admin
            const VALID_KTP = '1111222233334444'; 
            const VALID_KARTU = '987654'; 
            
            // Logika: Jika KTP dan Kartu cocok, dianggap berhasil login
            if (ktp === VALID_KTP && kartu === VALID_KARTU) {
                resolve(true); // Login Berhasil
            } else {
                resolve(false); // Login Gagal (Data tidak terdaftar)
            }
        }, 1500); 
    });
};

export function LoginPage({ onBack, onHubungiPetugas, onLogin }: LoginPageProps) {
  const [nomorKartu, setNomorKartu] = useState('');
  const [nomorKTP, setNomorKTP] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false); // State untuk menonaktifkan tombol saat loading

  // Fungsi untuk membatasi input hanya angka dan panjang maksimal
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (value: string) => void, maxLength: number) => {
    const value = e.target.value.replace(/\D/g, ''); 
    setter(value.slice(0, maxLength)); 
    setErrorMessage(''); 
  };

  const handleLogin = async () => {
    setErrorMessage(''); 
    
    // Jangan izinkan login jika sedang memproses
    if (isLoading) return;

    // --- 1. VALIDASI PANJANG (FRONTEND) ---
    
    if (!nomorKartu || !nomorKTP) {
      setErrorMessage('Nomor Kartu Berobat dan Nomor KTP wajib diisi.');
      return;
    }

    if (nomorKartu.length !== 6) {
      setErrorMessage('Nomor Kartu Berobat harus tepat 6 angka. Mohon masukkan dengan benar.');
      return;
    }

    if (nomorKTP.length !== 16) {
      setErrorMessage('Nomor KTP harus tepat 16 angka. Mohon masukkan dengan benar.');
      return;
    }

    // --- 2. PANGGILAN API/BACKEND CHECK ---
    
    setIsLoading(true); // Mulai loading
    
    try {
        // Tunggu respons dari simulasi API
        const isRegistered = await apiLogin(nomorKartu, nomorKTP); 

        if (isRegistered) {
            // Login Berhasil
            onLogin();
        } else {
            // Login Gagal (Data tidak terdaftar)
            setErrorMessage('Nomor KTP atau Nomor Kartu Berobat tidak terdaftar atau tidak valid di sistem. Silakan hubungi petugas.');
        }
    } catch (error) {
        // Menangkap error jika ada masalah koneksi/server
        setErrorMessage('Terjadi kesalahan koneksi. Silakan coba lagi nanti.');
    } finally {
        setIsLoading(false); // Hentikan loading, baik sukses maupun gagal
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header with Logo */}
      <div className="flex flex-col items-center pt-12 pb-8">
        <div className="flex items-center gap-4 mb-8">
          <img 
            src={logoMempawah} 
            alt="Logo Kabupaten Mempawah" 
            className="w-16 h-16"
          />
          <h1 className="text-green-500 text-5xl tracking-wide">APAM</h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-8">
        <h2 className="text-gray-900 text-2xl mb-4">
          RSUD XYZ 
        </h2>
        
        <p className="text-gray-600 text-sm leading-relaxed mb-8">
          Silahkan login dengan mengisikan **Nomor Kartu Berobat** (6 Angka) dan **Nomor KTP** (16 Angka) anda.
        </p>

        {/* Pesan Error */}
        {errorMessage && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 font-medium" role="alert">
                <span className="block sm:inline">⚠️ {errorMessage}</span>
            </div>
        )}

        {/* Form */}
        <div className="space-y-6">
          {/* Nomor Kartu Berobat */}
          <div>
            <label htmlFor="nomorKartu" className="block text-sm font-medium text-gray-700 mb-1">
                Nomor Kartu Berobat
            </label>
            <input
              id="nomorKartu"
              type="tel"
              inputMode="numeric"
              value={nomorKartu}
              onChange={(e) => handleInputChange(e, setNomorKartu, 6)}
              maxLength={6}
              placeholder="Contoh: 987654"
              className="w-full px-4 py-4 border-2 border-yellow-400 rounded-lg focus:outline-none focus:border-yellow-500 text-gray-900"
              disabled={isLoading}
            />
          </div>

          {/* Nomor KTP */}
          <div className="relative">
            <label htmlFor="nomorKTP" className="block text-sm font-medium text-gray-700 mb-1">
                Nomor KTP
            </label>
            <input
              id="nomorKTP"
              type={showPassword ? 'text' : 'password'}
              inputMode="numeric"
              value={nomorKTP}
              onChange={(e) => handleInputChange(e, setNomorKTP, 16)}
              maxLength={16}
              placeholder="Masukkan 16 digit Nomor KTP Anda"
              className="w-full px-4 py-4 border-2 border-yellow-400 rounded-lg focus:outline-none focus:border-yellow-500 text-gray-900"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 mt-3 -translate-y-1/2 text-gray-500"
              disabled={isLoading}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className={`w-full text-white py-4 rounded-lg transition-colors mt-8 ${
                isLoading 
                ? 'bg-green-300 cursor-not-allowed' 
                : 'bg-green-500 hover:bg-green-600'
            }`}
            disabled={isLoading}
          >
            {isLoading ? 'MEMERIKSA DATA...' : 'LOG MASUK'}
          </button>

          {/* Hubungi Petugas Link */}
          <div className="text-center">
            <span className="text-gray-600">Lupa kata kunci anda? </span>
            <button
              onClick={onHubungiPetugas}
              className="text-green-500 hover:text-green-600 font-medium"
              disabled={isLoading}
            >
              Hubungi petugas!
            </button>
          </div>

          {/* Kembali Button */}
          <button
            onClick={onBack}
            className="w-full bg-gray-200 text-gray-700 py-4 rounded-lg hover:bg-gray-300 transition-colors"
            disabled={isLoading}
          >
            KEMBALI
          </button>
        </div>
      </div>
    </div>
  );
}