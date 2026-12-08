import { useState,useEffect, type ReactNode } from "react";
import Login from "./Login";
import { getAdminSummary, logoutAdmin, type AdminSummary } from "./services/api";
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  ClipboardList,
  History,
  ShieldCheck,
  Database,
  FileBarChart,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  Wallet,
  AlertCircle,
  CheckCircle2,
  CalendarDays,
  MoreHorizontal,
  ArrowRight,
  Landmark,
  CreditCard,
  RefreshCw,
  MessageSquareWarning,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./App.css";

const mainMenus = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Manajemen Pengguna", icon: Users },
];

const operationalMenus = [
  { label: "Toko & Verifikasi", icon: Store },
  { label: "Produk Persewaan", icon: Package },
  { label: "Kategori", icon: ClipboardList },
  { label: "Transaksi Penyewaan", icon: CreditCard },
  { label: "Pembayaran & Refund", icon: Wallet },
  { label: "Laporan & Sengketa", icon: MessageSquareWarning },
  { label: "Moderasi Ulasan", icon: CheckCircle2 },
];

const bottomMenus = [
  { label: "Log Aktivitas", icon: History },
  { label: "Keamanan Sistem", icon: ShieldCheck },
  { label: "Backup & Restore", icon: Database },
  { label: "Laporan & Ekspor", icon: FileBarChart },
  { label: "Pengaturan Sistem", icon: Settings },
];

const rentalChartData = [
  { month: "Jan", rentals: 28 },
  { month: "Feb", rentals: 42 },
  { month: "Mar", rentals: 36 },
  { month: "Apr", rentals: 55 },
  { month: "Mei", rentals: 48 },
  { month: "Jun", rentals: 68 },
  { month: "Jul", rentals: 59 },
  { month: "Agu", rentals: 76 },
  { month: "Sep", rentals: 64 },
  { month: "Okt", rentals: 88 },
  { month: "Nov", rentals: 79 },
  { month: "Des", rentals: 96 },
];

const recentRentals = [
  {
    id: "RN-2026-00128",
    renter: "Nadia Putri",
    product: "Kebaya Kartini",
    date: "15 Nov 2026",
    amount: "Rp350.000",
    status: "Menunggu",
  },
  {
    id: "RN-2026-00127",
    renter: "Bima Pratama",
    product: "Angklung Bambu",
    date: "14 Nov 2026",
    amount: "Rp175.000",
    status: "Dikonfirmasi",
  },
  {
    id: "RN-2026-00126",
    renter: "Siti Rahma",
    product: "Pelaminan Gebyok",
    date: "14 Nov 2026",
    amount: "Rp1.250.000",
    status: "Berlangsung",
  },
  {
    id: "RN-2026-00125",
    renter: "Dewi Anggraini",
    product: "Set Piring Lidi",
    date: "13 Nov 2026",
    amount: "Rp200.000",
    status: "Selesai",
  },
  {
    id: "RN-2026-00124",
    renter: "Raka Wijaya",
    product: "Paket Alat Membatik",
    date: "12 Nov 2026",
    amount: "Rp275.000",
    status: "Selesai",
  },
];

const attentionItems = [
  {
    label: "Pembayaran menunggu",
    count: 8,
    icon: Wallet,
    color: "terracotta",
  },
  {
    label: "Pengajuan refund",
    count: 3,
    icon: RefreshCw,
    color: "olive",
  },
  {
    label: "Sengketa terbuka",
    count: 2,
    icon: AlertCircle,
    color: "brown",
  },
];

