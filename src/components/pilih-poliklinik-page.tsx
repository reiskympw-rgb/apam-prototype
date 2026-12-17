import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';

interface PilihPoliklinikPageProps {
  onBack: () => void;
  onSelect: (poliklinik: PoliklinikData) => void;
  selected?: string;
}

export interface PoliklinikData {
  id: string;
  name: string;
  hours: string;
}

const poliklinikOptions: PoliklinikData[] = [
  { id: 'pilih', name: '____Pilih Klinik____', hours: '' },
  { id: 'anak', name: 'Poliklinik Anak', hours: '[08:00 - 12:00]' },
  { id: 'bedah-digestive', name: 'Poliklinik Bedah Digestive', hours: '[08:00 - 12:00]' },
  { id: 'bedah-umum', name: 'Poliklinik Bedah Umum', hours: '[08:00 - 12:00]' },
  { id: 'penyakit-dalam', name: 'Poliklinik Penyakit Dalam', hours: '[08:00 - 12:00]' },
  { id: 'gigi', name: 'Poliklinik Gigi & Mulut Anak', hours: '[08:00 - 12:00]' },
  { id: 'jantung', name: 'Poliklinik Jantung', hours: '[08:00 - 12:00]' },
  { id: 'kandungan', name: 'Poliklinik Kandungan', hours: '[08:00 - 12:00]' },
  { id: 'kulit', name: 'Poliklinik Kulit & Kelamin', hours: '[08:00 - 12:00]' },
  { id: 'mata', name: 'Poliklinik Mata', hours: '[08:00 - 12:00]' },
  { id: 'umum', name: 'Poliklinik Umum/MCU', hours: '[08:00 - 12:00]' },
  { id: 'saraf', name: 'Poliklinik Saraf / Neurologi', hours: '[08:00 - 15:00]' },
  { id: 'tht', name: 'Poliklinik THT', hours: '[08:00 - 12:00]' },
];

export function PilihPoliklinikPage({ onBack, onSelect, selected = '' }: PilihPoliklinikPageProps) {
  const [selectedOption, setSelectedOption] = useState(selected);

  const handleSelect = (poliklinik: PoliklinikData) => {
    setSelectedOption(poliklinik.id);
    setTimeout(() => {
      onSelect(poliklinik);
    }, 200);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
        <button onClick={onBack} className="text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-gray-900 text-xl">Poliklinik</h1>
      </div>

      {/* Options List */}
      <div className="py-4">
        {poliklinikOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option)}
            className="w-full px-6 py-4 flex items-center gap-4 bg-white border-b border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              selectedOption === option.id ? 'border-green-500' : 'border-gray-300'
            }`}>
              {selectedOption === option.id && (
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              )}
            </div>
            <span className="text-gray-700 flex-1 text-left">
              {option.name} {option.hours && <span className="text-gray-500">{option.hours}</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
