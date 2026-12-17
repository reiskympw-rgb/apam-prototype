import { useState } from 'react';
import { ChevronLeft, Search, Clock, MapPin } from 'lucide-react';

interface JadwalDokter {
  id: string;
  name: string;
  specialist: string;
  practice_days: string;
  practice_hours: string;
  poliklinik: string;
  avatar: string;
  status?: "tersedia" | "tidak tersedia"; //Field untuk status real time 
}
  
interface JadwalDokterPageProps {
  onBack: () => void;
  jadwalDokterList?: JadwalDokter[]; // Prop untuk data real time dari APP.tsx
}

const dokterList: JadwalDokter[]=[
  
  {
    id: 1,
    name: 'Dr. Ahmad Fauzi, Sp.PD',
    specialist: 'Spesialis Penyakit Dalam',
    practice_days: 'Senin, Rabu, Jumat',
    practice_hours: '08:00 - 12:00',
    poliklinik: 'Poli Penyakit Dalam',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
    status: "tersedia", // Status default
  },
  {
    id: 2,
    name: 'Dr. Siti Nurhaliza, Sp.A',
    specialist: 'Spesialis Anak',
    practice_days: 'Senin - Sabtu',
    practice_hours: '09:00 - 14:00',
    poliklinik: 'Poli Anak',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Siti',
    status: "tersedia",
  },
  {
    id: 3,
    name: 'Dr. Budi Santoso, Sp.OG',
    specialist: 'Spesialis Kandungan',
    practice_days: 'Selasa, Kamis, Sabtu',
    practice_hours: '10:00 - 15:00',
    poliklinik: 'Poli Kandungan',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Budi',
    status: "tidak tersedia",
  },
  {
    id: 4,
    name: 'Dr. Rina Kartika, Sp.JP',
    specialist: 'Spesialis Jantung',
    practice_days: 'Senin, Rabu',
    practice_hours: '13:00 - 17:00',
    poliklinik: 'Poli Jantung',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rina',
    status: "tersedia",
  },
  {
    id: 5,
    name: 'Dr. Hendra Wijaya, Sp.THT',
    specialist: 'Spesialis THT',
    practice_days: 'Selasa, Kamis',
    practice_hours: '08:00 - 13:00',
    poliklinik: 'Poli THT',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hendra',
    status: "tersedia", 
  },
  {
    id: 6,
    name: 'Dr. Maya Anggraini, Sp.M',
    specialist: 'Spesialis Mata',
    practice_days: 'Rabu, Jumat',
    practice_hours: '09:00 - 14:00',
    poliklinik: 'Poli Mata',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya',
    status:"tersedia",
  },
  {
    id: 7,
    name: 'Dr. Andri Pratama, Sp.B',
    specialist: 'Spesialis Bedah',
    practice_days: 'Senin - Jumat',
    practice_hours: '07:00 - 12:00',
    poliklinik: 'Poli Bedah',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Andri',
    status: "tidak tersedia",
  },
  {
    id: 8,
    name: 'Dr. Dewi Lestari, Sp.KG',
    specialist: 'Spesialis Gigi',
    practice_days: 'Senin - Sabtu',
    practice_hours: '08:00 - 15:00',
    poliklinik: 'Poli Gigi',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dewi',
    status: "tersedia",
  },
  {
    id: 9,
    name: 'Dr. Eko Prasetyo, Sp.S',
    specialist: 'Spesialis Saraf',
    practice_days: 'Selasa, Kamis, Sabtu',
    practice_hours: '10:00 - 15:00',
    poliklinik: 'Poli Saraf',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eko',
    status: "tersedia"
  },
  {
    id: 10,
    name: 'Dr. Fitri Handayani, Sp.KK',
    specialist: 'Spesialis Kulit & Kelamin',
    practice_days: 'Senin, Rabu, Jumat',
    practice_hours: '13:00 - 17:00',
    poliklinik: 'Poli Kulit & Kelamin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fitri',
    status: "tersedia",
  },
];

export function JadwalDokterPage({ onBack }: JadwalDokterPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDokter = dokterList.filter(dokter =>
    dokter.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dokter.specialist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dokter.poliklinik.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
        <button onClick={onBack} className="text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-gray-900 text-xl">Jadwal Dokter</h1>
      </div>

      {/* Search Bar */}
      <div className="bg-white px-6 py-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama dokter atau spesialis..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
          />
        </div>
      </div>

      {/* Dokter List */}
      <div className="px-6 py-4 space-y-4">
        {filteredDokter.map((dokter) => (
          <div key={dokter.id} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                <img src={dokter.avatar} alt={dokter.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">{dokter.name}</h3>
                <p className="text-green-600 text-sm mb-3">{dokter.specialist}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{dokter.practice_days}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{dokter.practice_hours}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{dokter.poliklinik}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {filteredDokter.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Dokter tidak ditemukan</p>
          </div>
        )}
      </div>
      
      {/* Indikator Real Time */}
      <div className="px-6 py-2 text-center">
        <p className="text-xs text-gray-500">
          Status dokter update secara real time setiap 10 detik.
        </p>
      </div>
    </div>
  );
}
