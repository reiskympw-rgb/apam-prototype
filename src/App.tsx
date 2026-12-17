import { useState, useEffect } from "react";
import { OnboardingCarousel } from "./components/onboarding-carousel";
import { LoginPage } from "./components/login-page";
import { PanduanPage } from "./components/panduan-page";
import { HomePage } from "./components/home-page";
import { JadwalDokterPage } from "./components/jadwal-dokter-page";
import { RawatJalanPage } from "./components/rawat-jalan-page";
import { RawatInapPage } from "./components/rawat-inap-page";
import { KetersediaanKamarPage } from "./components/ketersediaan-kamar-page";
import { DaftarMandiriPage } from "./components/daftar-mandiri-page-new";
import {RiwayatPage,PendaftaranData,} from "./components/riwayat-page";
import { AduanPage, AduanData } from "./components/aduan-page";
import { AdminLoginPage } from "./components/admin-login-page";
import { AdminDashboardPage } from "./components/admin-dashboard-page";
import { AdminAduanPage } from "./components/admin-aduan-page";
import { AkunPage } from "./components/akun-page";

type PageType =
  | "onboarding"
  | "login"
  | "panduan"
  | "home"
  | "jadwal-dokter"
  | "rawat-jalan"
  | "rawat-inap"
  | "ketersediaan-kamar"
  | "daftar-mandiri"
  | "riwayat"
  | "aduan"
  | "admin-login"
  | "admin-dashboard"
  | "admin-aduan"
  | "akun";


// --- DATA SAMPEL UNTUK FALLBACK ---
const SAMPLE_PENDAFTARAN: PendaftaranData[] = [
    {
      id: "1",
      nomorAntrian: "A001",
      tanggal: new Date(2025, 10, 25), // Nov 25, 2025
      waktu: "08:00 - 12:00",
      poliklinik: "Poliklinik Anak",
      dokter: "dr. Siti Nurhaliza, Sp.A",
      caraBayar: "BPJS",
      status: "aktif",
      createdAt: new Date(),
    },
    {
      id: "2",
      nomorAntrian: "B015",
      tanggal: new Date(2025, 11, 5), // Dec 5, 2025
      waktu: "08:00 - 12:00",
      poliklinik: "Poliklinik Jantung",
      dokter: "dr. ADWIN ALAMSYAPUTRA, Sp.JP",
      caraBayar: "UMUM",
      status: "aktif",
      createdAt: new Date(),
    },
];

const SAMPLE_ADUAN: AduanData[] = [
    {
      id: "1",
      nama: "Budi Santoso",
      noKartu: "1234567890",
      subjek: "Pelayanan Dokter",
      pesan:
        "Dokter terlalu lama dalam memberikan konsultasi, saya menunggu hampir 2 jam",
      tanggal: new Date(2025, 10, 20),
      status: "pending",
    },
];

// --- FUNGSI HELPER UNTUK LOCALSTORAGE ---

// Helper untuk mengubah string tanggal kembali menjadi objek Date
const dateReviver = (key: any, value: any) => {
    // Cek apakah key adalah 'tanggal' atau 'createdAt' dan value adalah string tanggal ISO
    if (key === 'tanggal' || key === 'createdAt' || key === 'waktuKunjungan') {
        if (typeof value === 'string' && value.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)) {
            return new Date(value);
        }
    }
    return value;
};

// Helper untuk memuat data dari localStorage
const loadInitialState = <T,>(key: string, sampleData: T[]): T[] => {
    try {
        const storedData = localStorage.getItem(key);
        if (storedData) {
            // Menggunakan dateReviver saat parsing
            return JSON.parse(storedData, dateReviver) as T[];
        }
    } catch (error) {
        console.error("Error loading state from localStorage:", error);
    }
    return sampleData;
};


