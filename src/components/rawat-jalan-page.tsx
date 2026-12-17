import { ChevronLeft, Clock, MapPin, Info } from 'lucide-react';

interface RawatJalanPageProps {
  onBack: () => void;
}

const poliklinikList = [
  {
    id: 1,
    name: 'Poli Umum',
    status: 'open',
    hours: 'Senin - Sabtu: 08:00 - 14:00',
    location: 'Lantai 1, Gedung A',
    color: 'blue',
  },
  {
    id: 2,
    name: 'Poli Anak',
    status: 'open',
    hours: 'Senin - Sabtu: 09:00 - 15:00',
    location: 'Lantai 1, Gedung A',
    color: 'green',
  },
  {
    id: 3,
    name: 'Poli Gigi',
    status: 'open',
    hours: 'Senin - Sabtu: 08:00 - 15:00',
    location: 'Lantai 2, Gedung A',
    color: 'purple',
  },
  {
    id: 4,
    name: 'Poli Kandungan',
    status: 'open',
    hours: 'Selasa, Kamis, Sabtu: 10:00 - 15:00',
    location: 'Lantai 2, Gedung B',
    color: 'pink',
  },
  {
    id: 5,
    name: 'Poli Jantung',
    status: 'closed',
    hours: 'Senin, Rabu: 13:00 - 17:00',
    location: 'Lantai 3, Gedung B',
    color: 'red',
  },
  {
    id: 6,
    name: 'Poli THT',
    status: 'open',
    hours: 'Selasa, Kamis: 08:00 - 13:00',
    location: 'Lantai 2, Gedung A',
    color: 'orange',
  },
];

const colorClasses = {
  blue: 'bg-blue-100 text-blue-700 border-blue-200',
  green: 'bg-green-100 text-green-700 border-green-200',
  purple: 'bg-purple-100 text-purple-700 border-purple-200',
  pink: 'bg-pink-100 text-pink-700 border-pink-200',
  red: 'bg-red-100 text-red-700 border-red-200',
  orange: 'bg-orange-100 text-orange-700 border-orange-200',
};

export function RawatJalanPage({ onBack }: RawatJalanPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
        <button onClick={onBack} className="text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-gray-900 text-xl">Rawat Jalan</h1>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500 px-6 py-4 mx-6 my-4 rounded-lg">
        <div className="flex gap-3">
          <Info className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-gray-900 mb-1">Pendaftaran Online</p>
            <p className="text-gray-600 text-sm">
              Anda dapat melakukan pendaftaran online H-1 sebelum hari kunjungan melalui menu Daftar Mandiri
            </p>
          </div>
        </div>
      </div>

      {/* Poliklinik List */}
      <div className="px-6 py-4 space-y-4">
        {poliklinikList.map((poli) => (
          <div
            key={poli.id}
            className={`border-2 rounded-xl p-5 ${colorClasses[poli.color as keyof typeof colorClasses]}`}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-gray-900">{poli.name}</h3>
              {poli.status === 'open' ? (
                <span className="inline-block px-3 py-1 bg-green-500 text-white text-xs rounded-full">
                  Buka
                </span>
              ) : (
                <span className="inline-block px-3 py-1 bg-red-500 text-white text-xs rounded-full">
                  Tutup
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-700 text-sm">
                <Clock className="w-4 h-4 text-gray-500" />
                <span>{poli.hours}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700 text-sm">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span>{poli.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
