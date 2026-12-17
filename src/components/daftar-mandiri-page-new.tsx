import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Clock, Users, AlertCircle, CheckCircle, Calendar as CalendarIcon, Info } from 'lucide-react';

// --- DEFINISI INTERFACE DAN TIPE DATA ---

interface PendaftaranData {
    id: string;
    nomorAntrian: string;
    tanggal: Date;
    waktu: string;
    poliklinik: string;
    dokter: string;
    caraBayar: string;
    status: 'aktif' | 'dibatalkan';
    createdAt: Date;
}

interface DokterInfo {
    id: string;
    name: string;
    spesialisasi: string;
    jamPraktek: string;
    kuotaTotal: number;
    kuotaTerisi: number;
    status: 'hadir' | 'belum-hadir' | 'terlambat' | 'tutup';
}

interface PoliklinikInfo {
    id: string;
    name: string;
    hours: string;
    dokters: DokterInfo[];
}

interface DaftarMandiriPageProps {
    onBack: () => void;
    onSuccess: (pendaftaranData: Partial<PendaftaranData>) => void;
    pendaftaranList: PendaftaranData[];
}

interface CaraBayarPageProps {
    onBack: () => void;
    onSelect: (id: string) => void;
    selectedId: string;
    caraBayarOptions: Record<string, string>;
}

type SubPage = 'main' | 'cara-bayar' | 'poliklinik' | 'dokter';