export default function App() {
  const [currentPage, setCurrentPage] =
    useState<PageType>("onboarding");
  const [isAdmin, setIsAdmin] = useState(false);

  // 1. INI ADALAH PERUBAHAN UTAMA: Memuat state dari localStorage
  const [pendaftaranList, setPendaftaranList] = useState<PendaftaranData[]>(() => 
    loadInitialState("pendaftaranList", SAMPLE_PENDAFTARAN)
  );
  const [aduanList, setAduanList] = useState<AduanData[]>(() => 
    loadInitialState("aduanList", SAMPLE_ADUAN)
  );
  // --- AKHIR PERUBAHAN UTAMA UNTUK INITAL STATE ---


  // 2. INI ADALAH PERUBAHAN UTAMA: Menyimpan state setiap kali berubah (Persistensi)

  // Menyimpan daftar pendaftaran (termasuk pembatalan) ke localStorage
  useEffect(() => {
    try {
      localStorage.setItem("pendaftaranList", JSON.stringify(pendaftaranList));
    } catch (error) {
      console.error("Error saving pendaftaranList:", error);
    }
  }, [pendaftaranList]);

  // Menyimpan daftar aduan ke localStorage
  useEffect(() => {
    try {
      localStorage.setItem("aduanList", JSON.stringify(aduanList));
    } catch (error) {
      console.error("Error saving aduanList:", error);
    }
  }, [aduanList]);
  // --- AKHIR PERUBAHAN UTAMA UNTUK PERSISTENSI ---


  // Menggunakan fungsi tunggal untuk navigasi (Perbaikan dari sesi sebelumnya)
  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
  };
  
  // Fungsi pembantu
  const handleMasuk = () => handleNavigate("login");
  const handlePanduan = () => handleNavigate("panduan");
  const handleBack = () => handleNavigate("onboarding");
  const handleBackToHome = () => handleNavigate("home");
  const handleLogin = () => handleNavigate("home"); // Setelah login pasien, pindah ke home

  const handleHubungiPetugas = () => {
    alert(
      "Hubungi petugas di loket rumah sakit atau telepon (0561) 123456",
    );
  };

  const handleAdminLogin = (username: string, password: string) => {
    // Cek username & password sesuai demo
    if (username === "admin" && password === "admin123") {
      setIsAdmin(true);
      handleNavigate("admin-dashboard");
    } else {
      alert("Username atau password salah!");
    }
  };
  
  const handleAdminLogout = () => {
    setIsAdmin(false);
    handleNavigate("home");
  };


  const handleDaftarSuccess = (
    pendaftaranData: Partial<PendaftaranData>,
  ) => {
    // Generate nomor antrian
    const prefix = ["A", "B", "C", "D"][
      Math.floor(Math.random() * 4)
    ];
    const number = String(
      Math.floor(Math.random() * 100) + 1,
    ).padStart(3, "0");

    const newPendaftaran: PendaftaranData = {
      id: Date.now().toString(),
      nomorAntrian: `${prefix}${number}`,
      tanggal: pendaftaranData.tanggal || new Date(),
      waktu: pendaftaranData.waktu || "08:00 - 12:00",
      poliklinik: pendaftaranData.poliklinik || "",
      dokter: pendaftaranData.dokter || "",
      caraBayar: pendaftaranData.caraBayar || "",
      status: "aktif",
      createdAt: new Date(),
    };

    setPendaftaranList([...pendaftaranList, newPendaftaran]);
    handleNavigate("riwayat"); // Setelah daftar sukses, pindah ke halaman riwayat
  };

  const handleBatalkanPendaftaran = (id: string) => {
    // Karena pendaftaranList diubah (status: dibatalkan), useEffect akan menyimpannya
    setPendaftaranList((prevList) =>
      prevList.map((p) =>
        p.id === id
          ? { ...p, status: "dibatalkan" as const }
          : p,
      ),
    );
  };

  const handleAduanSubmit = (aduanData: Partial<AduanData>) => {
    const newAduan: AduanData = {
      id: Date.now().toString(),
      nama: aduanData.nama || "",
      noKartu: aduanData.noKartu || "",
      subjek: aduanData.subjek || "",
      pesan: aduanData.pesan || "",
      tanggal: new Date(),
      status: "pending",
    };

    // Karena aduanList diubah, useEffect akan menyimpannya
    setAduanList((prevList) => [newAduan, ...prevList]);
    handleNavigate("home"); 
  };

  const handleAduanStatusChange = (
    id: string,
    status: "pending" | "diproses" | "selesai",
  ) => {
    // Karena aduanList diubah (status), useEffect akan menyimpannya
    setAduanList((prevList) =>
      prevList.map((a) => (a.id === id ? { ...a, status } : a)),
    );
  };

  // The main rendering logic
  return (
    <div className="max-w-md mx-auto min-h-screen border-l border-r border-gray-200 shadow-xl">
      {currentPage === "onboarding" && (
        <OnboardingCarousel
          onMasuk={handleMasuk}
          onPanduan={handlePanduan}
          onAdminAccess={() => handleNavigate("admin-login")}
        />
      )}
      {currentPage === "login" && (
        <LoginPage
          onBack={handleBack}
          onHubungiPetugas={handleHubungiPetugas}
          onLogin={handleLogin}
        />
      )}
      {currentPage === "panduan" && (
        <PanduanPage onBack={handleBack} />
      )}
      

      {/* HOME & PASIEN PAGES */}
      {currentPage === "home" && (
        <HomePage onNavigate={handleNavigate} />
      )}
      {currentPage === "jadwal-dokter" && (
        <JadwalDokterPage onBack={handleBackToHome} />
      )}
      {currentPage === "rawat-jalan" && (
        <RawatJalanPage onBack={handleBackToHome} />
      )}
      {currentPage === "rawat-inap" && (
        <RawatInapPage onBack={handleBackToHome} />
      )}
      {currentPage === "ketersediaan-kamar" && (
        <KetersediaanKamarPage onBack={handleBackToHome} />
      )}
      {currentPage === "daftar-mandiri" && (
        <DaftarMandiriPage
          onBack={handleBackToHome}
          onSuccess={handleDaftarSuccess}
          pendaftaranList={pendaftaranList}
        />
      )}
      {currentPage === "riwayat" && (
        <RiwayatPage
          onBack={handleBackToHome}
          pendaftaranList={pendaftaranList}
          onBatalkan={handleBatalkanPendaftaran}
        />
      )}
      {currentPage === "aduan" && (
        <AduanPage
          onBack={handleBackToHome}
          onSubmit={handleAduanSubmit}
          riwayatAduanList={aduanList}
        />
      )}
      {currentPage === "akun" && (
        <AkunPage
          onBack={handleBackToHome}
          onLogout={() => handleNavigate("onboarding")}
          onNavigateToPanduan={() => handleNavigate("panduan")}
        />
      )}

      {/* ADMIN PAGES */}
      {currentPage === "admin-login" && (
        <AdminLoginPage
          onLogin={handleAdminLogin}
          onBackToPatient={() => handleNavigate("onboarding")}
        />
      )}
      {currentPage === "admin-dashboard" && isAdmin && (
        <AdminDashboardPage
          onLogout={handleAdminLogout}
          aduanList={aduanList}
            // --- STARR PERBAIKAN NAVIGASI ---
            onManageJadwalDokter={() => handleNavigate('jadwal-dokter')}
            onManageKetersediaanKamar={() => handleNavigate('ketersediaan-kamar')}
            onManageRawatInap={() => handleNavigate('rawat-inap')}
            onManageRawatJalan={() => handleNavigate('rawat-jalan')}
            onViewAduan={() => handleNavigate('admin-aduan')}
        />
      )}
      {currentPage === "admin-aduan" && isAdmin && (
        <AdminAduanPage
          onBack={() => handleNavigate("admin-dashboard")}
          aduanList={aduanList}
          onUpdateStatus={handleAduanStatusChange}
        />
      )}
    </div>
  );
}