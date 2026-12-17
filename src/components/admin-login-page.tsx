import { useState } from 'react';
import { Lock, User } from 'lucide-react';
import logoMempawah from 'figma:asset/e2021791cb2f98c468acb557adfead7faa925868.png';

interface AdminLoginPageProps {
  onLogin: (username: string, password: string) => void;
  onBackToPatient: () => void;
}

export function AdminLoginPage({ onLogin, onBackToPatient }: AdminLoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation (demo purposes)
    if (username === 'admin' && password === 'admin123') {
      onLogin(username, password);
    } else {
      alert('Username atau password salah!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-400 to-green-600 flex flex-col">
      {/* Logo */}
      <div className="flex flex-col items-center pt-16 px-6">
        <img src={logoMempawah} alt="Logo Mempawah" className="w-24 h-24 mb-4" />
        <h1 className="text-white text-2xl mb-2">Panel Admin APAM</h1>
        <p className="text-white/90 text-center">
          RSUD dr. Rubini Mempawah
        </p>
      </div>

      {/* Login Form */}
      <div className="flex-1 mt-12 bg-white rounded-t-[2rem] px-8 py-8">
        <h2 className="text-gray-900 text-xl mb-6">Login Admin</h2>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Username</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>0
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors mt-6"
          >
            Masuk
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={onBackToPatient}
            className="text-green-600 text-sm hover:underline"
          >
            Kembali ke Halaman Pasien
          </button>
        </div>

        {/* Demo Credentials */}
        <div className="mt-8 bg-blue-50 rounded-lg p-4">
          <p className="text-blue-900 text-sm mb-2">Demo Credentials:</p>
          <p className="text-blue-700 text-sm">Username: <strong>admin</strong></p>
          <p className="text-blue-700 text-sm">Password: <strong>admin123</strong></p>
        </div>
      </div>
    </div>
  );
}
