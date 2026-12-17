import { useState } from 'react';
import { ChevronLeft, Clock, Users, AlertCircle } from 'lucide-react';

interface PilihDokterPageProps {
  onBack: () => void;
  onSelect: (dokter: DokterData) => void;
  poliklinik: string;
  tanggal: Date;
}

export interface DokterData {
  id: string;
  name: string;
  specialist: string;
  hours: string;
  quota: number;
  available: number;
  status: 'available' | 'full' | 'closed';
}

// Data dokter berdasarkan poliklinik
const dokterByPoliklinik: Record<string, DokterData[]> = {
  anak: [
    { id: 'd1', name: 'dr. Siti Nurhaliza, Sp.A', specialist: 'Spesialis Anak', hours: '08:00 - 12:00', quota: 20, available: 8, status: 'available' },
    { id: 'd2', name: 'dr. Rina Permata, Sp.A', specialist: 'Spesialis Anak', hours: '13:00 - 16:00', quota: 15, available: 0, status: 'full' },
  ],
  'bedah-digestive': [
    { id: 'd3', name: 'dr. Budi Hartono, Sp.BD', specialist: 'Spesialis Bedah Digestif', hours: '08:00 - 12:00', quota: 10, available: 5, status: 'available' },
    { id: 'd4', name: 'dr. Ahmad Yani, Sp.BD', specialist: 'Spesialis Bedah Digestif', hours: '09:00 - 12:00', quota: 10, available: 3, status: 'available' },
  ],
  'bedah-umum': [
    { id: 'd5', name: 'dr. Hendra Kusuma, Sp.B', specialist: 'Spesialis Bedah Umum', hours: '08:00 - 12:00', quota: 15, available: 7, status: 'available' },
    { id: 'd6', name: 'dr. Dewi Sartika, Sp.B', specialist: 'Spesialis Bedah Umum', hours: '13:00 - 16:00', quota: 12, available: 12, status: 'available' },
  ],
  'penyakit-dalam': [
    { id: 'd7', name: 'dr. Ahmad Fauzi, Sp.PD', specialist: 'Spesialis Penyakit Dalam', hours: '08:00 - 12:00', quota: 20, available: 10, status: 'available' },
    { id: 'd8', name: 'dr. Maya Angelina, Sp.PD', specialist: 'Spesialis Penyakit Dalam', hours: '09:00 - 13:00', quota: 18, available: 0, status: 'closed' },
  ],
  gigi: [
    { id: 'd9', name: 'drg. Fitri Handayani, Sp.KGA', specialist: 'Spesialis Gigi Anak', hours: '08:00 - 12:00', quota: 15, available: 6, status: 'available' },
    { id: 'd10', name: 'drg. Andi Pratama, Sp.KG', specialist: 'Spesialis Konservasi Gigi', hours: '13:00 - 17:00', quota: 12, available: 4, status: 'available' },
  ],
  jantung: [
    { id: 'd11', name: 'dr. ADWIN ALAMSYAPUTRA, Sp.JP', specialist: 'Spesialis Jantung', hours: '08:00 - 12:00', quota: 15, available: 9, status: 'available' },
    { id: 'd12', name: 'dr. Rina Kartika, Sp.JP', specialist: 'Spesialis Jantung', hours: '13:00 - 17:00', quota: 12, available: 5, status: 'available' },
  ],
  kandungan: [
    { id: 'd13', name: 'dr. Sari Wulandari, Sp.OG', specialist: 'Spesialis Kandungan', hours: '08:00 - 12:00', quota: 18, available: 11, status: 'available' },
    { id: 'd14', name: 'dr. Budi Santoso, Sp.OG', specialist: 'Spesialis Kandungan', hours: '10:00 - 15:00', quota: 15, available: 2, status: 'available' },
  ],
  kulit: [
    { id: 'd15', name: 'dr. Fitri Handayani, Sp.KK', specialist: 'Spesialis Kulit & Kelamin', hours: '08:00 - 12:00', quota: 20, available: 13, status: 'available' },
    { id: 'd16', name: 'dr. Reza Pratama, Sp.KK', specialist: 'Spesialis Kulit & Kelamin', hours: '13:00 - 17:00', quota: 15, available: 0, status: 'full' },
  ],
  mata: [
    { id: 'd17', name: 'dr. Maya Anggraini, Sp.M', specialist: 'Spesialis Mata', hours: '08:00 - 12:00', quota: 18, available: 8, status: 'available' },
    { id: 'd18', name: 'dr. Hendra Wijaya, Sp.M', specialist: 'Spesialis Mata', hours: '09:00 - 14:00', quota: 16, available: 6, status: 'available' },
  ],
  umum: [
    { id: 'd19', name: 'dr. Ratna Sari', specialist: 'Dokter Umum', hours: '08:00 - 12:00', quota: 30, available: 20, status: 'available' },
    { id: 'd20', name: 'dr. Arief Budiman', specialist: 'Dokter Umum', hours: '13:00 - 17:00', quota: 25, available: 15, status: 'available' },
  ],
  saraf: [
    { id: 'd21', name: 'dr. Eko Prasetyo, Sp.S', specialist: 'Spesialis Saraf', hours: '08:00 - 15:00', quota: 12, available: 7, status: 'available' },
    { id: 'd22', name: 'dr. Linda Kusuma, Sp.S', specialist: 'Spesialis Saraf', hours: '10:00 - 15:00', quota: 10, available: 0, status: 'closed' },
  ],
  tht: [
    { id: 'd23', name: 'dr. Hendra Wijaya, Sp.THT', specialist: 'Spesialis THT', hours: '08:00 - 12:00', quota: 15, available: 9, status: 'available' },
    { id: 'd24', name: 'dr. Ani Susanti, Sp.THT', specialist: 'Spesialis THT', hours: '13:00 - 16:00', quota: 12, available: 4, status: 'available' },
  ],
};

