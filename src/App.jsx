import { useState, useEffect, useCallback, useMemo } from "react";

// ====================================================================
// ضعي هنا رابط الـ Web App اللي حصلتي عليه من Google Apps Script
// مثال: const API_URL = "https://script.google.com/macros/s/AKfycb.../exec";
// ====================================================================
const API_URL = "https://script.google.com/macros/s/AKfycbyIFw0l6eyl3dykmz6DYMDnolFXu-dyZUcXRlZtHIQqbEBaMmBNCv0Wcr-VxBWqSox0/exec";

// ====== THEME ======
const COLORS = {
  darkGreen: "#2D5016",
  midGreen: "#3D6B1F",
  lightGreen: "#5A8A2E",
  accentGreen: "#7AB648",
  pink: "#F4B8C8",
  lightPink: "#FAE0E8",
  cream: "#FDF8F2",
  darkText: "#1A2E0A",
  mutedText: "#6B7A5E",
  white: "#FFFFFF",
  warning: "#E8A020",
  danger: "#C0392B",
  success: "#27AE60",
  border: "#D4E6C0",
};

const styles = {
  app: { fontFamily: "'Cairo', 'Segoe UI', sans-serif", background: COLORS.cream, minHeight: "100vh", direction: "rtl", color: COLORS.darkText },
  header: { background: `linear-gradient(135deg, ${COLORS.darkGreen} 0%, ${COLORS.midGreen} 100%)`, color: COLORS.white, padding: "16px 24px", display: "flex", alignItems: "center", gap: "14px", boxShadow: "0 3px 12px rgba(45,80,22,0.3)" },
  logo: { width: 44, height: 44, background: COLORS.pink, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 },
  headerTitle: { fontSize: 20, fontWeight: 700, margin: 0 },
  headerSub: { fontSize: 12, opacity: 0.8, margin: 0 },
  nav: { display: "flex", background: COLORS.white, borderBottom: `2px solid ${COLORS.border}`, padding: "0 16px", gap: 0, overflowX: "auto" },
  navBtn: (active) => ({ padding: "12px 18px", border: "none", background: "none", cursor: "pointer", fontSize: 14, fontWeight: active ? 700 : 500, color: active ? COLORS.darkGreen : COLORS.mutedText, borderBottom: active ? `3px solid ${COLORS.accentGreen}` : "3px solid transparent", whiteSpace: "nowrap", transition: "all 0.2s", fontFamily: "inherit" }),
  main: { padding: "20px 16px", maxWidth: 1100, margin: "0 auto" },
  card: { background: COLORS.white, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: "18px", marginBottom: 16, boxShadow: "0 2px 8px rgba(45,80,22,0.06)" },
  cardTitle: { fontSize: 16, fontWeight: 700, color: COLORS.darkGreen, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 },
  statsRow: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12, marginBottom: 16 },
  statCard: (color) => ({ background: color || COLORS.lightPink, borderRadius: 12, padding: "14px 12px", textAlign: "center" }),
  statNum: { fontSize: 28, fontWeight: 800, color: COLORS.darkGreen, lineHeight: 1 },
  statLabel: { fontSize: 11, color: COLORS.mutedText, marginTop: 4 },
  btn: (variant = "primary") => ({ padding: "9px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "inherit", background: variant === "primary" ? COLORS.darkGreen : variant === "danger" ? COLORS.danger : variant === "warning" ? COLORS.warning : variant === "success" ? COLORS.success : COLORS.border, color: variant === "ghost" ? COLORS.darkGreen : COLORS.white }),
  input: { padding: "9px 12px", borderRadius: 8, border: `1.5px solid ${COLORS.border}`, fontSize: 13, fontFamily: "inherit", background: COLORS.cream, color: COLORS.darkText, outline: "none", width: "100%", boxSizing: "border-box" },
  label: { fontSize: 12, fontWeight: 600, color: COLORS.mutedText, display: "block", marginBottom: 5 },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 14 },
  badge: (color) => ({ display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: color === "red" ? "#FFE5E5" : color === "orange" ? "#FFF3CD" : color === "green" ? "#E5F5EC" : "#E8F4FE", color: color === "red" ? COLORS.danger : color === "orange" ? "#B8700A" : color === "green" ? COLORS.success : "#1565C0" }),
  tableWrap: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th: { background: `${COLORS.darkGreen}15`, padding: "10px 12px", textAlign: "right", fontWeight: 700, color: COLORS.darkGreen, borderBottom: `2px solid ${COLORS.border}`, whiteSpace: "nowrap" },
  td: { padding: "10px 12px", borderBottom: `1px solid ${COLORS.border}`, verticalAlign: "middle" },
  trHover: { background: `${COLORS.lightPink}60` },
  alertBox: (color) => ({ background: color === "red" ? "#FFF0F0" : color === "orange" ? "#FFF8EF" : "#F0FFF5", border: `1.5px solid ${color === "red" ? "#FFCDD2" : color === "orange" ? "#FFE0B2" : "#A5D6A7"}`, borderRadius: 10, padding: "12px 14px", marginBottom: 10, display: "flex", alignItems: "flex-start", gap: 10 }),
  summaryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 },
  summaryCard: (accentColor) => ({ background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, borderRight: `5px solid ${accentColor}`, padding: "14px 16px", boxShadow: "0 2px 6px rgba(45,80,22,0.05)" }),
  programChip: (active) => ({ padding: "8px 14px", borderRadius: 20, border: `1.5px solid ${active ? COLORS.darkGreen : COLORS.border}`, background: active ? COLORS.darkGreen : COLORS.white, color: active ? COLORS.white : COLORS.darkText, fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }),
  programGroupHeader: { fontSize: 15, fontWeight: 800, color: COLORS.darkGreen, margin: "20px 0 10px", display: "flex", alignItems: "center", gap: 8, borderBottom: `2px solid ${COLORS.border}`, paddingBottom: 8 },
};

