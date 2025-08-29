import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail, Loader, ExternalLink } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ProfessionalLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Decode JWT token
        const decoded = jwtDecode(data.token);

        // ✅ Store JWT + extra info in localStorage
        localStorage.setItem("token", data.token);
        if (decoded.infinityCode) {
          localStorage.setItem("infinityCode", decoded.infinityCode);
        }
        if (decoded.employeeName) {
          localStorage.setItem("employeeName", decoded.employeeName);
        }
        localStorage.setItem("email", email);
        localStorage.setItem("role", decoded.role);
        localStorage.setItem("employeePhone", decoded.employeePhone || "");
        if (decoded.hiringDate) {
          localStorage.setItem("HiringDate", decoded.hiringDate);
        }
        if (decoded.DoB) {
          localStorage.setItem("DoB", decoded.DoB); // ✅ Store DoB if available
        } 
        if (decoded.netSalary) {
          localStorage.setItem("netSalary", decoded.netSalary); // ✅ Store netSalary if available
        } 
        if (decoded.nationalId)
        {
          localStorage.setItem("nationalId",decoded.nationalId)
        }
        if (decoded.location)
        {
          localStorage.setItem("location",decoded.location)
        }

        setSuccess("Login successful!");

        // ✅ Navigate based on role
        if (decoded.role === "admin") {
          login(email, rememberMe);
          navigate("/dashboard");
        } else if (decoded.role === "user") {
          login(email, rememberMe);
          navigate("/userprofile");
        } else {
          setError("You do not have permission to access this system");
        }
      } else {
        setError(data.error || "Invalid email or password");
      }
    } catch (err) {
      console.error(err);
      setError("Network error, please try again");
    } finally {
      setIsLoading(false);
    }
  };

  const styles = {
    container: {
      margin: 0,
      padding: 0,
      width: "100vw",
      height: "100vh",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      background: "linear-gradient(135deg, #0b1530 0%, #0d1b3a 100%)",
      fontFamily:
        "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    },
    backgroundImage: {
      position: "absolute",
      inset: "0",
      backgroundImage: 'url("s3.png")',
      backgroundSize: "cover",
      backgroundPosition: "center",
      opacity: 1,
      pointerEvents: "none",
    },
    backgroundDecor: {
      position: "absolute",
      inset: "0",
      overflow: "hidden",
      pointerEvents: "none",
    },
    circle1: {
      position: "absolute",
      top: "-140px",
      right: "-120px",
      width: "300px",
      height: "300px",
      background: "rgba(99, 102, 241, 0.15)",
      borderRadius: "50%",
      filter: "blur(60px)",
    },
    circle2: {
      position: "absolute",
      bottom: "-140px",
      left: "-140px",
      width: "320px",
      height: "320px",
      background: "rgba(59, 130, 246, 0.14)",
      borderRadius: "50%",
      filter: "blur(60px)",
    },
    loginCard: {
      position: "relative",
      background: "rgba(255, 255, 255, 0.06)",
      backdropFilter: "blur(20px)",
      borderRadius: "24px",
      boxShadow:
        "0 25px 50px -12px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
      border: "1px solid rgba(255, 255, 255, 0.15)",
      padding: "32px",
      width: "100%",
      maxWidth: "420px",
      zIndex: 2,
    },
    header: { textAlign: "center", marginBottom: "28px" },
    logo: {
      background: "white",
      width: "140px",
      height: "140px",
      borderRadius: "50%",
      margin: "0 auto 16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
    },
    logoImg: {
      width: "130%",
      height: "230%",
      objectFit: "contain",
      transform: "translate(3px, 5px)",
    },
    title: {
      fontSize: "28px",
      fontWeight: 800,
      color: "#ffffff",
      margin: 0,
      textShadow: "0 2px 4px rgba(0,0,0,0.3)",
    },
    subtitle: {
      color: "rgba(255, 255, 255, 0.8)",
      fontSize: "14px",
      marginTop: "6px",
    },
    form: { display: "flex", flexDirection: "column", gap: "20px" },
    fieldGroup: { position: "relative" },
    label: {
      display: "block",
      color: "rgba(255, 255, 255, 0.9)",
      fontSize: "14px",
      fontWeight: 600,
      marginBottom: "8px",
    },
    inputWrapper: { position: "relative" },
    inputIcon: {
      position: "absolute",
      left: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#9ca3af",
      width: "20px",
      height: "20px",
      pointerEvents: "none",
    },
    input: {
      width: "100%",
      paddingLeft: "44px",
      paddingRight: "14px",
      paddingTop: "12px",
      paddingBottom: "12px",
      background: "rgba(255, 255, 255, 0.1)",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      borderRadius: "12px",
      color: "#ffffff",
      fontSize: "16px",
      outline: "none",
      transition: "all 0.3s ease",
      boxSizing: "border-box",
    },
    inputPassword: { paddingRight: "44px" },
    showPasswordBtn: {
      position: "absolute",
      right: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      background: "none",
      border: "none",
      color: "#9ca3af",
      cursor: "pointer",
      padding: "4px",
      transition: "color 0.2s",
    },
    rememberSection: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: "-6px",
    },
    checkboxLabel: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      cursor: "pointer",
      color: "rgba(255, 255, 255, 0.8)",
      fontSize: "14px",
    },
    checkbox: { width: "16px", height: "16px", accentColor: "#3b82f6" },
    forgotLink: {
      color: "rgba(255, 255, 255, 0.8)",
      fontSize: "14px",
      textDecoration: "none",
      transition: "color 0.2s",
    },
    error: {
      background: "rgba(254, 242, 242, 0.15)",
      border: "1px solid rgba(252, 165, 165, 0.3)",
      borderRadius: "12px",
      padding: "12px",
      color: "#ff6b6b",
      fontSize: "14px",
      textAlign: "center",
    },
    success: {
      background: "rgba(240, 253, 244, 0.15)",
      border: "1px solid rgba(167, 243, 208, 0.3)",
      borderRadius: "12px",
      padding: "12px",
      color: "#10b981",
      fontSize: "14px",
      textAlign: "center",
    },
    submitBtn: {
      width: "100%",
      background: "linear-gradient(135deg, #3b82f6, #6366f1)",
      color: "white",
      padding: "12px 16px",
      borderRadius: "12px",
      fontSize: "16px",
      fontWeight: 700,
      border: "none",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      transform: "scale(1)",
    },
    brandingContainer: {
      position: "absolute",
      right: "30px",
      bottom: "60px",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: "16px",
      zIndex: 10,
    },
    websiteLink: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: 600,
      textDecoration: "none",
      transition: "all 0.3s ease",
      cursor: "pointer",
      padding: "12px 20px",
      background: "linear-gradient(135deg, #ef4444, #dc2626)",
      borderRadius: "12px",
      boxShadow: "0 4px 15px rgba(239, 68, 68, 0.3)",
    },
  };

  return (
    <div style={styles.container}>
      {/* Background */}
      <div style={styles.backgroundImage} />
      <div style={styles.backgroundDecor}>
        <div style={styles.circle1} />
        <div style={styles.circle2} />
      </div>

      {/* Login Card */}
      <div style={styles.loginCard}>
        <header style={styles.header}>
          <div style={styles.logo}>
            <img
              src="infinity logo 2.png"
              alt="Infinity Logo"
              style={styles.logoImg}
            />
          </div>
          <h2 style={styles.title}>Welcome</h2>
          <p style={styles.subtitle}>Sign in to your account</p>
        </header>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Email */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email Address</label> {/* ✅ fixed typo */}
            <div style={styles.inputWrapper}>
              <Mail style={styles.inputIcon} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                onFocus={() => setIsEmailFocused(true)}
                onBlur={() => setIsEmailFocused(false)}
                style={{
                  ...styles.input,
                  boxShadow: isEmailFocused
                    ? "0 0 12px rgba(59, 130, 246, 0.8)"
                    : "none",
                  border: isEmailFocused
                    ? "1px solid rgba(59, 130, 246, 0.6)"
                    : styles.input.border,
                }}
                placeholder="Enter your email"
              />
            </div>
          </div>

          {/* Password */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputWrapper}>
              <Lock style={styles.inputIcon} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                onFocus={() => setIsPasswordFocused(true)}
                onBlur={() => setIsPasswordFocused(false)}
                style={{
                  ...styles.input,
                  ...styles.inputPassword,
                  boxShadow: isPasswordFocused
                    ? "0 0 12px rgba(59, 130, 246, 0.8)"
                    : "none",
                  border: isPasswordFocused
                    ? "1px solid rgba(59, 130, 246, 0.6)"
                    : styles.input.border,
                }}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                style={styles.showPasswordBtn}
                onMouseEnter={(e) => (e.target.style.color = "white")}
                onMouseLeave={(e) => (e.target.style.color = "#9ca3af")}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div style={styles.rememberSection}>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={styles.checkbox}
              />
              Remember Me
            </label>
            <a
              href="#"
              style={styles.forgotLink}
              onMouseEnter={(e) => (e.target.style.color = "white")}
              onMouseLeave={(e) =>
                (e.target.style.color = "rgba(255, 255, 255, 0.8)")
              }
            >
              Forgot password?
            </a>
          </div>

          {/* Messages */}
          {error && <div style={styles.error}>{error}</div>}
          {success && <div style={styles.success}>{success}</div>}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              ...styles.submitBtn,
              opacity: isLoading ? 0.8 : 1,
              cursor: isLoading ? "not-allowed" : "pointer",
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.target.style.background =
                  "linear-gradient(135deg, #2563eb, #5b21b6)";
                e.target.style.transform = "scale(1.02)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.target.style.background =
                  "linear-gradient(135deg, #3b82f6, #6366f1)";
                e.target.style.transform = "scale(1)";
              }
            }}
          >
            {isLoading ? (
              <>
                <Loader size={20} className="animate-spin" />
                Processing...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>

      {/* Branding Section */}
      <div style={styles.brandingContainer}>
        <a
          href="https://www.infinitybs-eg.com"
          target="_blank"
          rel="noreferrer"
          style={styles.websiteLink}
          onMouseEnter={(e) => {
            e.target.style.background =
              "linear-gradient(135deg, #dc2626, #b91c1c)";
            e.target.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background =
              "linear-gradient(135deg, #ef4444, #dc2626)";
            e.target.style.transform = "scale(1)";
          }}
        >
          <ExternalLink size={12} />
          www.infinitybs-eg.com
        </a>
      </div>

      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          .animate-spin {
            animation: spin 1s linear infinite;
          }
          input::placeholder {
            color: rgba(255, 255, 255, 0.6);
            opacity: 0.8;
          }
        `}
      </style>
    </div>
  );
};

export default ProfessionalLogin;