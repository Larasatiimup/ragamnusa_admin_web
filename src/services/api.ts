const API_BASE_URL =
  "https://navigate-constant-aflame.ngrok-free.dev/RagamNusa-API";

// Struktur respons login
export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user_id: number;
    name: string;
    email: string;
    role: string;
    status: string;
  };
  tokens: {
    access_token: string;
    access_expires_at: string;
    session_token: string;
    session_expires_at: string;
  };
}

// Struktur data ringkasan dashboard
export interface AdminSummary {
  users: {
    total_renters: number;
    total_owners: number;
    total_admins: number;
    total_all: number;
  };
  catalog: {
    total_active_products: number;
    total_categories: number;
  };
  rentals_by_status: {
    pending: number;
    confirmed: number;
    ongoing: number;
    completed: number;
    cancelled: number;
    disputed: number;
  };
  financials: {
    paid_transactions_count: number;
    total_revenue: number;
  };
  action_required: {
    pending_payments: number;
    pending_refunds: number;
    open_disputes: number;
  };
  recent_rentals: {
    rentals_id: number;
    renter_name: string;
    rental_price: string;
    deposit_total: string;
    shipping_cost: string;
    rental_status: string;
    create_at: string;
  }[];
}

// Fungsi login admin
export async function loginAdmin(
  email: string,
  password: string
) {
  const response = await fetch(`${API_BASE_URL}/login.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "true",
    },
    body: JSON.stringify({ email, password }),
  });

  const result: LoginResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Login gagal.");
  }

  if (result.data.role !== "admin" || result.data.status !== "active") {
    throw new Error("Akun ini tidak memiliki akses admin aktif.");
  }

  if (!result.tokens?.access_token) {
    throw new Error("Access token tidak ditemukan.");
  }

  // Simpan access token dan identitas admin
  localStorage.setItem(
    "admin_access_token",
    result.tokens.access_token
  );

  localStorage.setItem(
    "admin_user",
    JSON.stringify(result.data)
  );

  return result.data;
}

// Fungsi mengambil ringkasan dashboard
export async function getAdminSummary(): Promise<AdminSummary> {
  const token = localStorage.getItem("admin_access_token");

  if (!token) {
    throw new Error("Sesi login tidak ditemukan. Silakan login kembali.");
  }

  const response = await fetch(`${API_BASE_URL}/admin_summary.php`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
      "ngrok-skip-browser-warning": "true",
    },
  });

  if (response.status === 401) {
    localStorage.removeItem("admin_access_token");
    localStorage.removeItem("admin_user");

    throw new Error("Sesi login telah berakhir. Silakan login kembali.");
  }

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Gagal mengambil data dashboard."
    );
  }

  return result.data as AdminSummary;
}

// Fungsi logout
export function logoutAdmin() {
  localStorage.removeItem("admin_access_token");
  localStorage.removeItem("admin_user");
}

export default API_BASE_URL;