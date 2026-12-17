import { useState } from 'react';
import { ChevronLeft, ChevronDown, ChevronUp } from 'lucide-react';
import logoMempawah from 'figma:asset/e2021791cb2f98c468acb557adfead7faa925868.png';

interface PanduanPageProps {
  onBack: () => void;
}

const faqData = [
  {
    category: '1. Tentang Aplikasi',
    questions: [
      {
        question: 'Apa itu APAM Rubini?',
        answer: 'APAM (Aplikasi Pelayanan Administrasi Medis) Rubini adalah aplikasi mobile yang dikembangkan oleh RSUD dr. Rubini Mempawah untuk memudahkan pasien dalam mengakses layanan rumah sakit secara digital.'
      },
      {
        question: 'Siapa yang bisa menggunakan?',
        answer: 'Aplikasi ini dapat digunakan oleh seluruh pasien yang terdaftar di RSUD dr. Rubini Mempawah yang memiliki nomor kartu berobat dan nomor KTP yang valid.'
      },
      {
        question: 'Bagaimana penggunannya?',
        answer: 'Cukup login menggunakan nomor kartu berobat dan nomor KTP Anda, kemudian Anda dapat mengakses berbagai fitur seperti pendaftaran online, informasi jadwal dokter, dan layanan lainnya.'
      }
    ]
  },
  {
    category: '2. Tentang Pelayanan Poliklinik',
    questions: [
      {
        question: 'Bagaimana melakukan pendaftaran?',
        answer: 'Anda dapat melakukan pendaftaran melalui menu Pendaftaran Online di aplikasi dengan memilih poliklinik yang dituju, jadwal dokter, dan mengisi data yang diperlukan.'
      },
      {
        question: 'Kapan jangka waktu pendaftaran?',
        answer: 'Pendaftaran online dapat dilakukan mulai H-7 hingga H-1 sebelum hari kunjungan. Pendaftaran pada hari yang sama harus dilakukan langsung di loket pendaftaran rumah sakit.'
      }
    ]
  }
];

export function PanduanPage({ onBack }: PanduanPageProps) {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (key: string) => {
    setOpenItems(prev => 
      prev.includes(key) 
        ? prev.filter(item => item !== key)
        : [...prev, key]
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
        <button onClick={onBack} className="text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-gray-900 text-xl">Panduan</h1>
      </div>

      {/* Logo */}
      <div className="flex justify-center py-8">
        <img 
          src={logoMempawah} 
          alt="Logo Kabupaten Mempawah" 
          className="w-20 h-20"
        />
      </div>

      {/* FAQ Content */}
      <div className="px-6 pb-8">
        {faqData.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-8">
            <h2 className="text-gray-500 text-sm mb-4">{section.category}</h2>
            
            <div className="space-y-4">
              {section.questions.map((item, itemIndex) => {
                const key = `${sectionIndex}-${itemIndex}`;
                const isOpen = openItems.includes(key);
                
                return (
                  <div key={key} className="border-b border-gray-200">
                    <button
                      onClick={() => toggleItem(key)}
                      className="w-full flex items-center justify-between py-4 text-left"
                    >
                      <span className="text-gray-700 pr-4">{item.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      )}
                    </button>
                    
                    {isOpen && (
                      <div className="pb-4 text-gray-600 text-sm leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