function App() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [operationalOpen, setOperationalOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState<Boolean>(() => !!localStorage.getItem("admin_access_token"));
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (isAuthenticated) {
      setLoading(true);
      getAdminSummary()
        .then((data) => setSummary(data))
        .catch((err) => {
          console.error(err);
          // Jika token kedaluwarsa, otomatis kembali ke login
          setIsAuthenticated(false);
        })
        .finally(() => setLoading(false));
    }
  }, [isAuthenticated]);
  // 4. Jika belum login, tampilkan layar Login
  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  const navigate = (label: string) => {
    setActiveMenu(label);
    setMobileOpen(false);
  };

  const isDashboard = activeMenu === "Dashboard";

  return (
    <div className="app-shell">
      {mobileOpen && (
        <button
          className="mobile-overlay"
          aria-label="Tutup menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Landmark size={24} />
          </div>

          <div className="brand-copy">
            <h1>RAGAMNUSA</h1>
            <span>ADMINISTRATION</span>
          </div>

          <button
            className="close-sidebar"
            onClick={() => setMobileOpen(false)}
            aria-label="Tutup sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-caption">MENU UTAMA</div>

        <nav className="sidebar-nav">
          {mainMenus.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${
                  activeMenu === item.label ? "active" : ""
                }`}
                onClick={() => navigate(item.label)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            className={`nav-item nav-parent ${
              operationalMenus.some((item) => item.label === activeMenu)
                ? "parent-active"
                : ""
            }`}
            onClick={() => setOperationalOpen(!operationalOpen)}
          >
            <ClipboardList size={19} />
            <span>Manajemen Data</span>

            {operationalOpen ? (
              <ChevronDown size={16} className="nav-chevron" />
            ) : (
              <ChevronRight size={16} className="nav-chevron" />
            )}
          </button>

          {operationalOpen && (
            <div className="submenu">
              {operationalMenus.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.label}
                    className={`submenu-item ${
                      activeMenu === item.label ? "active" : ""
                    }`}
                    onClick={() => navigate(item.label)}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </nav>

        <div className="sidebar-caption secondary-caption">SISTEM</div>

        <nav className="sidebar-nav">
          {bottomMenus.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${
                  activeMenu === item.label ? "active" : ""
                }`}
                onClick={() => navigate(item.label)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="footer-emblem">
            <Landmark size={20} />
          </div>

          <div>
            <strong>RAGAMNUSA</strong>
            <span>Melestarikan budaya,</span>
            <span>menghubungkan Indonesia.</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
            >
              <Menu size={22} />
            </button>

            <div className="breadcrumb">
              <span>RAGAMNUSA</span>
              <ChevronRight size={15} />
              <strong>{activeMenu}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />

              <input
                type="search"
                placeholder="Cari sesuatu..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              <kbd>⌘ K</kbd>
            </label>

            <button className="notification-button" aria-label="Notifikasi">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="topbar-divider" />

            <button className="profile-button"
            title="Klik untuk keluar (Logout)"
            onClick={() => {
              logoutAdmin();
              setIsAuthenticated(false)
            }}>
              <div className="avatar">A</div>

              <div className="profile-copy">
                <strong>Administrator</strong>
                <span>Super Admin</span>
              </div>

              <ChevronDown size={16} />
            </button>
          </div>
        </header>

        <div className="page-content">
          {isDashboard ? (
            <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">
                    <span className="eyebrow-line" />
                    RINGKASAN ADMINISTRASI
                  </div>

                  <h2>Selamat datang, Admin.</h2>

                  <p>
                    Pantau aktivitas dan kelola ekosistem persewaan budaya
                    RAGAMNUSA dari satu tempat.
                  </p>
                </div>

                <div className="date-display">
                  <CalendarDays size={17} />
                  <span>15 November 2026</span>
                </div>
              </section>

              <section className="stats-grid">
                <StatCard
                  label="Total Pengguna"
                  value={summary ? summary.users.total_all.toLocaleString('id-ID') : "..."}
                  detail="Pemilik dan penyewa"
                  icon={<Users size={20} />}
                  change="+12,8%"
                  accent="brown"
                />

                <StatCard
                  label="Total Pemilik"
                  value={summary ? summary.users.total_owners.toLocaleString('id-ID') : "..."}
                  detail="Akun pemilik toko"
                  icon={<Store size={20} />}
                  change="+8,2%"
                  accent="olive"
                />

                <StatCard
                  label="Produk Aktif"
                  value={summary ? summary.catalog.total_active_products.toLocaleString('id-ID') : "..."}
                  detail="Produk persewaan"
                  icon={<Package size={20} />}
                  change="+6,4%"
                  accent="terracotta"
                />

                <StatCard
                  label="Total Penyewaan"
                  value={summary ? Object.values(summary.rentals_by_status).reduce((a, b) => a + b, 0).toLocaleString('id-ID') : "..."}
                  detail="Seluruh status transaksi"
                  icon={<ClipboardList size={20} />}
                  change="+15,3%"
                  accent="gold"
                />
              </section>

              <section className="overview-grid">
                <div className="panel chart-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="section-kicker">
                        PERFORMA PLATFORM
                      </span>
                      <h3>Aktivitas Penyewaan</h3>
                      <p>
                        Gambaran jumlah transaksi sepanjang tahun
                      </p>
                    </div>

                    <button className="period-select">
                      Tahun 2026 <ChevronDown size={15} />
                    </button>
                  </div>

                  <div className="chart-summary">
                    <div>
                      <strong>680</strong>
                      <span>Total penyewaan (ilustrasi)</span>
                    </div>

                    <span className="trend-pill">
                      <ArrowUpRight size={15} /> 12,5%
                    </span>
                  </div>

                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={rentalChartData}
                        margin={{
                          top: 12,
                          right: 8,
                          left: -18,
                          bottom: 0,
                        }}
                      >
                        <defs>
                          <linearGradient
                            id="rentalGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#A66A43"
                              stopOpacity={0.24}
                            />
                            <stop
                              offset="95%"
                              stopColor="#A66A43"
                              stopOpacity={0.01}
                            />
                          </linearGradient>
                        </defs>

                        <CartesianGrid
                          stroke="#EEE6DD"
                          strokeDasharray="4 5"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="month"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: "#938679", fontSize: 11 }}
                          dy={10}
                        />

                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: "#938679", fontSize: 11 }}
                        />

                        <Tooltip
                          contentStyle={{
                            border: "1px solid #E8D8C8",
                            borderRadius: "10px",
                            fontSize: "12px",
                          }}
                        />

                        <Area
                          type="monotone"
                          dataKey="rentals"
                          stroke="#A66A43"
                          strokeWidth={2.5}
                          fill="url(#rentalGradient)"
                          activeDot={{ r: 5, fill: "#6B422D" }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="chart-footnote">
                    <span className="legend-dot" />
                    Jumlah transaksi penyewaan
                    <span className="demo-label">DATA DEMO</span>
                  </div>
                </div>

                <div className="panel finance-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="section-kicker">
                        RINGKASAN KEUANGAN
                      </span>
                      <h3>Pembayaran Lunas</h3>
                      <p>Transaksi dengan status paid</p>
                    </div>

                    <div className="panel-icon">
                      <Wallet size={20} />
                    </div>
                  </div>

                  <div className="finance-value">
                    {summary ? `Rp${Number(summary.financials.total_revenue).toLocaleString('id-ID')}` : "Rp0"}
                  </div>

                  <span className="finance-caption">
                    Total nominal pembayaran berhasil
                  </span>

                  <div className="finance-divider" />

                  <div className="finance-stat">
                    <div className="finance-stat-icon">
                      <CreditCard size={17} />
                    </div>

                    <div>
                      <strong>{summary?.financials.paid_transactions_count ?? 0}</strong>
                      <span>Transaksi telah dibayar</span>
                    </div>
                  </div>
                  
                  <div className="finance-stat">
                    <div className="finance-stat-icon">
                      <CheckCircle2 size={17} />
                    </div>

                    <div>
                      <strong>Paid</strong>
                      <span>Status pembayaran lunas</span>
                    </div>
                  </div>

                  <div className="finance-note">
                    <AlertCircle size={15} />
                    <span>
                      Nominal ini mengikuti jumlah pembayaran lunas, bukan
                      otomatis pendapatan bersih.
                    </span>
                  </div>
                </div>
              </section>

              <section className="bottom-grid">
                <div className="panel attention-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="section-kicker">TINDAKAN ADMIN</span>
                      <h3>Perlu Ditindaklanjuti</h3>
                      <p>
                        Daftar antrean yang membutuhkan perhatian
                      </p>
                    </div>

                    <button className="icon-button" aria-label="Pilihan">
                      <MoreHorizontal size={20} />
                    </button>
                  </div>

                  <div className="attention-list">
                    {attentionItems.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div className="attention-item" key={item.label}>
                          <div className={`attention-icon ${item.color}`}>
                            <Icon size={19} />
                          </div>

                          <div className="attention-copy">
                            <strong>{item.label}</strong>
                            <span>Menunggu tindakan admin</span>
                          </div>

                          <div className="attention-count">
                            {item.count}
                          </div>

                          <ChevronRight
                            size={17}
                            className="attention-arrow"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="panel quick-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="section-kicker">AKSES CEPAT</span>
                      <h3>Pintasan Menu</h3>
                      <p>Menu yang sering digunakan</p>
                    </div>
                  </div>

                  <div className="quick-grid">
                    <QuickAction
                      icon={<Users size={19} />}
                      label="Pengguna"
                      onClick={() => navigate("Manajemen Pengguna")}
                    />

                    <QuickAction
                      icon={<Store size={19} />}
                      label="Verifikasi Toko"
                      onClick={() => navigate("Toko & Verifikasi")}
                    />

                    <QuickAction
                      icon={<Package size={19} />}
                      label="Produk"
                      onClick={() => navigate("Produk Persewaan")}
                    />

                    <QuickAction
                      icon={<CreditCard size={19} />}
                      label="Transaksi"
                      onClick={() => navigate("Transaksi Penyewaan")}
                    />
                  </div>
                </div>
              </section>

              <section className="panel transactions-panel">
                <div className="panel-heading transaction-heading">
                  <div>
                    <span className="section-kicker">
                      AKTIVITAS TERBARU
                    </span>
                    <h3>Transaksi Penyewaan Terbaru</h3>
                    <p>Lima transaksi terakhir dalam sistem</p>
                  </div>

                  <button
                    className="text-link"
                    onClick={() => navigate("Transaksi Penyewaan")}
                  >
                    Lihat semua <ArrowRight size={16} />
                  </button>
                </div>

                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>ID PENYEWAAN</th>
                        <th>PENYEWA</th>
                        <th>PRODUK</th>
                        <th>TANGGAL</th>
                        <th>TOTAL</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>

                    <tbody>
                      {recentRentals.map((rental) => (
                        <tr key={rental.id}>
                          <td className="rental-id">{rental.id}</td>
                          <td>{rental.renter}</td>
                          <td>{rental.product}</td>
                          <td className="muted-cell">{rental.date}</td>
                          <td className="amount-cell">{rental.amount}</td>
                          <td>
                            <StatusBadge status={rental.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <footer className="page-footer">
                <span>
                  © 2026 RAGAMNUSA. Seluruh hak dilindungi.
                </span>
                <span>
                  Melestarikan Budaya, Menghubungkan Indonesia.
                </span>
              </footer>
            </>
          ) : (
            <section className="coming-soon">
              <div className="coming-icon">
                <LayoutDashboard size={30} />
              </div>

              <span className="section-kicker">
                RAGAMNUSA ADMINISTRATION
              </span>

              <h2>{activeMenu}</h2>

              <p>
                Halaman ini akan dikembangkan pada tahap berikutnya.
                Navigasi menu sudah disiapkan.
              </p>

              <button
                className="back-dashboard"
                onClick={() => navigate("Dashboard")}
              >
                <ArrowRight size={16} />
                Kembali ke Dashboard
              </button>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

type StatCardProps = {
  label: string;
  value: string;
  detail: string;
  icon: ReactNode;
  change: string;
  accent: string;
};

function StatCard({
  label,
  value,
  detail,
  icon,
  change,
  accent,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${accent}`}>{icon}</div>

        <span className="stat-change">
          <ArrowUpRight size={14} />
          {change}
        </span>
      </div>

      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-detail">{detail}</div>
    </div>
  );
}

type QuickActionProps = {
  icon: ReactNode;
  label: string;
  onClick: () => void;
};

function QuickAction({ icon, label, onClick }: QuickActionProps) {
  return (
    <button className="quick-action" onClick={onClick}>
      <span className="quick-icon">{icon}</span>
      <span>{label}</span>
      <ArrowUpRight size={15} className="quick-arrow" />
    </button>
  );
}

function StatusBadge({ status }: { status: string }) {
  const statusClass: Record<string, string> = {
    Menunggu: "waiting",
    Dikonfirmasi: "confirmed",
    Berlangsung: "ongoing",
    Selesai: "completed",
  };

  return (
    <span className={`status-badge ${statusClass[status] ?? ""}`}>
      <span />
      {status}
    </span>
  );
}

export default App;
