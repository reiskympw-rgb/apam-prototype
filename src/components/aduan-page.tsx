import { useState } from 'react';
import { 
    ChevronLeft, 
    Send, 
    MessageSquare, 
    Plus,
    History 
} from 'lucide-react';

// --- Interface Data ---
export interface AduanData {
  id: string;
  nama: string;
  noKartu: string;
  subjek: string;
  pesan: string;
  tanggal: Date;
  status: 'pending' | 'diproses' | 'selesai';
}

interface AduanPageProps {
  onBack: () => void;
  onSubmit: (aduan: AduanData) => void;
  // Prop untuk daftar riwayat
  riwayatAduanList: AduanData[]; 
}

// --- Komponen Aduan Card (SANGAT SEDERHANA) ---
const AduanCard: React.FC<{ aduan: AduanData }> = ({ aduan }) => {
    
    const getStatusBadge = (status: AduanData['status']) => {
        switch (status) {
            case 'pending':
                return <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium">Menunggu</span>;
            case 'diproses':
                return <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">Diproses</span>;
            case 'selesai':
                return <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">Selesai</span>;
            default:
                return null;
        }
    };

    const formatTanggal = (date: Date) => {
        // Hanya tanggal tanpa jam
        return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            
            {/* Baris 1: Subjek & Status */}
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-gray-900 font-bold text-base line-clamp-1 flex-1 pr-2">{aduan.subjek}</h3>
                {getStatusBadge(aduan.status)}
            </div>

            {/* Baris 2: Tanggal */}
            <div className="flex justify-between items-center text-gray-600 text-sm">
                <p>Tanggal Aduan:</p>
                <p className="font-medium">{formatTanggal(aduan.tanggal)}</p>
            </div>
            
            {/* Baris 3: Pesan Singkat */}
            <div className="mt-2 pt-2 border-t border-gray-100">
                <p className="text-gray-700 text-sm line-clamp-2 italic">"{aduan.pesan}"</p>
            </div>
            
        </div>
    );
};
// ------------------------------------


