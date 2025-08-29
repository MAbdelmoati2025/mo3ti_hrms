import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import s2Image from "./s4.png"; // User avatar image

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
  Eye,
  Mail,
  Phone,
  MapPin,
  Building,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Star,
  Award,
  Target,
  BookOpen,
  Shield,
  Heart,
  Coffee,
  Briefcase,
  GraduationCap
} from "lucide-react";

const UserProfile = () => {
  // Get user authentication data
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // UI state management
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState("profile");
  const [notifications, setNotifications] = useState(2);

  // Sample employee data - in real app, this would come from API
  const employeeData = {
    id: localStorage.getItem("infinityCode"),
    name: localStorage.getItem("employeeName"),
    position: "Senior Developer",
    department: "Information Technology",
    email: localStorage.getItem("email"),
    phone: "+20"+ localStorage.getItem("employeePhone"),
    address: "123 Tahrir Square, Cairo, Egypt",
    joinDate: localStorage.getItem("HiringDate"),
    employeeId: localStorage.getItem("infinityCode"),
    manager: "Ahmed Magdy",
    status: "--",
    avatar: localStorage.getItem("employeeName")[0]+localStorage.getItem("employeeName").split(" ")[1][0],
    birthDate: localStorage.getItem("DoB"),
    nationalId: localStorage.getItem("nationalId"),
    emergencyContact: "--",
    workLocation: localStorage.getItem("location"),
  };

  // Salary and payroll information
  const salaryData = {
    basicSalary: localStorage.getItem("netSalary"),
    allowances: 3000,
    deductions: 2500,
    netSalary: localStorage.getItem("netSalary"),
    lastPayDate: "2024-03-30",
    ytdEarnings: 306000,
    taxDeducted: 30000,
    insurance: 12000
  };

  // Attendance data
  const attendanceData = {
    presentDays: 22,
    absentDays: 1,
    lateDays: 2,
    workingDays: 25,
    attendanceRate: 88,
    totalHours: 176,
    averageHours: 8.8
  };

  // Recent activities
  const recentActivities = [
    {
      action: "Submitted monthly report",
      time: "2 hours ago",
      type: "task",
      icon: FileText
    },
    {
      action: "Attended team meeting",
      time: "1 day ago",
      type: "meeting",
      icon: Users
    },
    {
      action: "Completed training module",
      time: "3 days ago",
      type: "training",
      icon: BookOpen
    },
    {
      action: "Updated project status",
      time: "1 week ago",
      type: "project",
      icon: Target
    }
  ];

  // Benefits information
  const benefits = [
    { name: "Health Insurance", status: "Active", icon: Heart },
    { name: "Life Insurance", status: "Active", icon: Shield },
    { name: "Paid Time Off", balance: "15 days", icon: Calendar },
    { name: "Training Budget", balance: "$50,000", icon: GraduationCap }
  ];

  // Logout handler
  const handleLogout = () => {
    try {
      logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      navigate("/login");
    }
  };

  // Page navigation
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Comprehensive styles
  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0b1530 0%, #0d1b3a 100%)",
      fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      position: "relative",
      overflow: "hidden",
    },
    backgroundImage: {
      position: "absolute",
      inset: "0",
      backgroundImage: 'url("s3.png")',
      backgroundSize: "cover",
      backgroundPosition: "center",
      opacity: 0.3,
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
      background: "rgba(99, 102, 241, 0.1)",
      borderRadius: "50%",
      filter: "blur(60px)",
    },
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
    sidebar: {
      position: "fixed",
      left: sidebarOpen ? "0" : "-280px",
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
    sidebarHeader: {
      padding: "24px 20px",
      borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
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
    sidebarTitle: {
      color: "white",
      fontSize: "18px",
      fontWeight: "700",
      margin: 0,
    },
    nav: {
      flex: 1,
      padding: "20px 0",
    },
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
    main: {
      marginLeft: sidebarOpen ? "280px" : "0",
      minHeight: "100vh",
      position: "relative",
      zIndex: 1,
      transition: "margin-left 0.3s ease",
    },
    topbar: {
      background: "rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(25px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      padding: "16px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: "0",
      zIndex: 100,
    },
    topbarLeft: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
    },
    menuBtn: {
      background: "none",
      border: "none",
      color: "white",
      cursor: "pointer",
      padding: "8px",
      borderRadius: "8px",
      transition: "background 0.2s",
    },
    searchWrapper: {
      position: "relative",
    },
    searchBox: {
      background: "rgba(255, 255, 255, 0.1)",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      borderRadius: "12px",
      padding: "10px 16px 10px 40px",
      color: "white",
      fontSize: "14px",
      width: "300px",
      outline: "none",
    },
    searchIcon: {
      position: "absolute",
      left: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "rgba(255, 255, 255, 0.6)",
    },
    topbarRight: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
    },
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
    userInfo: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      color: "white",
    },
    userAvatar: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      objectFit: "cover",
      background: "#3b82f6",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      fontWeight: "600",
    },
    content: {
      padding: "32px 24px",
    },
    welcomeSection: {
      marginBottom: "32px",
    },
    welcomeTitle: {
      color: "white",
      fontSize: "28px",
      fontWeight: "700",
      margin: "0 0 8px 0",
      textShadow: "0 2px 4px rgba(0,0,0,0.3)",
    },
    welcomeSubtitle: {
      color: "rgba(255, 255, 255, 0.8)",
      fontSize: "16px",
      margin: 0,
      textShadow: "0 1px 2px rgba(0,0,0,0.3)",
    },
    card: {
      background: "rgba(255, 255, 255, 0.08)",
      backdropFilter: "blur(25px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: "20px",
      padding: "24px",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
      marginBottom: "24px",
    },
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
    profileCard: {
      background: "rgba(255, 255, 255, 0.08)",
      backdropFilter: "blur(25px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: "20px",
      padding: "32px",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
      marginBottom: "24px",
      textAlign: "center",
    },
    profileAvatar: {
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #3b82f6, #6366f1)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      fontSize: "36px",
      fontWeight: "700",
      margin: "0 auto 20px",
      border: "4px solid rgba(255, 255, 255, 0.2)",
    },
    profileName: {
      color: "white",
      fontSize: "28px",
      fontWeight: "700",
      margin: "0 0 8px 0",
      textShadow: "0 2px 4px rgba(0,0,0,0.3)",
    },
    profileTitle: {
      color: "rgba(255, 255, 255, 0.8)",
      fontSize: "18px",
      margin: "0 0 12px 0",
    },
    profileDepartment: {
      color: "#3b82f6",
      fontSize: "16px",
      fontWeight: "600",
      margin: "0 0 20px 0",
    },
    infoGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "16px",
      marginTop: "20px",
    },
    infoItem: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "12px 0",
      borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
    },
    infoIcon: {
      width: "36px",
      height: "36px",
      background: "rgba(59, 130, 246, 0.2)",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#3b82f6",
    },
    infoLabel: {
      color: "rgba(255, 255, 255, 0.7)",
      fontSize: "14px",
      margin: "0 0 4px 0",
    },
    infoValue: {
      color: "white",
      fontSize: "14px",
      fontWeight: "500",
      margin: 0,
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "16px",
      marginBottom: "24px",
    },
    statCard: {
      background: "rgba(255, 255, 255, 0.08)",
      backdropFilter: "blur(25px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: "16px",
      padding: "20px",
      textAlign: "center",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    statValue: {
      color: "white",
      fontSize: "24px",
      fontWeight: "700",
      margin: "8px 0 4px 0",
    },
    statLabel: {
      color: "rgba(255, 255, 255, 0.7)",
      fontSize: "12px",
      margin: 0,
    },
    activityItem: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "12px 0",
      borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
    },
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
    activityContent: {
      flex: 1,
    },
    activityText: {
      color: "white",
      fontSize: "14px",
      margin: "0 0 4px 0",
    },
    activityTime: {
      color: "rgba(255, 255, 255, 0.6)",
      fontSize: "12px",
      margin: 0,
    },
    benefitItem: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px",
      background: "rgba(255, 255, 255, 0.05)",
      borderRadius: "12px",
      marginBottom: "12px",
    },
    benefitLeft: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    benefitIcon: {
      width: "40px",
      height: "40px",
      background: "rgba(16, 185, 129, 0.2)",
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#10b981",
    },
    benefitName: {
      color: "white",
      fontSize: "16px",
      fontWeight: "600",
      margin: 0,
    },
    benefitStatus: {
      color: "#10b981",
      fontSize: "14px",
      fontWeight: "500",
    },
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
  };

  // Navigation items for employee
  const navItems = [
    { icon: User, text: "My Profile", page: "profile" },
    { icon: DollarSign, text: "Salary & Benefits", page: "salary" },
    { icon: Clock, text: "Attendance", page: "attendance" },
    { icon: FileText, text: "Documents", page: "documents" },
    { icon: BookOpen, text: "Training", page: "training" },
    { icon: Calendar, text: "Leave Management", page: "leave" },
    { icon: Settings, text: "Settings", page: "settings" },
  ];

  // Profile page renderer
  const renderProfile = () => (
    <div>
      <div style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>Welcome, {employeeData.name.split(' ')[0]}!</h1>
        <p style={styles.welcomeSubtitle}>
          Here's your personal dashboard and employee information
        </p>
      </div>

      {/* Profile Card */}
      <div style={styles.profileCard}>
        <div style={styles.profileAvatar}>
          {employeeData.avatar}
        </div>
        <h2 style={styles.profileName}>{employeeData.name}</h2>
        <p style={styles.profileTitle}>{employeeData.position}</p>
        <p style={styles.profileDepartment}>{employeeData.department}</p>
        
        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <div style={styles.infoIcon}>
              <Mail size={16} />
            </div>
            <div>
              <p style={styles.infoLabel}>Email Address</p>
              <p style={styles.infoValue}>{employeeData.email}</p>
            </div>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.infoIcon}>
              <Phone size={16} />
            </div>
            <div>
              <p style={styles.infoLabel}>Phone Number</p>
              <p style={styles.infoValue}>{employeeData.phone}</p>
            </div>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.infoIcon}>
              <Building size={16} />
            </div>
            <div>
              <p style={styles.infoLabel}>Employee ID</p>
              <p style={styles.infoValue}>{employeeData.employeeId}</p>
            </div>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.infoIcon}>
              <Calendar size={16} />
            </div>
            <div>
              <p style={styles.infoLabel}>Join Date</p>
              <p style={styles.infoValue}>{new Date(employeeData.joinDate).toLocaleDateString()}</p>
            </div>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.infoIcon}>
              <Users size={16} />
            </div>
            <div>
              <p style={styles.infoLabel}>Manager</p>
              <p style={styles.infoValue}>{employeeData.manager}</p>
            </div>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.infoIcon}>
              <MapPin size={16} />
            </div>
            <div>
              <p style={styles.infoLabel}>Work Location</p>
              <p style={styles.infoValue}>{employeeData.workLocation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <Clock size={24} color="#3b82f6" />
          <p style={styles.statValue}>{attendanceData.attendanceRate}%</p>
          <p style={styles.statLabel}>Attendance Rate</p>
        </div>
        <div style={styles.statCard}>
          <DollarSign size={24} color="#10b981" />
          <p style={styles.statValue}>${salaryData.netSalary.toLocaleString()}</p>
          <p style={styles.statLabel}>Monthly Salary</p>
        </div>
        <div style={styles.statCard}>
          <Calendar size={24} color="#f59e0b" />
          <p style={styles.statValue}>15</p>
          <p style={styles.statLabel}>Leave Balance</p>
        </div>
        <div style={styles.statCard}>
          <Award size={24} color="#8b5cf6" />
          <p style={styles.statValue}>4.8</p>
          <p style={styles.statLabel}>Performance Score</p>
        </div>
      </div>

      {/* Recent Activities */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>
          <Activity size={20} />
          Recent Activities
        </h3>
        <div style={{ maxHeight: "300px", overflowY: "auto" }}>
          {recentActivities.map((activity, index) => (
            <div key={index} style={styles.activityItem}>
              <div style={{
                ...styles.activityIcon,
                background: activity.type === "task" ? "rgba(16, 185, 129, 0.2)" :
                            activity.type === "meeting" ? "rgba(59, 130, 246, 0.2)" :
                            activity.type === "training" ? "rgba(245, 158, 11, 0.2)" :
                            "rgba(139, 92, 246, 0.2)",
                color: activity.type === "task" ? "#10b981" :
                       activity.type === "meeting" ? "#3b82f6" :
                       activity.type === "training" ? "#f59e0b" :
                       "#8b5cf6"
              }}>
                <activity.icon size={16} />
              </div>
              <div style={styles.activityContent}>
                <p style={styles.activityText}>{activity.action}</p>
                <p style={styles.activityTime}>{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Salary page renderer
  const renderSalary = () => (
    <div>
      <div style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>Salary & Benefits</h1>
        <p style={styles.welcomeSubtitle}>
          Your compensation details and benefits information
        </p>
      </div>

      {/* Salary Overview */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <DollarSign size={24} color="#10b981" />
          <p style={styles.statValue}>${salaryData.basicSalary.toLocaleString()}</p>
          <p style={styles.statLabel}>Basic Salary</p>
        </div>
        <div style={styles.statCard}>
          <TrendingUp size={24} color="#3b82f6" />
          <p style={styles.statValue}>${salaryData.allowances.toLocaleString()}</p>
          <p style={styles.statLabel}>Allowances</p>
        </div>
        <div style={styles.statCard}>
          <Activity size={24} color="#ef4444" />
          <p style={styles.statValue}>${salaryData.deductions.toLocaleString()}</p>
          <p style={styles.statLabel}>Deductions</p>
        </div>
        <div style={styles.statCard}>
          <Award size={24} color="#10b981" />
          <p style={styles.statValue}>${salaryData.netSalary.toLocaleString()}</p>
          <p style={styles.statLabel}>Net Salary</p>
        </div>
      </div>

      {/* Benefits */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>
          <Heart size={20} />
          Employee Benefits
        </h3>
        {benefits.map((benefit, index) => (
          <div key={index} style={styles.benefitItem}>
            <div style={styles.benefitLeft}>
              <div style={styles.benefitIcon}>
                <benefit.icon size={20} />
              </div>
              <p style={styles.benefitName}>{benefit.name}</p>
            </div>
            <p style={styles.benefitStatus}>
              {benefit.status || benefit.balance}
            </p>
          </div>
        ))}
      </div>

      {/* Payroll History */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>
          <FileText size={20} />
          Recent Payslips
        </h3>
        <div style={{ color: "rgba(255, 255, 255, 0.7)", textAlign: "center", padding: "40px" }}>
          <FileText size={48} />
          <p>Your recent payslips will appear here</p>
          <p style={{ fontSize: "14px" }}>Last payment: {salaryData.lastPayDate}</p>
        </div>
      </div>
    </div>
  );

  // Attendance page renderer
  const renderAttendance = () => (
    <div>
      <div style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>Attendance & Time Tracking</h1>
        <p style={styles.welcomeSubtitle}>
          Your attendance records and working hours
        </p>
      </div>

      {/* Attendance Stats */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <CheckCircle size={24} color="#10b981" />
          <p style={styles.statValue}>{attendanceData.presentDays}</p>
          <p style={styles.statLabel}>Present Days</p>
        </div>
        <div style={styles.statCard}>
          <XCircle size={24} color="#ef4444" />
          <p style={styles.statValue}>{attendanceData.absentDays}</p>
          <p style={styles.statLabel}>Absent Days</p>
        </div>
        <div style={styles.statCard}>
          <AlertCircle size={24} color="#f59e0b" />
          <p style={styles.statValue}>{attendanceData.lateDays}</p>
          <p style={styles.statLabel}>Late Days</p>
        </div>
        <div style={styles.statCard}>
          <Clock size={24} color="#3b82f6" />
          <p style={styles.statValue}>{attendanceData.totalHours}</p>
          <p style={styles.statLabel}>Total Hours</p>
        </div>
      </div>

      {/* Attendance Chart Placeholder */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>
          <BarChart3 size={20} />
          Monthly Attendance Overview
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
            <div>Attendance chart will be displayed here</div>
          </div>
        </div>
      </div>
    </div>
  );

  // Other pages placeholder
  const renderOtherPage = (pageName) => (
    <div>
      <div style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>{pageName}</h1>
        <p style={styles.welcomeSubtitle}>
          This section is under development and will be available soon
        </p>
      </div>
      <div style={styles.card}>
        <div style={{
          height: "300px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "16px",
          color: "rgba(255, 255, 255, 0.6)"
        }}>
          <FileText size={64} />
          <h3 style={{ color: "white", margin: 0 }}>{pageName}</h3>
          <p style={{ textAlign: "center", margin: 0 }}>
            This section will contain all your {pageName.toLowerCase()} information
          </p>
        </div>
      </div>
    </div>
  );

  // Current page renderer
  const renderCurrentPage = () => {
    switch (currentPage) {
      case "profile":
        return renderProfile();
      case "salary":
        return renderSalary();
      case "attendance":
        return renderAttendance();
      case "documents":
        return renderOtherPage("Documents");
      case "training":
        return renderOtherPage("Training");
      case "leave":
        return renderOtherPage("Leave Management");
      case "settings":
        return renderOtherPage("Settings");
      default:
        return renderProfile();
    }
  };

  return (
    <div style={styles.container}>
      {/* Background elements */}
      <div style={styles.backgroundImage} />
      <div style={styles.backgroundDecor}>
        <div style={styles.circle1} />
        <div style={styles.circle2} />
      </div>

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.logo}>
            <img src="/s5.jpg" alt="Company Logo" style={{width: 40, height: 40, borderRadius: "50%", objectFit: "cover"}} />
          </div>
          <h1 style={styles.sidebarTitle}>Infinity BS</h1>
        </div>
        <nav style={styles.nav}>
          {navItems.map((item, index) => (
            <div
              key={index}
              style={{
                ...styles.navItem,
                background: currentPage === item.page ? "rgba(59, 130, 246, 0.2)" : "transparent",
                borderRight: currentPage === item.page ? "3px solid #3b82f6" : "none",
                color: currentPage === item.page ? "#3b82f6" : "rgba(255, 255, 255, 0.8)",
              }}
              onClick={() => handlePageChange(item.page)}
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

      {/* Main content */}
      <div style={styles.main}>
        {/* Topbar */}
        <div style={styles.topbar}>
          <div style={styles.topbarLeft}>
            <button
              style={styles.menuBtn}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "none"}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div style={styles.searchWrapper}>
              <Search style={styles.searchIcon} size={16} />
              <input
                type="text"
                placeholder="Search..."
                style={styles.searchBox}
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
          <div style={styles.topbarRight}>
            <button
              style={styles.notificationBtn}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"}
            >
              <Bell size={18} />
              {notifications > 0 && (
                <div style={styles.notificationBadge}>{notifications}</div>
              )}
            </button>
            <div style={styles.userInfo}>
              <div style={styles.userAvatar}>
                {employeeData.avatar}
              </div>
              <div>
                <div style={{ fontSize: "14px", fontWeight: "600" }}>
                  {employeeData.name.split(' ')[0]}
                </div>
                <div style={{ fontSize: "12px", opacity: 0.8 }}>
                  {employeeData.position}
                </div>
              </div>
            </div>
            <button
              style={styles.logoutBtn}
              onClick={handleLogout}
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

        {/* Content */}
        <div style={styles.content}>
          {renderCurrentPage()}
        </div>
      </div>

      {/* Company branding */}
      <div style={styles.brandingContainer}>
        <a
          href="https://www.infinitybs-eg.com"
          target="_blank"
          rel="noreferrer"
          style={styles.websiteLink}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px) scale(1.05)";
            e.currentTarget.style.boxShadow = "0 8px 25px rgba(239, 68, 68, 0.5)";
            e.currentTarget.style.background = "linear-gradient(135deg, #dc2626, #b91c1c)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 15px rgba(239, 68, 68, 0.3)";
            e.currentTarget.style.background = "linear-gradient(135deg, #ef4444, #dc2626)";
          }}
        >
          <ExternalLink size={18} />
          www.infinitybs-eg.com
        </a>
      </div>

      {/* Global styles */}
      <style>
        {`
          input::placeholder { color: rgba(255, 255, 255, 0.6); }
          ::-webkit-scrollbar { width: 8px; }
          ::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.1); borderRadius: 4px; }
          ::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.3); borderRadius: 4px; }
          ::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.5); }
          * { box-sizing: border-box; }
          @media (max-width: 768px) {
            .sidebar { width: 100% !important; left: ${sidebarOpen ? "0" : "-100%"} !important; }
            .main { margin-left: 0 !important; }
            .topbar { padding: 12px 16px !important; }
            .content { padding: 20px 16px !important; }
            .searchBox { width: 200px !important; }
          }
        `}
      </style>
    </div>
  );
};

export default UserProfile;
