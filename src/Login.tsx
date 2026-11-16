
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Landmark, LockKeyhole, Mail } from "lucide-react";
import { loginAdmin } from "./services/api";
import "./Login.css";

type LoginProps = {
  onLoginSuccess: () => void;
};

function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Email dan password wajib diisi.");
      return;
    }

    try {
      setLoading(true);

      await loginAdmin(email.trim(), password);

      onLoginSuccess();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat login."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-decoration">
        <div className="login-decoration-content">
          <div className="login-brand-mark">
            <Landmark size={32} />
          </div>

          <h1>RAGAMNUSA</h1>
          <span className="login-brand-subtitle">
            ADMINISTRATION
          </span>

          <div className="login-decoration-line" />

          <h2>
            Melestarikan budaya,
            <br />
            menghubungkan Indonesia.
          </h2>

          <p>
            Pusat kendali untuk mengelola ekosistem persewaan
            produk budaya lokal Indonesia.
          </p>
        </div>

        <span className="login-decoration-footer">
          © 2026 RAGAMNUSA
        </span>
      </section>

      <section className="login-form-section">
        <div className="login-form-container">
          <div className="login-mobile-brand">
            <Landmark size={25} />
            <span>RAGAMNUSA</span>
          </div>

          <span className="login-eyebrow">
            ADMINISTRATOR ACCESS
          </span>

          <h2>Selamat datang kembali.</h2>

          <p className="login-description">
            Masuk menggunakan akun administrator untuk
            melanjutkan ke dashboard RAGAMNUSA.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="admin-email">Email Administrator</label>

              <div className="login-input-wrapper">
                <Mail size={18} />

                <input
                  id="admin-email"
                  type="email"
                  placeholder="Masukkan email admin"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="admin-password">Password</label>

              <div className="login-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Sembunyikan password" : "Tampilkan password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Memeriksa akun..." : "Masuk ke Dashboard"}
            </button>
          </form>

          <div className="login-security-note">
            <LockKeyhole size={15} />
            <span>Akses terbatas untuk administrator RAGAMNUSA.</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
