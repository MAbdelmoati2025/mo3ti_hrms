import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const role_1 = "user";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // clear previous errors
    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: username, password}),
      });
      const data = await res.json();
      const decoded = jwtDecode(data.token); // or jwtDecode(data.token) if using named import
      if (res.ok) {
        // store JWT in localStorage (or cookies)
        localStorage.setItem("token", data.token);
        // call your login function if needed
        if (decoded.role === "admin") { // assuming backend stores role as "ADMIN"
          login(username, rememberMe);
          navigate("/dashboard");
        } else if (decoded.role === "user") {
          login(username, rememberMe);
          navigate("/userprofile");
          setError("You do not have permission to access the admin dashboard");
        }
      } else {
        setError(data.error || "Invalid username or password");
      }
    } catch (err) {
      console.error(err);
      setError("Network error, please try again");
    }
  };

  const styles = {
    container: {
    minHeight: '95.7vh',
    background: 'linear-gradient(135deg, #f8130bff 0%, #0a0658ff 30%, #ef3608ff 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    position: 'relative',
    overflow: 'hidden' // <- this will prevent scrolling
  },
    backgroundDecor: {
      position: 'absolute',
      inset: '0',
      overflow: 'hidden',
      pointerEvents: 'none'
    },
    circle1: {
      position: 'absolute',
      top: '-160px',
      right: '-160px',
      width: '320px',
      height: '320px',
      background: 'rgba(168, 85, 247, 0.7)',
      borderRadius: '50%',
      filter: 'blur(60px)',
      animation: 'pulse 4s ease-in-out infinite'
    },
    circle2: {
      position: 'absolute',
      bottom: '-160px',
      left: '-160px',
      width: '320px',
      height: '320px',
      background: 'rgba(59, 130, 246, 0.7)',
      borderRadius: '50%',
      filter: 'blur(60px)',
      animation: 'pulse 4s ease-in-out infinite',
      animationDelay: '2s'
    },
    circle3: {
      position: 'absolute',
      top: '160px',
      left: '160px',
      width: '240px',
      height: '240px',
      background: 'rgba(236, 72, 153, 0.5)',
      borderRadius: '50%',
      filter: 'blur(60px)',
      animation: 'pulse 4s ease-in-out infinite',
      animationDelay: '4s'
    },
    loginCard: {
      position: 'relative',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(16px)',
      borderRadius: '24px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      padding: '32px',
      width: '100%',
      maxWidth: '400px'
    },
    header: {
      textAlign: 'center',
      marginBottom: '0px'
    },
    logo: {
      background: 'linear-gradient(135deg, #e0ece0ff, #f5f1f8ff)',
      width: '180px',       // make width = height
      height: '180px',
      borderRadius: '50%',  // 50% ensures a perfect circle
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },

    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '8px',
      margin: '0'
    },
    subtitle: {
      color: '#bfdbfe',
      fontSize: '14px',
      margin: '0'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    fieldGroup: {
      position: 'relative'
    },
    label: {
      display: 'block',
      color: '#bfdbfe',
      fontSize: '14px',
      fontWeight: '500',
      marginBottom: '8px'
    },
    inputWrapper: {
      position: 'relative'
    },
    inputIcon: {
      position: 'absolute',
      left: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#93c5fd',
      width: '20px',
      height: '20px'
    },
    input: {
      width: '100%',
      paddingLeft: '48px',
      paddingRight: '16px',
      paddingTop: '12px',
      paddingBottom: '12px',
      background: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '12px',
      color: 'white',
      fontSize: '16px',
      outline: 'none',
      transition: 'all 0.2s',
      boxSizing: 'border-box'
    },
    inputPassword: {
      paddingRight: '48px'
    },
    showPasswordBtn: {
      position: 'absolute',
      right: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      color: '#93c5fd',
      cursor: 'pointer',
      padding: '4px',
      transition: 'color 0.2s'
    },
    rememberSection: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    checkboxLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      cursor: 'pointer',
      color: '#bfdbfe',
      fontSize: '14px'
    },
    checkbox: {
      width: '16px',
      height: '16px',
      accentColor: '#3b82f6'
    },
    forgotLink: {
      color: '#93c5fd',
      fontSize: '14px',
      textDecoration: 'none',
      transition: 'color 0.2s'
    },
    error: {
      background: 'rgba(239, 68, 68, 0.2)',
      border: '1px solid rgba(248, 113, 113, 0.3)',
      borderRadius: '12px',
      padding: '12px',
      color: '#fca5a5',
      fontSize: '14px',
      textAlign: 'center',
      margin: '0'
    },
    submitBtn: {
      width: '100%',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white',
      padding: '12px 16px',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s',
      transform: 'scale(1)'
    },
    footer: {
      marginTop: '32px',
      paddingTop: '24px',
      borderTop: '1px solid rgba(255, 255, 255, 0.2)',
      textAlign: 'center'
    },
    footerText: {
      color: '#bfdbfe',
      fontSize: '14px',
      margin: '0'
    },
    signupLink: {
      color: '#93c5fd',
      fontWeight: '600',
      textDecoration: 'none',
      transition: 'color 0.2s'
    }
  };

  return (
    <div style={styles.container}>
      {/* Background decorative elements */}
      <div style={styles.backgroundDecor}>
  <img 
    src="s1.png" 
    alt="Logo" 
    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
  />
</div>


      {/* Main login container */}
      <div style={styles.loginCard}>
        {/* Header */}
        <div style={styles.header}>
        <div style={styles.logo}>
          <img 
            src="infinity logo 2.png" 
            alt="Logo" 
            style={{ 
              width: '150%',           // fill the circle
              height: '150%',          // fill the circle
              borderRadius: '50%',     // make the image a circle
              objectFit: 'cover'  ,     // keep aspect ratio, cover the area
              position: 'relative',    // allow shifting
              left: '3.5px',            // move right
              top: '9px'              // move down
            }}
          />
        </div>


          <h2 style={styles.title}>Welcome</h2>
          <p style={styles.subtitle}>Sign in to access your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Username Field */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Username:</label>
            <div style={styles.inputWrapper}>
              <svg style={styles.inputIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                style={styles.input}
                placeholder="Enter your Email"
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                  e.target.style.boxShadow = '0 0 0 2px rgba(59, 130, 246, 0.2)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          {/* Password Field */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password:</label>
            <div style={styles.inputWrapper}>
              <svg style={styles.inputIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{...styles.input, ...styles.inputPassword}}
                placeholder="Enter your password"
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                  e.target.style.boxShadow = '0 0 0 2px rgba(59, 130, 246, 0.2)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.showPasswordBtn}
                onMouseEnter={(e) => e.target.style.color = 'white'}
                onMouseLeave={(e) => e.target.style.color = '#93c5fd'}
              >
                {showPassword ? (
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                  </svg>
                ) : (
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Remember Me */}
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
            <a href="#" style={styles.forgotLink}
               onMouseEnter={(e) => e.target.style.color = 'white'}
               onMouseLeave={(e) => e.target.style.color = '#93c5fd'}>
              Forgot password?
            </a>
          </div>

          {/* Error Message */}
          {error && <p style={styles.error}>{error}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            style={styles.submitBtn}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #2563eb, #7c3aed)';
              e.target.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #3b82f6, #8b5cf6)';
              e.target.style.transform = 'scale(1)';
            }}
          >
            Login 
          </button>
        </form>

        {/* Footer */}

      </div>

      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 0.7; }
            50% { opacity: 1; }
          }
          
          input::placeholder {
            color: #bfdbfe;
            opacity: 0.7;
          }
        `}
      </style>
    </div>
  );
}

export default Login;