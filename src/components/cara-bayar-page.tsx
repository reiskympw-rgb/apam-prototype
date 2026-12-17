import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CaraBayarPageProps {
  onBack: () => void;
  onSelect: (caraBayar: string) => void;
  selected?: string;
}

const caraBayarOptions = [
  { id: 'pilih', name: '____Pilih____' },
  { id: 'bpjs', name: 'BPJS' },
  { id: 'bpjs-ketenagakerjaan', name: 'BPJS Ketenagakerjaan' },
  { id: 'chalieco', name: 'PT.CHALIECO' },
  { id: 'eup', name: 'PT. EUP' },
  { id: 'hrq', name: 'PT. HRQ' },
  { id: 'jasa-raharja', name: 'JASA RAHARJA' },
  { id: 'admedika', name: 'PT. AdMedika' },
  { id: 'pp', name: 'PT. PP' },
  { id: 'wika', name: 'PT. WIKA Tbk Persero' },
  { id: 'kemkes', name: 'KEMKES STUNTING' },
  { id: 'umum', name: 'UMUM' },
];

export function CaraBayarPage({ onBack, onSelect, selected = '' }: CaraBayarPageProps) {
  const [selectedOption, setSelectedOption] = useState(selected);

  const handleSelect = (id: string) => {
    setSelectedOption(id);
    setTimeout(() => {
      onSelect(id);
    }, 200);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
        <button onClick={onBack} className="text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-gray-900 text-xl">Cara Bayar</h1>
      </div>

      {/* Options List */}
      <div className="py-4">
        {caraBayarOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option.id)}
            className="w-full px-6 py-4 flex items-center gap-4 bg-white border-b border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              selectedOption === option.id ? 'border-green-500' : 'border-gray-300'
            }`}>
              {selectedOption === option.id && (
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              )}
            </div>
            <span className="text-gray-700 flex-1 text-left">{option.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