export function PilihDokterPage({ onBack, onSelect, poliklinik, tanggal }: PilihDokterPageProps) {
  const [selectedDokter, setSelectedDokter] = useState<string>('');
  const dokterList = dokterByPoliklinik[poliklinik] || [];

  const handleSelect = (dokter: DokterData) => {
    if (dokter.status === 'available') {
      setSelectedDokter(dokter.id);
      onSelect(dokter);
    }
  };

  const getStatusBadge = (status: string, available: number) => {
    if (status === 'closed') {
      return <span className="inline-block px-3 py-1 bg-gray-500 text-white text-xs rounded-full">Tidak Praktek</span>;
    }
    if (status === 'full' || available === 0) {
      return <span className="inline-block px-3 py-1 bg-red-500 text-white text-xs rounded-full">Penuh</span>;
    }
    return <span className="inline-block px-3 py-1 bg-green-500 text-white text-xs rounded-full">Tersedia</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
        <button onClick={onBack} className="text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-gray-900 text-xl">Pilih Dokter</h1>
      </div>

      {/* Info */}
      {dokterList.length === 0 && (
        <div className="px-6 py-8">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-gray-900 mb-1">Tidak ada dokter tersedia</p>
              <p className="text-gray-600 text-sm">
                Mohon pilih poliklinik atau tanggal lain
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Dokter List */}
      <div className="px-6 py-4 space-y-4">
        {dokterList.map((dokter) => (
          <button
            key={dokter.id}
            onClick={() => handleSelect(dokter)}
            disabled={dokter.status === 'full' || dokter.status === 'closed'}
            className={`w-full bg-white rounded-xl p-5 shadow-sm border-2 transition-all ${
              selectedDokter === dokter.id
                ? 'border-green-500'
                : 'border-gray-200'
            } ${
              dokter.status === 'full' || dokter.status === 'closed'
                ? 'opacity-60 cursor-not-allowed'
                : 'hover:border-green-300'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 ${
                selectedDokter === dokter.id ? 'border-green-500' : 'border-gray-300'
              }`}>
                {selectedDokter === dokter.id && (
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                )}
              </div>

              <div className="flex-1 text-left">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-gray-900 mb-1">{dokter.name}</h3>
                    <p className="text-green-600 text-sm">{dokter.specialist}</p>
                  </div>
                  {getStatusBadge(dokter.status, dokter.available)}
                </div>

                <div className="space-y-2 mt-3">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>Jam Praktek: {dokter.hours}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>
                      Kuota: {dokter.available}/{dokter.quota} pasien tersedia
                    </span>
                  </div>
                </div>

                {dokter.status === 'closed' && (
                  <div className="mt-3 bg-gray-100 rounded-lg p-3">
                    <p className="text-gray-700 text-sm">
                      Dokter tidak praktek pada tanggal ini
                    </p>
                  </div>
                )}

                {dokter.status === 'full' && (
                  <div className="mt-3 bg-red-50 rounded-lg p-3">
                    <p className="text-red-700 text-sm">
                      Kuota penuh. Silakan pilih dokter lain atau tanggal lain
                    </p>
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