// --- DATA STATIS AWAL ---
const masterPoliklinikData: PoliklinikInfo[] = [
    { id: 'anak', name: 'Poliklinik Anak', hours: '08:00 - 16:00', dokters: [{ id: 'dr-siti', name: 'dr. Siti Nurhaliza, Sp.A', spesialisasi: 'Spesialis Anak', jamPraktek: '08:00 - 12:00', kuotaTotal: 20, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-ahmad-anak', name: 'dr. Ahmad Fauzi, Sp.A', spesialisasi: 'Spesialis Anak', jamPraktek: '13:00 - 16:00', kuotaTotal: 18, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'gigi', name: 'Poliklinik Gigi', hours: '08:00 - 16:00', dokters: [{ id: 'drg-rina', name: 'drg. Rina Sari, Sp.KG', spesialisasi: 'Spesialis Konservasi Gigi', jamPraktek: '08:00 - 12:00', kuotaTotal: 15, kuotaTerisi: 0, status: 'hadir' }, { id: 'drg-budi', name: 'drg. Budi Santoso', spesialisasi: 'Dokter Gigi Umum', jamPraktek: '13:00 - 16:00', kuotaTotal: 12, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'jantung', name: 'Poliklinik Jantung', hours: '08:00 - 15:00', dokters: [{ id: 'dr-adwin', name: 'dr. ADWIN ALAMSYAPUTRA, Sp.JP', spesialisasi: 'Spesialis Jantung', jamPraktek: '08:00 - 12:00', kuotaTotal: 25, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-maria', name: 'dr. Maria Wijaya, Sp.JP', spesialisasi: 'Spesialis Jantung', jamPraktek: '13:00 - 15:00', kuotaTotal: 20, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'kandungan', name: 'Poliklinik Kandungan', hours: '08:00 - 16:00', dokters: [{ id: 'dr-dewi', name: 'dr. Dewi Kusuma, Sp.OG', spesialisasi: 'Spesialis Kandungan', jamPraktek: '08:00 - 12:00', kuotaTotal: 22, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-ratna', name: 'dr. Ratna Sari, Sp.OG', spesialisasi: 'Spesialis Kandungan', jamPraktek: '13:00 - 16:00', kuotaTotal: 20, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'kulit', name: 'Poliklinik Kulit & Kelamin', hours: '08:00 - 16:00', dokters: [{ id: 'dr-lisa', name: 'dr. Lisa Anggraini, Sp.KK', spesialisasi: 'Spesialis Kulit', jamPraktek: '08:00 - 12:00', kuotaTotal: 18, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-hendra', name: 'dr. Hendra Gunawan, Sp.KK', spesialisasi: 'Spesialis Kulit', jamPraktek: '13:00 - 16:00', kuotaTotal: 15, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'mata', name: 'Poliklinik Mata', hours: '08:00 - 16:00', dokters: [{ id: 'dr-yudi', name: 'dr. Yudi Pratama, Sp.M', spesialisasi: 'Spesialis Mata', jamPraktek: '08:00 - 12:00', kuotaTotal: 20, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-sinta', name: 'dr. Sinta Maharani, Sp.M', spesialisasi: 'Spesialis Mata', jamPraktek: '13:00 - 16:00', kuotaTotal: 18, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'paru', name: 'Poliklinik Paru', hours: '08:00 - 15:00', dokters: [{ id: 'dr-bambang', name: 'dr. Bambang Sutrisno, Sp.P', spesialisasi: 'Spesialis Paru', jamPraktek: '08:00 - 12:00', kuotaTotal: 16, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-wati', name: 'dr. Wati Handayani, Sp.P', spesialisasi: 'Spesialis Paru', jamPraktek: '13:00 - 15:00', kuotaTotal: 14, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'penyakit-dalam', name: 'Poliklinik Penyakit Dalam', hours: '08:00 - 16:00', dokters: [{ id: 'dr-rahman', name: 'dr. Rahman Hakim, Sp.PD', spesialisasi: 'Spesialis Penyakit Dalam', jamPraktek: '08:00 - 12:00', kuotaTotal: 25, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-fitri', name: 'dr. Fitri Wahyuni, Sp.PD', spesialisasi: 'Spesialis Penyakit Dalam', jamPraktek: '13:00 - 16:00', kuotaTotal: 22, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'saraf', name: 'Poliklinik Saraf', hours: '08:00 - 15:00', dokters: [{ id: 'dr-indra', name: 'dr. Indra Wijaya, Sp.N', spesialisasi: 'Spesialis Saraf', jamPraktek: '08:00 - 12:00', kuotaTotal: 18, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-sari', name: 'dr. Sari Melati, Sp.N', spesialisasi: 'Spesialis Saraf', jamPraktek: '13:00 - 15:00', kuotaTotal: 16, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'tht', name: 'Poliklinik THT', hours: '08:00 - 16:00', dokters: [{ id: 'dr-agus', name: 'dr. Agus Setiawan, Sp.THT', spesialisasi: 'Spesialis THT', jamPraktek: '08:00 - 12:00', kuotaTotal: 17, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-dian', name: 'dr. Dian Purnama, Sp.THT', spesialisasi: 'Spesialis THT', jamPraktek: '13:00 - 16:00', kuotaTotal: 15, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'urologi', name: 'Poliklinik Urologi', hours: '08:00 - 15:00', dokters: [{ id: 'dr-fajar', name: 'dr. Fajar Nugroho, Sp.U', spesialisasi: 'Spesialis Urologi', jamPraktek: '08:00 - 12:00', kuotaTotal: 14, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-nova', name: 'dr. Nova Susanti, Sp.U', spesialisasi: 'Spesialis Urologi', jamPraktek: '13:00 - 15:00', kuotaTotal: 12, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'bedah', name: 'Poliklinik Bedah', hours: '08:00 - 16:00', dokters: [{ id: 'dr-hasan', name: 'dr. Hasan Abdullah, Sp.B', spesialisasi: 'Spesialis Bedah', jamPraktek: '08:00 - 12:00', kuotaTotal: 20, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-lestari', name: 'dr. Lestari Wulandari, Sp.B', spesialisasi: 'Spesialis Bedah', jamPraktek: '13:00 - 16:00', kuotaTotal: 18, kuotaTerisi: 0, status: 'hadir' }] },
    { id: 'ortopedi', name: 'Poliklinik Ortopedi', hours: '08:00 - 15:00', dokters: [{ id: 'dr-ridwan', name: 'dr. Ridwan Kamil, Sp.OT', spesialisasi: 'Spesialis Ortopedi', jamPraktek: '08:00 - 12:00', kuotaTotal: 16, kuotaTerisi: 0, status: 'hadir' }, { id: 'dr-mega', name: 'dr. Mega Puspita, Sp.OT', spesialisasi: 'Spesialis Ortopedi', jamPraktek: '13:00 - 15:00', kuotaTotal: 14, kuotaTerisi: 0, status: 'hadir' }] },
];

const getDailyPoliklinikData = (date: Date, masterData: PoliklinikInfo[]): PoliklinikInfo[] => {
    const dateSeed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();

    return masterData.map(poli => ({
        ...poli,
        dokters: poli.dokters.map(dokter => {
            const hash = dokter.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
            const seed = dateSeed + hash;
            const random = (seed * 9301 + 49297) % 233280;
            const probability = random / 233280;

            let status: DokterInfo['status'] = 'hadir';
            let kuotaTerisi = 0;
            const kuotaTotal = dokter.kuotaTotal;

            if (probability < 0.1) {
                status = 'tutup';
            } else if (probability < 0.25) {
                status = dokter.jamPraktek.includes('13:00') ? 'terlambat' : 'hadir';
            } else if (probability < 0.4) {
                status = 'belum-hadir';
            }

            if (status !== 'tutup') {
                if (probability > 0.9) {
                    kuotaTerisi = kuotaTotal;
                } else if (probability > 0.7) {
                    kuotaTerisi = Math.floor(kuotaTotal * 0.8 + (kuotaTotal * 0.1));
                } else {
                    kuotaTerisi = Math.floor(kuotaTotal * probability * 1.5);
                }
                if (kuotaTerisi > kuotaTotal) kuotaTerisi = kuotaTotal;
            }

            if (status === 'tutup') {
                kuotaTerisi = 0;
            }

            return { ...dokter, status, kuotaTerisi, kuotaTotal };
        }),
    }));
};

const CaraBayarPage: React.FC<CaraBayarPageProps> = ({ onBack, onSelect, selectedId, caraBayarOptions }) => {
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-2xl font-bold text-gray-900">Pilih Cara Bayar</h1>
            </div>
            <div className="space-y-4">
                {Object.entries(caraBayarOptions)
                    .filter(([id]) => id !== 'pilih')
                    .map(([id, name]) => (
                        <button
                            key={id}
                            onClick={() => onSelect(id)}
                            className={`w-full bg-white rounded-xl p-4 text-left shadow-md transition-all border-2 ${
                                id === selectedId
                                    ? 'border-green-500 ring-4 ring-green-100'
                                    : 'border-gray-200 hover:border-green-300'
                            }`}
                        >
                            <span className="font-medium text-gray-800">{name}</span>
                        </button>
                    ))}
            </div>
        </div>
    );
};

const formatDate = (date: Date) => {
    const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return {
        day: days[date.getDay()],
        date: date.getDate(),
        month: months[date.getMonth()],
    };
};

const getStatusBadge = (status: DokterInfo['status']) => {
    switch (status) {
        case 'hadir':
            return (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold whitespace-nowrap">
                    <CheckCircle className="w-3 h-3" /> Hadir
                </span>
            );
        case 'belum-hadir':
            return (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-semibold whitespace-nowrap">
                    <Clock className="w-3 h-3" /> Belum Hadir
                </span>
            );
        case 'terlambat':
            return (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-semibold whitespace-nowrap">
                    <AlertCircle className="w-3 h-3" /> Terlambat
                </span>
            );
        case 'tutup':
            return (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full font-semibold whitespace-nowrap">
                    <AlertCircle className="w-3 h-3" /> Tutup
                </span>
            );
        default:
            return null;
    }
};

export function DaftarMandiriPage({ onBack, onSuccess, pendaftaranList }: DaftarMandiriPageProps) {
    const [currentSubPage, setCurrentSubPage] = useState<SubPage>('main');
    const [caraBayar, setCaraBayar] = useState('');
    const [caraBayarName, setCaraBayarName] = useState('Pilih Cara Bayar');
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedPoliklinik, setSelectedPoliklinik] = useState<PoliklinikInfo | null>(null);
    const [selectedDokter, setSelectedDokter] = useState<DokterInfo | null>(null);

    const caraBayarOptions: Record<string, string> = useMemo(() => ({
        'pilih': '____Pilih____',
        'bpjs': 'BPJS',
        'bpjs-ketenagakerjaan': 'BPJS Ketenagakerjaan',
        'chalieco': 'PT.CHALIECO',
        'eup': 'PT. EUP',
        'hrq': 'PT. HRQ',
        'jasa-raharja': 'JASA RAHARJA',
        'admedika': 'PT. AdMedika',
        'pp': 'PT. PP',
        'wika': 'PT. WIKA Tbk Persero',
        'kemkes': 'KEMKES STUNTING',
        'umum': 'UMUM',
    }), []);

    // --- KALKULASI KUOTA BERDASARKAN PENDAFTARAN AKTIF DAN PEMBATALAN ---
    const poliklinikData: PoliklinikInfo[] = useMemo(() => {
        let dailyData = getDailyPoliklinikData(selectedDate, masterPoliklinikData);

        dailyData = dailyData.map(poli => ({
            ...poli,
            dokters: poli.dokters.map(dokter => {
                // Hitung pendaftaran AKTIF untuk dokter ini pada tanggal yang dipilih
                // Jika dibatalkan, tidak dihitung sehingga kuota otomatis bertambah kembali
                const pendaftaranAktif = pendaftaranList.filter(p =>
                    p.dokter === dokter.name &&
                    p.status === 'aktif' &&
                    new Date(p.tanggal).toDateString() === selectedDate.toDateString()
                ).length;

                return {
                    ...dokter,
                    kuotaTerisi: Math.min(dokter.kuotaTerisi + pendaftaranAktif, dokter.kuotaTotal)
                };
            })
        }));

        return dailyData;
    }, [selectedDate, pendaftaranList]);

    // Update selectedPoliklinik dan selectedDokter saat data harian berubah
    useMemo(() => {
        if (selectedPoliklinik) {
            const currentPoli = poliklinikData.find(p => p.id === selectedPoliklinik.id);
            if (currentPoli) {
                setSelectedPoliklinik(currentPoli);
                if (selectedDokter) {
                    const currentDokter = currentPoli.dokters.find(d => d.id === selectedDokter.id);
                    setSelectedDokter(currentDokter || null);
                }
            } else {
                setSelectedPoliklinik(null);
                setSelectedDokter(null);
            }
        }
    }, [poliklinikData]);

    // --- HANDLERS ---
    const handleCaraBayarSelect = (id: string) => {
        setCaraBayar(id);
        setCaraBayarName(caraBayarOptions[id] || 'Pilih Cara Bayar');
        setCurrentSubPage('main');
        setSelectedPoliklinik(null);
        setSelectedDokter(null);
    };

    const handlePoliklinikSelect = (poliklinik: PoliklinikInfo) => {
        setSelectedPoliklinik(poliklinik);
        setSelectedDokter(null);
        setCurrentSubPage('dokter');
    };

    const handleDokterSelect = (dokter: DokterInfo) => {
        const kuotaSisa = dokter.kuotaTotal - dokter.kuotaTerisi;

        if (kuotaSisa <= 0) {
            alert('Maaf, kuota untuk dokter ini sudah penuh. Silakan pilih dokter lain atau tanggal lain.');
            return;
        }

        if (dokter.status === 'tutup') {
            alert('Maaf, dokter ini sudah tutup praktik untuk hari yang dipilih.');
            return;
        }

        setSelectedDokter(dokter);
        setCurrentSubPage('main');
    };

    const handleSimpanPendaftaran = () => {
        if (!caraBayar || caraBayar === 'pilih' || !selectedPoliklinik || !selectedDokter) {
            alert('Harap lengkapi semua langkah pendaftaran: Cara Bayar, Poliklinik, dan Dokter.');
            return;
        }

        if (selectedDokter.kuotaTotal - selectedDokter.kuotaTerisi <= 0) {
            alert('Gagal menyimpan: Kuota sudah penuh.');
            return;
        }

        const pendaftaranData: Partial<PendaftaranData> = {
            tanggal: selectedDate,
            waktu: selectedDokter.jamPraktek,
            poliklinik: selectedPoliklinik.name,
            dokter: selectedDokter.name,
            caraBayar: caraBayarName,
        };

        alert(`Pendaftaran berhasil disimpan untuk ${selectedDokter.name} pada ${selectedDate.toDateString()}!`);

        setSelectedPoliklinik(null);
        setSelectedDokter(null);

        onSuccess(pendaftaranData);
    };

    const getAvailableDates = (): Date[] => {
        const dates: Date[] = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            dates.push(date);
        }

        return dates;
    };

    const availableDates = useMemo(getAvailableDates, []);

    // --- RENDER SUB-PAGES ---

    if (currentSubPage === 'cara-bayar') {
        return (
            <CaraBayarPage
                onBack={() => setCurrentSubPage('main')}
                onSelect={handleCaraBayarSelect}
                selectedId={caraBayar}
                caraBayarOptions={caraBayarOptions}
            />
        );
    }

    if (currentSubPage === 'poliklinik') {
        return (
            <div className="min-h-screen bg-gray-50">
                <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
                    <button onClick={() => setCurrentSubPage('main')} className="text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <h1 className="text-gray-900 text-xl font-semibold">Pilih Poliklinik</h1>
                </div>
                <div className="px-6 py-4 space-y-4">
                    {poliklinikData.map((poli) => {
                        const availableDoctorsCount = poli.dokters.filter(d => d.kuotaTotal > d.kuotaTerisi && d.status !== 'tutup').length;
                        return (
                            <button
                                key={poli.id}
                                onClick={() => handlePoliklinikSelect(poli)}
                                className="w-full bg-white rounded-xl p-5 flex items-center justify-between shadow-md hover:shadow-lg transition-all border border-gray-200 hover:border-green-300"
                            >
                                <div className="text-left flex-1">
                                    <h3 className="text-gray-900 font-bold mb-1">{poli.name}</h3>
                                    <p className="text-gray-600 text-sm flex items-center gap-1">
                                        <Clock className='w-4 h-4' /> Jam Buka: {poli.hours}
                                    </p>
                                    <p className={`text-sm mt-2 font-medium ${availableDoctorsCount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {availableDoctorsCount} dokter tersedia
                                    </p>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-400" />
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    }

    if (currentSubPage === 'dokter' && selectedPoliklinik) {
        return (
            <div className="min-h-screen bg-gray-50">
                <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
                    <button onClick={() => setCurrentSubPage('main')} className="text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <div>
                        <h1 className="text-gray-900 text-xl font-semibold">Pilih Dokter</h1>
                        <p className="text-gray-600 text-sm font-medium">{selectedPoliklinik.name}</p>
                    </div>
                </div>
                <div className="px-6 py-4 space-y-4">
                    {selectedPoliklinik.dokters.map((dokter) => {
                        const kuotaSisa = dokter.kuotaTotal - dokter.kuotaTerisi;
                        const isKuotaPenuh = kuotaSisa <= 0;
                        const isTutup = dokter.status === 'tutup';
                        const isDisabled = isKuotaPenuh || isTutup;

                        let statusMessage = '';
                        if (isTutup) {
                            statusMessage = 'Maaf, dokter ini tidak praktik hari ini.';
                        } else if (isKuotaPenuh) {
                            statusMessage = 'Maaf, kuota sudah penuh.';
                        } else if (dokter.status === 'terlambat') {
                            statusMessage = 'Dokter diperkirakan akan hadir sebentar lagi.';
                        } else if (dokter.status === 'belum-hadir') {
                            statusMessage = 'Dokter belum hadir di poli, namun pendaftaran tersedia.';
                        }

                        return (
                            <button
                                key={dokter.id}
                                onClick={() => handleDokterSelect(dokter)}
                                disabled={isDisabled}
                                className={`w-full bg-white rounded-xl p-5 shadow-md border-2 text-left transition-all ${
                                    isDisabled
                                        ? 'border-gray-100 opacity-60 cursor-not-allowed'
                                        : selectedDokter?.id === dokter.id
                                            ? 'border-green-500 ring-4 ring-green-100 shadow-lg'
                                            : 'border-gray-200 hover:border-green-300 hover:shadow-lg'
                                }`}
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1 text-left">
                                        <h3 className="text-gray-900 font-bold mb-1">{dokter.name}</h3>
                                        <p className="text-gray-600 text-sm">{dokter.spesialisasi}</p>
                                    </div>
                                    {getStatusBadge(dokter.status)}
                                </div>
                                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Clock className="w-4 h-4" />
                                        <span>{dokter.jamPraktek}</span>
                                    </div>
                                    <div className={`flex items-center gap-2 font-medium ${
                                        isKuotaPenuh || isTutup ? 'text-red-600' : kuotaSisa <= 5 ? 'text-orange-600' : 'text-green-600'
                                    }`}>
                                        <Users className="w-4 h-4" />
                                        <span>
                                            {isKuotaPenuh ? 'Kuota Penuh' : isTutup ? 'Tidak Praktik' : `${kuotaSisa} Kuota Tersisa`}
                                        </span>
                                    </div>
                                </div>
                                {isDisabled && (
                                    <div className={`mt-3 border rounded-lg p-3 flex items-center gap-2 ${isTutup || isKuotaPenuh ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
                                        <Info className={`w-5 h-5 flex-shrink-0 ${isTutup || isKuotaPenuh ? 'text-red-600' : 'text-gray-600'}`} />
                                        <p className={`text-sm font-medium ${isTutup || isKuotaPenuh ? 'text-red-700' : 'text-gray-700'}`}>
                                            {statusMessage}
                                        </p>
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    }

    // --- MAIN PAGE ---
    return (
        <div className="bg-gray-100 pb-24">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 z-10">
                <button onClick={onBack} className="text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-gray-900 text-xl font-bold">Pendaftaran Rawat Jalan</h1>
            </div>

            {/* Calendar Section */}
            <div className="bg-white px-6 py-4 mb-4 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-gray-900">🗓️ Pilih Tanggal Kunjungan</h2>
                    <div className="flex items-center gap-1 text-gray-600 text-xs bg-gray-100 px-2 py-1 rounded-full font-medium">
                        <CalendarIcon className="w-3 h-3" />
                        <span>7 Hari Ke Depan</span>
                    </div>
                </div>
                <div className="grid grid-cols-7 gap-2">
                    {availableDates.map((date, index) => {
                        const formatted = formatDate(date);
                        const isSelected =
                            date.getDate() === selectedDate.getDate() &&
                            date.getMonth() === selectedDate.getMonth() &&
                            date.getFullYear() === selectedDate.getFullYear();

                        return (
                            <button
                                key={index}
                                onClick={() => setSelectedDate(date)}
                                className={`flex flex-col items-center justify-center p-1 md:p-2 aspect-square rounded-xl transition-all text-center h-full border-2 ${
                                    isSelected
                                        ? 'bg-green-600 text-white shadow-lg border-green-600'
                                        : 'bg-white text-gray-700 hover:bg-green-50 border-gray-200 hover:border-green-300'
                                }`}
                            >
                                <span className={`text-xs mb-0.5 font-medium ${isSelected ? 'text-green-200' : 'text-gray-500'}`}>{formatted.day}</span>
                                <span className="text-lg font-extrabold">{formatted.date}</span>
                                <span className="text-xs">{formatted.month}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Form Section */}
            <div className="p-6 space-y-5">
                <h2 className="text-gray-900 text-xl font-bold mb-4">Langkah Pendaftaran</h2>

                {/* Langkah 1: Cara Bayar */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <span className="bg-green-500 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm font-extrabold">1</span>
                            Cara Bayar
                        </h3>
                        {caraBayar && caraBayar !== 'pilih' && <CheckCircle className="w-6 h-6 text-green-500" />}
                    </div>
                    <button
                        onClick={() => setCurrentSubPage('cara-bayar')}
                        className="w-full py-3 px-4 flex items-center justify-between bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                    >
                        <span className={`text-lg ${caraBayar ? 'text-gray-800 font-semibold' : 'text-orange-500 font-medium'}`}>
                            {caraBayarName}
                        </span>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                </div>

                {/* Langkah 2: Poliklinik */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <span className={`w-6 h-6 flex items-center justify-center rounded-full text-sm font-extrabold ${!caraBayar || caraBayar === 'pilih' ? 'bg-gray-300 text-gray-600' : 'bg-green-500 text-white'}`}>2</span>
                            Poliklinik
                        </h3>
                        {selectedPoliklinik && <CheckCircle className="w-6 h-6 text-green-500" />}
                    </div>
                    <button
                        onClick={() => setCurrentSubPage('poliklinik')}
                        disabled={!caraBayar || caraBayar === 'pilih'}
                        className={`w-full py-3 px-4 flex items-center justify-between rounded-lg transition-colors border ${
                            !caraBayar || caraBayar === 'pilih'
                                ? 'bg-gray-100 text-gray-500 cursor-not-allowed border-gray-200'
                                : 'bg-gray-50 text-gray-800 hover:bg-gray-100 border-gray-200'
                        }`}
                    >
                        <span className={`text-lg ${selectedPoliklinik ? 'font-semibold' : 'text-orange-500 font-medium'}`}>
                            {selectedPoliklinik ? selectedPoliklinik.name : 'Pilih Poliklinik'}
                        </span>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                </div>

                {/* Langkah 3: Dokter */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <span className={`w-6 h-6 flex items-center justify-center rounded-full text-sm font-extrabold ${!selectedPoliklinik ? 'bg-gray-300 text-gray-600' : 'bg-green-500 text-white'}`}>3</span>
                            Dokter Terpilih
                        </h3>
                        {selectedDokter && <CheckCircle className="w-6 h-6 text-green-500" />}
                    </div>

                    {selectedPoliklinik ? (
                        selectedDokter ? (
                            <div className="bg-white rounded-xl p-4 border-2 border-green-500 shadow-inner">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="text-gray-900 font-bold mb-1">{selectedDokter.name}</h3>
                                        <p className="text-gray-600 text-sm">{selectedDokter.spesialisasi}</p>
                                    </div>
                                    {getStatusBadge(selectedDokter.status)}
                                </div>
                                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                                    <div className="flex items-center gap-2 text-gray-600 font-medium">
                                        <Clock className="w-4 h-4" />
                                        <span>{selectedDokter.jamPraktek}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-green-600 font-medium">
                                        <Users className="w-4 h-4" />
                                        <span>{selectedDokter.kuotaTotal - selectedDokter.kuotaTerisi} Kuota Tersisa</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setCurrentSubPage('dokter')}
                                    className="w-full mt-4 py-2 border border-green-500 text-green-500 font-semibold rounded-lg text-sm hover:bg-green-50 transition-colors"
                                >
                                    Ganti Dokter
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => setCurrentSubPage('dokter')}
                                className="w-full py-3 px-4 border-2 border-dashed border-green-300 rounded-xl text-green-600 font-semibold hover:border-green-400 transition-colors bg-green-50"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    <Users className="w-5 h-5" /> Pilih Dokter di {selectedPoliklinik.name}
                                </span>
                            </button>
                        )
                    ) : (
                        <div className="w-full py-4 border border-gray-200 rounded-xl text-gray-500 bg-gray-50 text-center text-sm">
                            (Pilih Poliklinik terlebih dahulu di Langkah 2)
                        </div>
                    )}
                </div>
            </div>

            {/* Simpan Button */}
            <div className="sticky bottom-0 w-full p-4 bg-white border-t border-gray-200 shadow-2xl z-20">
                <div className="w-full">
                    <button
                        onClick={handleSimpanPendaftaran}
                        disabled={
                            !caraBayar ||
                            !selectedPoliklinik ||
                            !selectedDokter ||
                            selectedDokter.kuotaTotal - selectedDokter.kuotaTerisi <= 0 ||
                            selectedDokter.status === 'tutup'
                        }
                        className={`w-full py-3 text-lg text-white font-semibold rounded-xl transition-colors shadow-lg ${
                            !caraBayar || !selectedPoliklinik || !selectedDokter ||
                            selectedDokter.kuotaTotal - selectedDokter.kuotaTerisi <= 0 ||
                            selectedDokter.status === 'tutup'
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-green-500 hover:bg-green-600'
                        }`}
                    >
                        Simpan Pendaftaran
                    </button>
                </div>
            </div>
        </div>
    );
}