// ====== HELPERS ======
function today() { return new Date().toISOString().split("T")[0]; }
function formatDate(d) {
  if (!d) return "-";
  const dt = new Date(d);
  if (isNaN(dt.getTime())) return "-";
  return dt.toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });
}
function daysUntil(dateStr) {
  if (!dateStr) return null;
  const diff = new Date(dateStr) - new Date(today());
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
function paymentStatus(student) {
  if (!student.nextPaymentDate) return "none";
  const d = daysUntil(student.nextPaymentDate);
  if (d < 0) return "overdue";
  if (d <= 3) return "urgent";
  if (d <= 7) return "soon";
  return "ok";
}
function remainingSessions(student) { return Math.max(0, student.totalSessions - student.attendedSessions); }
function statusMeta(status) {
  switch (status) {
    case "overdue": return { label: "متأخر في الدفع", color: "red", accent: COLORS.danger };
    case "urgent": return { label: "دفع عاجل", color: "orange", accent: COLORS.warning };
    case "soon": return { label: "قريب من الدفع", color: "orange", accent: COLORS.warning };
    case "ok": return { label: "منتظم", color: "green", accent: COLORS.success };
    default: return { label: "لم يحدد", color: "blue", accent: COLORS.mutedText };
  }
}

// ====== API LAYER ======
async function apiGet(action) {
  const res = await fetch(`${API_URL}?action=${action}`);
  return res.json();
}
async function apiPost(payload) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

// ====== MAIN APP ======
export default function MaabApp() {
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showAddProgram, setShowAddProgram] = useState(false);
  const [showAddAttendance, setShowAddAttendance] = useState(null);
  const [showRenewPackage, setShowRenewPackage] = useState(null);
  const [newStudent, setNewStudent] = useState({ name: "", programId: "", phone: "", totalSessions: 8, sessionsPerPackage: 8, packagePrice: 400, lastPaymentDate: today(), nextPaymentDate: "" });
  const [newProgram, setNewProgram] = useState({ name: "", category: "", description: "" });
  const [hovered, setHovered] = useState(null);
  const [filterProgram, setFilterProgram] = useState("الكل");
  const [filterStatus, setFilterStatus] = useState("الكل");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);

  const isConfigured = API_URL && API_URL.startsWith("http");

  const loadData = useCallback(async () => {
    if (!isConfigured) { setLoading(false); return; }
    setLoading(true);
    setError("");
    try {
      const data = await apiGet("all");
      if (data.error) throw new Error(data.error);
      setPrograms(data.programs || []);
      setStudents(data.students || []);
    } catch (e) {
      setError("تعذر تحميل البيانات. تأكدي من رابط الباك إند والاتصال بالإنترنت.");
    } finally {
      setLoading(false);
    }
  }, [isConfigured]);

  useEffect(() => { loadData(); }, [loadData]);

  const programById = useMemo(() => {
    const map = {};
    programs.forEach((p) => { map[String(p.id)] = p; });
    return map;
  }, [programs]);

  function programName(programId) {
    return programById[String(programId)]?.name || "بدون برنامج";
  }

  // تجميع البرامج حسب الفئة (category) - لو فاضية تتحط في فئة عامة
  const programsByCategory = useMemo(() => {
    const groups = {};
    programs.forEach((p) => {
      const cat = p.category && p.category.trim() ? p.category : "برامج وأنشطة";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(p);
    });
    return groups;
  }, [programs]);

  async function addStudent() {
    if (!newStudent.name || !newStudent.programId) return;
    setBusy(true);
    try {
      await apiPost({ action: "addStudent", student: {
        ...newStudent,
        totalSessions: Number(newStudent.totalSessions),
        sessionsPerPackage: Number(newStudent.sessionsPerPackage),
        packagePrice: Number(newStudent.packagePrice),
      }});
      await loadData();
      setShowAddStudent(false);
      setNewStudent({ name: "", programId: "", phone: "", totalSessions: 8, sessionsPerPackage: 8, packagePrice: 400, lastPaymentDate: today(), nextPaymentDate: "" });
    } catch (e) {
      setError("حصل خطأ أثناء إضافة الطالبة.");
    } finally { setBusy(false); }
  }

  async function addProgram() {
    if (!newProgram.name) return;
    setBusy(true);
    try {
      await apiPost({ action: "addProgram", program: newProgram });
      await loadData();
      setShowAddProgram(false);
      setNewProgram({ name: "", category: "", description: "" });
    } catch (e) {
      setError("حصل خطأ أثناء إضافة البرنامج.");
    } finally { setBusy(false); }
  }

  async function markAttendance(studentId, sessionDate, status) {
    setBusy(true);
    try {
      await apiPost({ action: "markAttendance", id: studentId, date: sessionDate, status });
      await loadData();
    } catch (e) { setError("حصل خطأ أثناء تسجيل الحضور."); }
    finally { setBusy(false); setShowAddAttendance(null); }
  }

  async function renewPackage(studentId, paymentDate) {
    setBusy(true);
    try {
      await apiPost({ action: "renewPackage", id: studentId, paymentDate });
      await loadData();
    } catch (e) { setError("حصل خطأ أثناء تجديد الباقة."); }
    finally { setBusy(false); setShowRenewPackage(null); }
  }

  const alertStudents = students.filter((s) => paymentStatus(s) === "overdue" || paymentStatus(s) === "urgent" || remainingSessions(s) <= 1);

  const filteredStudents = students.filter((s) => {
    const matchProgram = filterProgram === "الكل" || String(s.programId) === String(filterProgram);
    const status = paymentStatus(s);
    const matchStatus =
      filterStatus === "الكل" ||
      (filterStatus === "متأخر" && status === "overdue") ||
      (filterStatus === "عاجل" && status === "urgent") ||
      (filterStatus === "قريباً" && status === "soon") ||
      (filterStatus === "طبيعي" && status === "ok");
    const matchSearch = s.name.includes(search) || s.phone.includes(search) || programName(s.programId).includes(search);
    return matchProgram && matchStatus && matchSearch;
  });

  // تجميع الطالبات حسب البرنامج لعرضها في تبويب الطلاب
  const studentsByProgram = useMemo(() => {
    const groups = {};
    filteredStudents.forEach((s) => {
      const key = String(s.programId);
      if (!groups[key]) groups[key] = [];
      groups[key].push(s);
    });
    return groups;
  }, [filteredStudents]);

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <div style={styles.logo}>🌿</div>
        <div>
          <div style={styles.headerTitle}>مجتمع مئاب</div>
          <div style={styles.headerSub}>ساحة إيمانية تربوية ترفيهية للمرأة والأبناء</div>
        </div>
        {alertStudents.length > 0 && (
          <div style={{ marginRight: "auto", background: COLORS.danger, color: "#fff", borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>⚠️ {alertStudents.length} تنبيه</div>
        )}
      </div>

      <div style={styles.nav}>
        {[["dashboard", "🏠 الرئيسية"], ["students", "👩‍🎓 الطالبات"], ["programs", "📚 البرامج"], ["attendance", "📋 الحضور اليومي"], ["payments", "💰 المدفوعات"]].map(([key, label]) => (
          <button key={key} style={styles.navBtn(tab === key)} onClick={() => setTab(key)}>{label}</button>
        ))}
      </div>

      <div style={styles.main}>
        {!isConfigured && (
          <div style={{ ...styles.card, borderColor: COLORS.warning, background: "#FFF8EF" }}>
            ⚠️ لسه ما حطيتيش رابط الباك إند. افتحي ملف الكود وحطي رابط الـ Google Apps Script في متغير <code>API_URL</code> فوق.
          </div>
        )}
        {error && (
          <div style={{ ...styles.card, borderColor: COLORS.danger, background: "#FFF0F0", color: COLORS.danger }}>
            {error} <button style={{ ...styles.btn("ghost"), marginRight: 8 }} onClick={loadData}>إعادة المحاولة</button>
          </div>
        )}
        {loading && isConfigured && <div style={{ textAlign: "center", padding: 30, color: COLORS.mutedText }}>جاري تحميل البيانات...</div>}

        {!loading && (
        <>
        {/* ======= DASHBOARD ======= */}
        {tab === "dashboard" && (
          <div>
            <div style={styles.statsRow}>
              <div style={styles.statCard(COLORS.lightPink)}>
                <div style={styles.statNum}>{students.length}</div>
                <div style={styles.statLabel}>إجمالي الطالبات</div>
              </div>
              <div style={styles.statCard("#E8F4FE")}>
                <div style={{ ...styles.statNum, color: "#1565C0" }}>{programs.length}</div>
                <div style={styles.statLabel}>عدد البرامج والكورسات</div>
              </div>
              <div style={styles.statCard("#E5F5EC")}>
                <div style={{ ...styles.statNum, color: COLORS.success }}>{students.filter((s) => paymentStatus(s) === "ok").length}</div>
                <div style={styles.statLabel}>دفع منتظم</div>
              </div>
              <div style={styles.statCard("#FFF3CD")}>
                <div style={{ ...styles.statNum, color: COLORS.warning }}>{students.filter((s) => paymentStatus(s) === "soon" || paymentStatus(s) === "urgent").length}</div>
                <div style={styles.statLabel}>قريب من الدفع</div>
              </div>
              <div style={styles.statCard("#FFE5E5")}>
                <div style={{ ...styles.statNum, color: COLORS.danger }}>{students.filter((s) => paymentStatus(s) === "overdue").length}</div>
                <div style={styles.statLabel}>متأخر في الدفع</div>
              </div>
            </div>

            {/* عدد الطالبات حسب كل برنامج */}
            <div style={styles.card}>
              <div style={styles.cardTitle}>📚 توزيع الطالبات على البرامج</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {programs.map((p) => {
                  const count = students.filter((s) => String(s.programId) === String(p.id)).length;
                  return (
                    <div key={p.id} style={{ background: COLORS.cream, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "8px 14px", fontSize: 12, display: "flex", alignItems: "center", gap: 8 }}>
                      <strong style={{ color: COLORS.darkGreen }}>{p.name}</strong>
                      <span style={styles.badge("blue")}>{count} طالبة</span>
                    </div>
                  );
                })}
                {programs.length === 0 && <span style={{ color: COLORS.mutedText, fontSize: 13 }}>لا توجد برامج بعد — أضيفيها من تبويب "البرامج"</span>}
              </div>
            </div>

            {alertStudents.length > 0 && (
              <div style={styles.card}>
                <div style={styles.cardTitle}>🔔 تنبيهات مهمة اليوم</div>
                {alertStudents.map((s) => {
                  const status = paymentStatus(s);
                  const remaining = remainingSessions(s);
                  const isOverdue = status === "overdue";
                  const isUrgent = status === "urgent";
                  const isLowSessions = remaining <= 1;
                  return (
                    <div key={s.id} style={styles.alertBox(isOverdue ? "red" : isUrgent ? "orange" : "green")}>
                      <div style={{ fontSize: 20, flexShrink: 0 }}>{isOverdue ? "🚨" : isUrgent ? "⚠️" : "📌"}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{s.name} — {programName(s.programId)}</div>
                        <div style={{ fontSize: 12, color: COLORS.mutedText, marginTop: 3 }}>
                          {isOverdue && `❌ تجاوز موعد الدفع بـ ${Math.abs(daysUntil(s.nextPaymentDate))} يوم`}
                          {isUrgent && !isOverdue && `⏳ موعد الدفع بعد ${daysUntil(s.nextPaymentDate)} أيام (${formatDate(s.nextPaymentDate)})`}
                          {isLowSessions && ` • متبقي ${remaining} حصة فقط`}
                          {` • قيمة الباقة: ${s.packagePrice} ج`}
                        </div>
                      </div>
                      <button style={styles.btn("success")} onClick={() => setShowRenewPackage(s.id)} disabled={busy}>تجديد</button>
                    </div>
                  );
                })}
              </div>
            )}

            <div style={styles.card}>
              <div style={styles.cardTitle}>📊 ملخص شامل لكل طالبة</div>
              <div style={styles.summaryGrid}>
                {students.map((s) => {
                  const status = paymentStatus(s);
                  const meta = statusMeta(status);
                  const remaining = remainingSessions(s);
                  const pct = s.totalSessions ? Math.round((s.attendedSessions / s.totalSessions) * 100) : 0;
                  const d = s.nextPaymentDate ? daysUntil(s.nextPaymentDate) : null;
                  return (
                    <div key={s.id} style={styles.summaryCard(meta.accent)}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 14 }}>{s.name}</div>
                          <div style={{ fontSize: 11, color: COLORS.mutedText }}>{programName(s.programId)} • {s.phone}</div>
                        </div>
                        <span style={styles.badge(meta.color)}>{meta.label}</span>
                      </div>
                      <div style={{ margin: "10px 0 6px", background: COLORS.border, borderRadius: 10, height: 7, overflow: "hidden" }}>
                        <div style={{ width: `${pct}%`, background: pct >= 80 ? COLORS.danger : pct >= 60 ? COLORS.warning : COLORS.accentGreen, height: "100%", borderRadius: 10 }} />
                      </div>
                      <div style={{ fontSize: 11, color: COLORS.mutedText, display: "flex", justifyContent: "space-between" }}>
                        <span>حضرت {s.attendedSessions} من {s.totalSessions}</span>
                        <span>متبقي {remaining} حصة</span>
                      </div>
                      <div style={{ fontSize: 11, color: COLORS.mutedText, marginTop: 8, lineHeight: 1.8 }}>
                        💰 آخر دفع: {formatDate(s.lastPaymentDate)}<br />
                        📅 الدفع القادم: {s.nextPaymentDate ? `${formatDate(s.nextPaymentDate)}${d !== null ? ` (${d < 0 ? `متأخر ${Math.abs(d)} يوم` : `بعد ${d} يوم`})` : ""}` : "لم يحدد"}<br />
                        💵 قيمة الباقة: {s.packagePrice} ج
                      </div>
                      <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                        <button style={{ ...styles.btn("primary"), flex: 1, padding: "7px", fontSize: 12 }} onClick={() => { setTab("students"); setShowAddAttendance(s.id); }}>حضور</button>
                        <button style={{ ...styles.btn("success"), flex: 1, padding: "7px", fontSize: 12 }} onClick={() => setShowRenewPackage(s.id)}>تجديد</button>
                      </div>
                      {showRenewPackage === s.id && <RenewModal student={s} onSave={renewPackage} onClose={() => setShowRenewPackage(null)} busy={busy} />}
                    </div>
                  );
                })}
                {students.length === 0 && <div style={{ color: COLORS.mutedText, fontSize: 13 }}>لا يوجد طالبات بعد.</div>}
              </div>
            </div>

            <div style={styles.card}>
              <div style={styles.cardTitle}>📅 مواعيد الدفع القادمة (أقرب 30 يوم)</div>
              <div style={styles.tableWrap}>
                <table style={styles.table}>
                  <thead><tr><th style={styles.th}>الطالبة</th><th style={styles.th}>البرنامج</th><th style={styles.th}>الحصص المتبقية</th><th style={styles.th}>موعد الدفع</th><th style={styles.th}>الحالة</th></tr></thead>
                  <tbody>
                    {[...students].filter((s) => s.nextPaymentDate && daysUntil(s.nextPaymentDate) <= 30).sort((a, b) => new Date(a.nextPaymentDate) - new Date(b.nextPaymentDate)).map((s) => {
                      const d = daysUntil(s.nextPaymentDate);
                      return (
                        <tr key={s.id} style={hovered === s.id ? styles.trHover : {}} onMouseEnter={() => setHovered(s.id)} onMouseLeave={() => setHovered(null)}>
                          <td style={styles.td}><strong>{s.name}</strong></td>
                          <td style={styles.td}>{programName(s.programId)}</td>
                          <td style={styles.td}>{remainingSessions(s)} / {s.totalSessions}</td>
                          <td style={styles.td}>{formatDate(s.nextPaymentDate)}</td>
                          <td style={styles.td}>
                            {d < 0 ? <span style={styles.badge("red")}>متأخر {Math.abs(d)} يوم</span>
                              : d <= 3 ? <span style={styles.badge("orange")}>عاجل — بعد {d} أيام</span>
                              : d <= 7 ? <span style={styles.badge("orange")}>بعد {d} أيام</span>
                              : <span style={styles.badge("green")}>بعد {d} يوم</span>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======= STUDENTS (grouped by program) ======= */}
        {tab === "students" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.darkGreen }}>👩‍🎓 الطالبات حسب البرنامج</div>
              <button style={styles.btn("primary")} onClick={() => setShowAddStudent(true)} disabled={programs.length === 0}>+ إضافة طالبة</button>
            </div>
            {programs.length === 0 && <div style={{ ...styles.card, color: COLORS.mutedText }}>لازم تضيفي برنامج واحد على الأقل من تبويب "البرامج" قبل إضافة طالبات.</div>}

            <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
              <input style={{ ...styles.input, maxWidth: 220 }} placeholder="بحث بالاسم أو الهاتف أو البرنامج..." value={search} onChange={(e) => setSearch(e.target.value)} />
              <select style={{ ...styles.input, maxWidth: 180 }} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                {["الكل", "متأخر", "عاجل", "قريباً", "طبيعي"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            {/* فلتر سريع بشكل chips للبرامج */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              <button style={styles.programChip(filterProgram === "الكل")} onClick={() => setFilterProgram("الكل")}>الكل</button>
              {programs.map((p) => (
                <button key={p.id} style={styles.programChip(String(filterProgram) === String(p.id))} onClick={() => setFilterProgram(p.id)}>{p.name}</button>
              ))}
            </div>

            {showAddStudent && (
              <div style={styles.card}>
                <div style={styles.cardTitle}>➕ إضافة طالبة جديدة</div>
                <div style={styles.formGrid}>
                  <div>
                    <label style={styles.label}>الاسم</label>
                    <input style={styles.input} value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} />
                  </div>
                  <div>
                    <label style={styles.label}>البرنامج</label>
                    <select style={styles.input} value={newStudent.programId} onChange={(e) => setNewStudent({ ...newStudent, programId: e.target.value })}>
                      <option value="">اختاري البرنامج</option>
                      {programs.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={styles.label}>رقم الهاتف</label>
                    <input style={styles.input} value={newStudent.phone} onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })} />
                  </div>
                  {[["totalSessions", "عدد الحصص في الباقة"], ["packagePrice", "سعر الباقة (ج)"]].map(([key, label]) => (
                    <div key={key}>
                      <label style={styles.label}>{label}</label>
                      <input style={styles.input} type="number" value={newStudent[key]} onChange={(e) => setNewStudent({ ...newStudent, [key]: e.target.value, ...(key === "totalSessions" ? { sessionsPerPackage: e.target.value } : {}) })} />
                    </div>
                  ))}
                  <div>
                    <label style={styles.label}>تاريخ آخر دفع</label>
                    <input style={styles.input} type="date" value={newStudent.lastPaymentDate} onChange={(e) => setNewStudent({ ...newStudent, lastPaymentDate: e.target.value })} />
                  </div>
                  <div>
                    <label style={styles.label}>موعد الدفع القادم (اختياري)</label>
                    <input style={styles.input} type="date" value={newStudent.nextPaymentDate} onChange={(e) => setNewStudent({ ...newStudent, nextPaymentDate: e.target.value })} />
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={styles.btn("primary")} onClick={addStudent} disabled={busy}>{busy ? "جاري الحفظ..." : "حفظ"}</button>
                  <button style={styles.btn("ghost")} onClick={() => setShowAddStudent(false)}>إلغاء</button>
                </div>
              </div>
            )}

            {Object.keys(studentsByProgram).length === 0 && students.length > 0 && (
              <div style={{ color: COLORS.mutedText, fontSize: 13 }}>لا توجد نتائج مطابقة للفلاتر الحالية.</div>
            )}

            {programs.filter((p) => filterProgram === "الكل" || String(filterProgram) === String(p.id)).map((p) => {
              const group = studentsByProgram[String(p.id)] || [];
              if (group.length === 0) return null;
              return (
                <div key={p.id}>
                  <div style={styles.programGroupHeader}>📚 {p.name} <span style={{ fontWeight: 400, fontSize: 12, color: COLORS.mutedText }}>({group.length} طالبة)</span></div>
                  {group.map((s) => {
                    const remaining = remainingSessions(s);
                    const status = paymentStatus(s);
                    const pct = s.totalSessions ? Math.round((s.attendedSessions / s.totalSessions) * 100) : 0;
                    return (
                      <div key={s.id} style={styles.card}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 700 }}>{s.name}</div>
                            <div style={{ fontSize: 12, color: COLORS.mutedText, marginTop: 2 }}>{s.phone}</div>
                          </div>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            {status === "overdue" && <span style={styles.badge("red")}>متأخر في الدفع</span>}
                            {status === "urgent" && <span style={styles.badge("orange")}>دفع عاجل</span>}
                            {status === "soon" && <span style={styles.badge("orange")}>دفع قريباً</span>}
                            {status === "ok" && <span style={styles.badge("green")}>منتظم</span>}
                            {remaining === 0 && <span style={styles.badge("red")}>انتهت الحصص</span>}
                            {remaining === 1 && <span style={styles.badge("orange")}>حصة واحدة متبقية</span>}
                          </div>
                        </div>
                        <div style={{ marginTop: 10 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: COLORS.mutedText, marginBottom: 4 }}>
                            <span>الحصص: {s.attendedSessions} / {s.totalSessions}</span>
                            <span>متبقي {remaining} حصة</span>
                          </div>
                          <div style={{ background: COLORS.border, borderRadius: 10, height: 8, overflow: "hidden" }}>
                            <div style={{ width: `${pct}%`, background: pct >= 80 ? COLORS.danger : pct >= 60 ? COLORS.warning : COLORS.accentGreen, height: "100%", borderRadius: 10, transition: "width 0.4s" }} />
                          </div>
                        </div>
                        <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", fontSize: 12, color: COLORS.mutedText, flexWrap: "wrap", gap: 6 }}>
                          <span>💰 آخر دفع: {formatDate(s.lastPaymentDate)}</span>
                          <span>📅 موعد الدفع القادم: {s.nextPaymentDate ? formatDate(s.nextPaymentDate) : "لم يحدد"}</span>
                          <span>💵 سعر الباقة: {s.packagePrice} ج</span>
                        </div>
                        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                          <button style={styles.btn("primary")} onClick={() => setShowAddAttendance(s.id)} disabled={busy}>✅ تسجيل حضور</button>
                          <button style={styles.btn("success")} onClick={() => setShowRenewPackage(s.id)} disabled={busy}>🔄 تجديد الباقة</button>
                        </div>
                        {showAddAttendance === s.id && <AttendanceModal student={s} onSave={markAttendance} onClose={() => setShowAddAttendance(null)} busy={busy} />}
                        {showRenewPackage === s.id && <RenewModal student={s} onSave={renewPackage} onClose={() => setShowRenewPackage(null)} busy={busy} />}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}

        {/* ======= PROGRAMS TAB ======= */}
        {tab === "programs" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.darkGreen }}>📚 إدارة البرامج والكورسات</div>
              <button style={styles.btn("primary")} onClick={() => setShowAddProgram(true)}>+ إضافة برنامج / كورس جديد</button>
            </div>
            <div style={{ ...styles.card, background: `${COLORS.darkGreen}08`, border: `1px dashed ${COLORS.border}`, fontSize: 13, color: COLORS.mutedText }}>
              💡 أي برنامج أو كورس تضيفيه هنا هيظهر فورًا كاختيار عند إضافة طالبة جديدة، من غير أي تعديل في الكود.
            </div>

            {showAddProgram && (
              <div style={styles.card}>
                <div style={styles.cardTitle}>➕ إضافة برنامج جديد</div>
                <div style={styles.formGrid}>
                  <div>
                    <label style={styles.label}>اسم البرنامج / الكورس</label>
                    <input style={styles.input} value={newProgram.name} onChange={(e) => setNewProgram({ ...newProgram, name: e.target.value })} placeholder="مثال: كورس الإتيكيت" />
                  </div>
                  <div>
                    <label style={styles.label}>التصنيف (اختياري)</label>
                    <input style={styles.input} value={newProgram.category} onChange={(e) => setNewProgram({ ...newProgram, category: e.target.value })} placeholder="مثال: كورسات وأنشطة" />
                  </div>
                  <div>
                    <label style={styles.label}>وصف مختصر (اختياري)</label>
                    <input style={styles.input} value={newProgram.description} onChange={(e) => setNewProgram({ ...newProgram, description: e.target.value })} />
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={styles.btn("primary")} onClick={addProgram} disabled={busy || !newProgram.name}>{busy ? "جاري الحفظ..." : "حفظ"}</button>
                  <button style={styles.btn("ghost")} onClick={() => setShowAddProgram(false)}>إلغاء</button>
                </div>
              </div>
            )}

            {Object.entries(programsByCategory).map(([category, list]) => (
              <div key={category}>
                <div style={styles.programGroupHeader}>{category}</div>
                <div style={styles.summaryGrid}>
                  {list.map((p) => {
                    const count = students.filter((s) => String(s.programId) === String(p.id)).length;
                    return (
                      <div key={p.id} style={styles.summaryCard(COLORS.accentGreen)}>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</div>
                        {p.description && <div style={{ fontSize: 12, color: COLORS.mutedText, marginTop: 4 }}>{p.description}</div>}
                        <div style={{ marginTop: 8 }}><span style={styles.badge("blue")}>{count} طالبة مسجلة</span></div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            {programs.length === 0 && <div style={{ color: COLORS.mutedText, fontSize: 13 }}>لا توجد برامج بعد، ابدئي بإضافة أول برنامج.</div>}
          </div>
        )}

        {/* ======= ATTENDANCE TAB ======= */}
        {tab === "attendance" && (
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.darkGreen, marginBottom: 14 }}>📋 الحضور اليومي — {formatDate(today())}</div>
            {programs.map((p) => {
              const group = students.filter((s) => String(s.programId) === String(p.id));
              if (group.length === 0) return null;
              return (
                <div key={p.id}>
                  <div style={styles.programGroupHeader}>📚 {p.name}</div>
                  {group.map((s) => (
                    <div key={s.id} style={{ ...styles.card, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{s.name}</div>
                        <div style={{ fontSize: 12, color: COLORS.mutedText }}>متبقي {remainingSessions(s)} حصة</div>
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button style={styles.btn("success")} onClick={() => markAttendance(s.id, today(), "حضر")} disabled={busy}>✅ حضر</button>
                        <button style={styles.btn("danger")} onClick={() => markAttendance(s.id, today(), "غاب")} disabled={busy}>❌ غاب</button>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
            <div style={{ ...styles.card, background: `${COLORS.darkGreen}08`, border: `1px dashed ${COLORS.border}`, textAlign: "center", color: COLORS.mutedText, fontSize: 13 }}>
              💡 كل ضغطة على "حضر" تحدث عداد الحصص تلقائياً وتنبهك عند الاقتراب من موعد الدفع
            </div>
          </div>
        )}

        {/* ======= PAYMENTS TAB ======= */}
        {tab === "payments" && (
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.darkGreen, marginBottom: 14 }}>💰 سجل المدفوعات والمتابعة</div>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead><tr><th style={styles.th}>الطالبة</th><th style={styles.th}>البرنامج</th><th style={styles.th}>الباقة</th><th style={styles.th}>حصص حضرت</th><th style={styles.th}>متبقي</th><th style={styles.th}>آخر دفع</th><th style={styles.th}>موعد الدفع القادم</th><th style={styles.th}>الحالة</th><th style={styles.th}>إجراء</th></tr></thead>
                <tbody>
                  {[...students].sort((a, b) => {
                    const order = { overdue: 0, urgent: 1, soon: 2, ok: 3, none: 4 };
                    return order[paymentStatus(a)] - order[paymentStatus(b)];
                  }).map((s) => {
                    const status = paymentStatus(s);
                    const d = s.nextPaymentDate ? daysUntil(s.nextPaymentDate) : null;
                    return (
                      <tr key={s.id} style={hovered === s.id ? styles.trHover : {}} onMouseEnter={() => setHovered(s.id)} onMouseLeave={() => setHovered(null)}>
                        <td style={styles.td}><strong>{s.name}</strong></td>
                        <td style={styles.td}>{programName(s.programId)}</td>
                        <td style={styles.td}>{s.packagePrice} ج</td>
                        <td style={styles.td}>{s.attendedSessions} / {s.totalSessions}</td>
                        <td style={styles.td}>{remainingSessions(s)}</td>
                        <td style={styles.td}>{formatDate(s.lastPaymentDate)}</td>
                        <td style={styles.td}>{s.nextPaymentDate ? formatDate(s.nextPaymentDate) : "—"}</td>
                        <td style={styles.td}>
                          {status === "overdue" ? <span style={styles.badge("red")}>متأخر {d !== null ? Math.abs(d) : ""} يوم</span>
                            : status === "urgent" ? <span style={styles.badge("orange")}>عاجل — {d} أيام</span>
                            : status === "soon" ? <span style={styles.badge("orange")}>بعد {d} يوم</span>
                            : status === "ok" ? <span style={styles.badge("green")}>منتظم</span>
                            : <span style={styles.badge("blue")}>لم يحدد</span>}
                        </td>
                        <td style={styles.td}><button style={{ ...styles.btn("success"), padding: "6px 10px", fontSize: 12 }} onClick={() => setShowRenewPackage(s.id)} disabled={busy}>تجديد</button></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {students.map((s) => showRenewPackage === s.id && (
              <RenewModal key={s.id} student={s} onSave={renewPackage} onClose={() => setShowRenewPackage(null)} busy={busy} />
            ))}
          </div>
        )}
        </>
        )}
      </div>
    </div>
  );
}

function AttendanceModal({ student, onSave, onClose, busy }) {
  const [date, setDate] = useState(today());
  const [status, setStatus] = useState("حضر");
  return (
    <div style={{ marginTop: 12, background: "#F0FFF5", borderRadius: 10, padding: 14, border: "1.5px solid #A5D6A7" }}>
      <div style={{ fontWeight: 700, marginBottom: 10, color: "#1B5E20" }}>✅ تسجيل حضور — {student.name}</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-end" }}>
        <div>
          <label style={styles.label}>تاريخ الحصة</label>
          <input style={{ ...styles.input, maxWidth: 160 }} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label style={styles.label}>الحالة</label>
          <select style={{ ...styles.input, maxWidth: 120 }} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>حضر</option><option>غاب</option>
          </select>
        </div>
        <button style={styles.btn("success")} onClick={() => onSave(student.id, date, status)} disabled={busy}>تأكيد</button>
        <button style={styles.btn("ghost")} onClick={onClose}>إلغاء</button>
      </div>
    </div>
  );
}

function RenewModal({ student, onSave, onClose, busy }) {
  const [payDate, setPayDate] = useState(today());
  return (
    <div style={{ marginTop: 12, background: "#EFF8FF", borderRadius: 10, padding: 14, border: "1.5px solid #90CAF9" }}>
      <div style={{ fontWeight: 700, marginBottom: 10, color: "#0D47A1" }}>🔄 تجديد باقة — {student.name}</div>
      <div style={{ fontSize: 13, color: "#555", marginBottom: 10 }}>سيتم إعادة ضبط الحصص إلى {student.sessionsPerPackage} حصة • قيمة الباقة: {student.packagePrice} ج</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-end" }}>
        <div>
          <label style={styles.label}>تاريخ الدفع</label>
          <input style={{ ...styles.input, maxWidth: 160 }} type="date" value={payDate} onChange={(e) => setPayDate(e.target.value)} />
        </div>
        <button style={styles.btn("primary")} onClick={() => onSave(student.id, payDate)} disabled={busy}>تأكيد التجديد</button>
        <button style={styles.btn("ghost")} onClick={onClose}>إلغاء</button>
      </div>
    </div>
  );
}
