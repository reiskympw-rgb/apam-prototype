import { ChevronLeft, Bed, Wifi, Tv, Coffee, Phone, MapPin } from 'lucide-react';

interface RawatInapPageProps {
  onBack: () => void;
}

const ruanganList = [
  {
    id: 1,
    name: 'VIP',
    badge: 'VIP',
    badgeColor: 'bg-purple-500',
    facilities: ['AC', 'TV', 'Kulkas', 'Sofa', 'Kamar Mandi Dalam', 'WiFi'],
    location: 'Lantai 4, Gedung B',
    contact: '(0561) 123-456',
    icon: '👑',
  },
  {
    id: 2,
    name: 'Kelas 1',
    badge: 'Kelas 1',
    badgeColor: 'bg-blue-500',
    facilities: ['AC', 'TV', 'Kamar Mandi Dalam', 'WiFi'],
    location: 'Lantai 3, Gedung B',
    contact: '(0561) 123-457',
    icon: '🏥',
  },
  {
    id: 3,
    name: 'Kelas 2',
    badge: 'Kelas 2',
    badgeColor: 'bg-green-500',
    facilities: ['AC', 'Kamar Mandi Dalam', 'WiFi'],
    location: 'Lantai 2, Gedung B',
    contact: '(0561) 123-458',
    icon: '🏥',
  },
  {
    id: 4,
    name: 'Kelas 3',
    badge: 'Kelas 3',
    badgeColor: 'bg-yellow-500',
    facilities: ['Kamar Mandi Luar', 'Tempat Tidur Standar'],
    location: 'Lantai 1, Gedung B',
    contact: '(0561) 123-459',
    icon: '🏥',
  },
  {
    id: 5,
    name: 'ICU',
    badge: 'ICU',
    badgeColor: 'bg-red-500',
    facilities: ['Ventilator', 'Monitor Jantung', 'AC', 'Peralatan Medis Lengkap'],
    location: 'Lantai 3, Gedung A',
    contact: '(0561) 123-460',
    icon: '🚨',
  },
  {
    id: 6,
    name: 'Ruang Anak',
    badge: 'Anak',
    badgeColor: 'bg-pink-500',
    facilities: ['AC', 'TV', 'Mainan', 'Kamar Mandi Dalam', 'WiFi'],
    location: 'Lantai 2, Gedung A',
    contact: '(0561) 123-461',
    icon: '👶',
  },
];

export function RawatInapPage({ onBack }: RawatInapPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
        <button onClick={onBack} className="text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-gray-900 text-xl">Rawat Inap</h1>
      </div>

      {/* Ruangan List */}
      <div className="px-6 py-4 space-y-4">
        {ruanganList.map((ruangan) => (
          <div key={ruangan.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{ruangan.icon}</span>
                <div>
                  <h3 className="text-gray-900 mb-1">{ruangan.name}</h3>
                  <span className={`inline-block px-3 py-1 ${ruangan.badgeColor} text-white text-xs rounded-full`}>
                    {ruangan.badge}
                  </span>
                </div>
              </div>
              <Bed className="w-6 h-6 text-gray-400" />
            </div>

            <div className="mb-4">
              <p className="text-gray-600 text-sm mb-2">Fasilitas:</p>
              <div className="flex flex-wrap gap-2">
                {ruangan.facilities.map((facility, index) => (
                  <span
                    key={index}
                    className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    {facility}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-gray-200 pt-4">
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>{ruangan.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>{ruangan.contact}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
