import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // For navigation between pages
import { useAuth } from "../context/AuthContext"; // Import authentication context
import s2Image from "./s4.png"; // User avatar image
import EmployeesTable from "./EmployeeTable"; // adjust path if needed


// Import all necessary icons from lucide-react
import { 
  User, 
  LogOut, 
  Bell, 
  Settings, 
  BarChart3, 
  Users, 
  Calendar, 
  FileText,
  TrendingUp,
  DollarSign,
  Activity,
  Download,
  ExternalLink,
  Search,
  Menu,
  X,
  Home,
  CreditCard,
  UserCheck,
  Edit,
  Trash2,
  Plus,
  Eye,
  Filter,
  Mail,
  Phone,
  MapPin,
  Building
} from "lucide-react";

function ProfessionalDashboard() {
  const [employeeCount, setEmployeeCount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:3000/employees/count")
      .then(res => res.json())
      .then(data => setEmployeeCount(data.count))
      .catch(err => console.error(err));
  }, []);

const [counts, setCounts] = useState({ Active: 0, OnLeave: 0 });

useEffect(() => {
  async function fetchCounts() {
    try {
      const active = await fetch("http://localhost:3000/employees/Active").then(r => r.json());
      const onLeave = await fetch("http://localhost:3000/employees/OnLeave").then(r => r.json());
      
      setCounts({
        Active: active.count,
        OnLeave: onLeave.count,
      });
    } catch (err) {
      console.error(err);
    }
  }
  
  fetchCounts();
}, []);


  // User state - contains current user information
  const [payrollTotal, setPayrollTotal] = useState(0);

  useEffect(() => {
    fetch("http://localhost:3000/payroll/total")
      .then(res => res.json())
      .then(data => setPayrollTotal(data.total))
      .catch(err => console.error(err));
  }, []);

  const [user] = useState({ 
    username: localStorage.getItem("emoloyeeName"), 
    email: localStorage.getItem("email"),
    role: localStorage.getItem("role"),
  });
  
  // UI state management for navigation and interface
  const [notifications, setNotifications] = useState(3); // Number of notifications
  const [sidebarOpen, setSidebarOpen] = useState(true); // Sidebar visibility
  const [currentPage, setCurrentPage] = useState("dashboard"); // Active page
  const [language, setLanguage] = useState("en"); // Language setting (English by default)

  // Initialize React hooks for navigation and authentication
  const navigate = useNavigate(); // Hook for programmatic navigation
  const { logout } = useAuth(); // Get logout function from authentication context

  // Main statistics data for dashboard cards
  const stats = [
    { 
      title: "Total Revenue", 
      value: "$2,847,500", 
      change: "+12.5%", 
      icon: DollarSign, 
      color: "bg-green-500",
      description: "Compared to last month"
    },
    { 
      title: "Total Employees", 
      value: employeeCount.toString(), 
      change: counts.Active.toString(), 
      icon: Users, 
      color: "bg-blue-500",
      description: "Active employees this month"
    },
    { 
      title: "System Performance", 
      value: "94.8%", 
      change: "+2.1%", 
      icon: Activity, 
      color: "bg-purple-500",
      description: "Overall system performance"
    },
    { 
      title: "Payroll Processed", 
      value: `$${(payrollTotal || 0).toLocaleString()}`,
      change: "+5.3%", 
      icon: CreditCard, 
      color: "bg-orange-500",
      description: "Total payroll processed"
    },
  ];

  // Recent activities data for activity feed
  const recentActivities = [
    { 
      action: "New employee added: Sarah Ahmed", 
      time: "2 minutes ago", 
      user: "HR Department",
      type: "employee",
      icon: UserCheck
    },
    { 
      action: "Payroll processed for March 2024", 
      time: "15 minutes ago", 
      user: "Finance Team",
      type: "payroll",
      icon: CreditCard
    },
    { 
      action: "Monthly report generated", 
      time: "1 hour ago", 
      user: "System",
      type: "report",
      icon: FileText
    },
    { 
      action: "Employee data backup completed", 
      time: "2 hours ago", 
      user: "System",
      type: "system",
      icon: Activity
    },
  ];



  // Payroll data array - contains salary and payment information
  const [payrollData] = useState([
    {
      id: 1,
      employeeId: 1,
      employeeName: "Ahmed Mohamed Ali",
      month: "March 2024",
      basicSalary: 25000,
      allowances: 3000,
      deductions: 2500,
      netSalary: 25500,
      status: "Paid",
      paidDate: "2024-03-30"
    },
    {
      id: 2,
      employeeId: 2,
      employeeName: "Sarah Ahmed Hassan",
      month: "March 2024",
      basicSalary: 22000,
      allowances: 2500,
      deductions: 2000,
      netSalary: 22500,
      status: "Paid",
      paidDate: "2024-03-30"
    },
    {
      id: 3,
      employeeId: 3,
      employeeName: "Mohamed Khaled",
      month: "March 2024",
      basicSalary: 18000,
      allowances: 2000,
      deductions: 1800,
      netSalary: 18200,
      status: "Pending",
      paidDate: null
    },
    {
      id: 4,
      employeeId: 4,
      employeeName: "Fatima Omar",
      month: "March 2024",
      basicSalary: 16000,
      allowances: 1500,
      deductions: 0,
      netSalary: 17500,
      status: "On Hold",
      paidDate: null
    },
    {
      id: 5,
      employeeId: 5,
      employeeName: "Youssef Ibrahim",
      month: "March 2024",
      basicSalary: 28000,
      allowances: 4000,
      deductions: 3200,
      netSalary: 28800,
      status: "Paid",
      paidDate: "2024-03-30"
    }
  ]);

  // Logout function - properly handles user logout and navigation
  const handleLogout = () => {
    try {
      // Clear user session data from AuthContext
      logout(); 
      // Navigate to login page after successful logout
      navigate("/login");
    } catch (error) {
      // Handle any logout errors
      console.error("Logout error:", error);
      // Fallback navigation even if logout fails
      navigate("/login");
    }
  };

  // Page navigation function - changes the active page
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Comprehensive styles object for all UI components
  const styles = {
    // Main container with gradient background
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0b1530 0%, #0d1b3a 100%)",
      fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      position: "relative",
      overflow: "hidden",
    },
    // Background image overlay
    backgroundImage: {
      position: "absolute",
      inset: "0",
      backgroundImage: 'url("s3.png")',
      backgroundSize: "cover",
      backgroundPosition: "center",
      opacity: 0.3,
      pointerEvents: "none",
    },
    // Decorative background elements container
    backgroundDecor: {
      position: "absolute",
      inset: "0",
      overflow: "hidden",
      pointerEvents: "none",
    },
    // First decorative circle (top-right)
    circle1: {
      position: "absolute",
      top: "-140px",
      right: "-120px",
      width: "300px",
      height: "300px",
      background: "rgba(99, 102, 241, 0.1)",
      borderRadius: "50%",
      filter: "blur(60px)",
    },
    // Second decorative circle (bottom-left)
    circle2: {
      position: "absolute",
      bottom: "-140px",
      left: "-140px",
      width: "320px",
      height: "320px",
      background: "rgba(59, 130, 246, 0.1)",
      borderRadius: "50%",
      filter: "blur(60px)",
    },
    // Sidebar navigation panel
    sidebar: {
      position: "fixed",
      left: sidebarOpen ? "0" : "-280px", // Slide animation based on state
      top: "0",
      width: "280px",
      height: "100vh",
      background: "rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(25px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      transition: "left 0.3s ease",
      zIndex: 1000,
      display: "flex",
      flexDirection: "column",
      boxShadow: "2px 0 20px rgba(0,0,0,0.3)",
    },
    // Sidebar header with logo and title
    sidebarHeader: {
      padding: "24px 20px",
      borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    // Company logo container
    logo: {
      width: "40px",
      height: "40px",
      background: "linear-gradient(135deg, #3b82f6, #6366f1)",
      borderRadius: "100px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      fontWeight: "bold",
      fontSize: "18px",
    },
    // Sidebar title text
    sidebarTitle: {
      color: "white",
      fontSize: "18px",
      fontWeight: "700",
      margin: 0,
    },
    // Navigation container
    nav: {
      flex: 1,
      padding: "20px 0",
    },
    // Individual navigation item
    navItem: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "14px 20px",
      color: "rgba(255, 255, 255, 0.8)",
      textDecoration: "none",
      transition: "all 0.2s",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500",
    },
    // Main content area
    main: {
      marginLeft: sidebarOpen ? "280px" : "0", // Adjust for sidebar
      minHeight: "100vh",
      position: "relative",
      zIndex: 1,
      transition: "margin-left 0.3s ease",
    },
    // Top navigation bar
    topbar: {
      background: "rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(25px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      padding: "16px 24px",
      display: "flex",
      alignItems: "right",
      justifyContent: "space-between",
      position: "sticky",
      top: "0",
      left: "0",
      righr: "0",
      zIndex: 100,
    },
    // Left section of topbar
    topbarLeft: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      position: "relative",
    },
    // Menu toggle button
    menuBtn: {
      background: "none",
      border: "none",
      color: "white",
      cursor: "pointer",
      padding: "8px",
      borderRadius: "8px",
      transition: "background 0.2s",
      position: "relative",
    },
    // Search input wrapper
    searchWrapper: {
      position: "relative",
    },
    // Search input field
    searchBox: {
      background: "rgba(255, 255, 255, 0.1)",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      borderRadius: "12px",
      padding: "10px 16px 10px 40px",
      color: "white",
      fontSize: "14px",
      width: "300px",
      outline: "none",
      position: "relative",
    },
    // Search icon positioning
    searchIcon: {
      position: "absolute",
      left: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "rgba(255, 255, 255, 0.6)",
    },
    // Right section of topbar
    topbarRight: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
    },
    // Notification button
    notificationBtn: {
      position: "relative",
      background: "rgba(255, 255, 255, 0.1)",
      border: "none",
      color: "white",
      padding: "10px",
      borderRadius: "10px",
      cursor: "pointer",
      transition: "background 0.2s",
    },
    // Notification count badge
    notificationBadge: {
      position: "absolute",
      top: "-4px",
      right: "-4px",
      background: "#ef4444",
      color: "white",
      borderRadius: "50%",
      width: "20px",
      height: "20px",
      fontSize: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "600",
    },
    // User information display
    userInfo: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      color: "white",
    },
    // User avatar image
    userAvatar: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      objectFit: "cover",
    },
    // Main content area
    content: {
      padding: "32px 24px",
    },
    // Welcome section container
    welcomeSection: {
      marginBottom: "32px",
    },
    // Main welcome title
    welcomeTitle: {
      color: "white",
      fontSize: "28px",
      fontWeight: "700",
      margin: "0 0 8px 0",
      textShadow: "0 2px 4px rgba(0,0,0,0.3)",
    },
    // Welcome subtitle
    welcomeSubtitle: {
      color: "rgba(255, 255, 255, 0.8)",
      fontSize: "16px",
      margin: 0,
      textShadow: "0 1px 2px rgba(0,0,0,0.3)",
    },
    // Statistics cards grid container
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "24px",
      marginBottom: "32px",
    },
    // Individual statistic card
    statCard: {
      background: "rgba(255, 255, 255, 0.08)",
      backdropFilter: "blur(25px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: "20px",
      padding: "24px",
      transition: "all 0.3s ease",
      cursor: "pointer",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
    },
    // Stat card header with icon and title
    statHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "16px",
    },
    // Icon wrapper for stat cards
    statIconWrapper: {
      width: "48px",
      height: "48px",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
    },
    // Stat card title text
    statTitle: {
      color: "rgba(255, 255, 255, 0.8)",
      fontSize: "14px",
      fontWeight: "500",
      margin: 0,
    },
    // Stat card main value
    statValue: {
      color: "white",
      fontSize: "28px",
      fontWeight: "700",
      margin: "8px 0",
      textShadow: "0 2px 4px rgba(0,0,0,0.3)",
    },
    // Stat card change indicator
    statChange: {
      color: "#10b981",
      fontSize: "14px",
      fontWeight: "600",
      display: "flex",
      alignItems: "center",
      gap: "4px",
    },
    // Generic card component
    card: {
      background: "rgba(255, 255, 255, 0.08)",
      backdropFilter: "blur(25px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: "20px",
      padding: "24px",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
      marginBottom: "24px",
    },
    // Card title with icon
    cardTitle: {
      color: "white",
      fontSize: "20px",
      fontWeight: "600",
      margin: "0 0 20px 0",
      textShadow: "0 1px 2px rgba(0,0,0,0.3)",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    // Activity feed item
    activityItem: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "12px 0",
      borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
    },
    // Activity icon container
    activityIcon: {
      width: "36px",
      height: "36px",
      background: "rgba(59, 130, 246, 0.2)",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#3b82f6",
    },
    // Activity content container
    activityContent: {
      flex: 1,
    },
    // Activity description text
    activityText: {
      color: "white",
      fontSize: "14px",
      margin: "0 0 4px 0",
    },
    // Activity timestamp
    activityTime: {
      color: "rgba(255, 255, 255, 0.6)",
      fontSize: "12px",
      margin: 0,
    },
    // Logout button styling
    logoutBtn: {
      background: "linear-gradient(135deg, #ef4444, #dc2626)",
      color: "white",
      border: "none",
      padding: "10px 16px",
      borderRadius: "10px",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "14px",
      fontWeight: "600",
    },
    // Data table container
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "20px",
    },
    // Table header cell
    tableHeader: {
      background: "rgba(255, 255, 255, 0.1)",
      color: "white",
      padding: "12px",
      textAlign: "left",
      fontSize: "14px",
      fontWeight: "600",
      borderBottom: "2px solid rgba(255, 255, 255, 0.2)",
    },
    // Table data cell
    tableCell: {
      padding: "12px",
      borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      color: "rgba(255, 255, 255, 0.9)",
      fontSize: "14px",
    },
    // Table row styling
    tableRow: {
      transition: "background 0.2s",
      cursor: "pointer",
    },
    // Action button styling
    actionBtn: {
      background: "rgba(59, 130, 246, 0.2)",
      color: "#3b82f6",
      border: "1px solid rgba(59, 130, 246, 0.3)",
      padding: "6px 12px",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "12px",
      margin: "0 4px",
      transition: "all 0.2s",
    },
    // Status badge styling
    statusBadge: {
      padding: "4px 8px",
      borderRadius: "12px",
      fontSize: "12px",
      fontWeight: "600",
      textAlign: "center",
      display: "inline-block",
    },
    // Company branding container
    brandingContainer: {
      position: "absolute",
      right: "30px",
      bottom: "40px",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: "16px",
      padding: "8px",
      zIndex: 10,
    },
    // Website link styling
    websiteLink: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: "600",
      textDecoration: "none",
      cursor: "pointer",
      padding: "12px 20px",
      background: "linear-gradient(135deg, #ef4444, #dc2626)",
      borderRadius: "12px",
      boxShadow: "0 4px 15px rgba(239, 68, 68, 0.3)",
      transition: "all 0.3s ease",
      textShadow: "0 1px 2px rgba(0,0,0,0.3)",
    },
    // Top buttons container
    topButtonsContainer: {
      display: "flex",
      gap: "12px",
      marginBottom: "20px",
      alignItems: "center",
    },
    // Primary button styling
    primaryBtn: {
      background: "linear-gradient(135deg, #3b82f6, #6366f1)",
      color: "white",
      border: "none",
      padding: "12px 20px",
      borderRadius: "10px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "600",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      transition: "all 0.2s",
    },
    // Filter controls container
    filterContainer: {
      background: "rgba(255, 255, 255, 0.1)",
      padding: "16px",
      borderRadius: "12px",
      marginBottom: "20px",
      display: "flex",
      gap: "16px",
      alignItems: "center",
      flexWrap: "wrap",
    },
    // Filter input field styling
    filterInput: {
      background: "rgba(255, 255, 255, 0.1)",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      borderRadius: "8px",
      padding: "8px 12px",
      color: "white",
      fontSize: "14px",
      outline: "none",
      minWidth: "200px",
    },
    // Filter label styling
    filterLabel: {
      color: "rgba(255, 255, 255, 0.8)",
      fontSize: "14px",
      fontWeight: "500",
    },
  };

  // Navigation menu items configuration
  const navItems = [
    { icon: Home, text: "Dashboard", page: "dashboard" },
    { icon: Users, text: "Employees", page: "employees" },
    { icon: CreditCard, text: "Payroll", page: "payroll" },
    { icon: BarChart3, text: "Analytics", page: "analytics" },
    { icon: FileText, text: "Reports", page: "reports" },
    { icon: Calendar, text: "Calendar", page: "calendar" },
    { icon: Settings, text: "Settings", page: "settings" },
  ];

  // Status badge generator function - returns colored status indicators
  const getStatusBadge = (status) => {
    // Define status-specific color schemes
    const statusStyles = {
      Active: { background: "#10b981", color: "white" }, // Green for active
      "On Leave": { background: "#f59e0b", color: "white" }, // Orange for leave
      Inactive: { background: "#ef4444", color: "white" }, // Red for inactive
      Paid: { background: "#10b981", color: "white" }, // Green for paid
      Pending: { background: "#f59e0b", color: "white" }, // Orange for pending
      "On Hold": { background: "#ef4444", color: "white" }, // Red for on hold
    };
    
    return (
      <span style={{ ...styles.statusBadge, ...statusStyles[status] }}>
        {status}
      </span>
    );
  };

  // Dashboard page renderer - main overview page
  const renderDashboard = () => (
    <div>
      {/* Welcome section with greeting */}
      <div style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>Welcome, {localStorage.getItem("employeeName").split(" ")[0]}!</h1>
        <p style={styles.welcomeSubtitle}>
          Here's what's happening with your business today at Infinity Business Solutions
        </p>
      </div>

      {/* Statistics cards grid */}
      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div
            key={index}
            style={styles.statCard}
            // Hover animations for stat cards
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(0, 0, 0, 0.3)";
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.2)";
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
            }}
          >
            <div style={styles.statHeader}>
              {/* Dynamic icon with color coding */}
              <div style={{ 
                ...styles.statIconWrapper, 
                background: stat.color === "bg-green-500" ? "#10b981" : 
                           stat.color === "bg-blue-500" ? "#3b82f6" : 
                           stat.color === "bg-purple-500" ? "#8b5cf6" : "#f59e0b" 
              }}>
                <stat.icon size={24} />
              </div>
              <p style={styles.statTitle}>{stat.title}</p>
            </div>
            <h2 style={styles.statValue}>{stat.value}</h2>
            <p style={styles.statChange}>
              <TrendingUp size={16} />
              {stat.change} {stat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Performance overview and activity feed section */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
        {/* Performance chart placeholder */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>
            <BarChart3 size={20} />
            Performance Overview
          </h3>
          <div style={{ 
            height: "300px", 
            background: "rgba(59, 130, 246, 0.1)", 
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255, 255, 255, 0.6)",
            fontSize: "14px",
            flexDirection: "column",
            gap: "16px"
          }}>
            <BarChart3 size={48} />
            <div>Interactive charts will be displayed here</div>
            <div style={{ fontSize: "12px", textAlign: "center" }}>
              • Monthly performance statistics<br/>
              • Revenue and expense tracking<br/>
              • Employee trend analysis
            </div>
          </div>
        </div>

        {/* Recent activity feed */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>
            <Activity size={20} />
            Recent Activity
          </h3>
          <div style={{ maxHeight: "300px", overflowY: "auto" }}>
            {recentActivities.map((activity, index) => (
              <div key={index} style={styles.activityItem}>
                {/* Color-coded activity icons */}
                <div style={{
                  ...styles.activityIcon,
                  background: activity.type === "employee" ? "rgba(16, 185, 129, 0.2)" :
                              activity.type === "payroll" ? "rgba(245, 158, 11, 0.2)" :
                              activity.type === "report" ? "rgba(59, 130, 246, 0.2)" :
                              "rgba(139, 92, 246, 0.2)",
                  color: activity.type === "employee" ? "#10b981" :
                         activity.type === "payroll" ? "#f59e0b" :
                         activity.type === "report" ? "#3b82f6" :
                         "#8b5cf6"
                }}>
                  <activity.icon size={16} />
                </div>
                <div style={styles.activityContent}>
                  <p style={styles.activityText}>{activity.action}</p>
                  <p style={styles.activityTime}>{activity.time} • {activity.user}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

// Employee management page renderer
const renderEmployees = () => (
  <div>
    {/* Employee page header */}
    <div style={styles.welcomeSection}>
      <h1 style={styles.welcomeTitle}>Employee Management</h1>
      <p style={styles.welcomeSubtitle}>
        Comprehensive management of employee data and status tracking
      </p>
    </div>

    {/* Action buttons for employee operations */}
    <div style={styles.topButtonsContainer}>
      <button 
        style={styles.primaryBtn}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(59, 130, 246, 0.4)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        <Plus size={16} />
        Add New Employee
      </button>
      <button style={{...styles.actionBtn, padding: "12px 16px"}}>
        <Download size={16} />
        Export Data
      </button>
    </div>

    {/* Employee filtering controls */}
    <div style={styles.filterContainer}>
      <label style={styles.filterLabel}>Search:</label>
      <input 
        type="text" 
        placeholder="Search by name, department, or position..."
        style={styles.filterInput}
      />
      <label style={styles.filterLabel}>Department:</label>
      <select style={styles.filterInput}>
        <option value="">All Departments</option>
        <option value="IT">Information Technology</option>
        <option value="HR">Human Resources</option>
        <option value="Finance">Finance</option>
        <option value="Marketing">Marketing</option>
        <option value="Operations">Operations</option>
      </select>
      <label style={styles.filterLabel}>Status:</label>
      <select style={styles.filterInput}>
        <option value="">All Statuses</option>
        <option value="Active">Active</option>
        <option value="On Leave">On Leave</option>
        <option value="Inactive">Inactive</option>
      </select>
    </div>

    {/* ✅ Use EmployeesTable component instead of hardcoded employees */}
    <EmployeesTable />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginTop: "24px" }}>
        <div style={styles.card}>
          <h4 style={{ color: "white", margin: "0 0 8px 0" }}>Total Employees</h4>
          <p style={{ color: "#10b981", fontSize: "24px", fontWeight: "700", margin: 0 }}>{employeeCount.toString()}</p>
        </div>
        <div style={styles.card}>
          <h4 style={{ color: "white", margin: "0 0 8px 0" }}>Active Employees</h4>
          <p style={{ color: "#10b981", fontSize: "24px", fontWeight: "700", margin: 0 }}>
            {counts.Active}
          </p>
        </div>
        <div style={styles.card}>
          <h4 style={{ color: "white", margin: "0 0 8px 0" }}>On Leave</h4>
          <p style={{ color: "#f59e0b", fontSize: "24px", fontWeight: "700", margin: 0 }}>
            {counts.OnLeave}
          </p>
        </div>
        <div style={styles.card}>
          <h4 style={{ color: "white", margin: "0 0 8px 0" }}>Average Salary</h4>
          <p style={{ color: "#3b82f6", fontSize: "24px", fontWeight: "700", margin: 0 }}>
            $ {Math.round(payrollTotal/employeeCount,2)}
          </p>
        </div>
      </div>
  </div>
);


  // Payroll management page renderer
  const renderPayroll = () => (
    <div>
      {/* Payroll page header */}
      <div style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>Payroll Management</h1>
        <p style={styles.welcomeSubtitle}>
          Comprehensive management of employee payroll and monthly processing
        </p>
      </div>

      {/* Payroll action buttons */}
      <div style={styles.topButtonsContainer}>
        <button 
          style={styles.primaryBtn}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(59, 130, 246, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <CreditCard size={16} />
          Process New Payroll
        </button>
        <button style={{...styles.actionBtn, padding: "12px 16px"}}>
          <Download size={16} />
          Export Report
        </button>
        <button style={{...styles.actionBtn, padding: "12px 16px"}}>
          <FileText size={16} />
          Monthly Report
        </button>
      </div>

      {/* Payroll summary statistics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px", marginBottom: "24px" }}>
        <div style={styles.card}>
          <h4 style={{ color: "white", margin: "0 0 8px 0", display: "flex", alignItems: "center", gap: "8px" }}>
            <DollarSign size={16} />
            Total Payroll
          </h4>
          <p style={{ color: "#10b981", fontSize: "24px", fontWeight: "700", margin: 0 }}>
            ${(payrollTotal || 0).toLocaleString()}
          </p>
          <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "12px", margin: "4px 0 0 0" }}>
            March 2024
          </p>
        </div>
        <div style={styles.card}>
          <h4 style={{ color: "white", margin: "0 0 8px 0", display: "flex", alignItems: "center", gap: "8px" }}>
            <UserCheck size={16} />
            Paid Payrolls
          </h4>
          <p style={{ color: "#10b981", fontSize: "24px", fontWeight: "700", margin: 0 }}>
            {payrollData.filter(p => p.status === "Paid").length}
          </p>
          <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "12px", margin: "4px 0 0 0" }}>
            Out of {payrollData.length} employees
          </p>
        </div>
        <div style={styles.card}>
          <h4 style={{ color: "white", margin: "0 0 8px 0", display: "flex", alignItems: "center", gap: "8px" }}>
            <Activity size={16} />
            Pending Payrolls
          </h4>
          <p style={{ color: "#f59e0b", fontSize: "24px", fontWeight: "700", margin: 0 }}>
            {payrollData.filter(p => p.status === "Pending").length}
          </p>
          <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "12px", margin: "4px 0 0 0" }}>
            Awaiting approval
          </p>
        </div>
        <div style={styles.card}>
          <h4 style={{ color: "white", margin: "0 0 8px 0", display: "flex", alignItems: "center", gap: "8px" }}>
            <TrendingUp size={16} />
            Average Salary
          </h4>
          <p style={{ color: "#3b82f6", fontSize: "24px", fontWeight: "700", margin: 0 }}>
            ${Math.round(payrollTotal/employeeCount,2)}
          </p>
          <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "12px", margin: "4px 0 0 0" }}>
            Including allowances and deductions
          </p>
        </div>
      </div>

      {/* Payroll filtering controls */}
      <div style={styles.filterContainer}>
        <label style={styles.filterLabel}>Search:</label>
        <input 
          type="text" 
          placeholder="Search by employee name..."
          style={styles.filterInput}
        />
        <label style={styles.filterLabel}>Month:</label>
        <select style={styles.filterInput}>
          <option value="March 2024">March 2024</option>
          <option value="February 2024">February 2024</option>
          <option value="January 2024">January 2024</option>
        </select>
        <label style={styles.filterLabel}>Status:</label>
        <select style={styles.filterInput}>
          <option value="">All Statuses</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="On Hold">On Hold</option>
        </select>
      </div>

      {/* Payroll data table */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>
          <CreditCard size={20} />
          Payroll Records - March 2024
        </h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Employee</th>
              <th style={styles.tableHeader}>Basic Salary</th>
              <th style={styles.tableHeader}>Allowances</th>
              <th style={styles.tableHeader}>Deductions</th>
              <th style={styles.tableHeader}>Net Salary</th>
              <th style={styles.tableHeader}>Status</th>
              <th style={styles.tableHeader}>Payment Date</th>
              <th style={styles.tableHeader}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payrollData.map((payroll, index) => (
              <tr 
                key={payroll.id} 
                style={styles.tableRow}
                // Row hover effects
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {/* Employee info with generated avatar */}
                <td style={styles.tableCell}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{
                      ...styles.userAvatar,
                      width: "32px",
                      height: "32px",
                      fontSize: "12px",
                      background: "#3b82f6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white"
                    }}>
                      {payroll.employeeName.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <div style={{ fontWeight: "600" }}>{payroll.employeeName}</div>
                      <div style={{ fontSize: "12px", opacity: "0.7" }}>ID: {payroll.employeeId}</div>
                    </div>
                  </div>
                </td>
                <td style={styles.tableCell}>${payroll.basicSalary.toLocaleString()}</td>
                {/* Color-coded allowances (green) */}
                <td style={styles.tableCell}>
                  <span style={{ color: "#10b981" }}>+${payroll.allowances.toLocaleString()}</span>
                </td>
                {/* Color-coded deductions (red) */}
                <td style={styles.tableCell}>
                  <span style={{ color: "#ef4444" }}>-${payroll.deductions.toLocaleString()}</span>
                </td>
                <td style={styles.tableCell}>
                  <strong>${payroll.netSalary.toLocaleString()}</strong>
                </td>
                <td style={styles.tableCell}>{getStatusBadge(payroll.status)}</td>
                <td style={styles.tableCell}>
                  {payroll.paidDate ? new Date(payroll.paidDate).toLocaleDateString('en-US') : "-"}
                </td>
                {/* Payroll action buttons */}
                <td style={styles.tableCell}>
                  <div style={{ display: "flex", gap: "4px" }}>
                    {/* View payslip button */}
                    <button 
                      style={styles.actionBtn}
                      title="View Payslip"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(59, 130, 246, 0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(59, 130, 246, 0.2)";
                      }}
                    >
                      <Eye size={14} />
                    </button>
                    {/* Download payslip button */}
                    <button 
                      style={styles.actionBtn}
                      title="Download Payslip"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(16, 185, 129, 0.3)";
                        e.currentTarget.style.color = "#10b981";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(59, 130, 246, 0.2)";
                        e.currentTarget.style.color = "#3b82f6";
                      }}
                    >
                      <Download size={14} />
                    </button>
                    {/* Conditional approve button for pending payrolls */}
                    {payroll.status === "Pending" && (
                      <button 
                        style={styles.actionBtn}
                        title="Approve Payment"
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "rgba(245, 158, 11, 0.3)";
                          e.currentTarget.style.color = "#f59e0b";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "rgba(59, 130, 246, 0.2)";
                          e.currentTarget.style.color = "#3b82f6";
                        }}
                      >
                        <UserCheck size={14} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payroll analytics section */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginTop: "24px" }}>
        {/* Salary distribution chart placeholder */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>
            <BarChart3 size={20} />
            Salary Distribution by Department
          </h3>
          <div style={{ 
            height: "200px", 
            background: "rgba(59, 130, 246, 0.1)", 
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255, 255, 255, 0.6)",
            fontSize: "14px"
          }}>
            <div style={{ textAlign: "center" }}>
              <BarChart3 size={40} />
              <div>Salary distribution chart</div>
            </div>
          </div>
        </div>
        {/* Processing history */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>
            <Activity size={20} />
            Processing History
          </h3>
          <div style={{ maxHeight: "200px", overflowY: "auto" }}>
            <div style={styles.activityItem}>
              <div style={styles.activityIcon}>
                <CreditCard size={16} />
              </div>
              <div style={styles.activityContent}>
                <p style={styles.activityText}>Processed 3 payrolls</p>
                <p style={styles.activityTime}>March 30, 2024</p>
              </div>
            </div>
            <div style={styles.activityItem}>
              <div style={styles.activityIcon}>
                <UserCheck size={16} />
              </div>
              <div style={styles.activityContent}>
                <p style={styles.activityText}>Approved salary for Ahmed Mohamed</p>
                <p style={styles.activityTime}>March 29, 2024</p>
              </div>
            </div>
            <div style={styles.activityItem}>
              <div style={styles.activityIcon}>
                <FileText size={16} />
              </div>
              <div style={styles.activityContent}>
                <p style={styles.activityText}>Generated monthly payroll report</p>
                <p style={styles.activityTime}>March 28, 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Settings page renderer with language and preferences
  const renderSettings = () => (
    <div>
      {/* Settings page header */}
      <div style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>Settings</h1>
        <p style={styles.welcomeSubtitle}>
          Customize your dashboard preferences and system configuration
        </p>
      </div>
      {/* Language settings card */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>
          <Settings size={20} />
          Language Settings
        </h3>
        <div style={styles.filterContainer}>
          <label style={styles.filterLabel}>Language:</label>
          <select
            style={styles.filterInput}
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
          </select>
        </div>
      </div>
      {/* User preferences card */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>
          <User size={20} />
          User Preferences
        </h3>
        <div style={styles.filterContainer}>
          <label style={styles.filterLabel}>Theme:</label>
          <select style={styles.filterInput}>
            <option value="dark">Dark Theme</option>
            <option value="light">Light Theme</option>
          </select>
        </div>
        <div style={styles.filterContainer}>
          <label style={styles.filterLabel}>Notifications:</label>
          <select
            style={styles.filterInput}
            onChange={(e) => setNotifications(e.target.value === "on" ? 3 : 0)}
          >
            <option value="on">Enabled</option>
            <option value="off">Disabled</option>
          </select>
        </div>
      </div>
    </div>
  );

  // Placeholder renderer for under-development pages
  const renderOtherPage = (pageName) => (
    <div>
      {/* Under development page header */}
      <div style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>{pageName}</h1>
        <p style={styles.welcomeSubtitle}>
          This page is under development and will be available soon
        </p>
      </div>
      {/* Placeholder content */}
      <div style={styles.card}>
        <div style={{
          height: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "16px",
          color: "rgba(255, 255, 255, 0.6)"
        }}>
          <Settings size={64} />
          <h3 style={{ color: "white", margin: 0 }}>{pageName} Page</h3>
          <p style={{ textAlign: "center", margin: 0 }}>
            This page will contain all features and tools<br/>
            needed for effective {pageName.toLowerCase()} management
          </p>
        </div>
      </div>
    </div>
  );

  // Current page renderer based on navigation state
  const renderCurrentPage = () => {
    switch (currentPage) {
      case "dashboard":
        return renderDashboard();
      case "employees":
        return renderEmployees();
      case "payroll":
        return renderPayroll();
      case "analytics":
        return renderOtherPage("Analytics");
      case "reports":
        return renderOtherPage("Reports");
      case "calendar":
        return renderOtherPage("Calendar");
      case "settings":
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  // Main component render - complete dashboard UI
  return (
    <div style={styles.container}>
      {/* Background elements */}
      <div style={styles.backgroundImage} />
      <div style={styles.backgroundDecor}>
        <div style={styles.circle1} />
        <div style={styles.circle2} />
      </div>

      {/* Sidebar navigation */}
      <div style={styles.sidebar}>
        {/* Sidebar header with logo */}
        <div style={styles.sidebarHeader}>
          <div style={styles.logo}>
            <img src="/s5.jpg" alt="Company Logo" style={{width: 40, height: 40, borderRadius: "50%", objectFit: "cover"}} />
          </div>
          <h1 style={styles.sidebarTitle}>Infinity BS</h1>
        </div>
        {/* Navigation menu */}
        <nav style={styles.nav}>
          {navItems.map((item, index) => (
            <div
              key={index}
              style={{
                ...styles.navItem,
                // Active state styling
                background: currentPage === item.page ? "rgba(59, 130, 246, 0.2)" : "transparent",
                borderRight: currentPage === item.page ? "3px solid #3b82f6" : "none",
                color: currentPage === item.page ? "#3b82f6" : "rgba(255, 255, 255, 0.8)",
              }}
              onClick={() => handlePageChange(item.page)}
              // Navigation item hover effects
              onMouseEnter={(e) => {
                if (currentPage !== item.page) {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.color = "white";
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== item.page) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)";
                }
              }}
            >
              <item.icon size={20} />
              {item.text}
            </div>
          ))}
        </nav>
      </div>

      {/* Main content area */}
      <div style={styles.main}>
        {/* Top navigation bar */}
        <div style={styles.topbar}>
          {/* Left side of topbar */}
          <div style={styles.topbarLeft}>
            {/* Sidebar toggle button */}
            <button
              style={styles.menuBtn}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "none"}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            {/* Search functionality */}
            <div style={styles.searchWrapper}>
              <Search style={styles.searchIcon} size={16} />
              <input
                type="text"
                placeholder="Search the system..."
                style={styles.searchBox}
                // Search input focus effects
                onFocus={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                  e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.6)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
                }}
              />
            </div>
          </div>
          {/* Right side of topbar */}
          <div style={styles.topbarRight}>
            {/* Notification button */}
            <button
              style={styles.notificationBtn}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"}
            >
              <Bell size={18} />
              {/* Notification count badge */}
              {notifications > 0 && (
                <div style={styles.notificationBadge}>{notifications}</div>
              )}
            </button>
            {/* User information display */}
            <div style={styles.userInfo}>
              <img 
                src={s2Image} 
                alt="User Avatar" 
                style={styles.userAvatar}
              />
              <div>
                <div style={{ fontSize: "14px", fontWeight: "600" }}>
                  {user.username}
                </div>
                <div style={{ fontSize: "12px", opacity: 0.8 }}>
                  {user.role} • {user.email}
                </div>
              </div>
            </div>
            {/* Logout button with proper functionality */}
            <button
              style={styles.logoutBtn}
              onClick={handleLogout} // Fixed logout handler
              // Logout button hover effects
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, #dc2626, #b91c1c)";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(239, 68, 68, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, #ef4444, #dc2626)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

        {/* Dynamic content area */}
        <div style={styles.content}>
          {renderCurrentPage()}
        </div>
      </div>

      {/* Global styles for enhanced UX */}
      <style>
        {`
          /* Placeholder text styling */
          input::placeholder {
            color: rgba(255, 255, 255, 0.6);
          }
          /* Custom scrollbar styling */
          ::-webkit-scrollbar {
            width: 8px;
          }
          ::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.1);
            borderRadius: 4px;
          }
          ::-webkit-scrollbar-thumb {
            background: rgba(255, 255, 255, 0.3);
            borderRadius: 4px;
          }
          ::-webkit-scrollbar-thumb:hover {
            background: rgba(255, 255, 255, 0.5);
          }
          /* Box sizing reset */
          * {
            box-sizing: border-box;
          }
          /* Responsive design for mobile devices */
          @media (max-width: 768px) {
            .sidebar {
              width: 100% !important;
              left: ${sidebarOpen ? "0" : "-100%"} !important;
            }
            .main {
              margin-left: 0 !important;
            }
            .topbar {
              padding: 12px 16px !important;
            }
            .content {
              padding: 20px 16px !important;
            }
            .statsGrid {
              grid-template-columns: 1fr !important;
            }
            .searchBox {
              width: 200px !important;
            }
            .userInfo {
              flex-direction: column;
              gap: 8px !important;
            }
            .userAvatar {
              width: 32px !important;
              height: 32px !important;
            }
          }
        `}
      </style>
    </div>
  );
};
// Export the component for use in the application
export default ProfessionalDashboard;