// --- Komponen Aduan Page Utama ---
export function AduanPage({ onBack, onSubmit, riwayatAduanList }: AduanPageProps) {
    const MAX_LENGTH = 500;

    const [selectedTab, setSelectedTab] = useState<'baru' | 'riwayat'>('baru');
    const [nama, setNama] = useState('');
    const [noKartu, setNoKartu] = useState('');
    const [subjek, setSubjek] = useState('');
    const [pesan, setPesan] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!nama || !noKartu || !subjek || !pesan) {
            alert('Mohon lengkapi semua field yang bertanda bintang (*).');
            return;
        }

        setIsSubmitting(true);

        const aduanData: AduanData = {
            id: Date.now().toString(),
            nama,
            noKartu,
            subjek,
            pesan,
            tanggal: new Date(),
            status: 'pending',
        };

        // Simulasi pengiriman data
        setTimeout(() => {
            onSubmit(aduanData);
            
            alert('Aduan berhasil dikirim! Silakan cek di tab Riwayat Aduan.');
            setSelectedTab('riwayat'); // Pindah ke tab riwayat
            
            // Reset form
            setNama('');
            setNoKartu('');
            setSubjek('');
            setPesan('');
            setIsSubmitting(false);
        }, 1000);
    };

    const handlePesanChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (e.target.value.length <= MAX_LENGTH) {
            setPesan(e.target.value);
        }
    };
    
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4 z-20 shadow-sm">
                <button onClick={onBack} className="text-gray-900 p-1 rounded-full hover:bg-gray-100 transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-gray-900 text-xl font-bold">Layanan Pengaduan</h1>
            </div>

            {/* Tabs */}
            <div className="bg-white border-b border-gray-200 flex sticky top-[56px] z-10">
                <button
                    onClick={() => setSelectedTab('baru')}
                    className={`flex-1 py-3 text-center font-semibold transition-colors flex items-center justify-center gap-2 ${
                        selectedTab === 'baru'
                            ? 'text-green-600 border-b-2 border-green-600'
                            : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    <Plus className='w-5 h-5'/> Aduan Baru
                </button>
                <button
                    onClick={() => setSelectedTab('riwayat')}
                    className={`flex-1 py-3 text-center font-semibold transition-colors flex items-center justify-center gap-2 ${
                        selectedTab === 'riwayat'
                            ? 'text-green-600 border-b-2 border-green-600'
                            : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    <History className='w-5 h-5'/> Riwayat Aduan
                </button>
            </div>
            
            {/* Konten Tab */}
            <div className="p-4">

                {/* --- Konten Tab: Aduan Baru (Form Sederhana) --- */}
                {selectedTab === 'baru' && (
                    <div className="bg-white rounded-xl p-5 shadow-lg border border-gray-100">
                        
                        <div className="flex items-center gap-3 mb-4 border-b pb-3">
                            <MessageSquare className="w-6 h-6 text-green-600 flex-shrink-0" />
                            <h2 className="text-lg font-semibold text-gray-800">Formulir Pengajuan</h2>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            
                            {/* Nama */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={nama}
                                    onChange={(e) => setNama(e.target.value)}
                                    placeholder="Nama lengkap sesuai kartu identitas"
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-800"
                                />
                            </div>

                            {/* No Kartu Berobat */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">No. Kartu Berobat <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={noKartu}
                                    onChange={(e) => setNoKartu(e.target.value)}
                                    placeholder="Masukkan nomor kartu berobat"
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-800"
                                />
                            </div>

                            {/* Subjek */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Subjek Aduan <span className="text-red-500">*</span></label>
                                <select
                                    value={subjek}
                                    onChange={(e) => setSubjek(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 appearance-none text-gray-800"
                                >
                                    <option value="" disabled>Pilih subjek aduan</option>
                                    <option value="Pelayanan Dokter">Pelayanan Dokter</option>
                                    <option value="Pelayanan Perawat">Pelayanan Perawat</option>
                                    <option value="Fasilitas">Fasilitas & Kebersihan</option>
                                    <option value="Administrasi">Administrasi & Loket</option>
                                    <option value="Farmasi">Farmasi & Obat</option>
                                    <option value="Lainnya">Lainnya</option>
                                </select>
                            </div>

                            {/* Pesan (Kotak Teks) */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Pesan Aduan <span className="text-red-500">*</span></label>
                                <textarea
                                    value={pesan}
                                    onChange={handlePesanChange}
                                    placeholder="Tuliskan keluhan, kritik, atau saran Anda dengan detail..."
                                    rows={6}
                                    required
                                    maxLength={MAX_LENGTH}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-800 resize-none"
                                />
                                <p className={`text-sm mt-2 text-right ${pesan.length > MAX_LENGTH * 0.9 ? 'text-red-500' : 'text-gray-500'}`}>
                                    {pesan.length} / {MAX_LENGTH} karakter
                                </p>
                            </div>

                            {/* Tombol Kirim */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 font-semibold shadow-md mt-6 transition-colors ${
                                    isSubmitting 
                                        ? 'bg-green-300 text-black cursor-not-allowed' 
                                        : 'bg-green-600 text-black hover:bg-green-700'
                                }`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Mengirim...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Kirim Aduan
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                )}
                
                {/* --- Konten Tab: Riwayat Aduan (Sederhana) --- */}
                {selectedTab === 'riwayat' && (
                    <div className="space-y-4">
                        <h2 className="text-lg font-bold text-gray-800">Riwayat Aduan ({riwayatAduanList.length})</h2>
                        {riwayatAduanList.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                                <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <p className="text-gray-500">Anda belum memiliki riwayat pengaduan.</p>
                                <button
                                    onClick={() => setSelectedTab('baru')}
                                    className="mt-4 px-4 py-2 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold"
                                >
                                    Ajukan Aduan Pertama
                                </button>
                            </div>
                        ) : (
                            riwayatAduanList.map((aduan) => (
                                <AduanCard key={aduan.id} aduan={aduan} />
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}