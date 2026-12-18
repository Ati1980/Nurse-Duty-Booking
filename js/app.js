/**
 * =========================================================================
 * 🌐 SYSTEM CONFIGURATION & SUPABASE ENDPOINTS
 * =========================================================================
 */
const SUPABASE_URL = "https://yupjmwhebbxqswyaycwu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_O7kZ4A5COtuL2HkwIjfngA_450o_dk2";

// สร้าง Client สำหรับเชื่อมต่อ Supabase อย่างปลอดภัย
window.supabaseClient = window.supabaseClient || (window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null);
var supabase = window.supabaseClient;

// 1. Data Definitions
const ADMIN_CREDENTIALS = {
  username: "Admin",
  password: "2910"
};

function getAdminPassword() {
  try {
    return localStorage.getItem('nurse_admin_password') || ADMIN_CREDENTIALS.password;
  } catch (e) {
    return ADMIN_CREDENTIALS.password;
  }
}

function setAdminPassword(newPassword) {
  try {
    localStorage.setItem('nurse_admin_password', newPassword);
  } catch (e) {
    console.error('Failed to save admin password:', e);
  }
}

const DEFAULT_NURSES = [
  { id: "6100001", num: 1, name: "น.ส.ภิญญดา คำผาเชื้อ", pin: "1919", order: 1, color: "#c026d3", textColor: "#ffffff", bgSoft: "#fae8ff", border: "#f0abfc" },
  { id: "6100002", num: 2, name: "น.ส.จำปา สิมมา", pin: "1030", order: 2, color: "#dc2626", textColor: "#ffffff", bgSoft: "#fee2e2", border: "#fca5a5" },
  { id: "6100005", num: 3, name: "น.ส.ระวิวรรณ รัตนปัญญา", pin: "1742", order: 3, color: "#0284c7", textColor: "#ffffff", bgSoft: "#e0f2fe", border: "#7dd3fc" },
  { id: "6100013", num: 4, name: "น.ส.หิรัญญา แสนสุข", pin: "3241", order: 4, color: "#f43f5e", textColor: "#ffffff", bgSoft: "#fff1f2", border: "#fecdd3" },
  { id: "6100015", num: 5, name: "น.ส.วชิราพรรณ อานพินิจ", pin: "4955", order: 5, color: "#ea580c", textColor: "#ffffff", bgSoft: "#ffedd5", border: "#fdba74" },
  { id: "6100021", num: 6, name: "น.ส.ประทุมวัน ชัยยันต์", pin: "1979", order: 6, color: "#2563eb", textColor: "#ffffff", bgSoft: "#dbeafe", border: "#93c5fd" },
  { id: "6100057", num: 7, name: "น.ส.วิชชุดา ศรีหลง", pin: "7824", order: 7, color: "#eab308", textColor: "#713f12", bgSoft: "#fef9c3", border: "#fde047" },
  { id: "6100063", num: 8, name: "น.ส.อังสุมาลี เพียอามาตย์", pin: "1119", order: 8, color: "#1e3a8a", textColor: "#ffffff", bgSoft: "#e0e7ff", border: "#a5b4fc" },
  { id: "6100067", num: 9, name: "น.ส.สุชาวดี คำอู", pin: "9689", order: 9, color: "#06b6d4", textColor: "#ffffff", bgSoft: "rgba(6, 182, 212, 0.15)", border: "rgba(6, 182, 212, 0.35)" },
  { id: "6100068", num: 10, name: "น.ส.ภัทราภรณ์ หล้าหนองเรือ", pin: "1234", order: 10, color: "#f97316", textColor: "#ffffff", bgSoft: "rgba(249, 115, 22, 0.15)", border: "rgba(249, 115, 22, 0.35)" },
  { id: "6100070", num: 11, name: "น.ส.ปวีณ์ริศา อินทรพิมพ์", pin: "1997", order: 11, color: "#d97706", textColor: "#ffffff", bgSoft: "rgba(217, 119, 6, 0.15)", border: "rgba(217, 119, 6, 0.35)" },
  { id: "6100076", num: 12, name: "น.ส.วิไลจิตร กุลทวง", pin: "0302", order: 12, color: "#15803d", textColor: "#ffffff", bgSoft: "rgba(21, 128, 61, 0.15)", border: "rgba(21, 128, 61, 0.35)" },
  { id: "6100075", num: 13, name: "น.ส.สิริณญา วิเศษวุธ", pin: "0410", order: 13, color: "#84cc16", textColor: "#1f2937", bgSoft: "rgba(132, 204, 22, 0.15)", border: "rgba(132, 204, 22, 0.35)" },
  { id: "6100077", num: 14, name: "น.ส.สิริกาญจน์ ภัทรศิริพันธ์", pin: "0000", order: 14, color: "#EC4899", textColor: "#ffffff", bgSoft: "rgba(236, 72, 153, 0.15)", border: "rgba(236, 72, 153, 0.35)" },
  { id: "6100078", num: 15, name: "น.ส.อักษรทิพย์ ชัยบุตร", pin: "0000", order: 15, color: "#0D9488", textColor: "#ffffff", bgSoft: "rgba(13, 148, 136, 0.15)", border: "rgba(13, 148, 136, 0.35)" },
  { id: "6100079", num: 16, name: "น.ส.พิชณ์สินี ศักดิ์เสือ", pin: "0000", order: 16, color: "#4F46E5", textColor: "#ffffff", bgSoft: "rgba(79, 70, 229, 0.15)", border: "rgba(79, 70, 229, 0.35)" },
  { id: "6100080", num: 17, name: "นายกันตภณ พันธ์ภักดี", pin: "0000", order: 17, color: "#10B981", textColor: "#ffffff", bgSoft: "rgba(16, 185, 129, 0.15)", border: "rgba(16, 185, 129, 0.35)" }
];
const LEGACY_REMOVED_NURSE_IDS = new Set(["6100074"]);

let NURSES = [];

function getContrastColor(hex) {
  if (!hex) return '#ffffff';
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16) || 0;
  const g = parseInt(c.substring(2, 4), 16) || 0;
  const b = parseInt(c.substring(4, 6), 16) || 0;
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return (yiq >= 150) ? '#1f2937' : '#ffffff';
}

function hexToRgba(hex, alpha) {
  if (!hex) return `rgba(37, 99, 235, ${alpha})`;
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16) || 0;
  const g = parseInt(c.substring(2, 4), 16) || 0;
  const b = parseInt(c.substring(4, 6), 16) || 0;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const FEMALE_NURSE_AVATAR_URL = '/assets/aistudio/nurse_avatar.png';
const MALE_NURSE_AVATAR_URL = '/src/assets/images/male_nurse_avatar_1797511123116.jpg';

function getNurseAvatarUrl(nurseOrName) {
  const rawName = (typeof nurseOrName === 'string'
    ? nurseOrName
    : (nurseOrName && nurseOrName.name ? nurseOrName.name : '')
  ).trim();
  if (/^(?:นางสาว|น\.ส\.?)/.test(rawName)) {
    return FEMALE_NURSE_AVATAR_URL;
  }
  if (/^นาย/.test(rawName)) {
    return MALE_NURSE_AVATAR_URL;
  }
  return FEMALE_NURSE_AVATAR_URL;
}

function renderNurseProfileAvatar(nurse, sizeClass = 'w-9 h-9', showNumBadge = true) {
  const color = (nurse && nurse.color) ? nurse.color : '#2563eb';
  const textColor = (nurse && nurse.textColor) ? nurse.textColor : '#ffffff';
  const num = (nurse && nurse.num !== undefined) ? nurse.num : '';
  const name = (nurse && nurse.name) ? nurse.name : 'พยาบาล';
  const avatarUrl = getNurseAvatarUrl(nurse);
  return `
    <span class="relative inline-flex items-center justify-center ${sizeClass} rounded-full shrink-0 transition-transform"
      style="background-color: ${color}; border: 2px solid #ffffff; box-shadow: 0 0 0 2px ${color}, 0 3px 8px ${hexToRgba(color, 0.35)};"
      title="${name}${num ? ` (หมายเลข ${num})` : ''}">
      <img src="${avatarUrl}" alt="${name}" referrerpolicy="no-referrer" class="w-full h-full object-cover rounded-full" />
      ${showNumBadge && num !== '' ? `<span class="absolute -bottom-1 -right-1 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-black flex items-center justify-center border border-white shadow-xs" style="background-color: ${color}; color: ${textColor};">${num}</span>` : ''}
    </span>
  `;
}

let lastKnownNursesHash = "";
let isFetchingNurses = false;

function mapCloudNurseRow(row) {
  const color = (row && row.color) ? String(row.color).trim() : '#2563eb';
  return {
    id: String(row.id),
    num: Number(row.num),
    name: String(row.name || '').trim(),
    pin: String(row.pin || ''),
    color,
    textColor: (row && row.text_color) ? row.text_color : getContrastColor(color),
    bgSoft: (row && row.bg_soft) ? row.bg_soft : hexToRgba(color, 0.15),
    border: (row && row.border) ? row.border : hexToRgba(color, 0.35)
  };
}

function mapNurseToCloudRow(n) {
  const color = (n && n.color) ? String(n.color).trim() : '#2563eb';
  return {
    id: String(n.id),
    num: Number(n.num),
    name: String(n.name || '').trim(),
    pin: String(n.pin || ''),
    color,
    text_color: (n && n.textColor) ? n.textColor : getContrastColor(color),
    bg_soft: (n && n.bgSoft) ? n.bgSoft : hexToRgba(color, 0.15),
    border: (n && n.border) ? n.border : hexToRgba(color, 0.35)
  };
}

function loadNurses() {
  const saved = localStorage.getItem('nurse_master_list');
  const alreadyMigrated = localStorage.getItem('nurse_cloud_migrated_v1') === '1';
  if (saved) {
    try {
      NURSES = JSON.parse(saved);
      if (!alreadyMigrated && NURSES.length >= 2) {
        if (NURSES[0].color === '#e11d48') {
          NURSES[0].color = '#c026d3';
          NURSES[0].bgSoft = '#fae8ff';
          NURSES[0].border = '#f0abfc';
          NURSES[0].textColor = '#ffffff';
        }
        if (NURSES[1].color !== '#dc2626') {
          NURSES[1].color = '#dc2626';
          NURSES[1].bgSoft = '#fee2e2';
          NURSES[1].border = '#fca5a5';
          NURSES[1].textColor = '#ffffff';
        }
      }
    } catch (e) {
      NURSES = JSON.parse(JSON.stringify(DEFAULT_NURSES));
    }
  } else {
    NURSES = JSON.parse(JSON.stringify(DEFAULT_NURSES));
    saveNurses();
  }
}

function saveNurses() {
  localStorage.setItem('nurse_master_list', JSON.stringify(NURSES));
}

loadNurses();

window.fetchNursesFromCloud = async function (forceRender = false) {
  if (!supabase || isFetchingNurses) return false;
  isFetchingNurses = true;
  try {
    const { data, error } = await supabase
      .from('nurses')
      .select('id, num, name, pin, color, text_color, bg_soft, border')
      .order('num', { ascending: true });

    if (error) {
      console.warn('Fetch nurses warning:', error);
      return false;
    }
    if (!Array.isArray(data) || data.length === 0) {
      return false;
    }

    let cloudNurses = data.map(mapCloudNurseRow);

    if (localStorage.getItem('nurse_cloud_migrated_v1') !== '1') {
      const cloudMap = new Map(cloudNurses.map(n => [String(n.id), n]));
      const defaultMap = new Map(DEFAULT_NURSES.map(d => [String(d.id), d]));
      const toMigrate = [];

      NURSES.forEach(localNurse => {
        const lid = String(localNurse.id);
        const cloudMatch = cloudMap.get(lid);
        const defaultMatch = defaultMap.get(lid);

        if (!cloudMatch && !defaultMatch && !LEGACY_REMOVED_NURSE_IDS.has(lid)) {
          toMigrate.push(localNurse);
        } else if (cloudMatch && defaultMatch) {
          const localEdited = (
            localNurse.name !== defaultMatch.name ||
            localNurse.pin !== defaultMatch.pin ||
            localNurse.color !== defaultMatch.color ||
            Number(localNurse.num) !== Number(defaultMatch.num)
          );
          const cloudUntouched = (
            cloudMatch.name === defaultMatch.name &&
            cloudMatch.pin === defaultMatch.pin &&
            cloudMatch.color === defaultMatch.color &&
            Number(cloudMatch.num) === Number(defaultMatch.num)
          );
          if (localEdited && cloudUntouched) {
            toMigrate.push(localNurse);
          }
        }
      });

      if (toMigrate.length > 0) {
        const { error: migrateErr } = await supabase
          .from('nurses')
          .upsert(toMigrate.map(mapNurseToCloudRow), { onConflict: 'id' });

        if (!migrateErr) {
          toMigrate.forEach(n => cloudMap.set(String(n.id), mapCloudNurseRow(mapNurseToCloudRow(n))));
          cloudNurses = Array.from(cloudMap.values());
          window.showToast?.(`✅ ซิงค์รายชื่อพยาบาลขึ้นระบบกลางแล้ว (${toMigrate.length} ท่าน)`);
        } else {
          console.warn('Nurse cloud migration warning:', migrateErr);
        }
      }
      localStorage.setItem('nurse_cloud_migrated_v1', '1');
    }

    cloudNurses.sort((a, b) => (a.num || 0) - (b.num || 0));
    const nextHash = JSON.stringify(cloudNurses);

    if (nextHash !== lastKnownNursesHash) {
      lastKnownNursesHash = nextHash;
      NURSES = cloudNurses;
      saveNurses();

      if (currentUser && currentUser.role === 'nurse') {
        const me = NURSES.find(n => n.id === currentUser.nurseId);
        if (me && me.name !== currentUser.name) {
          currentUser.name = me.name;
          localStorage.setItem('nurse_current_user', JSON.stringify(currentUser));
          if (typeof updateAuthUI === 'function') updateAuthUI();
        }
      }

      if (typeof renderNurseDropdownList === 'function') renderNurseDropdownList();
      if (typeof renderBookingNurseDropdownList === 'function') renderBookingNurseDropdownList();

      const manageModal = document.getElementById('nurseManageModal');
      if (manageModal && !manageModal.classList.contains('hidden')) {
        renderNurseManageList();
        renderNurseColorPalette();
      }

      if (forceRender || document.readyState !== 'loading') {
        if (typeof dirtyPublicCalViews !== 'undefined') {
          dirtyPublicCalViews.grid = true;
          dirtyPublicCalViews.daily = true;
        }
        if (activeView === 'dashboard' && typeof renderPublicDashboard === 'function') renderPublicDashboard();
        else if (activeView === 'personal' && typeof renderNurseCalendar === 'function') renderNurseCalendar();
        else if (activeView === 'admin' && typeof renderAdminView === 'function') renderAdminView();
        else if (activeView === 'excel' && typeof renderExcelView === 'function') renderExcelView('userExcelViewContent');
      }
    } else if (forceRender) {
      if (typeof renderNurseDropdownList === 'function') renderNurseDropdownList();
      if (typeof renderBookingNurseDropdownList === 'function') renderBookingNurseDropdownList();
    }
    return true;
  } catch (e) {
    console.warn('Fetch nurses error from Supabase:', e);
    return false;
  } finally {
    isFetchingNurses = false;
  }
};

const SHIFTS = {
  M: { id: 'M', code: 'ช', name: 'เวรเช้า', time: '08:30 - 16:30 น.', hours: 8, badge: 'shift-m', icon: '☀️' },
  A: { id: 'A', code: 'บ', name: 'เวรบ่าย', time: '16:30 - 00:30 น.', hours: 8, badge: 'shift-a', icon: '⛅' },
  N: { id: 'N', code: 'ด', name: 'เวรดึก', time: '00:30 - 08:30 น.', hours: 8, badge: 'shift-n', icon: '🌙' }
};

const THAI_MONTHS = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
  "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
];

const CALENDAR_HEADERS = [
  { th: "อาทิตย์", short: "อา.", en: "Sun", isWeekend: true, headerClass: "bg-gradient-to-br from-rose-100/95 via-pink-50/90 to-white/90 dark:from-rose-950/75 dark:to-slate-900/80 text-rose-700 dark:text-rose-300 border-rose-200/90 dark:border-rose-800/60" },
  { th: "จันทร์", short: "จ.", en: "Mon", isWeekend: false, headerClass: "bg-gradient-to-br from-white/95 via-sky-50/90 to-blue-50/85 dark:from-slate-800/90 dark:to-slate-900/85 text-slate-800 dark:text-sky-100 border-white/90 dark:border-slate-700/70" },
  { th: "อังคาร", short: "อ.", en: "Tue", isWeekend: false, headerClass: "bg-gradient-to-br from-white/95 via-sky-50/90 to-blue-50/85 dark:from-slate-800/90 dark:to-slate-900/85 text-slate-800 dark:text-sky-100 border-white/90 dark:border-slate-700/70" },
  { th: "พุธ", short: "พ.", en: "Wed", isWeekend: false, headerClass: "bg-gradient-to-br from-white/95 via-sky-50/90 to-blue-50/85 dark:from-slate-800/90 dark:to-slate-900/85 text-slate-800 dark:text-sky-100 border-white/90 dark:border-slate-700/70" },
  { th: "พฤหัสบดี", short: "พฤ.", en: "Thu", isWeekend: false, headerClass: "bg-gradient-to-br from-white/95 via-sky-50/90 to-blue-50/85 dark:from-slate-800/90 dark:to-slate-900/85 text-slate-800 dark:text-sky-100 border-white/90 dark:border-slate-700/70" },
  { th: "ศุกร์", short: "ศ.", en: "Fri", isWeekend: false, headerClass: "bg-gradient-to-br from-white/95 via-sky-50/90 to-blue-50/85 dark:from-slate-800/90 dark:to-slate-900/85 text-slate-800 dark:text-sky-100 border-white/90 dark:border-slate-700/70" },
  { th: "เสาร์", short: "ส.", en: "Sat", isWeekend: true, headerClass: "bg-gradient-to-br from-purple-100/95 via-fuchsia-50/90 to-white/90 dark:from-purple-950/75 dark:to-slate-900/80 text-purple-800 dark:text-purple-300 border-purple-200/90 dark:border-purple-800/60" }
];

// ================= วันหยุดราชการ / นักขัตฤกษ์ไทย (ค.ศ. 2026 - 2032) =================
const THAI_FIXED_HOLIDAYS = [
  { month: 1, day: 1, name: "วันขึ้นปีใหม่", shortName: "ปีใหม่" },
  { month: 4, day: 6, name: "วันจักรี", shortName: "วันจักรี" },
  { month: 4, day: 13, name: "วันสงกรานต์", shortName: "สงกรานต์" },
  { month: 4, day: 14, name: "วันสงกรานต์", shortName: "สงกรานต์" },
  { month: 4, day: 15, name: "วันสงกรานต์", shortName: "สงกรานต์" },
  { month: 5, day: 1, name: "วันแรงงานแห่งชาติ", shortName: "แรงงาน" },
  { month: 5, day: 4, name: "วันฉัตรมงคล", shortName: "ฉัตรมงคล" },
  { month: 6, day: 3, name: "วันเฉลิมพระชนมพรรษาพระราชินี", shortName: "วันเฉลิมฯ ราชินี" },
  { month: 7, day: 28, name: "วันเฉลิมพระชนมพรรษา ร.10", shortName: "วันเฉลิมฯ ร.10" },
  { month: 8, day: 12, name: "วันแม่แห่งชาติ", shortName: "วันแม่" },
  { month: 10, day: 13, name: "วันนวมินทรมหาราช", shortName: "นวมินทรฯ" },
  { month: 10, day: 23, name: "วันปิยมหาราช", shortName: "ปิยมหาราช" },
  { month: 12, day: 5, name: "วันพ่อแห่งชาติ", shortName: "วันพ่อ" },
  { month: 12, day: 10, name: "วันรัฐธรรมนูญ", shortName: "รัฐธรรมนูญ" },
  { month: 12, day: 31, name: "วันสิ้นปี", shortName: "สิ้นปี" }
];

const THAI_LUNAR_HOLIDAYS_BY_YEAR = {
  2026: [
    { month: 3, day: 3, name: "วันมาฆบูชา", shortName: "มาฆบูชา", hasSub: true },
    { month: 5, day: 31, name: "วันวิสาขบูชา", shortName: "วิสาขบูชา", hasSub: true },
    { month: 7, day: 29, name: "วันอาสาฬหบูชา", shortName: "อาสาฬหบูชา", hasSub: true },
    { month: 7, day: 30, name: "วันเข้าพรรษา", shortName: "เข้าพรรษา", hasSub: false }
  ],
  2027: [
    { month: 2, day: 21, name: "วันมาฆบูชา", shortName: "มาฆบูชา", hasSub: true },
    { month: 5, day: 20, name: "วันวิสาขบูชา", shortName: "วิสาขบูชา", hasSub: true },
    { month: 7, day: 18, name: "วันอาสาฬหบูชา", shortName: "อาสาฬหบูชา", hasSub: true },
    { month: 7, day: 19, name: "วันเข้าพรรษา", shortName: "เข้าพรรษา", hasSub: false }
  ],
  2028: [
    { month: 2, day: 10, name: "วันมาฆบูชา", shortName: "มาฆบูชา", hasSub: true },
    { month: 5, day: 6, name: "วันวิสาขบูชา", shortName: "วิสาขบูชา", hasSub: true },
    { month: 7, day: 6, name: "วันอาสาฬหบูชา", shortName: "อาสาฬหบูชา", hasSub: true },
    { month: 7, day: 7, name: "วันเข้าพรรษา", shortName: "เข้าพรรษา", hasSub: false }
  ],
  2029: [
    { month: 2, day: 27, name: "วันมาฆบูชา", shortName: "มาฆบูชา", hasSub: true },
    { month: 5, day: 27, name: "วันวิสาขบูชา", shortName: "วิสาขบูชา", hasSub: true },
    { month: 7, day: 25, name: "วันอาสาฬหบูชา", shortName: "อาสาฬหบูชา", hasSub: true },
    { month: 7, day: 26, name: "วันเข้าพรรษา", shortName: "เข้าพรรษา", hasSub: false }
  ],
  2030: [
    { month: 2, day: 17, name: "วันมาฆบูชา", shortName: "มาฆบูชา", hasSub: true },
    { month: 5, day: 16, name: "วันวิสาขบูชา", shortName: "วิสาขบูชา", hasSub: true },
    { month: 7, day: 15, name: "วันอาสาฬหบูชา", shortName: "อาสาฬหบูชา", hasSub: true },
    { month: 7, day: 16, name: "วันเข้าพรรษา", shortName: "เข้าพรรษา", hasSub: false }
  ],
  2031: [
    { month: 3, day: 7, name: "วันมาฆบูชา", shortName: "มาฆบูชา", hasSub: true },
    { month: 6, day: 4, name: "วันวิสาขบูชา", shortName: "วิสาขบูชา", hasSub: true },
    { month: 8, day: 2, name: "วันอาสาฬหบูชา", shortName: "อาสาฬหบูชา", hasSub: true },
    { month: 8, day: 3, name: "วันเข้าพรรษา", shortName: "เข้าพรรษา", hasSub: false }
  ],
  2032: [
    { month: 2, day: 25, name: "วันมาฆบูชา", shortName: "มาฆบูชา", hasSub: true },
    { month: 5, day: 23, name: "วันวิสาขบูชา", shortName: "วิสาขบูชา", hasSub: true },
    { month: 7, day: 22, name: "วันอาสาฬหบูชา", shortName: "อาสาฬหบูชา", hasSub: true },
    { month: 7, day: 23, name: "วันเข้าพรรษา", shortName: "เข้าพรรษา", hasSub: false }
  ]
};

const _thaiHolidayYearCache = {};

function getThaiHolidaysMapForYear(year) {
  if (_thaiHolidayYearCache[year]) return _thaiHolidayYearCache[year];
  const map = {};
  const pad2 = n => String(n).padStart(2, '0');
  const toKey = (y, m, d) => `${y}-${pad2(m)}-${pad2(d)}`;

  const baseList = [];
  THAI_FIXED_HOLIDAYS.forEach(h => {
    baseList.push({ y: year, m: h.month, d: h.day, name: h.name, shortName: h.shortName, hasSub: true });
  });
  (THAI_LUNAR_HOLIDAYS_BY_YEAR[year] || []).forEach(h => {
    baseList.push({ y: year, m: h.month, d: h.day, name: h.name, shortName: h.shortName, hasSub: h.hasSub !== false });
  });

  // Also carry over substitute for Dec 31 of previous year if Dec 31 fell on Sat/Sun
  const prevDec31 = new Date(year - 1, 11, 31);
  if (prevDec31.getDay() === 0 || prevDec31.getDay() === 6) {
    baseList.push({ y: year - 1, m: 12, d: 31, name: "วันสิ้นปี", shortName: "สิ้นปี", hasSub: true, carryOnly: true });
  }

  // First pass: register all base holidays belonging to `year`
  baseList.forEach(item => {
    if (item.carryOnly) return;
    const key = toKey(item.y, item.m, item.d);
    if (!map[key]) {
      map[key] = { name: item.name, shortName: item.shortName, isSubstitute: false, hasSub: item.hasSub };
    } else {
      map[key].name = `${map[key].name} / ${item.name}`;
      map[key].hasSub = map[key].hasSub || item.hasSub;
    }
  });

  // Second pass: generate substitute holidays (ชดเชย) for Sat/Sun holidays
  baseList.forEach(item => {
    if (!item.hasSub) return;
    const dt = new Date(item.y, item.m - 1, item.d);
    const dow = dt.getDay();
    if (dow === 0 || dow === 6) {
      const nextDt = new Date(dt);
      let guard = 0;
      while (guard < 10) {
        nextDt.setDate(nextDt.getDate() + 1);
        const ny = nextDt.getFullYear();
        const nm = nextDt.getMonth() + 1;
        const nd = nextDt.getDate();
        const ndow = nextDt.getDay();
        const nkey = toKey(ny, nm, nd);
        const existing = map[nkey];
        const isPublicDayOff = existing && existing.hasSub !== false;
        if (ndow !== 0 && ndow !== 6 && !isPublicDayOff) {
          if (ny === year) {
            const subFull = `ชดเชย${item.name}`;
            const subShort = `ชดเชย ${item.shortName}`;
            if (existing) {
              map[nkey] = {
                name: `${subFull} / ${existing.name}`,
                shortName: subShort,
                isSubstitute: true,
                hasSub: true
              };
            } else {
              map[nkey] = {
                name: subFull,
                shortName: subShort,
                isSubstitute: true,
                hasSub: true
              };
            }
          }
          break;
        }
        guard++;
      }
    }
  });

  _thaiHolidayYearCache[year] = map;
  return map;
}

function getThaiHoliday(year, monthZeroIndexed, day) {
  const map = getThaiHolidaysMapForYear(year);
  const key = `${year}-${String(monthZeroIndexed + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return map[key] || null;
}

const now = new Date();
const advanceDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
let defaultMonth = advanceDate.getMonth();
let defaultYear = advanceDate.getFullYear();
if (defaultYear < 2026) defaultYear = 2026;
if (defaultYear > 2032) defaultYear = 2032;

function getDefaultShiftModeForMonth(targetMonth) {
  if (targetMonth === 11 || targetMonth === 0 || targetMonth === 1 || targetMonth === 2) {
    return 3;
  }
  return 2;
}

let currentUser = null;
let currentYear = defaultYear;
let currentMonth = defaultMonth;
let activeView = 'dashboard';
let adminActiveSubView = 'matrix';
let dashboardShiftFilter = 'ALL';
let searchQuery = '';

let shiftMode = getDefaultShiftModeForMonth(currentMonth);
let hasAdminUnsavedChanges = false;

let monthState = {
  round: 1,
  round1: {},
  round2: {},
  roster: {},
  isConfirmed: false
};

let activeEditNurseId = null;
let activeEditDay = null;
let pendingShiftSelection = null;
let pendingPostLoginAction = null;
let activeModalShiftContext = null;

let calendarViewMode = 'grid';
try {
  const savedCalView = localStorage.getItem('nurse_cal_view_mode');
  if (savedCalView) calendarViewMode = savedCalView;
} catch (e) { }

let aiEngine = null;
let dutyChartInstance = null;
let syncedNurseShiftsSnapshot = null;
let currentSummaryTab = 'ALL';
let lastKnownRosterHash = "";

function initTheme() {
  try {
    const saved = localStorage.getItem('nurse_roster_theme');
    applyTheme(saved === 'dark');
  } catch (e) {
    applyTheme(false);
  }
}

window.toggleTheme = function () {
  const isDark = document.documentElement.classList.contains('dark');
  applyTheme(!isDark);
};

function applyTheme(isDark) {
  if (isDark) {
    document.documentElement.classList.add('dark');
    try { localStorage.setItem('nurse_roster_theme', 'dark'); } catch (e) { }
  } else {
    document.documentElement.classList.remove('dark');
    try { localStorage.setItem('nurse_roster_theme', 'light'); } catch (e) { }
  }

  const icon = isDark ? '☀️' : '🌙';
  const title = isDark ? 'เปลี่ยนเป็นโหมดสว่าง (Light Mode)' : 'เปลี่ยนเป็นโหมดมืด (Dark Mode)';

  const btnMobile = document.getElementById('themeToggleBtnMobile');
  if (btnMobile) { btnMobile.innerText = icon; btnMobile.title = title; }
  const btnDesktop = document.getElementById('themeToggleBtnDesktop');
  if (btnDesktop) { btnDesktop.innerText = icon; btnDesktop.title = title; }

  try {
    if (activeView === 'admin' && typeof renderDutyChart === 'function') {
      renderDutyChart();
    }
  } catch (e) { }
}

initTheme();

// =========================================================================
// 🛠️ CUSTOM SHIFT CONTROLLER & LOGIC (สลับ 2 เวร / 3 เวร ระหว่างเดือน)
// =========================================================================
var customShiftStartDay = 11;
var customShiftDirection = 'to3'; // 'to3' = 2 ไป 3, 'to2' = 3 ลดเหลือ 2

// 1. ฟังก์ชันดึงเวรที่เปิดให้จองในแต่ละวัน
function getActiveShiftsForDay(day) {
  if (shiftMode === 2) {
    return ['M', 'A'];
  }
  if (shiftMode === 3) {
    return ['M', 'A', 'N'];
  }
  if (shiftMode === 'custom') {
    if (customShiftDirection === 'to3') {
      // ก่อนวันตัด = 2 เวร, ตั้งแต่วันตัดเป็นต้นไป = 3 เวร
      return (day < customShiftStartDay) ? ['M', 'A'] : ['M', 'A', 'N'];
    } else if (customShiftDirection === 'to2') {
      // ก่อนวันตัด = 3 เวร, ตั้งแต่วันตัดเป็นต้นไป = 2 เวร (ลดเหลือ 2 เวร)
      return (day < customShiftStartDay) ? ['M', 'A', 'N'] : ['M', 'A'];
    }
  }
  return ['M', 'A', 'N'];
}

// 2. ตรวจว่าเดือนนี้มีเวรดึก (N) ปรากฏอย่างน้อย 1 วันหรือไม่
function monthHasNightShift() {
  if (shiftMode === 2) return false;
  if (shiftMode === 3) return true;
  if (shiftMode === 'custom') {
    var daysCount = (typeof getDaysCount === 'function')
      ? getDaysCount(currentYear, currentMonth)
      : 31;
    if (customShiftDirection === 'to3') {
      return customShiftStartDay <= daysCount;
    } else {
      return customShiftStartDay > 1; // ถ้า to2 และเริ่มลดตั้งแต่วันที่ > 1 แปลว่าช่วงต้นเดือนยังมีเวรดึก
    }
  }
  return true;
}

// 3. ฟังก์ชันเปิดหน้าต่าง Custom Modal
window.openCustomShiftModal = function () {
  var input = document.getElementById('customShiftStartDayInput');
  var daysCount = (typeof getDaysCount === 'function')
    ? getDaysCount(currentYear, currentMonth)
    : 31;

  if (input) {
    input.max = daysCount;
    input.value = customShiftStartDay || 11;
  }

  var radios = document.querySelectorAll('input[name="customShiftDirection"]');
  radios.forEach(function (r) {
    r.checked = (r.value === customShiftDirection);
  });

  var modal = document.getElementById('customShiftModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
  }
};

// 4. ฟังก์ชันปิดหน้าต่าง Custom Modal (ปุ่ม ✕ และปุ่ม ยกเลิก)
window.closeCustomShiftModal = function () {
  var modal = document.getElementById('customShiftModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
};

// 5. ฟังก์ชันบันทึกการตั้งค่า Custom (ปุ่ม ✓ นำไปใช้งาน)
window.applyCustomShiftSettings = function () {
  var input = document.getElementById('customShiftStartDayInput');
  var val = parseInt(input ? input.value : '11', 10);
  var daysCount = (typeof getDaysCount === 'function')
    ? getDaysCount(currentYear, currentMonth)
    : 31;

  var checkedRadio = document.querySelector('input[name="customShiftDirection"]:checked');
  var dir = checkedRadio ? checkedRadio.value : 'to3';

  if (isNaN(val) || val < 1 || val > daysCount) {
    alert('กรุณาระบุวันที่ระหว่าง 1 ถึง ' + daysCount);
    return;
  }

  customShiftStartDay = val;
  customShiftDirection = dir;

  try {
    sessionStorage.setItem('nurse_custom_start_' + currentYear + '_' + currentMonth, val);
    sessionStorage.setItem('nurse_custom_dir_' + currentYear + '_' + currentMonth, dir);
  } catch (e) { }

  window.closeCustomShiftModal();

  if (typeof setShiftMode === 'function') {
    setShiftMode('custom');
  } else {
    shiftMode = 'custom';
    if (typeof updateShiftModeUI === 'function') updateShiftModeUI();
    if (typeof renderPublicDashboard === 'function') renderPublicDashboard();
  }

  var textDesc = (dir === 'to3')
    ? ('1-' + (val - 1) + ' (2 เวร) · ' + val + '-' + daysCount + ' (3 เวร)')
    : ('1-' + (val - 1) + ' (3 เวร) · ' + val + '-' + daysCount + ' (2 เวร)');

  if (typeof window.showToast === 'function') {
    window.showToast('🛠️ โหมดกำหนดเอง: ' + textDesc);
  }
};

window.applyCustomShiftSettings = function () {
  const input = document.getElementById('customShiftStartDayInput');
  const val = parseInt(input?.value, 10);
  const daysCount = getDaysCount(currentYear, currentMonth);
  const dir = document.querySelector('input[name="customShiftDirection"]:checked')?.value || 'to3';

  if (isNaN(val) || val < 1 || val > daysCount) {
    alert(`กรุณาระบุวันที่ระหว่าง 1 ถึง ${daysCount}`);
    return;
  }

  customShiftStartDay = val;
  customShiftDirection = dir;

  closeCustomShiftModal();
  setShiftMode('custom');

  const textLabel = (dir === 'to3')
    ? `1-${val - 1} (2 เวร) · ${val}-${daysCount} (3 เวร)`
    : `1-${val - 1} (3 เวร) · ${val}-${daysCount} (2 เวร)`;

  window.showToast?.(`🛠️ โหมดกำหนดเอง: ${textLabel}`);
};

function getActiveShifts() {
  return shiftMode === 2 ? ['M', 'A'] : ['M', 'A', 'N'];
}

window.setShiftMode = function (mode) {
  shiftMode = mode;
  try {
    sessionStorage.setItem(`nurse_shift_mode_${currentYear}_${currentMonth}`, mode);
  } catch (e) { }
  updateShiftModeUI();
  renderPublicDashboard();
  if (activeView === 'personal') renderNurseCalendar();
  if (activeView === 'admin') renderAdminView();
  if (activeView === 'excel') renderExcelView('userExcelViewContent');
};

function updateShiftModeUI() {
  const btn2 = document.getElementById('mode2ShiftBtn');
  const btn3 = document.getElementById('mode3ShiftBtn');
  const btnCustom = document.getElementById('modeCustomShiftBtn');
  const textCustom = document.getElementById('customShiftBtnText');

  const activeClass = "btn-glass-primary px-3 py-1.5 rounded-xl text-xs font-black";
  const inactiveClass = "btn-glass px-3 py-1.5 rounded-xl text-xs font-bold";
  const customActiveClass = "btn-glass-amber px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1";
  const customInactiveClass = "btn-glass px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1";

  if (btn2 && btn3) {
    btn2.className = (shiftMode === 2) ? activeClass : inactiveClass;
    btn3.className = (shiftMode === 3) ? activeClass : inactiveClass;
    if (btnCustom) {
      btnCustom.className = (shiftMode === 'custom') ? customActiveClass : customInactiveClass;
    }
  }

  // =========================================================================
  // 👉 จุดที่ 3: ปรับข้อความปุ่ม Custom ให้แสดงทั้งทิศทาง (➔ 3 เวร หรือ ➔ 2 เวร) และวันที่
  // =========================================================================
  if (textCustom) {
    if (shiftMode === 'custom') {
      const dirText = (typeof customShiftDirection !== 'undefined' && customShiftDirection === 'to2')
        ? '➔ 2 เวร'
        : '➔ 3 เวร';
      textCustom.innerText = `Custom (${dirText} วันที่ ${customShiftStartDay})`;
    } else {
      textCustom.innerText = 'Custom เวร';
    }
  }

  // ตรวจสอบว่าในเดือนนี้มีเวรดึก (N) เกิดขึ้นหรือไม่
  const hasNightInMonth = (typeof monthHasNightShift === 'function')
    ? monthHasNightShift()
    : (shiftMode !== 2);

  // ควบคุมการแสดงผลเวรดึกใน Modal จองหลายวันพร้อมกัน
  const shiftNContainer = document.getElementById('shiftBtnContainerN') || document.querySelector('input[name="modalShift"][value="N"]')?.closest('label');
  if (shiftNContainer) {
    shiftNContainer.style.display = hasNightInMonth ? 'flex' : 'none';
    if (!hasNightInMonth) {
      const nCb = shiftNContainer.querySelector('input[type="checkbox"]');
      if (nCb) nCb.checked = false;
      shiftNContainer.classList.remove('is-active');
    }
  }

  // ควบคุมการแสดงผลเวรดึกใน Popup เลือกเวรรายวัน
  const cellShiftNCont = document.getElementById('cellShiftNContainer');
  if (cellShiftNCont) {
    cellShiftNCont.style.display = hasNightInMonth ? 'flex' : 'none';
  }

  // การ์ดสถิติเวรดึกในหน้าตารางเวรของฉัน
  const nurseStatN = document.getElementById('nurseStatNCard');
  const nurseStatsGrid = document.getElementById('nursePersonalStatsContainer');
  if (nurseStatN) {
    nurseStatN.style.display = hasNightInMonth ? 'flex' : 'none';
  }
  if (nurseStatsGrid) {
    if (!hasNightInMonth) {
      nurseStatsGrid.className = "grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 mb-5 nurse-stats-two-shift";
    } else {
      nurseStatsGrid.className = "grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-5";
    }
  }

  // คอลัมน์เวรดึกและรายได้เวรดึกในตารางสรุปชั่วโมงเวร
  const summaryNHead = document.getElementById('summaryColNHead');
  if (summaryNHead) {
    summaryNHead.style.display = hasNightInMonth ? '' : 'none';
  }
  const summaryIncomeNHead = document.getElementById('summaryIncomeColNHead');
  if (summaryIncomeNHead) {
    summaryIncomeNHead.style.display = hasNightInMonth ? '' : 'none';
  }

  const modalShiftCont = document.getElementById('modalShiftOptionsContainer');
  if (modalShiftCont) {
    modalShiftCont.className = (!hasNightInMonth ? 'grid grid-cols-2 gap-2.5' : 'grid grid-cols-3 gap-2.5');
  }

  if (typeof syncShiftToggleVisuals === 'function') {
    syncShiftToggleVisuals();
  }
}

function syncShiftToggleVisuals() {
  const checkboxes = document.querySelectorAll('input[name="modalShift"]');
  checkboxes.forEach(cb => {
    const parent = cb.closest('.shift-toggle-btn');
    if (parent) {
      if (cb.checked) parent.classList.add('is-active');
      else parent.classList.remove('is-active');
    }
  });
}

function initShiftToggleListeners() {
  const cont = document.getElementById('modalShiftOptionsContainer');
  if (!cont || cont.__listenersBound) return;
  cont.__listenersBound = true;
  cont.addEventListener('change', (e) => {
    if (e.target && e.target.name === 'modalShift') {
      syncShiftToggleVisuals();
    }
  });
}

function updateRealTimeClock() {
  const dateEl = document.getElementById('realTimeClockDate');
  const timeEl = document.getElementById('realTimeClockTime');
  if (!dateEl || !timeEl) return;

  const dNow = new Date();
  const daysOfWeek = ['วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์'];
  const thaiMonthsShort = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

  const dayName = daysOfWeek[dNow.getDay()];
  const dayNum = dNow.getDate();
  const monthName = thaiMonthsShort[dNow.getMonth()];
  const yearBE = dNow.getFullYear() + 543;

  const hh = String(dNow.getHours()).padStart(2, '0');
  const mm = String(dNow.getMinutes()).padStart(2, '0');
  const ss = String(dNow.getSeconds()).padStart(2, '0');

  const dateStr = `${dayName}ที่ ${dayNum} ${monthName} ${yearBE}`;
  const timeStr = `${hh}:${mm}:${ss} น.`;

  if (dateEl.textContent !== dateStr) dateEl.textContent = dateStr;
  if (timeEl.textContent !== timeStr) timeEl.textContent = timeStr;
}

function getDaysCount(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayIndex(year, month) {
  return new Date(year, month, 1).getDay();
}

function getStorageKey() {
  return `nurse_system_${currentYear}_${currentMonth}`;
}

function saveNurseDraft() {
  if (currentUser && currentUser.role === 'nurse') {
    const draftKey = `nurse_draft_${currentUser.nurseId}_${currentYear}_${currentMonth}`;
    const myShifts = (monthState.roster && monthState.roster[currentUser.nurseId]) || {};
    localStorage.setItem(draftKey, JSON.stringify(myShifts));
  }
}

function saveMonthState() {
  localStorage.setItem(getStorageKey(), JSON.stringify(monthState));
  saveNurseDraft();
  updatePendingShiftBadgeUI();
}

function loadMonthState() {
  const key = getStorageKey();
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      monthState = JSON.parse(saved);
      if (!monthState.roster) monthState.roster = {};
      if (typeof monthState.isConfirmed === 'undefined') monthState.isConfirmed = false;
    } catch (e) {
      monthState = { roster: {}, isConfirmed: false };
    }
  } else {
    monthState = { roster: {}, isConfirmed: false };
  }
}

window.toggleNurseListDropdown = function () {
  const dd = document.getElementById('nurseListDropdown');
  if (dd) dd.classList.toggle('hidden');
};

window.selectNurseForLogin = function (nurseId) {
  const nurse = NURSES.find(n => n.id === nurseId);
  if (!nurse) return;

  const hiddenInput = document.getElementById('modalLoginNurseIdSelect');
  if (hiddenInput) hiddenInput.value = nurse.id;

  const badgeNum = document.getElementById('nurseBadgeNum');
  const avatarRing = document.getElementById('nurseSelectedAvatarRing');
  const badgeName = document.getElementById('nurseBadgeName');
  const badgeId = document.getElementById('nurseBadgeId');
  const card = document.getElementById('nurseSelectedCard');
  const nurseColor = nurse.color || '#2563eb';
  const nurseTextColor = nurse.textColor || '#ffffff';

  if (avatarRing) {
    avatarRing.style.backgroundColor = nurseColor;
    avatarRing.style.border = '2px solid #ffffff';
    avatarRing.style.boxShadow = `0 0 0 2px ${nurseColor}, 0 3px 8px ${hexToRgba(nurseColor, 0.35)}`;
    const avatarImg = avatarRing.querySelector('img');
    if (avatarImg) avatarImg.src = getNurseAvatarUrl(nurse);
  }
  if (badgeNum) {
    badgeNum.innerText = nurse.num;
    badgeNum.style.backgroundColor = nurseColor;
    badgeNum.style.color = nurseTextColor;
  }
  if (badgeName) badgeName.innerText = nurse.name;
  if (badgeId) badgeId.innerText = nurse.id;
  if (card && nurse.border) {
    card.style.borderColor = nurse.border;
  }

  const dd = document.getElementById('nurseListDropdown');
  if (dd) dd.classList.add('hidden');
  clearKeypadPin();
};

function renderNurseDropdownList() {
  const container = document.getElementById('nurseListDropdown');
  if (!container) return;

  const sig = NURSES.map(n => `${n.id}:${n.name}:${n.num}:${n.color}`).join('|');
  if (container.dataset.nurseSig === sig && container.childElementCount > 0) return;

  container.innerHTML = NURSES.map(n => `
    <div onclick="selectNurseForLogin('${n.id}')"
      class="flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition">
      <div class="flex items-center gap-3 min-w-0">
        ${renderNurseProfileAvatar(n, 'w-8 h-8', true)}
        <span class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${n.name}</span>
      </div>
      <span class="text-[10px] font-mono font-bold text-slate-400 shrink-0">${n.id}</span>
    </div>
  `).join('');
  container.dataset.nurseSig = sig;
}

let keypadCurrentPin = "";
let adminKeypadCurrentPin = "";

function setNursePinErrorVisible(show) {
  const tray = document.getElementById('nursePinTray');
  const errEl = document.getElementById('nursePinErrorMsg');
  if (tray) {
    tray.classList.remove('admin-pin-tray-error');
    if (show) {
      void tray.offsetWidth;
      tray.classList.add('admin-pin-tray-error');
    }
  }
  if (errEl) {
    if (show) errEl.classList.remove('hidden');
    else errEl.classList.add('hidden');
  }
}

function updateKeypadDotsUI() {
  const pinInput = document.getElementById('modalLoginNursePin');
  if (pinInput) pinInput.value = keypadCurrentPin;

  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById(`pinDot${i}`);
    if (dot) {
      dot.className = (i < keypadCurrentPin.length)
        ? 'admin-pin-dot admin-pin-dot-filled'
        : 'admin-pin-dot';
    }
  }

  const statusText = document.getElementById('pinLengthStatus');
  if (statusText) statusText.innerText = `${keypadCurrentPin.length} / 4`;
}

window.pressKeypad = function (digit, btnEl, ev) {
  const targetBtn = btnEl || document.querySelector(`#nursePinKeypadGrid button[data-digit="${digit}"]`);
  spawnAdminKeyRipple(targetBtn, ev);
  setNursePinErrorVisible(false);

  if (keypadCurrentPin.length < 4) {
    keypadCurrentPin += digit;
    updateKeypadDotsUI();

    if (keypadCurrentPin.length === 4) {
      setTimeout(() => {
        submitKeypadLogin();
      }, 35);
    }
  }
};

window.backspaceKeypadPin = function (btnEl, ev) {
  const targetBtn = btnEl || document.querySelector('#nursePinKeypadGrid button[data-action="backspace"]');
  spawnAdminKeyRipple(targetBtn, ev);
  setNursePinErrorVisible(false);

  if (keypadCurrentPin.length > 0) {
    keypadCurrentPin = keypadCurrentPin.slice(0, -1);
    updateKeypadDotsUI();
  }
};

window.clearKeypadPin = function (btnEl, ev) {
  const targetBtn = btnEl || document.querySelector('#nursePinKeypadGrid button[data-action="clear"]');
  spawnAdminKeyRipple(targetBtn, ev);
  setNursePinErrorVisible(false);

  keypadCurrentPin = "";
  updateKeypadDotsUI();
};

window.submitKeypadLogin = async function () {
  const hiddenInput = document.getElementById('modalLoginNurseIdSelect');
  const nurseId = hiddenInput ? hiddenInput.value : (NURSES[0] && NURSES[0].id);
  if (!nurseId) {
    setNursePinErrorVisible(true);
    window.showToast?.("⚠️ กรุณาเลือกพยาบาล");
    return;
  }
  if (keypadCurrentPin.length !== 4) {
    setNursePinErrorVisible(true);
    window.showToast?.("⚠️ กรุณากรอก PIN 4 หลัก");
    return;
  }

  const success = await loginAsNurse(nurseId, keypadCurrentPin, { silentAlert: true });
  if (!success) {
    setNursePinErrorVisible(true);
    setTimeout(() => {
      keypadCurrentPin = "";
      updateKeypadDotsUI();
    }, 360);
  }
};

function handleNurseModalKeydown(e) {
  const modal = document.getElementById('nurseLoginModal');
  if (!modal || modal.classList.contains('hidden')) return;
  if (e.key >= '0' && e.key <= '9') {
    e.preventDefault();
    pressKeypad(e.key);
  } else if (e.key === 'Backspace') {
    e.preventDefault();
    backspaceKeypadPin();
  } else if (e.key === 'c' || e.key === 'C' || e.key === 'Delete') {
    e.preventDefault();
    clearKeypadPin();
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeNurseLoginModal();
  }
}

window.openNurseLoginModal = function (optionalContext) {
  keypadCurrentPin = "";
  setNursePinErrorVisible(false);
  updateKeypadDotsUI();
  renderNurseDropdownList();

  const modal = document.getElementById('nurseLoginModal');
  const banner = document.getElementById('nurseLoginTargetBanner');

  const currentSelectedId = document.getElementById('modalLoginNurseIdSelect')?.value;
  if (!currentSelectedId && NURSES.length > 0) {
    selectNurseForLogin(NURSES[0].id);
  } else if (currentSelectedId) {
    selectNurseForLogin(currentSelectedId);
  }

  if (typeof window.fetchNursesFromCloud === 'function') {
    window.fetchNursesFromCloud(false).then(updated => {
      if (updated) {
        renderNurseDropdownList();
        const latestSelectedId = document.getElementById('modalLoginNurseIdSelect')?.value;
        if (!latestSelectedId && NURSES.length > 0) {
          selectNurseForLogin(NURSES[0].id);
        }
      }
    });
  }

  if (optionalContext && optionalContext.day && optionalContext.shift) {
    pendingShiftSelection = optionalContext;
    pendingPostLoginAction = null;
    if (banner) {
      banner.classList.remove('hidden');
      banner.innerHTML = `📌 คุณกำลังจะเลือก: <b>วันที่ ${optionalContext.day} ${SHIFTS[optionalContext.shift].name}</b><br>กรุณากด PIN 4 หลักเพื่อยืนยัน`;
    }
  } else if (optionalContext && optionalContext.postLoginAction) {
    pendingShiftSelection = null;
    pendingPostLoginAction = optionalContext.postLoginAction;
    if (banner) {
      banner.classList.remove('hidden');
      banner.innerHTML = optionalContext.postLoginAction === 'fastClaim'
        ? `⚡ <b>เข้าสู่ระบบเพื่อจองเวรว่าง (โหมด CF)</b><br>กรุณาเลือกชื่อพยาบาลและกด PIN 4 หลักเพื่อดำเนินการต่อ`
        : `✍️ <b>เข้าสู่ระบบเพื่อจองเวรหลายวันพร้อมกัน</b><br>กรุณาเลือกชื่อพยาบาลและกด PIN 4 หลักเพื่อดำเนินการต่อ`;
    }
  } else {
    pendingShiftSelection = null;
    pendingPostLoginAction = null;
    if (banner) banner.classList.add('hidden');
  }

  if (modal) modal.classList.remove('hidden');
  document.removeEventListener('keydown', handleNurseModalKeydown);
  document.addEventListener('keydown', handleNurseModalKeydown);
};

window.closeNurseLoginModal = function () {
  document.getElementById('nurseLoginModal')?.classList.add('hidden');
  document.removeEventListener('keydown', handleNurseModalKeydown);
  const dd = document.getElementById('nurseListDropdown');
  if (dd) dd.classList.add('hidden');
  pendingShiftSelection = null;
  pendingPostLoginAction = null;
  setNursePinErrorVisible(false);
  keypadCurrentPin = "";
  updateKeypadDotsUI();
};

function spawnAdminKeyRipple(btnEl) {
  if (!btnEl) return;
  btnEl.classList.add('is-pressed');
  clearTimeout(btnEl.__pressTimer);
  btnEl.__pressTimer = setTimeout(() => btnEl.classList.remove('is-pressed'), 100);
}

function setAdminPinErrorVisible(show) {
  const tray = document.getElementById('adminPinTray');
  const errEl = document.getElementById('adminPinErrorMsg');
  if (tray) {
    tray.classList.remove('admin-pin-tray-error');
    if (show) {
      void tray.offsetWidth;
      tray.classList.add('admin-pin-tray-error');
    }
  }
  if (errEl) {
    if (show) errEl.classList.remove('hidden');
    else errEl.classList.add('hidden');
  }
}

function updateAdminKeypadDotsUI() {
  const passInput = document.getElementById('modalAdminPasswordOnly');
  if (passInput) passInput.value = adminKeypadCurrentPin;

  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById(`adminPinDot${i}`);
    if (dot) {
      dot.className = (i < adminKeypadCurrentPin.length)
        ? 'admin-pin-dot admin-pin-dot-filled'
        : 'admin-pin-dot';
    }
  }

  const statusText = document.getElementById('adminPinLengthStatus');
  if (statusText) statusText.innerText = `${adminKeypadCurrentPin.length} / 4`;
}

window.pressAdminKeypad = function (digit, btnEl, ev) {
  const targetBtn = btnEl || document.querySelector(`#adminPinKeypadGrid button[data-digit="${digit}"]`);
  spawnAdminKeyRipple(targetBtn, ev);
  setAdminPinErrorVisible(false);

  if (adminKeypadCurrentPin.length < 4) {
    adminKeypadCurrentPin += digit;
    updateAdminKeypadDotsUI();

    if (adminKeypadCurrentPin.length === 4) {
      setTimeout(() => {
        submitAdminKeypadLogin();
      }, 35);
    }
  }
};

window.backspaceAdminKeypadPin = function (btnEl, ev) {
  const targetBtn = btnEl || document.querySelector('#adminPinKeypadGrid button[data-action="backspace"]');
  spawnAdminKeyRipple(targetBtn, ev);
  setAdminPinErrorVisible(false);

  if (adminKeypadCurrentPin.length > 0) {
    adminKeypadCurrentPin = adminKeypadCurrentPin.slice(0, -1);
    updateAdminKeypadDotsUI();
  }
};

window.clearAdminKeypadPin = function (btnEl, ev) {
  const targetBtn = btnEl || document.querySelector('#adminPinKeypadGrid button[data-action="clear"]');
  spawnAdminKeyRipple(targetBtn, ev);
  setAdminPinErrorVisible(false);

  adminKeypadCurrentPin = "";
  updateAdminKeypadDotsUI();
};

window.submitAdminKeypadLogin = function () {
  if (adminKeypadCurrentPin.length < 4) {
    setAdminPinErrorVisible(true);
    window.showToast?.("⚠️ กรุณากรอกรหัส Admin 4 หลัก");
    return;
  }

  const success = loginAsAdmin(adminKeypadCurrentPin, { silentAlert: true });
  if (!success) {
    setAdminPinErrorVisible(true);
    setTimeout(() => {
      adminKeypadCurrentPin = "";
      updateAdminKeypadDotsUI();
    }, 360);
  }
};

function handleAdminModalKeydown(e) {
  const modal = document.getElementById('adminLoginModal');
  if (!modal || modal.classList.contains('hidden')) return;
  if (e.key >= '0' && e.key <= '9') {
    e.preventDefault();
    pressAdminKeypad(e.key);
  } else if (e.key === 'Backspace') {
    e.preventDefault();
    backspaceAdminKeypadPin();
  } else if (e.key === 'c' || e.key === 'C' || e.key === 'Delete') {
    e.preventDefault();
    clearAdminKeypadPin();
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeAdminLoginModal();
  }
}

window.openAdminLoginModal = function () {
  adminKeypadCurrentPin = "";
  setAdminPinErrorVisible(false);
  updateAdminKeypadDotsUI();
  const modal = document.getElementById('adminLoginModal');
  if (modal) modal.classList.remove('hidden');
  document.removeEventListener('keydown', handleAdminModalKeydown);
  document.addEventListener('keydown', handleAdminModalKeydown);
};

window.closeAdminLoginModal = function () {
  document.getElementById('adminLoginModal')?.classList.add('hidden');
  document.removeEventListener('keydown', handleAdminModalKeydown);
  setAdminPinErrorVisible(false);
  adminKeypadCurrentPin = "";
  updateAdminKeypadDotsUI();
};

function initAuth() {
  const savedUser = localStorage.getItem('nurse_current_user');
  if (savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
    } catch (e) {
      currentUser = null;
    }
  } else {
    currentUser = null;
  }
  updateAuthUI();
}

window.showToast = function (message, duration = 2800) {
  let toast = document.getElementById('appToastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToastNotification';
    toast.className = 'app-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  const rawMsg = String(message || '').trim();
  const prefixIcons = ['✅', '✓', '🎉', '⚡', '💾', '⚠️', '🔒', '🔐', '❌', '🗑️', '🚪', '🔄', '⏰', '↩️', '🛠️'];
  let matchedPrefix = '';
  for (const icon of prefixIcons) {
    if (rawMsg.startsWith(icon)) {
      matchedPrefix = icon;
      break;
    }
  }

  const cleanText = (matchedPrefix ? rawMsg.slice(matchedPrefix.length) : rawMsg).trim();

  let toneClass = 'toast-info';
  if (['✅', '✓', '🎉', '⚡', '💾'].includes(matchedPrefix)) {
    toneClass = 'toast-success';
  } else if (['⚠️', '🔒', '🔐', '⏰'].includes(matchedPrefix)) {
    toneClass = 'toast-warning';
  } else if (['❌', '🗑️', '🚪'].includes(matchedPrefix)) {
    toneClass = 'toast-danger';
  } else if (/ไม่พบ|ไม่ถูกต้อง|ผิดพลาด|ไม่สำเร็จ/.test(cleanText)) {
    toneClass = 'toast-danger';
  } else if (/กรุณา|ยืนยันแล้ว|เฉพาะ/.test(cleanText)) {
    toneClass = 'toast-warning';
  } else if (/สำเร็จ|เรียบร้อย/.test(cleanText)) {
    toneClass = 'toast-success';
  }

  const svgByIcon = {
    '✅': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    '✓': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    '💾': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    '🎉': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.3l-4.8 2.6.9-5.4L4.2 8.7l5.4-.8L12 3z"/></svg>',
    '⚡': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"/></svg>',
    '🔒': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
    '🔐': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
    '⚠️': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4m0 4h.01M10.3 3.9L1.8 18.2A2 2 0 003.5 21h17a2 2 0 001.7-2.8L13.7 3.9a2 2 0 00-3.4 0z"/></svg>',
    '⏰': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M5 3L2 6m20 0l-3-3"/></svg>',
    '❌': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    '🗑️': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2m-9 0l1 14h8l1-14"/></svg>',
    '🚪': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3"/></svg>',
    '🔄': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 11-2.6-6.4M21 3v5h-5"/></svg>',
    '↩️': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 010 11H11"/></svg>',
    '🛠️': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6"/></svg>'
  };

  const fallbackSvg = toneClass === 'toast-success'
    ? svgByIcon['✅']
    : (toneClass === 'toast-warning'
      ? svgByIcon['⚠️']
      : (toneClass === 'toast-danger'
        ? svgByIcon['❌']
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4m0-4h.01"/></svg>'));

  const iconMarkup = svgByIcon[matchedPrefix] || fallbackSvg;
  const escapedText = cleanText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  toast.className = `app-toast ${toneClass}`;
  toast.innerHTML = `<span class="app-toast-icon" aria-hidden="true">${iconMarkup}</span><span class="app-toast-text">${escapedText}</span>`;

  void toast.offsetWidth;
  toast.classList.add('show');

  clearTimeout(window.__toastTimeout);
  window.__toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
};

async function loginAsNurse(nurseId, enteredPin, options = {}) {
  let nurse = NURSES.find(n => n.id === nurseId);
  if (!nurse && !lastKnownNursesHash && typeof window.fetchNursesFromCloud === 'function') {
    await window.fetchNursesFromCloud(false);
    nurse = NURSES.find(n => n.id === nurseId);
  }
  if (!nurse) {
    if (!options.silentAlert) window.showToast?.('❌ ไม่พบรหัสพยาบาล');
    return false;
  }
  if (enteredPin && enteredPin.trim() !== nurse.pin) {
    if (!options.silentAlert) window.showToast?.('❌ รหัส PIN ไม่ถูกต้อง');
    return false;
  }

  const savedPendingShift = pendingShiftSelection;
  const savedPostLoginAction = pendingPostLoginAction;

  currentUser = { role: 'nurse', nurseId: nurse.id, name: nurse.name };
  localStorage.setItem('nurse_current_user', JSON.stringify(currentUser));
  closeNurseLoginModal();
  updateAuthUI();

  // ดึงข้อมูลจาก Supabase แบบไม่บล็อกหน้าจอ หากเคยซิงค์รอบแรกมาแล้ว
  const needsInitialSync = !lastKnownRosterHash;
  if (needsInitialSync && typeof window.fetchRosterFromSheet === 'function') {
    await window.fetchRosterFromSheet(false);
  }

  const serverShifts = (monthState.roster && monthState.roster[nurse.id]) || {};
  syncedNurseShiftsSnapshot = JSON.parse(JSON.stringify(serverShifts));
  localStorage.setItem(`nurse_synced_shifts_${nurse.id}_${currentYear}_${currentMonth}`, JSON.stringify(syncedNurseShiftsSnapshot));

  const draftKey = `nurse_draft_${nurse.id}_${currentYear}_${currentMonth}`;
  const savedDraft = localStorage.getItem(draftKey);

  if (savedDraft) {
    try {
      if (!monthState.roster) monthState.roster = {};
      monthState.roster[nurse.id] = JSON.parse(savedDraft);
    } catch (e) {
      console.error('Error loading nurse draft:', e);
    }
  } else {
    if (!monthState.roster) monthState.roster = {};
    monthState.roster[nurse.id] = JSON.parse(JSON.stringify(serverShifts));
  }

  if (savedPendingShift) {
    const { day, shift } = savedPendingShift;
    if (!monthState.roster[nurse.id]) monthState.roster[nurse.id] = {};
    if (!monthState.roster[nurse.id][day]) monthState.roster[nurse.id][day] = [];
    if (!monthState.roster[nurse.id][day].includes(shift)) {
      monthState.roster[nurse.id][day].push(shift);
    }
  }

  saveMonthState();
  dirtyPublicCalViews.grid = true;
  dirtyPublicCalViews.daily = true;
  switchView('personal');
  updatePendingShiftBadgeUI();

  if (savedPostLoginAction === 'fastClaim') {
    if (typeof openFastClaimModal === 'function') openFastClaimModal();
  } else if (savedPostLoginAction === 'quickBooking') {
    if (monthState && monthState.isConfirmed) {
      if (typeof openFastClaimModal === 'function') openFastClaimModal();
    } else if (typeof openBookingModal === 'function') {
      openBookingModal();
    }
  } else if (typeof checkAndOpenFastClaimModalOnLogin === 'function') {
    checkAndOpenFastClaimModalOnLogin();
  }

  if (!needsInitialSync && !savedDraft && !savedPendingShift && typeof window.fetchRosterFromSheet === 'function') {
    window.fetchRosterFromSheet(false);
  }

  return true;
}

function loginAsAdmin(password, options = {}) {
  if (!password) {
    if (!options.silentAlert) window.showToast?.('⚠️ กรุณากรอกรหัส Admin');
    return false;
  }
  if (password === getAdminPassword()) {
    currentUser = { role: 'admin', name: 'ผู้ดูแลระบบ (Admin)' };
    localStorage.setItem('nurse_current_user', JSON.stringify(currentUser));
    closeAdminLoginModal();
    updateAuthUI();
    switchView('admin');
    return true;
  }
  if (!options.silentAlert) {
    window.showToast?.('❌ รหัส Admin ไม่ถูกต้อง');
  }
  return false;
}

window.openAdminChangePasswordModal = function () {
  const modal = document.getElementById('adminChangePasswordModal');
  if (!modal) return;
  document.getElementById('adminCurrentPassword').value = '';
  document.getElementById('adminNewPassword').value = '';
  document.getElementById('adminConfirmPassword').value = '';
  const errorMsg = document.getElementById('adminPasswordErrorMsg');
  if (errorMsg) errorMsg.classList.add('hidden');
  modal.classList.remove('hidden');
};

window.closeAdminChangePasswordModal = function () {
  document.getElementById('adminChangePasswordModal')?.classList.add('hidden');
};

window.handleAdminChangePassword = function (e) {
  if (e) e.preventDefault();
  const currentPass = document.getElementById('adminCurrentPassword')?.value || '';
  const newPass = document.getElementById('adminNewPassword')?.value || '';
  const confirmPass = document.getElementById('adminConfirmPassword')?.value || '';
  const errorMsg = document.getElementById('adminPasswordErrorMsg');

  const showError = (msg) => {
    if (errorMsg) { errorMsg.innerText = msg; errorMsg.classList.remove('hidden'); }
    else alert(msg);
  };

  if (currentPass !== getAdminPassword()) { showError('❌ รหัสผ่านเดิมไม่ถูกต้อง'); return false; }
  if (newPass.length < 4) { showError('❌ รหัสผ่านใหม่ต้องมีความยาวอย่างน้อย 4 ตัวอักษร'); return false; }
  if (newPass !== confirmPass) { showError('❌ ยืนยันรหัสผ่านใหม่ไม่ตรงกัน'); return false; }

  setAdminPassword(newPass);
  closeAdminChangePasswordModal();
  window.showToast('✅ เปลี่ยนรหัส Admin แล้ว');
  return true;
};

window.toggleNursePinVisibility = function (inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const showText = input.type === 'password';
  input.type = showText ? 'text' : 'password';
  const btn = btnEl || document.querySelector(`[data-pin-toggle="${inputId}"]`);
  if (btn) {
    btn.querySelector('.eye-open')?.classList.toggle('hidden', showText);
    btn.querySelector('.eye-closed')?.classList.toggle('hidden', !showText);
    btn.classList.toggle('text-sky-600', showText);
    btn.classList.toggle('dark:text-sky-400', showText);
    btn.classList.toggle('text-slate-400', !showText);
  }
};

window.openNurseChangePasswordModal = function () {
  if (!currentUser || currentUser.role !== 'nurse') {
    alert('กรุณาเข้าสู่ระบบในฐานะพยาบาลก่อนเปลี่ยนรหัสผ่าน (PIN)');
    return;
  }
  const modal = document.getElementById('nurseChangePasswordModal');
  if (!modal) return;
  const nurse = NURSES.find(n => n.id === currentUser.nurseId);
  const subTitle = document.getElementById('nurseChangePinSubTitle');
  if (subTitle && nurse) subTitle.innerText = `สำหรับคุณ ${nurse.name} (รหัส ${nurse.id})`;

  ['nurseCurrentPin', 'nurseNewPin', 'nurseConfirmPin'].forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.value = '';
      input.type = 'password';
    }
    const btn = document.querySelector(`[data-pin-toggle="${id}"]`);
    if (btn) {
      btn.querySelector('.eye-open')?.classList.remove('hidden');
      btn.querySelector('.eye-closed')?.classList.add('hidden');
      btn.classList.remove('text-sky-600', 'dark:text-sky-400');
      btn.classList.add('text-slate-400');
    }
  });
  const errorMsg = document.getElementById('nursePasswordErrorMsg');
  if (errorMsg) errorMsg.classList.add('hidden');
  modal.classList.remove('hidden');
};

window.closeNurseChangePasswordModal = function () {
  document.getElementById('nurseChangePasswordModal')?.classList.add('hidden');
};

window.handleNurseChangePassword = async function (e) {
  if (e) e.preventDefault();
  if (!currentUser || currentUser.role !== 'nurse') return false;
  const nurse = NURSES.find(n => n.id === currentUser.nurseId);
  if (!nurse) return false;

  const currentPin = document.getElementById('nurseCurrentPin')?.value || '';
  const newPin = document.getElementById('nurseNewPin')?.value || '';
  const confirmPin = document.getElementById('nurseConfirmPin')?.value || '';
  const errorMsg = document.getElementById('nursePasswordErrorMsg');

  const showError = (msg) => {
    if (errorMsg) { errorMsg.innerText = msg; errorMsg.classList.remove('hidden'); }
    else alert(msg);
  };

  if (currentPin.trim() !== nurse.pin) { showError('❌ รหัส PIN เดิมไม่ถูกต้อง'); return false; }
  if (newPin.trim().length < 4) { showError('❌ รหัส PIN ใหม่ต้องมีความยาวอย่างน้อย 4 ตัว'); return false; }
  if (newPin !== confirmPin) { showError('❌ ยืนยัน PIN ใหม่ไม่ตรงกัน'); return false; }

  const prevPin = nurse.pin;
  nurse.pin = newPin.trim();

  if (supabase) {
    try {
      const { error } = await supabase
        .from('nurses')
        .update({ pin: nurse.pin })
        .eq('id', String(nurse.id));
      if (error) throw error;
    } catch (err) {
      nurse.pin = prevPin;
      console.error('Update nurse PIN error:', err);
      showError('❌ บันทึก PIN ขึ้นระบบกลางไม่สำเร็จ กรุณาลองใหม่');
      return false;
    }
  }

  lastKnownNursesHash = JSON.stringify(NURSES);
  saveNurses();
  closeNurseChangePasswordModal();
  window.showToast(`✅ เปลี่ยน PIN ${nurse.name} แล้ว`);
  return true;
};

window.handleLogout = function () {
  currentUser = null;
  localStorage.removeItem('nurse_current_user');
  sessionStorage.removeItem('nurse_current_user');
  activeView = 'dashboard';
  updateAuthUI();
  switchView('dashboard');
  window.showToast('🚪 ออกจากระบบแล้ว');
};

window.logout = window.handleLogout;
window.logoutAdmin = window.handleLogout;

function updateAuthUI() {
  const unauthButtons = document.getElementById('unauthButtons');
  const authControls = document.getElementById('authControls');
  const userProfileBadge = document.getElementById('userProfileBadge');
  const headerLogoutText = document.getElementById('headerLogoutBtnText');

  if (!currentUser) {
    if (unauthButtons) unauthButtons.classList.remove('hidden');
    if (authControls) authControls.classList.add('hidden');
  } else {
    if (unauthButtons) unauthButtons.classList.add('hidden');
    if (authControls) authControls.classList.remove('hidden');
    if (currentUser.role === 'admin') {
      if (headerLogoutText) headerLogoutText.innerText = 'ออกจากหน้า Admin';
      if (userProfileBadge) {
        userProfileBadge.innerHTML = `
          <div class="flex items-center gap-1.5 sm:gap-2 bg-indigo-900/60 border border-white/30 px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs backdrop-blur-md shadow-sm min-w-0">
            <span class="w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-emerald-400/40 shrink-0"></span>
            <span class="font-bold text-white truncate">🛡️ ผู้ดูแลระบบ (Admin)</span>
            <button onclick="openAdminChangePasswordModal()" class="ml-1 px-1.5 py-0.5 bg-amber-400/25 hover:bg-amber-400/45 border border-amber-300/50 rounded-lg text-amber-100 hover:text-white font-bold text-[10px] sm:text-[11px] transition flex items-center gap-1 cursor-pointer shrink-0" title="เปลี่ยนรหัสผ่าน Admin">
              <span>🔑</span><span class="hidden sm:inline">เปลี่ยนรหัส</span>
            </button>
          </div>
        `;
      }
    } else {
      if (headerLogoutText) headerLogoutText.innerText = 'ออกจากระบบ';
      if (userProfileBadge) {
        const loggedNurse = NURSES.find(n => n.id === currentUser.nurseId) || { id: currentUser.nurseId, name: currentUser.name, color: '#2563eb', textColor: '#ffffff' };
        userProfileBadge.innerHTML = `
          <div class="flex items-center gap-2 bg-white/20 border border-white/30 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs backdrop-blur-md shadow-sm min-w-0">
            ${renderNurseProfileAvatar(loggedNurse, 'w-7 h-7', false)}
            <span class="font-bold text-white truncate">${currentUser.name}</span>
            <span class="font-mono text-blue-100 text-[10px] sm:text-xs shrink-0">(${currentUser.nurseId})</span>
            <button onclick="openNurseChangePasswordModal()" class="ml-1 px-1.5 py-0.5 bg-amber-400/25 hover:bg-amber-400/45 border border-amber-300/50 rounded-lg text-amber-100 hover:text-white font-bold text-[10px] sm:text-[11px] transition flex items-center gap-1 cursor-pointer shrink-0" title="เปลี่ยนรหัสผ่าน / PIN">
              <span>🔑</span><span class="hidden sm:inline">เปลี่ยน PIN</span>
            </button>
          </div>
        `;
      }
    }
  }
  updateNavSwitcher(activeView);
}

function updateNavSwitcher(viewName) {
  const isAdmin = !!(currentUser && currentUser.role === 'admin');

  const btnTopAdmin = document.getElementById('topNavAdminBtn');
  if (btnTopAdmin) {
    if (isAdmin) {
      btnTopAdmin.classList.remove('hidden');
      const textSpan = document.getElementById('topNavAdminBtnText');
      if (textSpan) textSpan.innerHTML = `รวม <span class="whitespace-nowrap">${NURSES.length} ท่าน</span>`;
    } else {
      btnTopAdmin.classList.add('hidden');
    }
  }

  const topButtons = [
    { id: 'topNavDashboardBtn', target: 'dashboard', activeClass: 'btn-glass-primary', inactiveClass: 'btn-glass' },
    { id: 'topNavExcelBtn', target: 'excel', activeClass: 'btn-glass-emerald', inactiveClass: 'btn-glass' },
    { id: 'topNavAdminBtn', target: 'admin', activeClass: 'btn-glass-violet', inactiveClass: 'btn-glass' }
  ];

  topButtons.forEach(({ id, target, activeClass, inactiveClass }) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    const isActive = (viewName === target);
    const extraSizeClass = id === 'topNavExcelBtn' ? ' self-stretch min-w-0 sm:min-w-[120px]' : '';
    btn.className = `${btn.classList.contains('hidden') ? 'hidden ' : ''}${isActive ? activeClass : inactiveClass} flex-1 sm:flex-initial${extraSizeClass} flex items-center justify-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-extrabold`;
  });

  const bottomNavItems = [
    { id: 'bottomNavDashboardBtn', target: 'dashboard', themeClass: 'nav-theme-blue' },
    { id: 'bottomNavPersonalBtn', target: 'personal', themeClass: 'nav-theme-sky' },
    { id: 'bottomNavExcelBtn', target: 'excel', themeClass: 'nav-theme-emerald' },
    { id: 'bottomNavAdminBtn', target: 'admin', themeClass: 'nav-theme-violet' }
  ];

  bottomNavItems.forEach(({ id, target, themeClass }) => {
    const bBtn = document.getElementById(id);
    if (!bBtn) return;
    const isCurrent = (viewName === target);

    bBtn.className = isCurrent
      ? `mobile-glass-nav-btn is-active ${themeClass}`
      : `mobile-glass-nav-btn ${themeClass}`;

    const dot = bBtn.querySelector('.nav-indicator-dot');
    if (dot) {
      if (isCurrent) {
        dot.classList.remove('hidden');
      } else {
        dot.classList.add('hidden');
      }
    }
  });
}

window.switchView = function (viewName) {
  if (viewName === 'personal' && (!currentUser || currentUser.role !== 'nurse')) {
    openNurseLoginModal();
    return;
  }
  if (viewName === 'admin' && (!currentUser || currentUser.role !== 'admin')) {
    openAdminLoginModal();
    return;
  }

  activeView = viewName;
  updateNavSwitcher(viewName);

  const publicDashSection = document.getElementById('publicDashboardSection');
  const nurseSection = document.getElementById('nursePersonalSection');
  const adminSection = document.getElementById('adminSection');
  const userExcelSection = document.getElementById('userExcelViewSection');

  [publicDashSection, nurseSection, adminSection, userExcelSection].forEach(sec => {
    if (sec) {
      sec.classList.add('hidden');
      sec.style.setProperty('display', 'none', 'important');
    }
  });

  if (viewName === 'dashboard') {
    if (publicDashSection) {
      publicDashSection.classList.remove('hidden');
      publicDashSection.style.setProperty('display', 'block', 'important');
    }
    renderPublicDashboard();
  } else if (viewName === 'personal') {
    if (nurseSection) {
      nurseSection.classList.remove('hidden');
      nurseSection.style.setProperty('display', 'block', 'important');
    }
    renderNurseCalendar();
  } else if (viewName === 'admin') {
    if (adminSection) {
      adminSection.classList.remove('hidden');
      adminSection.style.setProperty('display', 'flex', 'important');
    }
    renderAdminView();
  } else if (viewName === 'excel') {
    if (userExcelSection) {
      userExcelSection.classList.remove('hidden');
      userExcelSection.style.setProperty('display', 'flex', 'important');
      const uSecTitle = document.getElementById('userExcelSectionTitle');
      if (uSecTitle) uSecTitle.innerText = `สรุปตารางเวร ประจำเดือน ${THAI_MONTHS[currentMonth]} ${currentYear + 543}`;
      renderExcelView('userExcelViewContent');
    }
  }
};

window.setDashboardFilter = function (filter) {
  dashboardShiftFilter = filter;
  const inactiveStyleMap = {
    ALL: 'btn-glass',
    UNASSIGNED: 'btn-glass-soft-rose',
    M: 'btn-glass-soft-sky',
    A: 'btn-glass-soft-amber',
    N: 'btn-glass-soft-violet'
  };
  const activeStyleMap = {
    ALL: 'btn-glass-primary',
    UNASSIGNED: 'btn-glass-rose',
    M: 'btn-glass-primary',
    A: 'btn-glass-amber',
    N: 'btn-glass-violet'
  };
  ['ALL', 'UNASSIGNED', 'M', 'A', 'N'].forEach(f => {
    const btn = document.getElementById(`filterBtn${f}`);
    if (btn) {
      btn.className = (f === filter)
        ? `dash-filter-pill ${activeStyleMap[f]} h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap`
        : `dash-filter-pill ${inactiveStyleMap[f]} h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap`;
    }
  });
  renderPublicDashboard();
};

let dirtyPublicCalViews = { grid: true, daily: true };
const _lazyScriptPromises = Object.create(null);

function loadScriptOnce(src, isLoadedCheck) {
  if (typeof isLoadedCheck === 'function' && isLoadedCheck()) {
    return Promise.resolve();
  }
  if (_lazyScriptPromises[src]) return _lazyScriptPromises[src];
  _lazyScriptPromises[src] = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = (err) => {
      delete _lazyScriptPromises[src];
      reject(err);
    };
    document.head.appendChild(script);
  });
  return _lazyScriptPromises[src];
}

function ensureChartJS() {
  return loadScriptOnce('https://cdn.jsdelivr.net/npm/chart.js', () => typeof Chart !== 'undefined');
}

function ensureExcelJS() {
  return loadScriptOnce('js/exceljs.min.js', () => typeof ExcelJS !== 'undefined');
}

function buildDayShiftIndex() {
  const byDay = Object.create(null);
  const roster = (monthState && monthState.roster) || {};
  for (let i = 0; i < NURSES.length; i++) {
    const n = NURSES[i];
    const nDays = roster[n.id];
    if (!nDays) continue;
    const dayKeys = Object.keys(nDays);
    for (let k = 0; k < dayKeys.length; k++) {
      const d = dayKeys[k];
      const shifts = nDays[d];
      if (!Array.isArray(shifts) || shifts.length === 0) continue;
      let bucket = byDay[d];
      if (!bucket) bucket = byDay[d] = { M: [], A: [], N: [] };
      for (let j = 0; j < shifts.length; j++) {
        const s = shifts[j];
        if (bucket[s]) bucket[s].push(n);
      }
    }
  }
  return byDay;
}

function renderPublicDashboard() {
  const daysCount = getDaysCount(currentYear, currentMonth);
  const firstDayIndex = getFirstDayIndex(currentYear, currentMonth);
  const isGridMode = (calendarViewMode === 'grid');
  const dayShiftIndex = buildDayShiftIndex();

  const subTitle = document.getElementById('dashCalendarSubtitle');
  if (subTitle) {
    const monthName = THAI_MONTHS[currentMonth];
    const yearBE = currentYear + 543;
    const isCfMode = Boolean(monthState && monthState.isConfirmed);
    subTitle.classList.toggle('is-cf-mode', isCfMode);
    const hintText = isCfMode
      ? 'ยืนยันตารางแล้ว • คลิกช่องว่างเพื่อขอรับเวร (CF) ได้ทันที'
      : 'คลิกเลือกดูหรือจองเวรได้ทันที';
    subTitle.innerHTML = `
      <span class="dash-cal-subtitle-dot w-2 h-2 rounded-full shrink-0" aria-hidden="true"></span>
      <span class="dash-cal-subtitle-month font-heading font-extrabold tracking-tight">ประจำเดือน ${monthName} ${yearBE}</span>
      <span class="dash-cal-subtitle-divider h-3 w-px shrink-0" aria-hidden="true"></span>
      <span class="dash-cal-subtitle-hint">${hintText}</span>
    `;
  }

  const calHeader = document.getElementById('mainCalendarHeader');
  if (calHeader && !calHeader.dataset.initialized) {
    calHeader.innerHTML = CALENDAR_HEADERS.map(ch => `
      <div class="py-1.5 px-1 sm:py-2.5 sm:px-2 text-center rounded-xl sm:rounded-2xl border ${ch.headerClass} shadow-xs backdrop-blur-md flex flex-col items-center justify-center">
        <div class="text-xs sm:text-base font-black tracking-tight leading-tight">
          ${ch.th}
        </div>
        <div class="text-[9px] sm:text-xs font-bold opacity-80 font-mono leading-tight mt-0.5">
          ${ch.en}
        </div>
      </div>
    `).join('');
    calHeader.dataset.initialized = '1';
  }

  let totalShiftsCount = 0;
  let unassignedShiftsCount = 0;
  let assignedShiftsCount = 0;
  let totalBookingsCount = 0;

  const todayNow = new Date();
  const calGrid = isGridMode ? document.getElementById('mainCalendarGrid') : null;
  let calHtml = '';

  if (isGridMode) {
    for (let pad = 0; pad < firstDayIndex; pad++) {
      calHtml += `<div class="main-cal-empty-cell p-1 sm:p-2 flex items-start justify-end text-slate-400/60 select-none"><span class="opacity-35 font-mono text-[9px] sm:text-xs">•</span></div>`;
    }
  }

  for (let d = 1; d <= daysCount; d++) {
    const activeShiftsThisDay = (typeof getActiveShiftsForDay === 'function')
      ? getActiveShiftsForDay(d)
      : (shiftMode === 2 ? ['M', 'A'] : ['M', 'A', 'N']);
    const dayBucket = dayShiftIndex[d];

    totalShiftsCount += activeShiftsThisDay.length;

    if (!isGridMode) {
      for (let idx = 0; idx < activeShiftsThisDay.length; idx++) {
        const s = activeShiftsThisDay[idx];
        const count = dayBucket && dayBucket[s] ? dayBucket[s].length : 0;
        totalBookingsCount += count;
        if (count === 0) unassignedShiftsCount++;
        else assignedShiftsCount++;
      }
      continue;
    }

    const dt = new Date(currentYear, currentMonth, d);
    const dayOfWeek = dt.getDay();
    const holiday = getThaiHoliday(currentYear, currentMonth, d);
    const isToday = (d === todayNow.getDate() && currentMonth === todayNow.getMonth() && currentYear === todayNow.getFullYear());
    let shiftRowsHtml = '';

    activeShiftsThisDay.forEach(s => {
      const shiftObj = SHIFTS[s];
      const assigned = (dayBucket && dayBucket[s]) ? dayBucket[s] : [];
      const count = assigned.length;
      totalBookingsCount += count;
      const isUnassigned = (count === 0);

      if (isUnassigned) unassignedShiftsCount++;
      else assignedShiftsCount++;

      let isVisible = true;
      if (dashboardShiftFilter === 'UNASSIGNED' && !isUnassigned) isVisible = false;
      if (dashboardShiftFilter === 'M' && s !== 'M') isVisible = false;
      if (dashboardShiftFilter === 'A' && s !== 'A') isVisible = false;
      if (dashboardShiftFilter === 'N' && s !== 'N') isVisible = false;

      const rowClass = isUnassigned ? 'cal-shift-row cal-shift-unassigned' : 'cal-shift-row cal-shift-assigned';
      const opacityClass = isVisible ? 'opacity-100' : 'opacity-25 grayscale pointer-events-none';

      shiftRowsHtml += `
        <div class="${rowClass} ${opacityClass} mb-0.5 sm:mb-1 last:mb-0" onclick="handleShiftClick(${d}, '${s}')">
          <div class="flex items-center justify-center sm:justify-between gap-0.5 sm:gap-1">
            <div class="flex items-center gap-0.5 sm:gap-1 font-bold text-[10px] sm:text-xs min-w-0">
              <span class="text-[9px] sm:text-sm shrink-0">${shiftObj.icon}</span>
              <span class="hidden md:inline font-bold">${shiftObj.name}</span>
            </div>
            <span class="font-black text-[9.5px] sm:text-xs shrink-0 ${isUnassigned ? 'text-rose-600 dark:text-rose-300' : 'text-sky-700 dark:text-sky-200'}">
              ${count}
            </span>
          </div>
        </div>
      `;
    });

    const isSunday = (dayOfWeek === 0);
    const isSaturday = (dayOfWeek === 6);
    const dayGlassClass = holiday
      ? 'cal-day-holiday'
      : (isSunday ? 'cal-day-sunday' : (isSaturday ? 'cal-day-saturday' : 'cal-day-weekday'));
    const todayClass = isToday ? 'cal-day-today' : '';
    const dateNumColor = holiday
      ? 'text-rose-600 dark:text-rose-300'
      : (isSunday
        ? 'text-rose-600 dark:text-rose-300'
        : (isSaturday ? 'text-purple-700 dark:text-purple-300' : 'text-slate-900 dark:text-white'));
    const headerBorderColor = holiday
      ? 'border-rose-200/80 dark:border-rose-700/50'
      : 'border-white/75 dark:border-slate-700/60';
    const dayTagClass = holiday
      ? 'bg-rose-100/90 dark:bg-rose-900/50 text-rose-700 dark:text-rose-200'
      : (isSunday
        ? 'bg-rose-100/80 dark:bg-rose-900/40 text-rose-700 dark:text-rose-200'
        : (isSaturday ? 'bg-purple-100/80 dark:bg-purple-900/40 text-purple-700 dark:text-purple-200' : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'));

    const holidayBadgeHtml = holiday ? `
      <div class="cal-holiday-badge" title="${holiday.name}">
        <span class="shrink-0 text-[8px] sm:text-[10px]">✨</span>
        <span class="truncate">${holiday.shortName}</span>
      </div>
    ` : '';

    const todayPillHtml = isToday
      ? `<span class="hidden md:inline-block text-[9px] font-black px-1.5 py-0.2 rounded-full bg-sky-500 text-white shadow-2xs">วันนี้</span>`
      : '';

    calHtml += `
      <div class="main-cal-day-cell border ${dayGlassClass} ${todayClass}">
        <div class="min-w-0">
          <div class="flex items-center justify-between gap-0.5 pb-1 border-b ${headerBorderColor} mb-1">
            <div class="flex items-center gap-1 min-w-0">
              <span class="text-xs sm:text-base md:text-xl font-black leading-none ${dateNumColor}">${d}</span>
              ${todayPillHtml}
            </div>
            <span class="text-[8.5px] sm:text-[11px] font-bold px-1 sm:px-1.5 py-0.5 rounded-md ${dayTagClass} shrink-0">
              ${CALENDAR_HEADERS[dayOfWeek].short}
            </span>
          </div>
          ${holidayBadgeHtml}
          <div class="space-y-0.5 sm:space-y-1">${shiftRowsHtml}</div>
        </div>
      </div>
    `;
  }

  if (isGridMode && calGrid) calGrid.innerHTML = calHtml;

  const statTotal = document.getElementById('dashStatTotal');
  if (statTotal) statTotal.innerText = `${totalShiftsCount} เวร`;
  const statUnassigned = document.getElementById('dashStatUnassigned');
  if (statUnassigned) statUnassigned.innerText = `${unassignedShiftsCount} เวร`;
  const statAssigned = document.getElementById('dashStatAssigned');
  if (statAssigned) statAssigned.innerText = `${assignedShiftsCount} เวร`;
  const statBookings = document.getElementById('dashStatBookings');
  if (statBookings) statBookings.innerText = `${totalBookingsCount} ครั้ง`;
  const statBookingsPct = document.getElementById('dashStatBookingsPctBadge');
  if (statBookingsPct) {
    const pct = totalShiftsCount > 0 ? Math.round((totalBookingsCount / totalShiftsCount) * 100) : 0;
    statBookingsPct.innerText = `${pct}%`;
  }

  // Sync the dashboard quick-booking button when schedule is already confirmed / in CF mode
  const dashQuickBookBtn = document.getElementById('dashQuickBookBtn');
  if (dashQuickBookBtn) {
    const isConfirmed = !!(monthState && monthState.isConfirmed);
    if (isConfirmed) {
      const vacantList = typeof getVacantShifts === 'function' ? getVacantShifts() : [];
      dashQuickBookBtn.className = 'dash-cf-redirect-btn px-4 py-2 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap cursor-pointer';
      if (vacantList.length > 0) {
        dashQuickBookBtn.title = 'จัดตารางเวรแล้ว — คลิกเพื่อเปิดหน้าจองเวรว่าง (โหมด CF)';
        dashQuickBookBtn.innerHTML = `<span class="dash-cf-bolt-tile inline-flex items-center justify-center w-5 h-5 rounded-lg bg-white/95 shadow-xs shrink-0"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="#f59e0b" stroke="#ea580c" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"/></svg></span><span>จองเวรว่าง (CF · ${vacantList.length})</span>`;
      } else {
        dashQuickBookBtn.title = 'จัดตารางเวรครบแล้ว — คลิกเพื่อดูสถานะระบบ CF';
        dashQuickBookBtn.innerHTML = `<span class="text-sm leading-none">🔒</span><span>จัดเวรแล้ว (โหมด CF)</span>`;
      }
    } else {
      dashQuickBookBtn.className = 'btn-glass-primary px-4 py-2 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap cursor-pointer';
      dashQuickBookBtn.title = 'เปิดฟอร์มจองเวรหลายวันพร้อมกัน';
      dashQuickBookBtn.innerHTML = `<span class="text-base">✍️</span><span>จองหลายวันพร้อมกัน</span>`;
    }
  }

  if (!isGridMode && typeof renderPublicDashboardDailyCards === 'function') {
    renderPublicDashboardDailyCards(dayShiftIndex);
    dirtyPublicCalViews.daily = false;
    dirtyPublicCalViews.grid = true;
  } else {
    dirtyPublicCalViews.grid = false;
    dirtyPublicCalViews.daily = true;
  }
  updateCalendarViewDisplay();
}

window.setCalendarViewMode = function (mode) {
  calendarViewMode = mode;
  try { localStorage.setItem('nurse_cal_view_mode', mode); } catch (e) { }
  if (dirtyPublicCalViews[mode]) {
    renderPublicDashboard();
    return;
  }
  updateCalendarViewDisplay();
};

function updateCalendarViewDisplay() {
  const dailyCont = document.getElementById('mainCalendarDailyContainer');
  const gridCont = document.getElementById('mainCalendarGridContainer');
  const btnDaily = document.getElementById('calViewDailyBtn');
  const btnGrid = document.getElementById('calViewGridBtn');

  const activeBtnClass = "btn-glass-primary flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black";
  const inactiveBtnClass = "btn-glass flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold";

  if (calendarViewMode === 'daily') {
    if (dailyCont) dailyCont.classList.remove('hidden');
    if (gridCont) gridCont.classList.add('hidden');
    if (btnDaily) btnDaily.className = activeBtnClass;
    if (btnGrid) btnGrid.className = inactiveBtnClass;
  } else {
    if (gridCont) gridCont.classList.remove('hidden');
    if (dailyCont) dailyCont.classList.add('hidden');
    if (btnGrid) btnGrid.className = activeBtnClass;
    if (btnDaily) btnDaily.className = inactiveBtnClass;
  }
}

function renderPublicDashboardDailyCards(precomputedIndex) {
  const dailyContainer = document.getElementById('mainCalendarDailyContainer');
  if (!dailyContainer) return;

  const daysCount = getDaysCount(currentYear, currentMonth);
  const todayNow = new Date();
  const isConfirmed = Boolean(monthState && monthState.isConfirmed);
  const monthName = THAI_MONTHS[currentMonth] || '';
  const dayShiftIndex = precomputedIndex || buildDayShiftIndex();

  const shiftSvgMap = {
    M: `<svg class="w-4 h-4 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4.2" fill="rgba(255,255,255,0.45)" stroke="#ffffff" stroke-width="1.75"/>
          <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.55 1.55M17.55 17.55l1.55 1.55M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.55-1.55M17.55 6.45l1.55-1.55" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round"/>
        </svg>`,
    A: `<svg class="w-4 h-4 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="none">
          <path d="M17 16a5 5 0 0 0-10 0" fill="rgba(255,255,255,0.45)" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round"/>
          <path d="M12 4.5v2.5M5.8 7.8l1.7 1.7M18.2 7.8l-1.7 1.7M3.5 16h17M6.5 19.5h11" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round"/>
        </svg>`,
    N: `<svg class="w-4 h-4 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="none">
          <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" fill="rgba(255,255,255,0.42)" stroke="#ffffff" stroke-width="1.75" stroke-linejoin="round"/>
          <circle cx="17.2" cy="6.2" r="1.15" fill="#fde047"/>
          <path d="M15.2 9.4h1.6m-.8-.8v1.6" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
        </svg>`
  };

  let html = '';

  for (let d = 1; d <= daysCount; d++) {
    const dt = new Date(currentYear, currentMonth, d);
    const dayOfWeek = dt.getDay();
    const dayInfo = CALENDAR_HEADERS[dayOfWeek];
    const dayName = dayInfo.th;
    const dayShort = dayInfo.short;
    const isSunday = (dayOfWeek === 0);
    const isSaturday = (dayOfWeek === 6);
    const holiday = getThaiHoliday(currentYear, currentMonth, d);
    const isToday = (d === todayNow.getDate() && currentMonth === todayNow.getMonth() && currentYear === todayNow.getFullYear());

    const activeShiftsThisDay = (typeof getActiveShiftsForDay === 'function')
      ? getActiveShiftsForDay(d)
      : (shiftMode === 2 ? ['M', 'A'] : ['M', 'A', 'N']);

    let totalDayShifts = activeShiftsThisDay.length;
    let coveredDayShifts = 0;
    let shiftRowsHtml = '';
    const dayBucket = dayShiftIndex[d];

    activeShiftsThisDay.forEach(s => {
      const shiftObj = SHIFTS[s];
      const assigned = (dayBucket && dayBucket[s]) ? dayBucket[s] : [];
      const count = assigned.length;
      const isUnassigned = (count === 0);
      if (!isUnassigned) coveredDayShifts++;

      if (dashboardShiftFilter === 'UNASSIGNED' && !isUnassigned) return;
      if (dashboardShiftFilter === 'M' && s !== 'M') return;
      if (dashboardShiftFilter === 'A' && s !== 'A') return;
      if (dashboardShiftFilter === 'N' && s !== 'N') return;

      const nurseChipsHtml = assigned.slice(0, 3).map(n => {
        const bg = n.color || '#2563eb';
        const fg = n.textColor || '#ffffff';
        return `<span class="daily-nurse-chip inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-lg text-[10px] font-black tabular-nums shadow-2xs ring-1 ring-white/85 dark:ring-slate-900/70" style="background-color:${bg}; color:${fg};" title="#${n.num} ${n.name}">#${n.num}</span>`;
      }).join('') + (assigned.length > 3
        ? `<span class="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-lg text-[10px] font-black tabular-nums bg-white/85 dark:bg-slate-700/90 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-600/70">+${assigned.length - 3}</span>`
        : '');

      const shiftStatusHtml = isUnassigned
        ? `<span class="daily-status-pill daily-status-vacant inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-black tabular-nums">
             <span class="daily-vacant-dot w-2 h-2 rounded-full bg-rose-500 shrink-0" aria-hidden="true"></span>
             <span>${isConfirmed ? 'CF ว่าง · 0' : 'ว่าง · 0 คน'}</span>
           </span>`
        : `<span class="daily-status-pill daily-status-filled inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-black tabular-nums">
             <span>${count} คน</span>
           </span>`;

      shiftRowsHtml += `
        <button type="button"
          class="daily-shift-glass-row daily-shift-type-${s} ${isUnassigned ? 'is-unassigned' : 'is-assigned'} w-full text-left flex items-center justify-between gap-2.5 p-2.5 sm:p-3 rounded-2xl cursor-pointer group"
          onclick="handleShiftClick(${d}, '${s}')">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="daily-shift-icon-tile daily-shift-icon-${s} w-9 h-9 rounded-xl flex items-center justify-center shrink-0" aria-hidden="true">
              ${shiftSvgMap[s] || shiftObj.icon}
            </span>
            <div class="min-w-0">
              <div class="font-heading font-extrabold text-xs sm:text-[13px] text-slate-800 dark:text-slate-100 leading-tight truncate">${shiftObj.name}</div>
              <div class="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums mt-0.5 truncate">${shiftObj.time}</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            ${assigned.length > 0 ? `<div class="hidden sm:flex items-center gap-1">${nurseChipsHtml}</div>` : ''}
            ${shiftStatusHtml}
            <svg class="daily-shift-chevron w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6"/>
            </svg>
          </div>
        </button>
      `;
    });

    if (!shiftRowsHtml) {
      shiftRowsHtml = `
        <div class="daily-empty-filter-note rounded-2xl px-3.5 py-3 text-center text-xs font-bold text-slate-500 dark:text-slate-400">
          ไม่มีรายการเวรที่ตรงกับตัวกรองในวันนี้
        </div>
      `;
    }

    const coveragePct = totalDayShifts > 0 ? Math.round((coveredDayShifts / totalDayShifts) * 100) : 0;
    const ringCircumference = 94.25; // 2 * PI * 15
    const ringOffset = ringCircumference - (coveragePct / 100) * ringCircumference;
    const ringStrokeColor = coveragePct === 100 ? '#10b981' : (coveragePct === 0 ? '#f43f5e' : '#0ea5e9');
    const barThemeClass = coveragePct === 100 ? 'is-full' : (coveragePct === 0 ? 'is-empty' : 'is-partial');

    const cardDayThemeClass = isToday
      ? 'daily-card-today'
      : (holiday ? 'daily-card-holiday' : (isSunday ? 'daily-card-sunday' : (isSaturday ? 'daily-card-saturday' : 'daily-card-weekday')));

    const dateTileThemeClass = (holiday || isSunday)
      ? 'daily-date-tile-rose'
      : (isSaturday ? 'daily-date-tile-violet' : 'daily-date-tile-sky');

    const dailyHolidayHtml = holiday
      ? `<span class="daily-holiday-tag inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10.5px] font-extrabold truncate max-w-[165px]" title="${holiday.name}">✨ ${holiday.shortName || holiday.name}</span>`
      : '';

    const todayBadgeHtml = isToday
      ? `<span class="daily-today-tag inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-black tracking-wide">วันนี้</span>`
      : '';

    const staggerDelay = Math.min((d - 1) * 18, 260);

    html += `
      <div class="daily-agenda-glass-card ${cardDayThemeClass} rounded-3xl p-3.5 sm:p-4 flex flex-col gap-3" style="--daily-enter-delay: ${staggerDelay}ms;">
        <div class="relative z-10 flex items-center justify-between gap-2.5">
          <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div class="daily-date-tile ${dateTileThemeClass} w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex flex-col items-center justify-center text-white shrink-0">
              <span class="font-heading font-black text-base sm:text-lg leading-none tabular-nums">${d}</span>
              <span class="text-[9.5px] font-extrabold leading-none mt-0.5 opacity-95">${dayShort}</span>
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <h4 class="font-heading font-extrabold text-sm sm:text-[15px] text-slate-900 dark:text-white tracking-tight truncate">
                  วัน${dayName}ที่ ${d} ${monthName}
                </h4>
                ${todayBadgeHtml}
              </div>
              <div class="flex items-center gap-1.5 flex-wrap mt-0.5">
                <span class="text-[11px] font-bold text-slate-500 dark:text-slate-300 tabular-nums">จองแล้ว ${coveredDayShifts}/${totalDayShifts} เวร</span>
                ${dailyHolidayHtml}
              </div>
            </div>
          </div>

          <div class="daily-coverage-ring relative w-10 h-10 shrink-0 flex items-center justify-center" title="ความครอบคลุมเวรวันนี้ ${coveragePct}%">
            <svg class="w-10 h-10 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="15" fill="none" class="daily-ring-track" stroke-width="3.2" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="${ringStrokeColor}" stroke-width="3.2" stroke-linecap="round"
                stroke-dasharray="${ringCircumference}" stroke-dashoffset="${ringOffset}" />
            </svg>
            <span class="absolute text-[9.5px] font-black tabular-nums text-slate-700 dark:text-slate-200">${coveragePct}%</span>
          </div>
        </div>

        <div class="daily-progress-track relative z-10 w-full h-1.5 rounded-full overflow-hidden" aria-hidden="true">
          <div class="daily-progress-fill ${barThemeClass} h-full rounded-full" style="width: ${coveragePct}%;"></div>
        </div>

        <div class="relative z-10 space-y-2">${shiftRowsHtml}</div>
      </div>
    `;
  }
  dailyContainer.innerHTML = html;
}

window.handleShiftClick = function (day, shift) {
  const shiftObj = SHIFTS[shift];
  const dt = new Date(currentYear, currentMonth, day);
  const dayName = CALENDAR_HEADERS[dt.getDay()].th;

  if (!currentUser) {
    openNurseLoginModal({ day, shift });
    return;
  }

  if (currentUser.role === 'admin') {
    openAdminShiftQuickManageModal(day, shift);
    return;
  }

  if (currentUser.role === 'nurse') {
    if (monthState && monthState.isConfirmed) {
      window.showToast?.("🔒 ยืนยันแล้ว กรุณาจองผ่านโหมด CF");
      if (typeof openFastClaimModal === 'function') {
        openFastClaimModal();
      }
      return;
    }

    const nurseId = currentUser.nurseId;
    const userCurrentShifts = (monthState.roster[nurseId] && monthState.roster[nurseId][day]) || [];
    const isAlreadyBooked = userCurrentShifts.includes(shift);

    activeModalShiftContext = { day, shift, nurseId, isAlreadyBooked };

    const modalIcon = document.getElementById('shiftModalIcon');
    const modalTitle = document.getElementById('shiftModalTitle');
    const modalDate = document.getElementById('shiftModalDate');

    if (modalIcon) modalIcon.innerText = shiftObj.icon;
    if (modalTitle) modalTitle.innerText = `${shiftObj.name} (${shiftObj.time})`;
    if (modalDate) modalDate.innerText = `วัน${dayName}ที่ ${day} ${THAI_MONTHS[currentMonth]} ${currentYear + 543}`;

    const bodyEl = document.getElementById('shiftModalBody');
    if (bodyEl) {
      bodyEl.innerHTML = `
        <div class="p-3 rounded-2xl ${isAlreadyBooked ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-blue-50 text-blue-900 border border-blue-200'} text-xs font-semibold">
          ${isAlreadyBooked ? '✓ คุณเลือกเวรนี้ไว้แล้ว ต้องการยกเลิกหรือไม่?' : `ต้องการเลือกจอง ${shiftObj.name} ในวันนี้หรือไม่?`}
        </div>
      `;
    }

    const footerEl = document.getElementById('shiftModalFooter');
    if (footerEl) {
      footerEl.innerHTML = isAlreadyBooked ? `
        <button onclick="closeShiftActionModal()" class="flex-1 py-2 text-slate-600 text-xs font-bold bg-slate-100 hover:bg-slate-200 rounded-xl transition">ปิด</button>
        <button onclick="confirmToggleShiftBooking(false)" class="flex-1 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition">🗑️ ยกเลิกเวร</button>
      ` : `
        <button onclick="closeShiftActionModal()" class="flex-1 py-2 text-slate-600 text-xs font-bold bg-slate-100 hover:bg-slate-200 rounded-xl transition">ยกเลิก</button>
        <button onclick="confirmToggleShiftBooking(true)" class="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition">✓ ยืนยันการเลือก</button>
      `;
    }

    document.getElementById('shiftActionModal')?.classList.remove('hidden');
  }
};

window.closeShiftActionModal = function () {
  document.getElementById('shiftActionModal')?.classList.add('hidden');
  activeModalShiftContext = null;
};

window.openAdminShiftQuickManageModal = function (day, shift) {
  const shiftObj = SHIFTS[shift];
  const dt = new Date(currentYear, currentMonth, day);
  const dayName = CALENDAR_HEADERS[dt.getDay()].th;

  const assignedNurses = NURSES.filter(n => (monthState.roster[n.id] && monthState.roster[n.id][day] || []).includes(shift));

  const modalIcon = document.getElementById('shiftModalIcon');
  const modalTitle = document.getElementById('shiftModalTitle');
  const modalDate = document.getElementById('shiftModalDate');

  if (modalIcon) modalIcon.innerText = shiftObj.icon;
  if (modalTitle) modalTitle.innerText = `🛡️ [Admin] จัดการ ${shiftObj.name}`;
  if (modalDate) modalDate.innerText = `วัน${dayName}ที่ ${day} ${THAI_MONTHS[currentMonth]} ${currentYear + 543} (${shiftObj.time})`;

  const bodyEl = document.getElementById('shiftModalBody');
  if (bodyEl) {
    bodyEl.innerHTML = `
      <div class="space-y-3">
        <div class="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div class="text-xs font-black text-slate-700 dark:text-slate-200 mb-2 flex items-center justify-between">
            <span>👥 พยาบาลที่เข้าเวรนี้ (${assignedNurses.length} ท่าน):</span>
            ${assignedNurses.length === 0 ? '<span class="text-rose-600 text-[11px] font-bold">ยังไม่มีคนเข้าเวร</span>' : ''}
          </div>
          <div class="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
            ${assignedNurses.length > 0 ? assignedNurses.map(n => `
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold text-white shadow-2xs" style="background-color: ${n.color};">
                <span>#${n.num} ${n.name.split(' ')[0]}</span>
                <button type="button" onclick="adminRemoveNurseFromShift('${n.id}', ${day}, '${shift}')" class="text-white hover:text-rose-200 font-black ml-1 cursor-pointer" title="ลบออกจากเวร">✕</button>
              </span>
            `).join('') : '<span class="text-slate-400 text-xs italic">ไม่มีข้อมูลการจองในเวรนี้</span>'}
          </div>
        </div>

        <div class="p-3 bg-blue-50/70 dark:bg-slate-800/60 rounded-2xl border border-blue-200/80 dark:border-slate-700">
          <label class="block text-xs font-bold text-blue-950 dark:text-blue-300 mb-1.5">➕ เพิ่มพยาบาลเข้าเวรนี้:</label>
          <div class="flex items-center gap-2">
            <select id="adminQuickAssignNurseSelect" class="flex-1 glass-input rounded-xl p-2 text-xs font-bold outline-none text-slate-800 dark:text-slate-100 border border-slate-300 bg-white dark:bg-slate-900">
              <option value="">-- เลือกพยาบาล --</option>
              ${NURSES.map(n => {
      const isAssigned = assignedNurses.some(an => an.id === n.id);
      return `<option value="${n.id}" ${isAssigned ? 'disabled class="text-slate-400"' : ''}>#${n.num} ${n.name} ${isAssigned ? '(อยู่ในเวรแล้ว)' : ''}</option>`;
    }).join('')}
            </select>
            <button type="button" onclick="adminAddNurseToShift(${day}, '${shift}')" class="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black shadow-xs transition cursor-pointer">
              เพิ่ม
            </button>
          </div>
        </div>
      </div>
    `;
  }

  const footerEl = document.getElementById('shiftModalFooter');
  if (footerEl) {
    footerEl.innerHTML = `
      <button onclick="closeShiftActionModal()" class="flex-1 py-2 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold transition cursor-pointer">ปิดหน้าต่าง</button>
      ${assignedNurses.length > 0 ? `
        <button onclick="adminClearEntireShift(${day}, '${shift}')" class="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition cursor-pointer">
          🗑️ ล้างทุกคนในเวรนี้
        </button>
      ` : ''}
    `;
  }

  document.getElementById('shiftActionModal')?.classList.remove('hidden');
};

async function autoSyncAdminChangeToSheet() {
  saveMonthState();
  const isConfirmed = !!(monthState && monthState.isConfirmed);
  const targetTable = isConfirmed ? 'confirmed_roster' : 'bookings';

  try {
    const rowsToInsert = [];
    Object.keys(monthState.roster || {}).forEach(nurseId => {
      const dayObj = monthState.roster[nurseId] || {};
      Object.keys(dayObj).forEach(day => {
        const shifts = dayObj[day] || [];
        if (shifts.length > 0) {
          rowsToInsert.push({
            year: currentYear,
            month: currentMonth,
            day: parseInt(day, 10),
            nurse_id: String(nurseId),
            shifts: shifts,
            ...(isConfirmed ? { claimed_at: new Date().toISOString() } : { updated_at: new Date().toISOString() })
          });
        }
      });
    });

    if (supabase) {
      await supabase.from(targetTable).delete().eq('year', currentYear).eq('month', currentMonth);
      if (rowsToInsert.length > 0) {
        const { error } = await supabase.from(targetTable).insert(rowsToInsert);
        if (error) throw error;
      }
    }
  } catch (e) {
    console.error("Supabase Admin auto-sync error:", e);
  }
}

window.adminAddNurseToShift = function (day, shift) {
  const sel = document.getElementById('adminQuickAssignNurseSelect');
  const nurseId = sel ? sel.value : null;
  if (!nurseId) {
    alert('กรุณาเลือกพยาบาลที่ต้องการเพิ่มเข้าเวร');
    return;
  }

  if (!monthState.roster[nurseId]) monthState.roster[nurseId] = {};
  if (!monthState.roster[nurseId][day]) monthState.roster[nurseId][day] = [];

  if (!monthState.roster[nurseId][day].includes(shift)) {
    monthState.roster[nurseId][day].push(shift);

    autoSyncAdminChangeToSheet();

    renderPublicDashboard();
    if (activeView === 'admin') renderAdminView();
    if (activeView === 'excel') renderExcelView('userExcelViewContent');
    openAdminShiftQuickManageModal(day, shift);
    window.showToast?.('✅ เพิ่มเวรและบันทึกแล้ว');
  }
};

window.adminRemoveNurseFromShift = function (nurseId, day, shift) {
  if (monthState.roster[nurseId] && monthState.roster[nurseId][day]) {
    monthState.roster[nurseId][day] = monthState.roster[nurseId][day].filter(s => s !== shift);
    if (monthState.roster[nurseId][day].length === 0) delete monthState.roster[nurseId][day];

    autoSyncAdminChangeToSheet();

    renderPublicDashboard();
    if (activeView === 'admin') renderAdminView();
    if (activeView === 'excel') renderExcelView('userExcelViewContent');
    openAdminShiftQuickManageModal(day, shift);
    window.showToast?.('🗑️ นำออกจากเวรแล้ว');
  }
};

window.adminClearEntireShift = function (day, shift) {
  if (!confirm(`คุณต้องการลบพยาบาลทุกคนออกจากเวรนี้ใช่หรือไม่?`)) return;

  NURSES.forEach(n => {
    if (monthState.roster[n.id] && monthState.roster[n.id][day]) {
      monthState.roster[n.id][day] = monthState.roster[n.id][day].filter(s => s !== shift);
      if (monthState.roster[n.id][day].length === 0) delete monthState.roster[n.id][day];
    }
  });

  autoSyncAdminChangeToSheet();

  renderPublicDashboard();
  if (activeView === 'admin') renderAdminView();
  if (activeView === 'excel') renderExcelView('userExcelViewContent');
  closeShiftActionModal();
  window.showToast?.('🗑️ ล้างเวรนี้แล้ว');
};

window.confirmToggleShiftBooking = function (addShift) {
  if (currentUser && currentUser.role === 'nurse' && monthState && monthState.isConfirmed) {
    alert("🔒 ตารางเวรประจำเดือนได้รับการยืนยันแล้ว ไม่อนุญาตให้แก้ไขหรือเพิ่มเวรปกติ\nกรุณาเข้าจองผ่าน 'ระบบ CF (Confirm) จองก่อนได้ก่อน'");
    closeShiftActionModal();
    if (typeof openFastClaimModal === 'function') {
      openFastClaimModal();
    }
    return;
  }

  if (!activeModalShiftContext) return;
  const { day, shift, nurseId } = activeModalShiftContext;

  if (!monthState.roster[nurseId]) monthState.roster[nurseId] = {};
  if (!monthState.roster[nurseId][day]) monthState.roster[nurseId][day] = [];

  if (addShift) {
    if (!monthState.roster[nurseId][day].includes(shift)) {
      monthState.roster[nurseId][day].push(shift);
    }
  } else {
    monthState.roster[nurseId][day] = monthState.roster[nurseId][day].filter(s => s !== shift);
    if (monthState.roster[nurseId][day].length === 0) delete monthState.roster[nurseId][day];
  }

  saveMonthState();
  closeShiftActionModal();
  renderPublicDashboard();
  if (activeView === 'personal') renderNurseCalendar();
  if (activeView === 'admin') renderAdminView();
  if (activeView === 'excel') renderExcelView('userExcelViewContent');
  window.showToast?.(addShift ? '✅ เลือกเวรแล้ว กดยืนยันเพื่อบันทึก' : '🗑️ ยกเลิกเวรแล้ว');
};

function renderNurseCalendar() {
  if (!currentUser || currentUser.role !== 'nurse') return;
  const nurseId = currentUser.nurseId;
  const daysCount = getDaysCount(currentYear, currentMonth);
  const firstDayIndex = getFirstDayIndex(currentYear, currentMonth);
  const isConfirmed = !!(monthState && monthState.isConfirmed);

  const nurseShifts = monthState.roster[nurseId] || {};
  let countM = 0, countA = 0, countN = 0;
  for (let d = 1; d <= daysCount; d++) {
    const arr = nurseShifts[d] || [];
    if (arr.includes('M')) countM++;
    if (arr.includes('A')) countA++;
    if (arr.includes('N') && shiftMode === 3) countN++;
  }
  const totalShifts = shiftMode === 3 ? (countM + countA + countN) : (countM + countA);

  const elStatM = document.getElementById('nurseStatM');
  if (elStatM) elStatM.innerText = `${countM} ครั้ง`;
  const elStatA = document.getElementById('nurseStatA');
  if (elStatA) elStatA.innerText = `${countA} ครั้ง`;
  const elStatN = document.getElementById('nurseStatN');
  if (elStatN) elStatN.innerText = `${countN} ครั้ง`;
  const elStatTotal = document.getElementById('nurseStatTotal');
  if (elStatTotal) elStatTotal.innerText = `${totalShifts} เวร (${totalShifts * 8} ชม.)`;

  const submitBtn = document.getElementById('submitNurseBookingBtn');
  if (submitBtn) {
    if (isConfirmed) {
      submitBtn.classList.add('hidden');
    } else {
      submitBtn.classList.remove('hidden');
    }
  }

  const calHeader = document.getElementById('nurseCalendarHeader');
  if (calHeader) {
    calHeader.innerHTML = CALENDAR_HEADERS.map(ch => `
      <div class="cal-header-glass py-1.5 px-1 sm:py-2 text-center rounded-xl sm:rounded-2xl border ${ch.headerClass} shadow-2xs flex flex-col items-center justify-center">
        <div class="text-xs sm:text-sm font-black tracking-tight leading-tight">${ch.th}</div>
        <div class="text-[9px] sm:text-[10px] font-bold opacity-80 font-mono leading-tight mt-0.5">${ch.en}</div>
      </div>
    `).join('');
  }

  const todayNow = new Date();
  const monthHolidays = [];
  const calGrid = document.getElementById('nurseCalendarGrid');
  let calHtml = '';
  for (let pad = 0; pad < firstDayIndex; pad++) {
    calHtml += `<div class="main-cal-empty-cell p-1 sm:p-2 flex items-start justify-end text-slate-400/60 select-none"><span class="opacity-35 font-mono text-xs">•</span></div>`;
  }

  for (let d = 1; d <= daysCount; d++) {
    const dt = new Date(currentYear, currentMonth, d);
    const dayOfWeek = dt.getDay();
    const isSunday = (dayOfWeek === 0);
    const isSaturday = (dayOfWeek === 6);
    const holiday = (typeof getThaiHoliday === 'function') ? getThaiHoliday(currentYear, currentMonth, d) : null;
    if (holiday) {
      monthHolidays.push({ day: d, name: holiday.name, shortName: holiday.shortName });
    }
    const isToday = (d === todayNow.getDate() && currentMonth === todayNow.getMonth() && currentYear === todayNow.getFullYear());

    const dayGlassClass = holiday
      ? 'cal-day-holiday'
      : (isSunday ? 'cal-day-sunday' : (isSaturday ? 'cal-day-saturday' : 'cal-day-weekday'));
    const todayClass = isToday ? 'cal-day-today' : '';
    const dateNumColor = holiday
      ? 'text-rose-600 dark:text-rose-300'
      : (isSunday ? 'text-rose-600 dark:text-rose-300' : (isSaturday ? 'text-purple-700 dark:text-purple-300' : 'text-slate-900 dark:text-white'));
    const headerBorderColor = holiday
      ? 'border-rose-200/80 dark:border-rose-700/50'
      : 'border-white/75 dark:border-slate-700/60';
    const dayTagClass = holiday
      ? 'bg-rose-100/90 dark:bg-rose-900/50 text-rose-700 dark:text-rose-200'
      : (isSunday
        ? 'bg-rose-100/80 dark:bg-rose-900/40 text-rose-700 dark:text-rose-200'
        : (isSaturday ? 'bg-purple-100/80 dark:bg-purple-900/40 text-purple-700 dark:text-purple-200' : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'));

    const holidayBadgeHtml = holiday ? `
      <div class="cal-holiday-badge" title="${holiday.name}">
        <span class="shrink-0 text-[8px] sm:text-[10px]">✨</span>
        <span class="truncate">${holiday.shortName}</span>
      </div>
    ` : '';

    const todayPillHtml = isToday
      ? `<span class="hidden md:inline-block text-[9px] font-black px-1.5 py-0.2 rounded-full bg-sky-500 text-white shadow-2xs">วันนี้</span>`
      : '';

    const dayShifts = nurseShifts[d] || [];
    let shiftsHtml = '';

    if (dayShifts.length > 0) {
      shiftsHtml = `
        <div class="space-y-1 sm:space-y-1.5 mt-1 sm:mt-1.5">
          ${dayShifts.map(s => {
        const shiftObj = SHIFTS[s] || { name: s, icon: '📅' };
        const shortLabel = s === 'M' ? 'ช' : (s === 'A' ? 'บ' : (s === 'N' ? 'ด' : s));
        let badgeStyle = 'bg-white/80 text-slate-800 border-white/90';
        if (s === 'M') badgeStyle = 'bg-gradient-to-r from-sky-100/90 to-cyan-50/90 text-sky-900 border-sky-200/90 dark:from-sky-950/70 dark:to-cyan-950/60 dark:text-sky-200 dark:border-sky-700/70';
        else if (s === 'A') badgeStyle = 'bg-gradient-to-r from-amber-100/90 to-orange-50/90 text-amber-950 border-amber-200/90 dark:from-amber-950/70 dark:to-orange-950/60 dark:text-amber-200 dark:border-amber-700/70';
        else if (s === 'N') badgeStyle = 'bg-gradient-to-r from-purple-100/90 to-indigo-50/90 text-purple-950 border-purple-200/90 dark:from-purple-950/70 dark:to-indigo-950/60 dark:text-purple-200 dark:border-purple-700/70';

        return `
              <div class="nurse-shift-pill flex items-center justify-center sm:justify-start gap-0.5 sm:gap-1.5 px-1 sm:px-2 py-0.5 sm:py-1 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold border ${badgeStyle}">
                <span class="text-[11px] sm:text-sm shrink-0 leading-none">${shiftObj.icon}</span>
                <span class="sm:hidden font-black leading-none">${shortLabel}</span>
                <span class="hidden sm:inline font-bold truncate text-xs">${shiftObj.name}</span>
              </div>
            `;
      }).join('')}
        </div>
      `;
    }

    const cursorStyle = isConfirmed ? 'cursor-default opacity-95' : 'cursor-pointer';
    const clickAction = isConfirmed ? `onclick="window.showToast?.('🔒 ยืนยันแล้ว แก้ไขไม่ได้'); openFastClaimModal();"` : `onclick="openCellEditor('${nurseId}', ${d})"`;
    const holidayTitleSuffix = holiday ? ` • ${holiday.name}` : '';
    const titleText = isConfirmed ? `ตารางเวรยืนยันแล้ว (คลิกเพื่อเปิดระบบ CF)${holidayTitleSuffix}` : `คลิกเพื่อแก้ไขหรือจองเวรวันที่ ${d}${holidayTitleSuffix}`;

    calHtml += `
      <div class="nurse-cal-day-cell border ${dayGlassClass} ${todayClass} flex flex-col justify-between ${cursorStyle}"
           ${clickAction}
           title="${titleText}">
        <div class="min-w-0">
          <div class="flex flex-col sm:flex-row items-center sm:justify-between gap-0.5 pb-1 border-b ${headerBorderColor} mb-1">
            <div class="flex items-center justify-center sm:justify-start gap-1 min-w-0">
              <span class="text-xs sm:text-lg md:text-xl font-black leading-none ${dateNumColor}">${d}</span>
              ${todayPillHtml}
            </div>
            <span class="text-[8px] sm:text-[10px] leading-none font-bold px-1 sm:px-1.5 py-0.5 rounded-md ${dayTagClass} shrink-0">
              ${CALENDAR_HEADERS[dayOfWeek].short}
            </span>
          </div>
          ${holidayBadgeHtml}
          ${shiftsHtml}
        </div>
      </div>
    `;
  }

  if (calGrid) calGrid.innerHTML = calHtml;

  const holidayStripEl = document.getElementById('nurseCalendarHolidayStrip');
  if (holidayStripEl) {
    if (monthHolidays.length > 0) {
      const monthLabel = THAI_MONTHS[currentMonth] || '';
      holidayStripEl.innerHTML = `
        <div class="flex items-center gap-2 flex-wrap">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[11px] font-black shadow-sm shadow-rose-500/25 shrink-0">
            <span>🗓️</span>
            <span>วันหยุดไทยเดือนนี้ (${monthHolidays.length})</span>
          </span>
          <div class="flex items-center gap-1.5 flex-wrap">
            ${monthHolidays.map(h => `
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/85 dark:bg-rose-950/50 border border-rose-200/80 dark:border-rose-700/60 text-rose-700 dark:text-rose-200 text-[11px] font-bold shadow-2xs" title="${h.name}">
                <span class="font-black text-rose-600 dark:text-rose-300">${h.day} ${monthLabel}</span>
                <span class="opacity-45">•</span>
                <span>${h.name}</span>
              </span>
            `).join('')}
          </div>
        </div>
      `;
      holidayStripEl.classList.remove('hidden');
    } else {
      holidayStripEl.innerHTML = '';
      holidayStripEl.classList.add('hidden');
    }
  }

  updatePendingShiftBadgeUI();
  updatePersonalCfBannerBtn();
}

function updateAdminSubViewButtons(activeSub) {
  const tabMap = {
    matrix: 'viewMatrixBtn',
    excel: 'viewExcelBtn',
    daily: 'viewDailyBtn',
    summary: 'viewSummaryBtn',
    vacancies: 'viewVacanciesBtn',
    chart: 'viewChartBtn'
  };

  const activeClass = "btn-glass-primary h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap";
  const inactiveClass = "btn-glass h-9 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap";

  Object.entries(tabMap).forEach(([subKey, btnId]) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.className = (subKey === activeSub) ? activeClass : inactiveClass;
    }
  });
}

function renderAdminView() {
  const isConfirmed = !!(monthState && monthState.isConfirmed);
  const optBtn = document.getElementById('adminOptimizeBtn');
  const autoSchedBtn = document.getElementById('adminAutoScheduleBtn');
  const unconfirmBtn = document.getElementById('adminUnconfirmBtn');
  if (optBtn && unconfirmBtn) {
    optBtn.classList.toggle('hidden', isConfirmed);
    unconfirmBtn.classList.toggle('hidden', !isConfirmed);
  }
  if (autoSchedBtn) {
    autoSchedBtn.classList.remove('hidden');
  }
  if (typeof updateAdminTimeFormButton === 'function') {
    updateAdminTimeFormButton();
  }
  if (typeof renderAutoScheduleBanner === 'function') {
    renderAutoScheduleBanner();
  }
  renderAdminSubView();
}

function renderAdminSubView() {
  updateAdminSubViewButtons(adminActiveSubView);

  ['matrix', 'excel', 'daily', 'summary', 'vacancies', 'chart'].forEach(v => {
    const sec = document.getElementById(`${v}ViewSection`);
    if (sec) sec.classList.toggle('hidden', v !== adminActiveSubView);
  });

  if (adminActiveSubView === 'matrix') renderMatrix();
  if (adminActiveSubView === 'excel') renderExcelView();
  if (adminActiveSubView === 'daily') renderDailyView();
  if (adminActiveSubView === 'summary') renderSummaryView();
  if (adminActiveSubView === 'vacancies') renderAdminVacanciesView();
  if (adminActiveSubView === 'chart') renderDutyChart();
}

function renderMatrix() {
  const daysCount = getDaysCount(currentYear, currentMonth);
  const thead = document.getElementById('matrixHeader');
  const tbody = document.getElementById('matrixBody');
  const tfoot = document.getElementById('matrixFooter');

  // 1. หัวตาราง (Thead)
  let h = `<tr>
    <th class="sticky-col-1 bg-slate-100 py-3 px-2 text-center w-10 border-r border-slate-300">#</th>
    <th class="sticky-col-2 bg-slate-100 py-3 px-3 text-left w-24 font-mono border-r border-slate-300">รหัส</th>
    <th class="sticky-col-3 bg-slate-100 py-3 px-4 text-left w-48 border-r-2 border-slate-300 whitespace-nowrap">ชื่อ - สกุล</th>`;

  for (let d = 1; d <= daysCount; d++) {
    const dt = new Date(currentYear, currentMonth, d);
    const dayOfWeek = dt.getDay();
    const isSunday = (dayOfWeek === 0);
    const isSaturday = (dayOfWeek === 6);

    // โทนสีหัวตาราง: วันอาทิตย์ (ส้ม/แดง), วันเสาร์ (ม่วง)
    let thClass = isSunday
      ? 'bg-rose-100 text-rose-800 border-rose-300'
      : (isSaturday ? 'bg-purple-100 text-purple-800 border-purple-300' : 'bg-slate-100 text-slate-700');

    h += `<th class="p-1.5 text-center min-w-[38px] border-r border-slate-200 ${thClass}">
      <div class="font-extrabold text-xs">${d}</div>
      <div class="text-[10px] font-bold opacity-80">${CALENDAR_HEADERS[dayOfWeek].short}</div>
    </th>`;
  }

  h += `
    <th class="py-3 px-2 text-center bg-sky-100 text-sky-900 border-l-2 border-slate-300 font-bold">ช</th>
    <th class="py-3 px-2 text-center bg-amber-100 text-amber-900 border-l border-slate-300 font-bold">บ</th>
    ${(typeof monthHasNightShift === 'function' ? monthHasNightShift() : shiftMode === 3) ? '<th class="py-3 px-2 text-center bg-purple-100 text-purple-900 border-l border-slate-300 font-bold">ด</th>' : ''}
    <th class="py-3 px-2 text-center bg-blue-100 text-blue-950 border-l border-slate-300 font-extrabold">รวม</th>
  </tr>`;
  if (thead) thead.innerHTML = h;

  // 2. เนื้อหาตารางรายคน (Tbody)
  let b = '';
  NURSES.forEach((nurse, idx) => {
    const nurseShifts = monthState.roster[nurse.id] || {};
    let countM = 0, countA = 0, countN = 0;
    const isEvenRow = (idx % 2 === 1);
    const rowClass = isEvenRow ? 'matrix-row matrix-row-even' : 'matrix-row matrix-row-odd';
    const stickyBg = 'matrix-sticky-cell font-medium';

    b += `<tr class="${rowClass} transition border-b border-slate-200">
      <td class="sticky-col-1 ${stickyBg} py-2 px-1.5 text-center border-r border-slate-200">
        ${renderNurseProfileAvatar(nurse, 'w-7 h-7', true)}
      </td>
      <td class="sticky-col-2 ${stickyBg} matrix-nurse-id-cell py-2.5 px-2.5 border-r border-slate-200 dark:border-slate-700 whitespace-nowrap">${nurse.id}</td>
      <td class="sticky-col-3 ${stickyBg} matrix-nurse-name-cell py-2.5 px-3 border-r-2 border-slate-300 dark:border-slate-700 whitespace-nowrap">${nurse.name}</td>`;

    for (let d = 1; d <= daysCount; d++) {
      const dt = new Date(currentYear, currentMonth, d);
      const dayOfWeek = dt.getDay();
      const isSunday = (dayOfWeek === 0);
      const isSaturday = (dayOfWeek === 6);

      // 👉 ใส่สีคอลัมน์เสาร์/อาทิตย์ตามสีหัววัน (วันเสาร์ = ม่วง, วันอาทิตย์ = แดง/กุหลาบ)
      let colWeekendClass = '';
      if (isSunday) {
        colWeekendClass = 'sunday-cell';
      } else if (isSaturday) {
        colWeekendClass = 'saturday-cell';
      }

      const dayShifts = nurseShifts[d] || [];
      let tags = '';
      dayShifts.forEach(s => {
        if (s === 'M') { countM++; tags += `<span class="shift-tag shift-m">ช</span>`; }
        if (s === 'A') { countA++; tags += `<span class="shift-tag shift-a">บ</span>`; }
        if (s === 'N') { countN++; tags += `<span class="shift-tag shift-n">ด</span>`; }
      });

      b += `<td class="p-1 text-center border-r border-slate-200 cursor-pointer transition ${colWeekendClass}" onclick="openCellEditor('${nurse.id}', ${d})">
        <div class="min-h-[26px] flex items-center justify-center gap-0.5 flex-wrap">
          ${tags || '<span class="text-slate-300 text-[10px] font-bold hover:text-blue-600">+</span>'}
        </div>
      </td>`;
    }

    const hasNight = (typeof monthHasNightShift === 'function' ? monthHasNightShift() : shiftMode === 3);
    const total = hasNight ? (countM + countA + countN) : (countM + countA);

    const styleM = countM === 0 ? 'bg-rose-100/90 text-rose-600 font-black' : 'text-sky-800 font-bold';
    const styleA = countA === 0 ? 'bg-rose-100/90 text-rose-600 font-black' : 'text-amber-800 font-bold';
    const styleN = countN === 0 ? 'bg-rose-100/90 text-rose-600 font-black' : 'text-purple-800 font-bold';
    const styleTotal = total === 0 ? 'bg-rose-200 text-rose-700 font-black ring-1 ring-rose-400 inset-0' : 'bg-blue-50/50 text-blue-950 font-black';

    b += `
      <td class="py-2 px-1 text-center border-l-2 border-slate-300 ${styleM}">${countM}</td>
      <td class="py-2 px-1 text-center border-l border-slate-300 ${styleA}">${countA}</td>
      ${hasNight ? `<td class="py-2 px-1 text-center border-l border-slate-300 ${styleN}">${countN}</td>` : ''}
      <td class="py-2 px-1 text-center border-l border-slate-300 ${styleTotal}">${total}</td>
    </tr>`;
  });
  if (tbody) tbody.innerHTML = b;

  // 3. ท้ายตาราง สรุปยอดเวรต่อวัน (Tfoot)
  let f = `<tr>
    <td colspan="3" class="sticky-col-1 bg-slate-100 py-2.5 px-3 font-bold text-slate-800 text-right border-r-2 border-slate-300">
      จำนวนเวรรวมต่อวัน:
    </td>`;

  for (let d = 1; d <= daysCount; d++) {
    const dt = new Date(currentYear, currentMonth, d);
    const dayOfWeek = dt.getDay();
    const isSunday = (dayOfWeek === 0);
    const isSaturday = (dayOfWeek === 6);

    // 👉 พื้นหลังช่องสรุปของเสาร์/อาทิตย์
    let footBg = 'bg-slate-50';
    if (isSunday) footBg = 'bg-rose-100/50 text-rose-900';
    else if (isSaturday) footBg = 'bg-purple-100/50 text-purple-900';

    const dayShiftsAllowed = (typeof getActiveShiftsForDay === 'function')
      ? getActiveShiftsForDay(d)
      : ['M', 'A', 'N'];

    let dayM = 0, dayA = 0, dayN = 0;
    NURSES.forEach(n => {
      const shifts = (monthState.roster[n.id] && monthState.roster[n.id][d]) || [];
      if (shifts.includes('M')) dayM++;
      if (shifts.includes('A')) dayA++;
      if (shifts.includes('N')) dayN++;
    });

    const textDayM = dayM === 0
      ? `<span class="inline-block px-1 rounded bg-rose-200 text-rose-700 font-black">ช: 0</span>`
      : `<span>ช: ${dayM}</span>`;

    const textDayA = dayA === 0
      ? `<span class="inline-block px-1 rounded bg-rose-200 text-rose-700 font-black">บ: 0</span>`
      : `<span>บ: ${dayA}</span>`;

    const textDayN = dayShiftsAllowed.includes('N')
      ? (dayN === 0
        ? `<span class="inline-block px-1 rounded bg-rose-200 text-rose-700 font-black">ด: 0</span>`
        : `<span>ด: ${dayN}</span>`)
      : '';

    f += `<td class="p-1 text-center border-r border-slate-200 text-[10px] space-y-0.5 ${footBg}">
      <div>${textDayM}</div>
      <div>${textDayA}</div>
      ${textDayN ? `<div>${textDayN}</div>` : ''}
    </td>`;
  }

  const hasNight = (typeof monthHasNightShift === 'function' ? monthHasNightShift() : shiftMode === 3);
  f += `<td colspan="${hasNight ? 4 : 3}" class="p-2 text-center text-xs text-slate-500 border-l-2 border-slate-300"></td></tr>`;
  if (tfoot) tfoot.innerHTML = f;
}

function renderNurseCardsModern(containerId = 'summaryNurseCardsContainer') {
  const container = document.getElementById(containerId);
  if (!container) return;
  const daysCount = getDaysCount(currentYear, currentMonth);
  const isUserExcelGlass = (containerId === 'userExcelViewContent_cards');

  const isAdmin = !!(currentUser && currentUser.role === 'admin');
  const isConfirmed = !!(monthState && monthState.isConfirmed);
  const shouldShowCount = isAdmin || isConfirmed;

  const nurseShiftCounts = {};
  NURSES.forEach(n => {
    let count = 0;
    const sObj = (monthState.roster && monthState.roster[n.id]) || {};
    for (let d = 1; d <= daysCount; d++) {
      count += (Array.isArray(sObj[d]) ? sObj[d].length : 0);
    }
    nurseShiftCounts[n.id] = count;
  });

  const half = Math.ceil(NURSES.length / 2);
  const col1 = NURSES.slice(0, half);
  const col2 = NURSES.slice(half);

  const renderCol = (list) => list.map(n => isUserExcelGlass ? `
    <div class="excel-nurse-glass-card group flex items-center justify-between gap-2.5 p-2 sm:p-2.5 pl-3 sm:pl-3.5" style="--nurse-accent: ${n.color}; --nurse-border: ${n.border};">
      <div class="flex items-center gap-2.5 min-w-0 relative z-10">
        <div class="transition-transform duration-200 group-hover:scale-105 shrink-0">
          ${renderNurseProfileAvatar(n, 'w-9 h-9', true)}
        </div>
        <div class="min-w-0">
          <div class="font-heading font-bold text-slate-900 dark:text-white text-[13px] sm:text-sm leading-snug tracking-tight truncate">${n.name}</div>
          <div class="font-heading tabular-nums text-slate-500 dark:text-slate-300/90 font-semibold text-[11px] tracking-wider leading-tight mt-0.5">${n.id}</div>
        </div>
      </div>
      <div class="shrink-0 relative z-10">
        ${shouldShowCount ? `
          <span class="px-2.5 py-1 rounded-xl text-xs font-black shadow-sm transition-transform duration-200 group-hover:scale-105 inline-flex items-baseline gap-1 tabular-nums" style="background-color: ${n.bgSoft}; color: ${n.color}; border: 1.5px solid ${n.border};">
            <span class="font-heading text-base sm:text-lg font-black leading-none tracking-tight">${nurseShiftCounts[n.id]}</span>
            <span class="text-xs font-bold leading-none">เวร</span>
          </span>
        ` : `
          <span class="px-2.5 py-1 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 bg-white/75 dark:bg-slate-800/80 border border-white/90 dark:border-slate-700 inline-flex items-center justify-center" title="รอสรุปหลังจัดเวร">
            -
          </span>
        `}
      </div>
    </div>
  ` : `
    <div class="nurse-card-modern flex items-center justify-between gap-3 p-3">
      <div class="flex items-center gap-3 min-w-0">
        ${renderNurseProfileAvatar(n, 'w-10 h-10', true)}
        <div class="min-w-0">
          <div class="font-bold text-slate-800 text-xs sm:text-sm truncate">${n.name}</div>
          <div class="font-mono text-slate-500 font-bold text-[11px]">${n.id}</div>
        </div>
      </div>
      <div class="shrink-0">
        ${shouldShowCount ? `
          <span class="px-3 py-1 rounded-xl text-xs font-black shadow-xs" style="background-color: ${n.bgSoft}; color: ${n.color}; border: 1px solid ${n.border};">
            ${nurseShiftCounts[n.id]}
          </span>
        ` : `
          <span class="px-2.5 py-1 rounded-xl text-xs font-bold text-slate-400 bg-slate-100 border border-slate-200" title="รอสรุปหลังจัดเวร">
            -
          </span>
        `}
      </div>
    </div>
  `).join('');

  if (isUserExcelGlass) {
    container.innerHTML = `
      <div class="excel-glass-card excel-glass-card-delay rounded-3xl p-3.5 sm:p-5">
        <div class="flex items-center justify-between mb-3 pb-2.5 border-b border-white/70 dark:border-slate-700/60">
          <span class="font-black text-xs sm:text-sm text-sky-900 dark:text-sky-200 flex items-center gap-2">
            <span class="w-7 h-7 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white inline-flex items-center justify-center text-sm shadow-sm">🎴</span>
            <span>หมายเลข และ รายชื่อพยาบาล</span>
          </span>
          <span class="text-xs font-extrabold text-sky-800 dark:text-sky-200 bg-white/80 dark:bg-slate-800/80 border border-white dark:border-slate-700 px-3 py-1 rounded-xl shadow-2xs">พยาบาล ${NURSES.length} ท่าน</span>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-2.5">
          <div class="space-y-2">${renderCol(col1)}</div>
          <div class="space-y-2">${renderCol(col2)}</div>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="glass-card rounded-3xl p-5 md:p-6 border border-white/80 shadow-md">
      <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
        <span class="font-black text-xs text-blue-900">🎴 หมายเลข และ รายชื่อพยาบาล</span>
        <span class="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-xl">พยาบาล ${NURSES.length} ท่าน</span>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="space-y-2.5">${renderCol(col1)}</div>
        <div class="space-y-2.5">${renderCol(col2)}</div>
      </div>
    </div>
  `;
}

function renderExcelView(targetContainerId = 'excelRosterContainer') {
  const container = document.getElementById(targetContainerId);
  if (!container) return;

  const isUserExcelGlass = (targetContainerId === 'userExcelViewContent');
  const daysCount = getDaysCount(currentYear, currentMonth);
  const monthTitle = `ตารางเวรพยาบาล ประจำเดือน ${THAI_MONTHS[currentMonth]} ${currentYear + 543}`;
  const isConfirmed = !!(monthState && monthState.isConfirmed);

  let thDaysHtml = '';
  for (let d = 1; d <= daysCount; d++) {
    const dt = new Date(currentYear, currentMonth, d);
    const dayOfWeek = dt.getDay();
    const isSunday = (dayOfWeek === 0);
    const isSaturday = (dayOfWeek === 6);
    const isWeekend = (isSunday || isSaturday);
    const holiday = (typeof getThaiHoliday === 'function') ? getThaiHoliday(currentYear, currentMonth, d) : null;

    if (isUserExcelGlass) {
      const thStyle = holiday
        ? 'bg-gradient-to-b from-rose-100/95 to-amber-50/90 dark:from-rose-950/75 dark:to-slate-900 text-rose-700 dark:text-rose-200'
        : (isSunday
          ? 'bg-rose-100/80 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
          : (isSaturday
            ? 'bg-purple-100/80 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300'
            : 'bg-sky-50/75 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100'));
      thDaysHtml += `
        <th class="p-1.5 text-center min-w-[44px] border border-slate-200/80 dark:border-slate-700 font-black text-xs ${thStyle}" ${holiday ? `title="${holiday.name}"` : ''}>
          <div class="text-xs md:text-sm">${d}</div>
          <div class="text-[9px] font-bold opacity-80">${CALENDAR_HEADERS[dayOfWeek].short}${holiday ? '✨' : ''}</div>
        </th>
      `;
    } else {
      thDaysHtml += `
        <th class="p-1.5 text-center min-w-[42px] border border-slate-300 font-black text-xs ${isWeekend ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-800'}">
          <div class="text-xs md:text-sm">${d}</div>
          <div class="text-[9px] font-bold opacity-75">${CALENDAR_HEADERS[dayOfWeek].short}</div>
        </th>
      `;
    }
  }

  // กำหนดแถวเวรที่ต้องแสดงผล: ถ้าเป็นโหมด 2 เวรจะมีแค่ M, A แต่ถ้าเป็นโหมด 3 เวรหรือ custom ให้แสดงแถว N ด้วย
  const hasNightInMonth = (typeof monthHasNightShift === 'function')
    ? monthHasNightShift()
    : (shiftMode !== 2);

  const shiftDefs = !hasNightInMonth
    ? [{ key: 'M', name: 'เช้า', time: '08.30-16.30', icon: '☀️' }, { key: 'A', name: 'บ่าย', time: '16.30-00.30', icon: '⛅' }]
    : [{ key: 'M', name: 'เช้า', time: '08.30-16.30', icon: '☀️' }, { key: 'A', name: 'บ่าย', time: '16.30-00.30', icon: '⛅' }, { key: 'N', name: 'ดึก', time: '00.30-08.30', icon: '🌙' }];

  let tbodyRowsHtml = '';
  shiftDefs.forEach(sDef => {
    let dayTds = '';
    for (let d = 1; d <= daysCount; d++) {
      let cellContent = '-';
      let cellBgClass = '';

      // =========================================================================
      // 👉 ข้อ 2.5: ตรวจสอบเวรรายวัน หากเป็นเวรดึก (N) แต่วันนั้นยังไม่เริ่มมีเวรดึก ให้ปิดช่องเป็นแถบทึบ (-)
      // =========================================================================
      const dayShifts = (typeof getActiveShiftsForDay === 'function')
        ? getActiveShiftsForDay(d)
        : (shiftMode === 2 ? ['M', 'A'] : ['M', 'A', 'N']);

      if (sDef.key === 'N' && !dayShifts.includes('N')) {
        cellContent = '<span class="text-slate-300 dark:text-slate-600 font-bold">-</span>';
        cellBgClass = 'bg-slate-100/70 dark:bg-slate-800/60 select-none';
      } else if (isConfirmed) {
        const assigned = NURSES.filter(n => (monthState.roster[n.id] && monthState.roster[n.id][d] || []).includes(sDef.key));
        if (assigned.length > 0) {
          cellContent = assigned.map(n => `
            <span class="nurse-num-badge w-7 h-7 text-xs font-black shadow-xs inline-flex items-center justify-center rounded-lg" style="background-color: ${n.color}; color: ${n.textColor};">
              ${n.num}
            </span>
          `).join(' ');
        } else {
          cellContent = '<span class="text-rose-500 font-bold text-xs">ว่าง</span>';
        }
      }

      dayTds += `<td class="p-1.5 text-center border ${isUserExcelGlass ? 'border-slate-200/80 dark:border-slate-700/80' : 'border-slate-300'} ${cellBgClass}">${cellContent}</td>`;
    }

    const formattedTime = isUserExcelGlass ? sDef.time.replace(/\s*-\s*/g, '–') : sDef.time;
    tbodyRowsHtml += `
      <tr>
        <td class="py-2.5 px-3 font-bold text-xs border ${isUserExcelGlass ? 'border-slate-200/80 dark:border-slate-700/80 bg-white/75 dark:bg-slate-800/80 text-slate-800 dark:text-white' : 'border-slate-300 bg-slate-50'} whitespace-nowrap">${sDef.icon} ${sDef.name}</td>
        <td class="${isUserExcelGlass ? 'py-2 px-1.5 text-center excel-shift-time-cell border border-slate-200/80 dark:border-slate-700/80 bg-white/60 dark:bg-slate-800/60' : 'py-2.5 px-3 font-mono text-xs border border-slate-300 bg-slate-50'} whitespace-nowrap">${formattedTime}</td>
        ${dayTds}
      </tr>
    `;
  });

  const cardsContainerId = `${targetContainerId}_cards`;
  if (isUserExcelGlass) {
    container.innerHTML = `
      <div class="excel-glass-card rounded-3xl p-4 sm:p-6">
        <div class="flex items-center justify-between pb-4 mb-4 border-b border-white/70 dark:border-slate-700/60 flex-wrap gap-2">
          <h3 class="text-base sm:text-lg font-black text-slate-900 dark:text-white font-heading tracking-tight flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-emerald-400 to-sky-500 shadow-sm"></span>
            <span>${monthTitle}</span>
          </h3>
        </div>
        <div class="excel-glass-table-wrap overflow-x-auto rounded-2xl">
          <table class="min-w-full text-xs text-left border-collapse bg-white/60 dark:bg-slate-900/60">
            <thead class="font-bold border-b border-slate-200/80 dark:border-slate-700">
              <tr>
                <th class="py-2.5 px-3 border border-slate-200/80 dark:border-slate-700 bg-sky-50/85 dark:bg-slate-800 text-slate-800 dark:text-slate-100">เวร</th>
                <th class="py-2 px-1.5 text-center text-[11px] w-[72px] border border-slate-200/80 dark:border-slate-700 bg-sky-50/85 dark:bg-slate-800 text-slate-800 dark:text-slate-100 whitespace-nowrap">เวลา</th>
                ${thDaysHtml}
              </tr>
            </thead>
            <tbody>${tbodyRowsHtml}</tbody>
          </table>
        </div>
        <div class="excel-storck-note-banner mt-3.5 sm:mt-4 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center gap-2.5 sm:gap-3">
          <span class="excel-storck-note-icon w-7 h-7 sm:w-8 sm:h-8 rounded-xl text-white inline-flex items-center justify-center shrink-0" aria-hidden="true">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1.5" />
              <path d="M9 12h6M12 9v6" />
            </svg>
          </span>
          <div class="min-w-0 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] leading-snug">
            <span class="excel-storck-note-label font-heading font-black tracking-tight shrink-0">หมายเหตุ</span>
            <span class="excel-storck-note-divider h-3.5 w-px shrink-0 hidden sm:inline-block" aria-hidden="true"></span>
            <span class="excel-storck-note-text font-semibold">
              วันที่ <strong class="excel-storck-note-em font-black tabular-nums">1</strong> และ <strong class="excel-storck-note-em font-black tabular-nums">15</strong> ส่งรายการ <strong class="excel-storck-note-em font-black">Storck ยา</strong> และสั่งซื้อยา
            </span>
          </div>
        </div>
      </div>
      <div id="${cardsContainerId}"></div>
    `;
  } else {
    container.innerHTML = `
      <div class="glass-card rounded-3xl p-5 md:p-6 border border-white/80 shadow-md">
        <div class="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
          <h3 class="text-lg font-black text-slate-900">${monthTitle}</h3>
          <button onclick="exportRoster()" class="px-4 py-2 bg-white border border-slate-300 text-xs font-bold rounded-xl shadow-xs cursor-pointer hover:bg-slate-50 transition">📊 ส่งออก Excel</button>
        </div>
        <div class="overflow-x-auto rounded-2xl border border-slate-300 shadow-xs mb-4">
          <table class="min-w-full text-xs text-left border-collapse bg-white">
            <thead class="bg-slate-100 font-bold border-b border-slate-300">
              <tr>
                <th class="py-2.5 px-3 border border-slate-300">เวร</th>
                <th class="py-2.5 px-3 border border-slate-300">เวลา</th>
                ${thDaysHtml}
              </tr>
            </thead>
            <tbody>${tbodyRowsHtml}</tbody>
          </table>
        </div>
      </div>
      <div id="${cardsContainerId}"></div>
    `;
  }
  renderNurseCardsModern(cardsContainerId);
}

function renderDailyView() {
  const container = document.getElementById('dailyCardsContainer');
  if (!container) return;
  const daysCount = getDaysCount(currentYear, currentMonth);
  const todayNow = new Date();
  const monthName = THAI_MONTHS[currentMonth] || '';

  const shiftSvgMap = {
    M: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4.2" fill="rgba(255,255,255,0.45)" stroke="#ffffff" stroke-width="1.75"/>
          <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.55 1.55M17.55 17.55l1.55 1.55M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.55-1.55M17.55 6.45l1.55-1.55" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round"/>
        </svg>`,
    A: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <path d="M17 16a5 5 0 0 0-10 0" fill="rgba(255,255,255,0.45)" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round"/>
          <path d="M12 4.5v2.5M5.8 7.8l1.7 1.7M18.2 7.8l-1.7 1.7M3.5 16h17M6.5 19.5h11" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round"/>
        </svg>`,
    N: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" fill="rgba(255,255,255,0.42)" stroke="#ffffff" stroke-width="1.75" stroke-linejoin="round"/>
          <circle cx="17.2" cy="6.2" r="1.15" fill="#fde047"/>
          <path d="M15.2 9.4h1.6m-.8-.8v1.6" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
        </svg>`
  };

  let html = '';

  for (let d = 1; d <= daysCount; d++) {
    const dt = new Date(currentYear, currentMonth, d);
    const dayOfWeek = dt.getDay();
    const dayInfo = CALENDAR_HEADERS[dayOfWeek];
    const dayName = dayInfo.th;
    const dayShort = dayInfo.short;
    const isSunday = (dayOfWeek === 0);
    const isSaturday = (dayOfWeek === 6);
    const holiday = getThaiHoliday(currentYear, currentMonth, d);
    const isToday = (d === todayNow.getDate() && currentMonth === todayNow.getMonth() && currentYear === todayNow.getFullYear());

    const activeShifts = (typeof getActiveShiftsForDay === 'function')
      ? getActiveShiftsForDay(d)
      : (shiftMode === 2 ? ['M', 'A'] : ['M', 'A', 'N']);

    let coveredCount = 0;
    let totalAssignedCount = 0;
    let shiftRowsHtml = '';

    activeShifts.forEach(s => {
      const shiftObj = SHIFTS[s];
      const shiftNurses = NURSES.filter(n => {
        const shifts = (monthState.roster[n.id] && monthState.roster[n.id][d]) || [];
        return shifts.includes(s);
      });

      const count = shiftNurses.length;
      const isUnassigned = (count === 0);
      if (!isUnassigned) coveredCount++;
      totalAssignedCount += count;

      const nurseBadgesHtml = count > 0
        ? `<div class="flex flex-wrap gap-1.5 mt-2">
            ${shiftNurses.map(n => {
              const firstName = (n.name || '').replace(/^(น\.ส\.|นางสาว|นาย|นาง)\s*/, '').split(' ')[0] || n.name;
              const bg = n.color || '#2563eb';
              const fg = n.textColor || '#ffffff';
              return `
                <span class="admin-daily-nurse-pill inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-extrabold shadow-2xs ring-1 ring-white/85 dark:ring-slate-900/75"
                  style="background-color: ${bg}; color: ${fg};" title="#${n.num} ${n.name}">
                  <span class="opacity-90 tabular-nums">#${n.num}</span>
                  <span class="truncate max-w-[92px]">${firstName}</span>
                </span>
              `;
            }).join('')}
          </div>`
        : `<div class="mt-1.5 text-[11px] font-bold text-rose-600/90 dark:text-rose-300/90 flex items-center gap-1.5">
            <span class="daily-vacant-dot w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" aria-hidden="true"></span>
            <span>ยังไม่มีผู้เข้าเวร • แตะเพื่อจัดเวร</span>
          </div>`;

      const statusBadgeHtml = isUnassigned
        ? `<span class="daily-status-pill daily-status-vacant inline-flex items-center px-2 py-0.5 rounded-lg text-[10.5px] font-black tabular-nums">ว่าง</span>`
        : `<span class="daily-status-pill admin-daily-count-${s} inline-flex items-center px-2 py-0.5 rounded-lg text-[10.5px] font-black tabular-nums">${count} คน</span>`;

      shiftRowsHtml += `
        <button type="button"
          class="admin-daily-shift-box daily-shift-glass-row admin-daily-shift-${s} ${isUnassigned ? 'is-unassigned' : 'is-assigned'} w-full text-left p-2.5 sm:p-3 rounded-2xl cursor-pointer group"
          onclick="openAdminShiftQuickManageModal(${d}, '${s}')"
          title="จัดการ${shiftObj.name} วันที่ ${d} ${monthName}">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="daily-shift-icon-tile daily-shift-icon-${s} w-7 h-7 rounded-xl flex items-center justify-center shrink-0" aria-hidden="true">
                ${shiftSvgMap[s] || shiftObj.icon}
              </span>
              <div class="min-w-0 flex items-baseline gap-1.5 flex-wrap">
                <span class="font-heading font-extrabold text-xs text-slate-800 dark:text-slate-100">${shiftObj.name}</span>
                <span class="text-[10px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">${shiftObj.time.replace(' น.', '')}</span>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              ${statusBadgeHtml}
              <svg class="daily-shift-chevron w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 6l6 6-6 6"/>
              </svg>
            </div>
          </div>
          ${nurseBadgesHtml}
        </button>
      `;
    });

    const coveragePct = activeShifts.length > 0 ? Math.round((coveredCount / activeShifts.length) * 100) : 0;
    const ringCircumference = 94.25;
    const ringOffset = ringCircumference - (coveragePct / 100) * ringCircumference;
    const ringStrokeColor = coveragePct === 100 ? '#10b981' : (coveragePct === 0 ? '#f43f5e' : '#0ea5e9');
    const barThemeClass = coveragePct === 100 ? 'is-full' : (coveragePct === 0 ? 'is-empty' : 'is-partial');

    const cardDayThemeClass = isToday
      ? 'daily-card-today'
      : (holiday ? 'daily-card-holiday' : (isSunday ? 'daily-card-sunday' : (isSaturday ? 'daily-card-saturday' : 'daily-card-weekday')));

    const dateTileThemeClass = (holiday || isSunday)
      ? 'daily-date-tile-rose'
      : (isSaturday ? 'daily-date-tile-violet' : 'daily-date-tile-sky');

    const holidayTagHtml = holiday
      ? `<span class="daily-holiday-tag inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10.5px] font-extrabold truncate max-w-[165px]" title="${holiday.name}">✨ ${holiday.shortName || holiday.name}</span>`
      : '';

    const todayTagHtml = isToday
      ? `<span class="daily-today-tag inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-black tracking-wide">วันนี้</span>`
      : '';

    const staggerDelay = Math.min((d - 1) * 16, 240);

    html += `
      <div class="daily-agenda-glass-card admin-daily-glass-card ${cardDayThemeClass} rounded-3xl p-3.5 sm:p-4 flex flex-col gap-3" style="--daily-enter-delay: ${staggerDelay}ms;">
        <div class="relative z-10 flex items-center justify-between gap-2.5">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="daily-date-tile ${dateTileThemeClass} w-11 h-11 rounded-2xl flex flex-col items-center justify-center text-white shrink-0">
              <span class="font-heading font-black text-base leading-none tabular-nums">${d}</span>
              <span class="text-[9.5px] font-extrabold leading-none mt-0.5 opacity-95">${dayShort}</span>
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <h4 class="font-heading font-extrabold text-sm text-slate-900 dark:text-white tracking-tight truncate">
                  วัน${dayName}ที่ ${d} ${monthName}
                </h4>
                ${todayTagHtml}
              </div>
              <div class="flex items-center gap-1.5 flex-wrap mt-0.5">
                <span class="text-[11px] font-bold text-slate-500 dark:text-slate-300 tabular-nums">จัดแล้ว ${totalAssignedCount} คน (${coveredCount}/${activeShifts.length} เวร)</span>
                ${holidayTagHtml}
              </div>
            </div>
          </div>

          <div class="daily-coverage-ring relative w-10 h-10 shrink-0 flex items-center justify-center" title="ความครอบคลุมเวรวันนี้ ${coveragePct}%">
            <svg class="w-10 h-10 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="15" fill="none" class="daily-ring-track" stroke-width="3.2" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="${ringStrokeColor}" stroke-width="3.2" stroke-linecap="round"
                stroke-dasharray="${ringCircumference}" stroke-dashoffset="${ringOffset}" />
            </svg>
            <span class="absolute text-[9.5px] font-black tabular-nums text-slate-700 dark:text-slate-200">${coveragePct}%</span>
          </div>
        </div>

        <div class="daily-progress-track relative z-10 w-full h-1.5 rounded-full overflow-hidden" aria-hidden="true">
          <div class="daily-progress-fill ${barThemeClass} h-full rounded-full" style="width: ${coveragePct}%;"></div>
        </div>

        <div class="relative z-10 space-y-2">${shiftRowsHtml}</div>
      </div>
    `;
  }
  container.innerHTML = html;
}

function renderSummaryView() {
  renderNurseCardsModern('summaryNurseCardsContainer');
  const tbody = document.getElementById('summaryTableBody');
  const tfoot = document.getElementById('summaryTableFoot');
  if (!tbody) return;

  const daysCount = getDaysCount(currentYear, currentMonth);
  const hasNight = (typeof monthHasNightShift === 'function')
    ? monthHasNightShift()
    : (shiftMode !== 2);

  const summaryNHead = document.getElementById('summaryColNHead');
  if (summaryNHead) summaryNHead.style.display = hasNight ? '' : 'none';
  const summaryIncomeNHead = document.getElementById('summaryIncomeColNHead');
  if (summaryIncomeNHead) summaryIncomeNHead.style.display = hasNight ? '' : 'none';
  const summaryRateNightNote = document.getElementById('summaryRateNightNote');
  if (summaryRateNightNote) summaryRateNightNote.style.display = hasNight ? '' : 'none';

  const RATE_M = 900;
  const RATE_A = 950;
  const RATE_N = 1000;
  const fmtBaht = (val) => Number(val || 0).toLocaleString('th-TH');

  let html = '';
  let sumM = 0, sumA = 0, sumN = 0, sumTotal = 0;
  let sumIncomeM = 0, sumIncomeA = 0, sumIncomeN = 0, sumIncomeTotal = 0;

  NURSES.forEach(nurse => {
    let m = 0, a = 0, n = 0;
    const shiftsObj = monthState.roster[nurse.id] || {};
    for (let d = 1; d <= daysCount; d++) {
      const arr = shiftsObj[d] || [];
      if (arr.includes('M')) m++;
      if (arr.includes('A')) a++;
      if (arr.includes('N') && hasNight) n++;
    }
    const total = hasNight ? (m + a + n) : (m + a);
    const incomeM = m * RATE_M;
    const incomeA = a * RATE_A;
    const incomeN = hasNight ? (n * RATE_N) : 0;
    const incomeTotal = incomeM + incomeA + incomeN;

    sumM += m;
    sumA += a;
    sumN += n;
    sumTotal += total;
    sumIncomeM += incomeM;
    sumIncomeA += incomeA;
    sumIncomeN += incomeN;
    sumIncomeTotal += incomeTotal;

    const badgeBg = nurse.color || '#2563eb';
    const badgeFg = nurse.textColor || '#ffffff';

    html += `
      <tr class="summary-glass-row text-xs whitespace-nowrap">
        <td class="py-2.5 px-3 text-center">
          <span class="summary-nurse-num-badge inline-flex items-center justify-center w-7 h-7 rounded-xl font-heading font-black text-xs tabular-nums shadow-xs ring-1 ring-white/85 dark:ring-slate-900/70"
            style="background-color: ${badgeBg}; color: ${badgeFg};">
            ${nurse.num}
          </span>
        </td>
        <td class="py-2.5 px-3 font-heading font-semibold tabular-nums tracking-wide text-slate-500 dark:text-slate-400">${nurse.id}</td>
        <td class="py-2.5 px-3 font-heading font-bold text-slate-900 dark:text-white">${nurse.name}</td>
        <td class="py-2.5 px-3 text-center font-bold tabular-nums text-sky-700 dark:text-sky-300 bg-sky-50/35 dark:bg-sky-950/15">${m}</td>
        <td class="py-2.5 px-3 text-center font-bold tabular-nums text-amber-700 dark:text-amber-300 bg-amber-50/35 dark:bg-amber-950/15">${a}</td>
        ${hasNight ? `<td class="py-2.5 px-3 text-center font-bold tabular-nums text-violet-700 dark:text-violet-300 bg-violet-50/35 dark:bg-violet-950/15">${n}</td>` : ''}
        <td class="py-2.5 px-3 text-center bg-blue-50/40 dark:bg-blue-950/20">
          <span class="inline-flex items-center justify-center min-w-[28px] px-2 py-0.5 rounded-lg font-heading font-black tabular-nums bg-blue-100/85 dark:bg-blue-900/55 text-blue-800 dark:text-blue-200 border border-blue-200/70 dark:border-blue-700/50">${total}</span>
        </td>
        <td class="py-2.5 px-3 text-center bg-emerald-50/40 dark:bg-emerald-950/20">
          <span class="inline-flex items-center justify-center px-2 py-0.5 rounded-lg font-bold tabular-nums bg-emerald-100/85 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border border-emerald-200/70 dark:border-emerald-700/50">${total * 8} ชม.</span>
        </td>
        <td class="py-2.5 px-3 text-right font-semibold tabular-nums text-sky-900 dark:text-sky-200 border-l-2 border-sky-200/70 dark:border-slate-700/80">${fmtBaht(incomeM)}</td>
        <td class="py-2.5 px-3 text-right font-semibold tabular-nums text-amber-900 dark:text-amber-200">${fmtBaht(incomeA)}</td>
        ${hasNight ? `<td class="py-2.5 px-3 text-right font-semibold tabular-nums text-violet-900 dark:text-violet-200">${fmtBaht(incomeN)}</td>` : ''}
        <td class="py-2.5 px-3 text-right font-heading font-black tabular-nums text-teal-800 dark:text-emerald-200 bg-teal-50/65 dark:bg-teal-950/30">${fmtBaht(incomeTotal)} ฿</td>
      </tr>
    `;
  });
  tbody.innerHTML = html;

  const hdrShifts = document.getElementById('summaryHeaderTotalShifts');
  if (hdrShifts) hdrShifts.innerText = `${fmtBaht(sumTotal)} เวร`;
  const hdrIncome = document.getElementById('summaryHeaderTotalIncome');
  if (hdrIncome) hdrIncome.innerText = `${fmtBaht(sumIncomeTotal)} ฿`;

  if (tfoot) {
    tfoot.innerHTML = `
      <tr class="text-xs font-black whitespace-nowrap text-slate-900 dark:text-white">
        <td colspan="3" class="py-3 px-3 text-right font-heading">รวมทั้งหมด (${NURSES.length} ท่าน)</td>
        <td class="py-3 px-3 text-center tabular-nums text-sky-800 dark:text-sky-200">${fmtBaht(sumM)}</td>
        <td class="py-3 px-3 text-center tabular-nums text-amber-800 dark:text-amber-200">${fmtBaht(sumA)}</td>
        ${hasNight ? `<td class="py-3 px-3 text-center tabular-nums text-violet-800 dark:text-violet-200">${fmtBaht(sumN)}</td>` : ''}
        <td class="py-3 px-3 text-center tabular-nums text-blue-900 dark:text-blue-200">${fmtBaht(sumTotal)}</td>
        <td class="py-3 px-3 text-center tabular-nums text-emerald-800 dark:text-emerald-200">${fmtBaht(sumTotal * 8)} ชม.</td>
        <td class="py-3 px-3 text-right tabular-nums text-sky-900 dark:text-sky-200 border-l-2 border-sky-200/80 dark:border-slate-700">${fmtBaht(sumIncomeM)}</td>
        <td class="py-3 px-3 text-right tabular-nums text-amber-900 dark:text-amber-200">${fmtBaht(sumIncomeA)}</td>
        ${hasNight ? `<td class="py-3 px-3 text-right tabular-nums text-violet-900 dark:text-violet-200">${fmtBaht(sumIncomeN)}</td>` : ''}
        <td class="py-3 px-3 text-right tabular-nums bg-teal-100/75 dark:bg-teal-950/55">
          <span class="inline-flex items-center px-2.5 py-1 rounded-xl font-heading font-black bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-sm shadow-teal-500/30">${fmtBaht(sumIncomeTotal)} ฿</span>
        </td>
      </tr>
    `;
  }
}

function renderAdminVacanciesView() {
  const container = document.getElementById('adminVacanciesList');
  if (!container) return;
  const daysCount = getDaysCount(currentYear, currentMonth);
  const unassigned = [];

  for (let d = 1; d <= daysCount; d++) {
    getActiveShifts().forEach(s => {
      const assigned = NURSES.filter(n => (monthState.roster[n.id] && monthState.roster[n.id][d] || []).includes(s));
      if (assigned.length === 0) unassigned.push({ day: d, shift: s });
    });
  }

  if (unassigned.length === 0) {
    container.innerHTML = `<div class="p-6 text-center text-emerald-700 bg-emerald-50 rounded-2xl font-bold">🎉 ทุกเวรมีพยาบาลเลือกครบถ้วน</div>`;
    return;
  }

  container.innerHTML = `
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
      ${unassigned.map(u => `
        <div class="p-3 bg-white border border-rose-200 rounded-xl text-xs space-y-1">
          <div class="font-bold">วันที่ ${u.day}</div>
          <div class="text-rose-600 font-bold">${SHIFTS[u.shift].name} (ว่าง 0 คน)</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderDutyChart() {
  if (typeof setDutyChartMode === 'function') {
    const btnMap = {
      all: 'btnChartCompareAll',
      individual: 'btnChartIndividual',
      cumulative: 'btnChartCumulative'
    };
    const activeClass = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white shadow-xs transition cursor-pointer";
    const inactiveClass = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition cursor-pointer";
    Object.entries(btnMap).forEach(([key, btnId]) => {
      const btn = document.getElementById(btnId);
      if (btn) btn.className = (key === currentDutyChartMode) ? activeClass : inactiveClass;
    });
  }

  const canvas = document.getElementById('dutyChartCanvas');
  if (!canvas) return;
  if (typeof Chart === 'undefined') {
    ensureChartJS()
      .then(() => {
        if (activeView === 'admin' && adminActiveSubView === 'chart') {
          renderDutyChart();
        }
      })
      .catch(err => console.warn('Chart.js lazy-load failed:', err));
    return;
  }

  if (dutyChartInstance) {
    dutyChartInstance.destroy();
    dutyChartInstance = null;
  }

  const daysCount = getDaysCount(currentYear, currentMonth);
  const labels = NURSES.map(n => `#${n.num} ${n.name.split(' ')[0]}`);
  const dataM = [], dataA = [], dataN = [];

  NURSES.forEach(n => {
    let m = 0, a = 0, nt = 0;
    const sObj = monthState.roster[n.id] || {};
    for (let d = 1; d <= daysCount; d++) {
      const arr = sObj[d] || [];
      if (arr.includes('M')) m++;
      if (arr.includes('A')) a++;
      if (arr.includes('N') && shiftMode === 3) nt++;
    }
    dataM.push(m);
    dataA.push(a);
    dataN.push(nt);
  });

  const ctx = canvas.getContext('2d');
  dutyChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'เวรเช้า (M)', data: dataM, backgroundColor: '#0284c7' },
        { label: 'เวรบ่าย (A)', data: dataA, backgroundColor: '#f59e0b' },
        ...(shiftMode === 3 ? [{ label: 'เวรดึก (N)', data: dataN, backgroundColor: '#8b5cf6' }] : [])
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } }
    }
  });
}

let currentDutyChartMode = 'all';

window.setDutyChartMode = function (mode) {
  currentDutyChartMode = mode;

  const btnMap = {
    all: 'btnChartCompareAll',
    individual: 'btnChartIndividual',
    cumulative: 'btnChartCumulative'
  };

  const activeClass = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white shadow-xs transition cursor-pointer";
  const inactiveClass = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition cursor-pointer";

  Object.entries(btnMap).forEach(([key, btnId]) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.className = (key === mode) ? activeClass : inactiveClass;
    }
  });

  if (typeof renderDutyChart === 'function') {
    renderDutyChart();
  }
};

// 1. ฟังก์ชันอัปเดตสีพื้นหลังและการเรืองแสงของการ์ดตามสถานะ Checkbox
function updateCellEditCardHighlight() {
  const shiftConfigs = [
    {
      cbId: 'cellShiftM',
      activeClasses: ['border-sky-400', 'dark:border-sky-500', 'bg-sky-100/70', 'dark:bg-sky-950/40', 'ring-2', 'ring-sky-300/40']
    },
    {
      cbId: 'cellShiftA',
      activeClasses: ['border-amber-400', 'dark:border-amber-500', 'bg-amber-100/70', 'dark:bg-amber-950/40', 'ring-2', 'ring-amber-300/40']
    },
    {
      cbId: 'cellShiftN',
      activeClasses: ['border-purple-400', 'dark:border-purple-500', 'bg-purple-100/70', 'dark:bg-purple-950/40', 'ring-2', 'ring-purple-300/40']
    }
  ];

  shiftConfigs.forEach(({ cbId, activeClasses }) => {
    const cb = document.getElementById(cbId);
    const card = cb?.closest('label');
    if (card && cb) {
      if (cb.checked) {
        card.classList.add(...activeClasses);
      } else {
        card.classList.remove(...activeClasses);
      }
    }
  });
}

// 2. ดักจับเหตุการณ์คลิกเปลี่ยน Checkbox ให้การ์ดเรืองแสงทันที
['cellShiftM', 'cellShiftA', 'cellShiftN'].forEach(id => {
  document.getElementById(id)?.addEventListener('change', updateCellEditCardHighlight);
});

// 3. ฟังก์ชัน openCellEditor เดิม (เพิ่ม updateCellEditCardHighlight() ก่อนเปิด Modal)
window.openCellEditor = function (nurseId, day) {
  if (currentUser && currentUser.role === 'nurse' && monthState && monthState.isConfirmed) {
    window.showToast?.("🔒 ยืนยันแล้ว กรุณาจองผ่านโหมด CF");
    if (typeof openFastClaimModal === 'function') {
      openFastClaimModal();
    }
    return;
  }

  activeEditNurseId = nurseId;
  activeEditDay = day;
  const nurse = NURSES.find(n => n.id === nurseId);

  const nameEl = document.getElementById('cellEditNurseName');
  const dateEl = document.getElementById('cellEditDateText');
  if (nameEl && nurse) nameEl.innerText = `${nurse.name} (${nurse.id})`;
  if (dateEl) dateEl.innerText = `วันที่ ${day} ${THAI_MONTHS[currentMonth]}`;

  const currentShifts = (monthState.roster && monthState.roster[nurseId] && (monthState.roster[nurseId][day] || monthState.roster[nurseId][String(day)])) || [];

  const cbM = document.getElementById('cellShiftM');
  const cbA = document.getElementById('cellShiftA');
  const cbN = document.getElementById('cellShiftN');

  if (cbM) cbM.checked = currentShifts.includes('M');
  if (cbA) cbA.checked = currentShifts.includes('A');
  if (cbN) cbN.checked = currentShifts.includes('N');

  // =========================================================================
  // 👉 ข้อ 2.3: ตรวจสอบรายการเวรที่เปิดในวันนั้น หากไม่มีเวรดึก (N) ให้ซ่อนและเคลียร์ค่า
  // =========================================================================
  const dayAvailableShifts = (typeof getActiveShiftsForDay === 'function')
    ? getActiveShiftsForDay(day)
    : (shiftMode === 2 ? ['M', 'A'] : ['M', 'A', 'N']);

  const cellShiftNCont = document.getElementById('cellShiftNContainer');
  if (cellShiftNCont) {
    const hasNightThisDay = dayAvailableShifts.includes('N');
    cellShiftNCont.style.display = hasNightThisDay ? 'flex' : 'none';
    if (!hasNightThisDay && cbN) {
      cbN.checked = false;
    }
  }

  // อัปเดตไฮไลต์การ์ดตามค่า Checkbox ทันทีก่อนที่โมดอลจะแสดงผล
  if (typeof updateCellEditCardHighlight === 'function') {
    updateCellEditCardHighlight();
  }

  document.getElementById('cellEditModal')?.classList.remove('hidden');
};

function closeCellEditor() {
  document.getElementById('cellEditModal')?.classList.add('hidden');
  activeEditNurseId = null;
  activeEditDay = null;
}
window.closeCellEditor = closeCellEditor;

function saveCellEditor() {
  if (!activeEditNurseId || !activeEditDay) return;

  const newShifts = [];
  if (document.getElementById('cellShiftM')?.checked) newShifts.push('M');
  if (document.getElementById('cellShiftA')?.checked) newShifts.push('A');
  if (shiftMode === 3 && document.getElementById('cellShiftN')?.checked) newShifts.push('N');

  if (!monthState.roster) monthState.roster = {};
  if (!monthState.roster[activeEditNurseId]) monthState.roster[activeEditNurseId] = {};

  if (newShifts.length > 0) {
    monthState.roster[activeEditNurseId][activeEditDay] = newShifts;
  } else {
    delete monthState.roster[activeEditNurseId][activeEditDay];
    delete monthState.roster[activeEditNurseId][String(activeEditDay)];
  }

  saveMonthState();
  closeCellEditor();

  renderNurseCalendar();
  renderPublicDashboard();
  if (typeof renderMatrix === 'function') renderMatrix();
  if (typeof renderAdminView === 'function' && activeView === 'admin') renderAdminView();
  if (typeof updateAdminTimeFormButton === 'function') updateAdminTimeFormButton();
  if (typeof renderExcelView === 'function') renderExcelView('userExcelViewContent');
  if (typeof updatePendingShiftBadgeUI === 'function') updatePendingShiftBadgeUI();

  window.showToast?.('💾 อัปเดตแล้ว กดยืนยันเพื่อบันทึก');
}
window.saveCellEditor = saveCellEditor;

function clearCellShifts() {
  if (activeEditNurseId && activeEditDay && monthState.roster && monthState.roster[activeEditNurseId]) {
    delete monthState.roster[activeEditNurseId][activeEditDay];
    delete monthState.roster[activeEditNurseId][String(activeEditDay)];
  }

  saveMonthState();
  closeCellEditor();

  renderNurseCalendar();
  renderPublicDashboard();
  if (typeof renderMatrix === 'function') renderMatrix();
  if (typeof renderAdminView === 'function' && activeView === 'admin') renderAdminView();
  if (typeof updateAdminTimeFormButton === 'function') updateAdminTimeFormButton();
  if (typeof renderExcelView === 'function') renderExcelView('userExcelViewContent');
  if (typeof updatePendingShiftBadgeUI === 'function') updatePendingShiftBadgeUI();

  window.showToast?.('🗑️ ลบเวรวันนี้แล้ว');
}
window.clearCellShifts = clearCellShifts;

function updateBookingSelectedCountUI() {
  const countEl = document.getElementById('bookingSelectedCountText');
  const btn = document.getElementById('selectAllDatesBtn');
  const cards = document.querySelectorAll('#modalDateSelector .booking-date-btn');
  const selectedCount = document.querySelectorAll('#modalDateSelector .booking-date-btn.selected').length;
  if (countEl) {
    countEl.textContent = `เลือกแล้ว ${selectedCount} วัน`;
  }
  if (btn && cards.length > 0) {
    btn.innerText = selectedCount === cards.length ? 'ยกเลิกทั้งหมด' : 'เลือกทั้งหมด';
  }
}

function setBookingNurseDropdownOpen(isOpen) {
  const dd = document.getElementById('bookingNurseListDropdown');
  const chev = document.getElementById('bookingNurseChevron');
  if (!dd) return;
  if (isOpen) {
    dd.classList.remove('hidden');
    if (chev) chev.style.transform = 'rotate(180deg)';
  } else {
    dd.classList.add('hidden');
    if (chev) chev.style.transform = '';
  }
}

window.toggleBookingNurseDropdown = function () {
  const card = document.getElementById('bookingNurseSelectedCard');
  if (card && card.dataset.locked === 'true') return;
  const dd = document.getElementById('bookingNurseListDropdown');
  if (!dd) return;
  setBookingNurseDropdownOpen(dd.classList.contains('hidden'));
};

window.selectNurseForBooking = function (nurseId) {
  const nurse = NURSES.find(n => n.id === nurseId);
  if (!nurse) return;

  const hiddenInput = document.getElementById('modalNurseSelect');
  if (hiddenInput) hiddenInput.value = nurse.id;

  const avatarRing = document.getElementById('bookingNurseAvatarRing');
  const badgeNum = document.getElementById('bookingNurseBadgeNum');
  const badgeName = document.getElementById('bookingNurseBadgeName');
  const badgeId = document.getElementById('bookingNurseBadgeId');
  const card = document.getElementById('bookingNurseSelectedCard');
  const nurseColor = nurse.color || '#2563eb';
  const nurseTextColor = nurse.textColor || '#ffffff';

  if (avatarRing) {
    avatarRing.style.backgroundColor = nurseColor;
    avatarRing.style.border = '2px solid #ffffff';
    avatarRing.style.boxShadow = `0 0 0 2px ${nurseColor}, 0 3px 8px ${hexToRgba(nurseColor, 0.35)}`;
    const avatarImg = avatarRing.querySelector('img');
    if (avatarImg) avatarImg.src = getNurseAvatarUrl(nurse);
  }
  if (badgeNum) {
    badgeNum.innerText = nurse.num;
    badgeNum.style.backgroundColor = nurseColor;
    badgeNum.style.color = nurseTextColor;
  }
  if (badgeName) badgeName.innerText = nurse.name;
  if (badgeId) badgeId.innerText = nurse.id;
  if (card && nurse.border) {
    card.style.borderColor = nurse.border;
  }

  setBookingNurseDropdownOpen(false);
};

function renderBookingNurseDropdownList() {
  const container = document.getElementById('bookingNurseListDropdown');
  if (!container) return;

  container.innerHTML = NURSES.map(n => `
    <div onclick="selectNurseForBooking('${n.id}')"
      class="flex items-center justify-between p-2 rounded-xl hover:bg-sky-50/90 dark:hover:bg-slate-800/90 cursor-pointer transition-colors">
      <div class="flex items-center gap-3 min-w-0">
        ${renderNurseProfileAvatar(n, 'w-8 h-8', true)}
        <span class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${n.name}</span>
      </div>
      <span class="text-[10px] font-mono font-bold text-slate-400 shrink-0 tabular-nums">${n.id}</span>
    </div>
  `).join('');
}

window.handleDashboardQuickBookClick = function () {
  const isConfirmed = !!(monthState && monthState.isConfirmed);

  // ถ้ายังไม่ Login ให้เด้งไปหน้าเข้าสู่ระบบพยาบาลก่อนเสมอ
  if (!currentUser) {
    window.showToast?.(
      isConfirmed
        ? '🔐 กรุณา Login ก่อนจอง CF'
        : '🔐 กรุณา Login ก่อนจองเวร'
    );
    if (typeof openNurseLoginModal === 'function') {
      openNurseLoginModal({ postLoginAction: isConfirmed ? 'fastClaim' : 'quickBooking' });
    }
    return;
  }

  if (isConfirmed) {
    window.showToast?.('⚡ เปิดหน้าจองเวรว่าง (CF)');
    if (typeof openFastClaimModal === 'function') {
      openFastClaimModal();
    }
    return;
  }

  openBookingModal();
};

function openBookingModal() {
  const isConfirmed = !!(monthState && monthState.isConfirmed);

  if (!currentUser) {
    window.showToast?.(
      isConfirmed
        ? '🔐 กรุณา Login ก่อนจอง CF'
        : '🔐 กรุณา Login ก่อนจองเวร'
    );
    if (typeof openNurseLoginModal === 'function') {
      openNurseLoginModal({ postLoginAction: isConfirmed ? 'fastClaim' : 'quickBooking' });
    }
    return;
  }

  if (currentUser.role !== 'admin' && isConfirmed) {
    window.showToast?.('🔒 ยืนยันแล้ว จองผ่านโหมด CF');
    if (typeof openFastClaimModal === 'function') {
      openFastClaimModal();
    }
    return;
  }

  const modal = document.getElementById('bookingModal');
  const sel = document.getElementById('modalNurseSelect');
  const card = document.getElementById('bookingNurseSelectedCard');
  const changeBtn = document.getElementById('bookingNurseChangeBtn');
  const monthSubtitle = document.getElementById('bookingModalMonthSubtitle');

  if (monthSubtitle) {
    const mName = (typeof THAI_MONTHS !== 'undefined' && THAI_MONTHS[currentMonth]) ? THAI_MONTHS[currentMonth] : '';
    monthSubtitle.textContent = mName
      ? `ประจำเดือน ${mName} ${currentYear + 543}`
      : 'เลือกเวรและวันที่ต้องการปฏิบัติงาน';
  }

  renderBookingNurseDropdownList();
  setBookingNurseDropdownOpen(false);

  if (currentUser && currentUser.role === 'nurse') {
    selectNurseForBooking(currentUser.nurseId);
    if (card) {
      card.dataset.locked = 'true';
      card.classList.add('is-locked', 'cursor-default');
      card.classList.remove('cursor-pointer');
    }
    if (changeBtn) changeBtn.classList.add('hidden');
  } else {
    if (card) {
      card.dataset.locked = 'false';
      card.classList.remove('is-locked', 'cursor-default');
      card.classList.add('cursor-pointer');
    }
    if (changeBtn) changeBtn.classList.remove('hidden');

    const currentVal = sel ? sel.value : '';
    const existingNurse = NURSES.find(n => n.id === currentVal);
    if (existingNurse) {
      selectNurseForBooking(existingNurse.id);
    } else if (NURSES.length > 0) {
      selectNurseForBooking(NURSES[0].id);
    }
  }

  renderBookingModalDates();
  if (typeof syncShiftToggleVisuals === 'function') {
    syncShiftToggleVisuals();
  }
  if (modal) modal.classList.remove('hidden');
}

window.openBookingModal = openBookingModal;
window.openPersonalBookingModal = openBookingModal;

function renderBookingModalDates() {
  const container = document.getElementById('modalDateSelector');
  if (!container) return;

  const daysCount = getDaysCount(currentYear, currentMonth);
  const firstDayIndex = getFirstDayIndex(currentYear, currentMonth);
  let html = '';

  html += `<div class="col-span-7 grid grid-cols-7 gap-1.5 pb-1.5 mb-0.5 border-b border-slate-200/75 dark:border-slate-700/60">`;
  CALENDAR_HEADERS.forEach(ch => {
    const isWk = ch.isWeekend ? (ch.short === 'อา.' ? 'text-rose-600 dark:text-rose-400' : 'text-violet-600 dark:text-violet-400') : 'text-slate-600 dark:text-slate-300';
    html += `<div class="text-center text-[10px] sm:text-xs font-extrabold font-heading ${isWk}">${ch.short}</div>`;
  });
  html += `</div>`;

  for (let p = 0; p < firstDayIndex; p++) {
    html += `<div class="p-1 min-h-[42px] sm:min-h-[46px] rounded-xl bg-white/25 dark:bg-slate-800/20 opacity-30 select-none"></div>`;
  }

  for (let d = 1; d <= daysCount; d++) {
    const dt = new Date(currentYear, currentMonth, d);
    const dayOfWeek = dt.getDay();
    let weekendClass = '';
    if (dayOfWeek === 0) weekendClass = 'is-weekend is-sunday';
    else if (dayOfWeek === 6) weekendClass = 'is-weekend is-saturday';
    const animDelay = Math.min((d - 1) * 7, 140);

    html += `
      <div class="booking-date-btn ${weekendClass}" style="animation-delay: ${animDelay}ms" onclick="toggleBookingDateCard(this)">
        <input type="checkbox" name="bookingDays" value="${d}" class="sr-only">
        <span class="booking-date-dow text-[9px] sm:text-[10px] font-semibold opacity-70 leading-none">${CALENDAR_HEADERS[dayOfWeek].short}</span>
        <span class="booking-date-num text-sm sm:text-[15px] font-extrabold font-heading tabular-nums leading-tight my-0.5">${d}</span>
        <span class="date-check-badge" aria-hidden="true">✓</span>
      </div>
    `;
  }
  container.innerHTML = html;

  updateBookingSelectedCountUI();
}

window.toggleBookingDateCard = function (el) {
  const cb = el.querySelector('input[type="checkbox"]');
  if (cb) {
    cb.checked = !cb.checked;
    if (cb.checked) {
      el.classList.add('selected');
    } else {
      el.classList.remove('selected');
    }
    updateBookingSelectedCountUI();
  }
};

window.toggleSelectAllDates = function () {
  const cards = document.querySelectorAll('#modalDateSelector .booking-date-btn');
  const allChecked = Array.from(cards).every(c => c.classList.contains('selected'));
  cards.forEach(card => {
    const cb = card.querySelector('input[type="checkbox"]');
    if (allChecked) {
      card.classList.remove('selected');
      if (cb) cb.checked = false;
    } else {
      card.classList.add('selected');
      if (cb) cb.checked = true;
    }
  });
  updateBookingSelectedCountUI();
};

function closeBookingModal() {
  setBookingNurseDropdownOpen(false);
  document.getElementById('bookingModal')?.classList.add('hidden');
}
window.closeBookingModal = closeBookingModal;

document.addEventListener('click', (e) => {
  const dd = document.getElementById('bookingNurseListDropdown');
  const wrap = document.getElementById('bookingNursePickerWrap');
  if (dd && !dd.classList.contains('hidden') && wrap && !wrap.contains(e.target)) {
    setBookingNurseDropdownOpen(false);
  }
});

function handleQuickBookingSubmit(e) {
  if (e) e.preventDefault();
  const sel = document.getElementById('modalNurseSelect');

  let nurseId = '';
  if (currentUser && currentUser.role === 'nurse') {
    nurseId = currentUser.nurseId;
  } else if (sel) {
    nurseId = sel.value;
  }

  if (!nurseId) {
    alert('กรุณาเลือกพยาบาลผู้จอง');
    return;
  }

  const selectedShifts = Array.from(document.querySelectorAll('input[name="modalShift"]:checked')).map(cb => cb.value);
  if (selectedShifts.length === 0) {
    alert('กรุณาเลือกเวรอย่างน้อย 1 เวร (เช้า, บ่าย หรือดึก)');
    return;
  }

  const selectedDays = Array.from(document.querySelectorAll('input[name="bookingDays"]:checked')).map(cb => parseInt(cb.value, 10));
  if (selectedDays.length === 0) {
    alert('กรุณาเลือกวันที่ต้องการจองอย่างน้อย 1 วัน');
    return;
  }

  if (!monthState.roster) monthState.roster = {};
  if (!monthState.roster[nurseId]) monthState.roster[nurseId] = {};

  selectedDays.forEach(day => {
    if (!monthState.roster[nurseId][day]) monthState.roster[nurseId][day] = [];
    selectedShifts.forEach(shift => {
      if (!monthState.roster[nurseId][day].includes(shift)) {
        monthState.roster[nurseId][day].push(shift);
      }
    });
  });

  if (currentUser && currentUser.role === 'admin') {
    hasAdminUnsavedChanges = true;
  }

  saveMonthState();
  closeBookingModal();

  renderMatrix();
  renderPublicDashboard();
  if (activeView === 'personal') renderNurseCalendar();
  if (activeView === 'admin') renderAdminView();
  if (activeView === 'excel') renderExcelView('userExcelViewContent');

  const submitBtn = document.getElementById('adminSubmitRosterBtn');
  if (submitBtn) {
    submitBtn.classList.add('ring-4', 'ring-amber-400', 'animate-pulse');
  }

  window.showToast?.('✅ เลือกเวรแล้ว กดยืนยันด้านบน');
}

window.handleQuickBookingSubmit = handleQuickBookingSubmit;

function updatePendingShiftBadgeUI() {
  const submitBtn = document.getElementById('submitNurseBookingBtn');
  const submitBadge = document.getElementById('submitBtnPendingBadge');
  const bottomBadge = document.getElementById('bottomNavPersonalBadge');

  if (!currentUser || currentUser.role !== 'nurse') {
    if (submitBadge) { submitBadge.innerText = '0'; submitBadge.classList.add('hidden'); submitBadge.style.display = 'none'; }
    if (bottomBadge) { bottomBadge.innerText = '0'; bottomBadge.classList.add('hidden'); bottomBadge.style.display = 'none'; }
    return;
  }

  const nurseId = currentUser.nurseId;
  const currentShifts = (monthState.roster && monthState.roster[nurseId]) || {};
  const snapShifts = syncedNurseShiftsSnapshot || {};
  const daysCount = getDaysCount(currentYear, currentMonth);

  let pendingChangesCount = 0;
  for (let d = 1; d <= daysCount; d++) {
    const curDay = currentShifts[d] || currentShifts[String(d)] || [];
    const snapDay = snapShifts[d] || snapShifts[String(d)] || [];

    const added = curDay.filter(s => !snapDay.includes(s)).length;
    const removed = snapDay.filter(s => !curDay.includes(s)).length;
    pendingChangesCount += (added + removed);
  }

  if (submitBtn) {
    if (pendingChangesCount === 0) {
      submitBtn.classList.add('opacity-40', 'cursor-not-allowed', 'filter', 'grayscale-[30%]');
      submitBtn.setAttribute('data-disabled', 'true');
    } else {
      submitBtn.classList.remove('opacity-40', 'cursor-not-allowed', 'filter', 'grayscale-[30%]');
      submitBtn.removeAttribute('data-disabled');
    }
  }

  if (pendingChangesCount > 0) {
    if (submitBadge) {
      submitBadge.innerText = pendingChangesCount;
      submitBadge.classList.remove('hidden');
      submitBadge.style.display = 'flex';
    }
    if (bottomBadge) {
      bottomBadge.innerText = pendingChangesCount;
      bottomBadge.classList.remove('hidden');
      bottomBadge.style.display = 'flex';
    }
  } else {
    if (submitBadge) {
      submitBadge.innerText = '0';
      submitBadge.classList.add('hidden');
      submitBadge.style.display = 'none';
    }
    if (bottomBadge) {
      bottomBadge.innerText = '0';
      bottomBadge.classList.add('hidden');
      bottomBadge.style.display = 'none';
    }
  }
}

window.openBookingSummaryModal = function () {
  const submitBtn = document.getElementById('submitNurseBookingBtn');
  if (submitBtn && submitBtn.getAttribute('data-disabled') === 'true') {
    if (typeof window.showToast === 'function') {
      window.showToast('⚠️ ยังไม่ได้เลือกหรือแก้ไขเวร');
    } else {
      alert('คุณยังไม่ได้เลือกหรือแก้ไขเวรในเดือนนี้');
    }
    return;
  }

  currentSummaryTab = 'ALL';
  renderBookingSummaryList();
  document.getElementById('bookingSummaryModal')?.classList.remove('hidden');
};

window.closeBookingSummaryModal = function () {
  document.getElementById('bookingSummaryModal')?.classList.add('hidden');
};

window.setSummaryModalTab = function (tab) {
  currentSummaryTab = tab;
  renderBookingSummaryList();
};

function updateSummaryTabUI(countAll, countAdd, countRemove) {
  const elAll = document.getElementById('tabCountAll');
  const elAdd = document.getElementById('tabCountAdd');
  const elRemove = document.getElementById('tabCountRemove');

  if (elAll) elAll.innerText = countAll;
  if (elAdd) elAdd.innerText = countAdd;
  if (elRemove) elRemove.innerText = countRemove;

  const btnAll = document.getElementById('tabSummaryAllBtn');
  const btnAdd = document.getElementById('tabSummaryAddBtn');
  const btnRemove = document.getElementById('tabSummaryRemoveBtn');

  const activeBase = "flex-1 py-1.5 px-2 rounded-xl text-xs font-black shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer";
  const inactiveBase = "flex-1 py-1.5 px-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition flex items-center justify-center gap-1.5 cursor-pointer";

  if (btnAll) btnAll.className = (currentSummaryTab === 'ALL') ? `${activeBase} bg-white text-slate-900 dark:bg-slate-700 dark:text-white` : inactiveBase;
  if (btnAdd) btnAdd.className = (currentSummaryTab === 'ADD') ? `${activeBase} bg-emerald-600 text-white shadow-emerald-500/30` : inactiveBase;
  if (btnRemove) btnRemove.className = (currentSummaryTab === 'REMOVE') ? `${activeBase} bg-rose-600 text-white shadow-rose-500/30` : inactiveBase;
}

function renderBookingSummaryList() {
  const container = document.getElementById('bookingSummaryListContainer');
  if (!container || !currentUser || currentUser.role !== 'nurse') return;

  const nurseId = currentUser.nurseId;
  const currentShifts = (monthState.roster && monthState.roster[nurseId]) || {};
  const snapShifts = syncedNurseShiftsSnapshot || {};
  const daysCount = getDaysCount(currentYear, currentMonth);

  const allPendingChanges = [];

  for (let d = 1; d <= daysCount; d++) {
    const curDay = currentShifts[d] || [];
    const snapDay = snapShifts[d] || [];

    curDay.forEach(s => {
      if (!snapDay.includes(s)) {
        allPendingChanges.push({ day: d, shift: s, type: 'ADD' });
      }
    });

    snapDay.forEach(s => {
      if (!curDay.includes(s)) {
        allPendingChanges.push({ day: d, shift: s, type: 'REMOVE' });
      }
    });
  }

  allPendingChanges.sort((a, b) => a.day - b.day);

  const addItems = allPendingChanges.filter(x => x.type === 'ADD');
  const removeItems = allPendingChanges.filter(x => x.type === 'REMOVE');

  updateSummaryTabUI(allPendingChanges.length, addItems.length, removeItems.length);

  let displayItems = allPendingChanges;
  if (currentSummaryTab === 'ADD') displayItems = addItems;
  if (currentSummaryTab === 'REMOVE') displayItems = removeItems;

  if (displayItems.length === 0) {
    const emptyMsg = currentSummaryTab === 'ADD'
      ? 'ไม่มีรายการเวรที่เลือกเพิ่ม'
      : (currentSummaryTab === 'REMOVE' ? 'ไม่มีรายการเวรที่ขอยกเลิก' : 'ไม่มีรายการเปลี่ยนแปลงที่รอยืนยัน');

    container.innerHTML = `
      <div class="p-6 text-center text-slate-400 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs">
        ${emptyMsg}
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="space-y-1.5 max-h-64 overflow-y-auto pr-1">
      ${displayItems.map(item => {
    const dt = new Date(currentYear, currentMonth, item.day);
    const dayName = CALENDAR_HEADERS[dt.getDay()].th;
    const shiftObj = SHIFTS[item.shift] || { name: item.shift, icon: '📅', time: '' };

    const isAdd = (item.type === 'ADD');
    const actionLabel = isAdd
      ? `<span class="px-2 py-0.5 rounded-lg text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">➕ จองเพิ่ม</span>`
      : `<span class="px-2 py-0.5 rounded-lg text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-300">🗑️ ขอยกเลิก</span>`;

    let badgeBg = 'bg-sky-50 text-sky-800 border-sky-200';
    if (item.shift === 'A') badgeBg = 'bg-amber-50 text-amber-800 border-amber-200';
    if (item.shift === 'N') badgeBg = 'bg-purple-50 text-purple-800 border-purple-200';

    return `
          <div class="flex items-center justify-between p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xs">
            <div class="flex items-center gap-2.5">
              <span class="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                ${item.day}
              </span>
              <div>
                <div class="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <span>วัน${dayName}ที่ ${item.day} ${THAI_MONTHS[currentMonth]}</span>
                  ${actionLabel}
                </div>
                <div class="text-[10px] text-slate-400 font-mono">${shiftObj.time}</div>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-lg text-xs font-bold border ${badgeBg}">
                ${shiftObj.icon} ${shiftObj.name}
              </span>
              <button type="button" onclick="undoPendingShiftChange(${item.day}, '${item.shift}', '${item.type}')"
                class="w-7 h-7 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-400 border border-slate-200 flex items-center justify-center font-bold text-xs transition cursor-pointer"
                title="ยกเลิกการเปลี่ยนแปลงรายการนี้">
                ✕
              </button>
            </div>
          </div>
        `;
  }).join('')}
    </div>
  `;
}

window.undoPendingShiftChange = function (day, shift, changeType) {
  if (!currentUser || currentUser.role !== 'nurse') return;
  const nurseId = currentUser.nurseId;

  if (!monthState.roster[nurseId]) monthState.roster[nurseId] = {};
  if (!monthState.roster[nurseId][day]) monthState.roster[nurseId][day] = [];

  if (changeType === 'ADD') {
    monthState.roster[nurseId][day] = monthState.roster[nurseId][day].filter(s => s !== shift);
    if (monthState.roster[nurseId][day].length === 0) {
      delete monthState.roster[nurseId][day];
    }
  } else if (changeType === 'REMOVE') {
    if (!monthState.roster[nurseId][day].includes(shift)) {
      monthState.roster[nurseId][day].push(shift);
    }
  }

  saveMonthState();
  renderBookingSummaryList();
  renderPublicDashboard();
  if (activeView === 'personal') renderNurseCalendar();
  if (activeView === 'admin') renderAdminView();
  if (activeView === 'excel') renderExcelView('userExcelViewContent');

  const count = document.getElementById('submitBtnPendingBadge')?.innerText;
  if (!count || count === '0') {
    closeBookingSummaryModal();
  }
};

window.submitNurseBookingToSheet = async function () {
  if (!currentUser || currentUser.role !== 'nurse') return;

  const nurseId = currentUser.nurseId;
  const nurseShifts = (monthState.roster && monthState.roster[nurseId]) || {};
  const daysCount = getDaysCount(currentYear, currentMonth);

  const btnPopup = document.getElementById('btnFinalSubmitBooking');
  if (btnPopup) {
    btnPopup.disabled = true;
    btnPopup.innerHTML = `<span>⏳ กำลังบันทึก...</span>`;
  }

  try {
    if (supabase) {
      await supabase
        .from('bookings')
        .delete()
        .eq('year', currentYear)
        .eq('month', currentMonth)
        .eq('nurse_id', nurseId);

      const rowsToInsert = [];
      for (let d = 1; d <= daysCount; d++) {
        const shifts = nurseShifts[d] || nurseShifts[String(d)] || [];
        if (shifts.length > 0) {
          rowsToInsert.push({
            year: currentYear,
            month: currentMonth,
            day: d,
            nurse_id: nurseId,
            shifts: shifts,
            updated_at: new Date().toISOString()
          });
        }
      }

      if (rowsToInsert.length > 0) {
        const { error } = await supabase.from('bookings').insert(rowsToInsert);
        if (error) throw error;
      }
    }

    window.showToast?.("✅ บันทึกสำเร็จ");
    closeBookingSummaryModal();

    syncedNurseShiftsSnapshot = JSON.parse(JSON.stringify(nurseShifts));
    localStorage.setItem(`nurse_synced_shifts_${nurseId}_${currentYear}_${currentMonth}`, JSON.stringify(syncedNurseShiftsSnapshot));
    updatePendingShiftBadgeUI();

    renderNurseCalendar();
    renderPublicDashboard();
  } catch (err) {
    alert("เกิดข้อผิดพลาด: " + err.message);
  } finally {
    if (btnPopup) {
      btnPopup.disabled = false;
      btnPopup.innerHTML = `<span>💾 ยืนยันการจองตารางเวร</span>`;
    }
  }
};

let isFetchingRoster = false;
let pendingForceRosterRefresh = false;

window.fetchRosterFromSheet = async function (showLoadingToast = false, forceRefresh = false) {
  if (!supabase) return;
  if (isFetchingRoster) {
    if (forceRefresh || showLoadingToast) {
      pendingForceRosterRefresh = true;
    }
    return;
  }
  isFetchingRoster = true;
  if (showLoadingToast) {
    window.showToast?.("🔄 กำลังโหลดข้อมูลล่าสุด...");
  }

  try {
    const [, statusResult] = await Promise.all([
      typeof window.fetchNursesFromCloud === 'function' ? window.fetchNursesFromCloud(forceRefresh) : Promise.resolve(false),
      supabase
        .from('schedule_status')
        .select('is_confirmed')
        .eq('year', currentYear)
        .eq('month', currentMonth)
        .maybeSingle()
    ]);
    const { data: statusData, error: statusErr } = statusResult;

    if (statusErr) console.warn("Fetch schedule_status warning:", statusErr);

    const isConfirmed = statusData ? !!statusData.is_confirmed : false;

    const targetTable = isConfirmed ? 'confirmed_roster' : 'bookings';
    const { data, error } = await supabase
      .from(targetTable)
      .select('day, nurse_id, shifts')
      .eq('year', currentYear)
      .eq('month', currentMonth);

    if (error) throw error;

    const fetchedRoster = {};
    (data || []).forEach(row => {
      if (!fetchedRoster[row.nurse_id]) {
        fetchedRoster[row.nurse_id] = {};
      }
      fetchedRoster[row.nurse_id][row.day] = row.shifts || [];
    });

    const currentRosterStr = `${isConfirmed ? 1 : 0}|${JSON.stringify(fetchedRoster)}`;

    if (currentUser && currentUser.role === 'admin' && typeof hasAdminUnsavedChanges !== 'undefined' && hasAdminUnsavedChanges) {
      return;
    }

    if (forceRefresh || currentRosterStr !== lastKnownRosterHash) {
      lastKnownRosterHash = currentRosterStr;

      if (!monthState) monthState = {};
      monthState.isConfirmed = isConfirmed;
      monthState.roster = fetchedRoster;

      if (currentUser && currentUser.role === 'nurse') {
        const myShifts = fetchedRoster[currentUser.nurseId] || {};
        syncedNurseShiftsSnapshot = JSON.parse(JSON.stringify(myShifts));
        localStorage.setItem(`nurse_synced_shifts_${currentUser.nurseId}_${currentYear}_${currentMonth}`, JSON.stringify(syncedNurseShiftsSnapshot));

        const draftKey = `nurse_draft_${currentUser.nurseId}_${currentYear}_${currentMonth}`;
        localStorage.removeItem(draftKey);
      }

      localStorage.setItem(getStorageKey(), JSON.stringify(monthState));

      dirtyPublicCalViews.grid = true;
      dirtyPublicCalViews.daily = true;

      if (activeView === 'dashboard') renderPublicDashboard();
      else if (activeView === 'personal') renderNurseCalendar();
      else if (activeView === 'admin') renderAdminView();
      else if (activeView === 'excel') renderExcelView('userExcelViewContent');

      const fastClaimModal = document.getElementById('fastClaimModal');
      if (fastClaimModal && !fastClaimModal.classList.contains('hidden')) {
        renderFastClaimList();
      }

      if (typeof updatePendingShiftBadgeUI === 'function') {
        updatePendingShiftBadgeUI();
      }
    }

    if (showLoadingToast) {
      window.showToast?.("✅ โหลดข้อมูลสำเร็จ");
    }
  } catch (e) {
    console.error("Fetch roster error from Supabase:", e);
  } finally {
    isFetchingRoster = false;
    if (pendingForceRosterRefresh) {
      pendingForceRosterRefresh = false;
      window.fetchRosterFromSheet(false, true);
    }
  }
};

window.refreshAppDataOnEntry = async function ({ showToast = false, force = true } = {}) {
  if (currentUser && currentUser.role === 'admin' && typeof hasAdminUnsavedChanges !== 'undefined' && hasAdminUnsavedChanges) {
    return;
  }
  if (force) {
    lastKnownRosterHash = "";
    lastKnownNursesHash = "";
  }
  await Promise.all([
    typeof window.fetchRosterFromSheet === 'function' ? window.fetchRosterFromSheet(showToast, force) : Promise.resolve(),
    typeof window.loadAutoSchedules === 'function' ? window.loadAutoSchedules(true) : Promise.resolve()
  ]);
  if (typeof updateAuthUI === 'function') {
    updateAuthUI();
  }
};

setInterval(() => {
  const bookingModal = document.getElementById('bookingModal');
  const cellModal = document.getElementById('cellEditModal');
  const isBookingModalOpen = bookingModal && !bookingModal.classList.contains('hidden');
  const isCellModalOpen = cellModal && !cellModal.classList.contains('hidden');

  if (currentUser && currentUser.role === 'admin' && hasAdminUnsavedChanges) {
    return;
  }

  if (!document.hidden && !isBookingModalOpen && !isCellModalOpen && typeof window.fetchRosterFromSheet === 'function') {
    window.fetchRosterFromSheet(false);
  }
  if (!document.hidden && typeof window.loadAutoSchedules === 'function') {
    window.loadAutoSchedules(true);
  }
}, 6000);

function roundCustomHalf(val) {
  const floorVal = Math.floor(val);
  const diff = val - floorVal;
  if (diff > 0.5) return Math.ceil(val);
  if (diff < 0.5) return floorVal;
  return Number(val.toFixed(2));
}

function auditRosterIntegrity(rosterToCheck) {
  const violations = [];
  const daysCount = getDaysCount(currentYear, currentMonth);

  NURSES.forEach(n => {
    for (let d = 1; d <= daysCount; d++) {
      const assignedShifts = rosterToCheck[n.id]?.[d] || [];
      const requestedShifts = monthState.raw_roster?.[n.id]?.[d] || [];

      assignedShifts.forEach(s => {
        if (!requestedShifts.includes(s)) {
          violations.push({
            nurseId: n.id,
            nurseName: n.name,
            day: d,
            shift: s
          });
        }
      });
    }
  });

  if (violations.length > 0) {
    console.error("🚨 พบการจัดเวรผิดพลาด (ได้เวรโดยไม่ได้จอง):", violations);
    alert(`⚠️ พบข้อผิดพลาดในการจัดเวร:\nมี ${violations.length} รายการที่พยาบาลได้เวรโดยไม่ได้กดจองมา`);
    return false;
  }
  return true;
}

async function runOptimization() {
  const modal = document.getElementById('optimizeModal');
  const daysCount = getDaysCount(currentYear, currentMonth);
  const activeShifts = getActiveShifts();
  const shiftsPerDay = activeShifts.length;
  const totalSlots = daysCount * shiftsPerDay;

  showActionProgress("ระบบจัดตารางเวรอัตโนมัติ", "กำลังเตรียมฐานข้อมูลคำขอจอง...");
  updateActionProgress(5, "รวบรวมคำขอจองเดิมของพยาบาล...", "เตรียมข้อมูล (5%)", "📋");
  await new Promise(r => setTimeout(r, 120));

  if (!monthState.raw_roster || Object.keys(monthState.raw_roster).length === 0) {
    monthState.raw_roster = JSON.parse(JSON.stringify(monthState.roster || {}));
  }

  const initialRequests = {};
  NURSES.forEach(n => {
    let count = 0;
    const rObj = monthState.raw_roster[n.id] || {};
    for (let d = 1; d <= daysCount; d++) {
      count += (rObj[d] || []).filter(s => activeShifts.includes(s)).length;
    }
    initialRequests[n.id] = count;
  });

  const participatingNurses = NURSES.filter(n => (initialRequests[n.id] || 0) > 0);
  if (participatingNurses.length === 0) {
    closeActionProgress(0);
    alert('⚠️ ยังไม่มีพยาบาลท่านใดกดเลือกเวรในเดือนนี้');
    return;
  }

  let assignedSlotsCount = 0;
  for (let d = 1; d <= daysCount; d++) {
    activeShifts.forEach(s => {
      const hasReq = participatingNurses.some(n => {
        const shifts = (monthState.raw_roster[n.id] && monthState.raw_roster[n.id][d]) || [];
        return shifts.includes(s);
      });
      if (hasReq) assignedSlotsCount++;
    });
  }

  const rawAvg = assignedSlotsCount / participatingNurses.length;
  const targetAvg = roundCustomHalf(rawAvg);

  const optimizedRoster = {};
  NURSES.forEach(n => { optimizedRoster[n.id] = {}; });
  const currentAssignedCount = {};
  participatingNurses.forEach(n => { currentAssignedCount[n.id] = 0; });

  function canAssign(nurseId, day, shift) {
    const todayShifts = optimizedRoster[nurseId][day] || [];
    if (todayShifts.length >= 2) return false;
    if (shift === 'M' && day > 1) {
      const prevShifts = optimizedRoster[nurseId][day - 1] || [];
      if (prevShifts.includes('A') && prevShifts.includes('N')) return false;
    }
    if ((shift === 'A' || shift === 'N') && day < daysCount) {
      const nextShifts = optimizedRoster[nurseId][day + 1] || [];
      const willHaveAN = (shift === 'A' && todayShifts.includes('N')) || (shift === 'N' && todayShifts.includes('A'));
      if (willHaveAN && nextShifts.includes('M')) return false;
    }
    return true;
  }

  const availableSlots = [];
  for (let d = 1; d <= daysCount; d++) {
    activeShifts.forEach(s => {
      const applicants = participatingNurses.filter(n => {
        const userDayShifts = (monthState.raw_roster[n.id] && monthState.raw_roster[n.id][d]) || [];
        return userDayShifts.includes(s);
      });
      if (applicants.length > 0) availableSlots.push({ day: d, shift: s, applicants });
    });
  }

  availableSlots.sort((a, b) => a.applicants.length - b.applicants.length);
  const totalProcessSlots = availableSlots.length;

  for (let idx = 0; idx < totalProcessSlots; idx++) {
    const slot = availableSlots[idx];
    const { day, shift, applicants } = slot;
    const validCandidates = applicants.filter(n => canAssign(n.id, day, shift));

    if (validCandidates.length > 0) {
      validCandidates.sort((a, b) => {
        const dayCountA = (optimizedRoster[a.id][day] || []).length;
        const dayCountB = (optimizedRoster[b.id][day] || []).length;
        if (dayCountA !== dayCountB) return dayCountA - dayCountB;

        const reqA = initialRequests[a.id];
        const reqB = initialRequests[b.id];
        const curA = currentAssignedCount[a.id];
        const curB = currentAssignedCount[b.id];
        const targetA = reqA < targetAvg ? reqA : targetAvg;
        const targetB = reqB < targetAvg ? reqB : targetAvg;

        const aNeedsTarget = curA < targetA;
        const bNeedsTarget = curB < targetB;
        if (aNeedsTarget && !bNeedsTarget) return -1;
        if (!aNeedsTarget && bNeedsTarget) return 1;
        if (curA !== curB) return curA - curB;

        const aBelow = reqA < targetAvg;
        const bBelow = reqB < targetAvg;
        if (aBelow && !bBelow) return -1;
        if (!aBelow && bBelow) return 1;

        return reqB - reqA;
      });

      const winner = validCandidates[0];
      const userRequestedShifts = monthState.raw_roster?.[winner.id]?.[day] || [];
      if (userRequestedShifts.includes(shift)) {
        if (!optimizedRoster[winner.id][day]) optimizedRoster[winner.id][day] = [];
        optimizedRoster[winner.id][day].push(shift);
        currentAssignedCount[winner.id]++;
      }
    }

    if (idx % 2 === 0 || idx === totalProcessSlots - 1) {
      const progressPercent = Math.round(10 + ((idx + 1) / totalProcessSlots) * 75);
      updateActionProgress(
        progressPercent,
        `กำลังจัดสรรเวรวันที่ ${day} (${SHIFTS[shift].name})...`,
        `ประมวลผล ${idx + 1}/${totalProcessSlots} เวร (${progressPercent}%)`,
        "⚙️"
      );
      await new Promise(r => setTimeout(r, 10));
    }
  }

  updateActionProgress(92, "ตรวจสอบความถูกต้องของสิทธิ์และข้อกำหนด 9 ข้อ...", "ตรวจสอบสิทธิ์ (92%)", "🔍");
  await new Promise(r => setTimeout(r, 120));

  if (!auditRosterIntegrity(optimizedRoster)) {
    closeActionProgress(0);
    return;
  }

  window.pendingOptimizedRoster = optimizedRoster;

  updateActionProgress(100, "คำนวณและประมวลผลเสร็จสมบูรณ์!", "เสร็จสิ้น (100%)", "✅");
  await new Promise(r => setTimeout(r, 180));

  closeActionProgress(80);

  renderOptimizationResultModal({
    daysCount,
    shiftsPerDay,
    totalSlots,
    nurseCount: NURSES.length,
    participatingCount: participatingNurses.length,
    targetAvg
  });

  if (modal) modal.classList.remove('hidden');
  window.showToast?.("⚡ จัดตารางเวรสำเร็จ");
}

function renderOptimizationResultModal(data) {
  const modalBody = document.getElementById('optimizeModalBody');
  if (!modalBody) return;

  const daysCount = data.daysCount || getDaysCount(currentYear, currentMonth);
  const activeShifts = getActiveShifts();
  const shiftsPerDay = activeShifts.length;
  const totalMonthShifts = daysCount * shiftsPerDay;

  const sourceRoster = (monthState.raw_roster && Object.keys(monthState.raw_roster).length > 0)
    ? monthState.raw_roster
    : (monthState.roster || {});

  let activeNursesCount = 0;
  NURSES.forEach(n => {
    let userHasShift = false;
    const rObj = sourceRoster[n.id] || {};
    for (let d = 1; d <= daysCount; d++) {
      const sArr = (rObj[d] || []).filter(s => activeShifts.includes(s));
      if (sArr.length > 0) {
        userHasShift = true;
        break;
      }
    }
    if (userHasShift) activeNursesCount++;
  });

  const totalNursesCount = NURSES.length;

  let assignedShiftsCount = 0;
  for (let d = 1; d <= daysCount; d++) {
    activeShifts.forEach(s => {
      const hasApplicants = NURSES.some(n => {
        const shifts = (sourceRoster[n.id] && sourceRoster[n.id][d]) || [];
        return shifts.includes(s);
      });
      if (hasApplicants) {
        assignedShiftsCount++;
      }
    });
  }

  const rawAvg = activeNursesCount > 0 ? (assignedShiftsCount / activeNursesCount) : 0;
  const roundedAvg = data.targetAvg !== undefined ? data.targetAvg : roundCustomHalf(rawAvg);
  const monthName = THAI_MONTHS[currentMonth];

  modalBody.innerHTML = `
    <div class="space-y-4 text-slate-800 dark:text-slate-100">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div class="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-slate-800/80 border border-blue-200/80 dark:border-slate-700 shadow-2xs">
          <div class="text-[11px] font-bold text-slate-500 dark:text-slate-400">บุคลากรพยาบาล</div>
          <div class="mt-1 flex items-baseline gap-1">
            <span class="text-xl sm:text-2xl font-black text-blue-950 dark:text-blue-300">${activeNursesCount}</span>
            <span class="text-xs text-slate-500 font-bold">/ ${totalNursesCount} ท่าน</span>
          </div>
          <div class="text-[10px] text-blue-700 dark:text-blue-400 font-semibold mt-0.5">
            เลือกจริง ${activeNursesCount} จากทั้งหมด ${totalNursesCount} คน
          </div>
        </div>

        <div class="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-slate-800/80 border border-amber-200/80 dark:border-slate-700 shadow-2xs">
          <div class="text-[11px] font-bold text-slate-500 dark:text-slate-400">เวรประจำเดือน ${monthName}</div>
          <div class="mt-1 flex items-baseline gap-1">
            <span class="text-xl sm:text-2xl font-black text-amber-950 dark:text-amber-300">${assignedShiftsCount}</span>
            <span class="text-xs text-slate-500 font-bold">/ ${totalMonthShifts} เวร</span>
          </div>
          <div class="text-[10px] text-amber-800 dark:text-amber-400 font-semibold mt-0.5">
            เลือกแล้ว ${assignedShiftsCount} จากทั้งหมด ${totalMonthShifts} เวร
          </div>
        </div>

        <div class="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-slate-800/80 border border-emerald-200/80 dark:border-slate-700 shadow-2xs">
          <div class="text-[11px] font-bold text-slate-500 dark:text-slate-400">สัดส่วนเวรเฉลี่ยพึงจัด</div>
          <div class="mt-1 flex items-baseline gap-1">
            <span class="text-xl sm:text-2xl font-black text-emerald-950 dark:text-emerald-300">${roundedAvg}</span>
            <span class="text-xs text-slate-500 font-bold">เวร/ท่าน</span>
          </div>
          <div class="text-[10px] text-emerald-800 dark:text-emerald-400 font-semibold mt-0.5">
            คำนวณจาก ${assignedShiftsCount} ÷ ${activeNursesCount} = ${rawAvg.toFixed(2)}
          </div>
        </div>
      </div>

      <div class="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5 text-xs shadow-inner">
        <div class="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-700 font-black text-slate-900 dark:text-white">
          <span class="text-base">📋</span>
          <span>ข้อกำหนดและหลักเกณฑ์การจัดสรรเวรอัตโนมัติ (Optimization Protocol)</span>
        </div>

        <ol class="space-y-1.5 list-decimal list-inside text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
          <li><b>กลุ่มความประสงค์ต่ำกว่าค่าเฉลี่ย (&lt; ${roundedAvg} เวร):</b> ได้รับสิทธิ์จัดสรรก่อนตามทุกเวรที่ระบุความประสงค์ (หากมีคำขอทับซ้อนกันในเวรเดียวกัน ระบบจะเกลี่ยสัดส่วนระหว่างบุคคลอย่างเป็นธรรม)</li>
          <li><b>กลุ่มความประสงค์สูง (≥ ${roundedAvg} เวร):</b> ได้รับการการันตีการจัดสรรเวรขั้นต่ำอย่างน้อย ${roundedAvg} เวรแน่นอน</li>
          <li><b>ลำดับความสำคัญขั้นต้น:</b> ดำเนินการจัดสรรเวรให้แก่กลุ่มพยาบาลที่มีคำขอต่ำกว่าค่าเฉลี่ยเป็นลำดับแรก</li>
          <li><b>ลำดับความสำคัญขั้นถัดไป:</b> ดำเนินการจัดสรรเวรให้แก่กลุ่มพยาบาลที่มีคำขอสูงกว่าค่าเฉลี่ยให้ครบเกณฑ์การันตี</li>
          <li><b>การจัดสรรส่วนเกิน:</b> หากมีเวรคงเหลือจากการจัดสรร จะเกลี่ยให้แก่ผู้ที่ระบุคำขอจำนวนมากที่สุดลดหลั่นลงมาตามสัดส่วน</li>
          <li><b>การสละสิทธิ์:</b> พยาบาลที่ไม่ได้ระบุความประสงค์เข้าเวร (0 เวร) จะไม่ได้รับการจัดสรรเวรประจำเดือน</li>
          <li><b>ความต่อเนื่องของวัน:</b> สงวนสิทธิ์การเกลี่ยเวรเฉพาะภายในวันที่ระบุความประสงค์เท่านั้น (ไม่มีการเกลี่ยเวรข้ามวัน)</li>
          <li><b>ความปลอดภัยและสุขอนามัยในการปฏิบัติงาน:</b> กำหนดเพดานเข้าเวรไม่เกิน 2 เวร/วัน และในกรณีที่ปฏิบัติงานเวรบ่าย (A) ต่อด้วยเวรดึก (N) จะถูกระงับสิทธิ์การเข้าเวรเช้า (M) ในวันถัดไปทันที เพื่อให้มีเวลาพักผ่อนตามเกณฑ์</li>
          <li><b>เวรว่างตามความต้องการ:</b> ช่วงเวลาหรือเวรใดที่ไม่มีผู้ระบุความประสงค์ ระบบจะคงสถานะว่างไว้ โดยไม่บังคับจัดสรรบุคลากรทดแทน</li>
        </ol>
      </div>

      <div class="text-[11px] text-slate-500 dark:text-slate-400 text-center">
        * หากตรวจสอบข้อมูลและหลักเกณฑ์ถูกต้องแล้ว กดปุ่ม <b>"✓ ยืนยันตาราง"</b> เพื่อส่งผลการจัดเวรเข้าสู่ระบบ
      </div>
    </div>
  `;
}

async function confirmOptimization() {
  if (!window.pendingOptimizedRoster) return;

  document.getElementById('optimizeModal')?.classList.add('hidden');
  showActionProgress("กำลังบันทึกตารางเวร", "กำลังส่งข้อมูลเข้า Supabase...");
  updateActionProgress(30, "บันทึกตารางลงหน่วยความจำ...", "Step 1/2", "💾");

  monthState.roster = window.pendingOptimizedRoster;
  monthState.round = 3;
  monthState.isConfirmed = true;
  saveMonthState();

  updateActionProgress(70, "บันทึกเข้าตาราง Confirmed Roster...", "Step 2/2", "☁️");

  try {
    if (supabase) {
      await supabase.from('schedule_status').upsert({ year: currentYear, month: currentMonth, is_confirmed: true });
      await supabase.from('confirmed_roster').delete().eq('year', currentYear).eq('month', currentMonth);

      const rowsToInsert = [];
      Object.keys(monthState.roster || {}).forEach(nurseId => {
        const dayObj = monthState.roster[nurseId] || {};
        Object.keys(dayObj).forEach(day => {
          const shifts = dayObj[day] || [];
          if (shifts.length > 0) {
            rowsToInsert.push({
              year: currentYear,
              month: currentMonth,
              day: parseInt(day, 10),
              nurse_id: String(nurseId),
              shifts: shifts,
              claimed_at: new Date().toISOString()
            });
          }
        });
      });

      if (rowsToInsert.length > 0) {
        const { error } = await supabase.from('confirmed_roster').insert(rowsToInsert);
        if (error) throw error;
      }
    }

    updateActionProgress(100, "เปิดระบบ CF เรียบร้อยแล้ว!", "สำเร็จ", "🎉");
  } catch (e) {
    console.error("Supabase confirm error:", e);
  }

  window.pendingOptimizedRoster = null;
  closeActionProgress(450);

  renderAdminView();
  renderPublicDashboard();
  updateNavSwitcher(activeView);
}

function cancelOptimization() {
  window.pendingOptimizedRoster = null;

  document.getElementById('optimizeModal')?.classList.add('hidden');
  document.getElementById('actionProgressModal')?.classList.add('hidden');

  showActionProgress("ยกเลิกการจัดสรร", "กำลังคืนค่าข้อมูลการจองเดิม...");
  updateActionProgress(60, "กำลังดึงตารางคำขอของพยาบาลกลับมา...", "คืนค่าข้อมูล", "↩️");

  if (monthState.raw_roster && Object.keys(monthState.raw_roster).length > 0) {
    monthState.roster = JSON.parse(JSON.stringify(monthState.raw_roster));
    saveMonthState();
  }

  updateActionProgress(100, "คืนค่าเดิมเรียบร้อยแล้ว", "เสร็จสิ้น", "✅");
  closeActionProgress(250);

  renderAdminView();
  renderPublicDashboard();
  window.showToast?.('↩️ คืนค่าผลการจัดเวรแล้ว');
}
window.cancelOptimization = cancelOptimization;

window.handleUnconfirmSchedule = async function () {
  const monthName = THAI_MONTHS[currentMonth];
  const yearBE = currentYear + 543;
  if (!confirm(`คุณต้องการยกเลิกตารางเวรที่จัดแล้ว และกลับไปใช้ข้อมูลการจองเดิมของเดือน ${monthName} ${yearBE} ใช่หรือไม่?`)) return;

  showActionProgress("ยกเลิกตารางเวร", "กำลังคืนค่าข้อมูล...");
  updateActionProgress(50, "กำลังล้างตารางที่จัดสำเร็จใน Supabase...", "ดำเนินการ", "☁️");

  try {
    if (supabase) {
      await supabase.from('schedule_status').upsert({ year: currentYear, month: currentMonth, is_confirmed: false });
      await supabase.from('confirmed_roster').delete().eq('year', currentYear).eq('month', currentMonth);
    }

    monthState.isConfirmed = false;
    if (monthState.raw_roster && Object.keys(monthState.raw_roster).length > 0) {
      monthState.roster = JSON.parse(JSON.stringify(monthState.raw_roster));
    }
    saveMonthState();

    updateActionProgress(100, "กลับสู่โหมดจองปกติเรียบร้อย", "สำเร็จ", "✅");
    closeActionProgress(350);

    renderAdminView();
    renderPublicDashboard();
    updateNavSwitcher(activeView);
  } catch (err) {
    alert("เกิดข้อผิดพลาด: " + err.message);
    closeActionProgress(0);
  }
};

window.restoreOriginalBookingsFromCloud = function () {
  if (typeof window.fetchRosterFromSheet === 'function') {
    window.fetchRosterFromSheet(true);
  }
};

window.handleResetMonth = async function () {
  const monthName = THAI_MONTHS[currentMonth];
  const yearBE = currentYear + 543;
  if (!confirm(`คุณแน่ใจหรือไม่ว่าต้องการ "ล้างข้อมูลเวรทั้งหมด" ในเดือน ${monthName} ${yearBE}?`)) {
    return;
  }

  showActionProgress("กำลังล้างข้อมูล", "กำลังลบข้อมูลใน Supabase...");
  updateActionProgress(40, "กำลังลบเวรทั้งหมด...", "ดำเนินการ", "🗑️");

  const emptyRoster = {};
  NURSES.forEach(n => { emptyRoster[n.id] = {}; });

  monthState = {
    round: 1,
    round1: {},
    round2: {},
    roster: emptyRoster,
    raw_roster: {},
    isConfirmed: false
  };
  window.pendingOptimizedRoster = null;
  saveMonthState();

  try {
    if (supabase) {
      await supabase.from('bookings').delete().eq('year', currentYear).eq('month', currentMonth);
      await supabase.from('confirmed_roster').delete().eq('year', currentYear).eq('month', currentMonth);
      await supabase.from('schedule_status').upsert({ year: currentYear, month: currentMonth, is_confirmed: false });
    }

    updateActionProgress(100, "ล้างข้อมูลเรียบร้อยแล้ว", "สำเร็จ", "✅");
    closeActionProgress(250);
  } catch (e) {
    console.error("Reset month error:", e);
    closeActionProgress(0);
    alert("เกิดข้อผิดพลาดในการล้างข้อมูล: " + e.message);
  }

  renderPublicDashboard();
  if (typeof renderNurseCalendar === 'function' && activeView === 'personal') renderNurseCalendar();
  if (typeof renderAdminView === 'function' && activeView === 'admin') renderAdminView();
  if (typeof renderExcelView === 'function' && activeView === 'excel') renderExcelView('userExcelViewContent');
  if (typeof updateNavSwitcher === 'function') updateNavSwitcher(activeView);

  window.showToast?.('🗑️ ล้างข้อมูลเดือนนี้แล้ว');
};

async function exportRoster() {
  const daysCount = getDaysCount(currentYear, currentMonth);
  const monthName = THAI_MONTHS[currentMonth];
  const yearBE = currentYear + 543;
  const fileNameBase = `ตารางเวรพยาบาล_${monthName}_${yearBE}`;

  if (typeof ExcelJS === 'undefined') {
    window.showToast?.('⏳ กำลังโหลดเครื่องมือสร้างไฟล์ Excel...');
    try {
      await ensureExcelJS();
    } catch (err) {
      window.showToast?.('❌ โหลด Excel ไม่สำเร็จ กรุณาลองอีกครั้ง');
      return;
    }
  }
  if (typeof ExcelJS === 'undefined') {
    window.showToast?.('❌ โหลด Excel ไม่สำเร็จ รีเฟรชอีกครั้ง');
    return;
  }

  try {
    const toArgb = (hex, fallback = 'FF2563EB') => {
      if (!hex || typeof hex !== 'string') return fallback;
      let clean = hex.trim().replace('#', '');
      if (clean.length === 3) clean = clean.split('').map(c => c + c).join('');
      if (clean.length === 6 && /^[0-9a-fA-F]{6}$/.test(clean)) return 'FF' + clean.toUpperCase();
      return fallback;
    };

    const toSoftTintArgb = (hex, ratio = 0.87, fallback = 'FFF8FAFC') => {
      const argb = toArgb(hex, '');
      if (!argb) return fallback;
      const r = parseInt(argb.slice(2, 4), 16);
      const g = parseInt(argb.slice(4, 6), 16);
      const b = parseInt(argb.slice(6, 8), 16);
      const mix = (c) => Math.min(255, Math.round(c * (1 - ratio) + 255 * ratio));
      const toHex2 = (v) => v.toString(16).padStart(2, '0').toUpperCase();
      return 'FF' + toHex2(mix(r)) + toHex2(mix(g)) + toHex2(mix(b));
    };

    const isAdmin = !!(currentUser && currentUser.role === 'admin');
    const isConfirmed = !!(monthState && monthState.isConfirmed);
    const shouldShowAssignments = isConfirmed || isAdmin;

    const hasNightInMonth = (typeof monthHasNightShift === 'function')
      ? monthHasNightShift()
      : (shiftMode !== 2);

    const shiftDefs = !hasNightInMonth
      ? [
        { key: 'M', name: 'เช้า', time: '08.30 – 16.30', fill: 'FFE0F2FE', text: 'FF0369A1' },
        { key: 'A', name: 'บ่าย', time: '16.30 – 00.30', fill: 'FFFEF3C7', text: 'FFB45309' }
      ]
      : [
        { key: 'M', name: 'เช้า', time: '08.30 – 16.30', fill: 'FFE0F2FE', text: 'FF0369A1' },
        { key: 'A', name: 'บ่าย', time: '16.30 – 00.30', fill: 'FFFEF3C7', text: 'FFB45309' },
        { key: 'N', name: 'ดึก', time: '00.30 – 08.30', fill: 'FFF3E8FF', text: 'FF6D28D9' }
      ];

    const FONT_NAME = 'Tahoma';
    const thinBorder = {
      top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      right: { style: 'thin', color: { argb: 'FFCBD5E1' } }
    };
    const badgeBorder = {
      top: { style: 'thin', color: { argb: 'FFFFFFFF' } },
      left: { style: 'thin', color: { argb: 'FFFFFFFF' } },
      bottom: { style: 'thin', color: { argb: 'FFFFFFFF' } },
      right: { style: 'thin', color: { argb: 'FFFFFFFF' } }
    };

    const wb = new ExcelJS.Workbook();
    wb.creator = 'ระบบตารางเวรพยาบาล';
    wb.created = new Date();

    // =========================================================================
    // SHEET 1: ตารางเวรแผนกพร้อมสีประจำตัวพยาบาล (เหมือนตารางด้านล่าง)
    // =========================================================================
    const totalCols = 2 + daysCount;
    const ws = wb.addWorksheet(`ตารางเวร ${monthName}`, {
      views: [{ showGridLines: false }],
      pageSetup: {
        paperSize: 9, // A4
        orientation: 'landscape',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 1,
        margins: { left: 0.25, right: 0.25, top: 0.3, bottom: 0.3, header: 0.15, footer: 0.15 }
      }
    });

    ws.getColumn(1).width = 11;
    ws.getColumn(2).width = 15;
    for (let d = 1; d <= daysCount; d++) {
      ws.getColumn(2 + d).width = 4.9;
    }

    // Row 1: Main Title Banner
    ws.mergeCells(1, 1, 1, totalCols);
    const titleCell = ws.getCell(1, 1);
    titleCell.value = `ตารางเวรพยาบาล ประจำเดือน ${monthName} พ.ศ. ${yearBE}`;
    titleCell.font = { name: FONT_NAME, size: 15, bold: true, color: { argb: 'FFFFFFFF' } };
    titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
    titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(1).height = 32;

    // Row 2: Subtitle & Shift Time Legend
    ws.mergeCells(2, 1, 2, totalCols);
    const subCell = ws.getCell(2, 1);
    const timeSummaryText = hasNightInMonth
      ? 'เช้า 08.30–16.30  |  บ่าย 16.30–00.30  |  ดึก 00.30–08.30'
      : 'เช้า 08.30–16.30  |  บ่าย 16.30–00.30';
    subCell.value = `ช่วงเวลาปฏิบัติงาน: ${timeSummaryText}   •   สีและหมายเลขในช่องแสดงสีประจำตัวพยาบาล`;
    subCell.font = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF1E40AF' } };
    subCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEFF6FF' } };
    subCell.alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(2).height = 20;

    // Row 3: Thin Spacer
    ws.getRow(3).height = 8;

    // Rows 4 & 5: Table Headers (เวร, เวลา, วันที่ 1..daysCount + ชื่อวัน)
    ws.mergeCells(4, 1, 5, 1);
    ws.mergeCells(4, 2, 5, 2);
    const hdrShift = ws.getCell(4, 1);
    hdrShift.value = 'เวร';
    const hdrTime = ws.getCell(4, 2);
    hdrTime.value = 'เวลา';

    [hdrShift, hdrTime].forEach(c => {
      c.font = { name: FONT_NAME, size: 10.5, bold: true, color: { argb: 'FFFFFFFF' } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0369A1' } };
      c.alignment = { vertical: 'middle', horizontal: 'center' };
      c.border = thinBorder;
    });
    ws.getCell(5, 1).border = thinBorder;
    ws.getCell(5, 2).border = thinBorder;

    const monthHolidays = [];
    for (let d = 1; d <= daysCount; d++) {
      const colIdx = 2 + d;
      const dt = new Date(currentYear, currentMonth, d);
      const dayOfWeek = dt.getDay();
      const isSunday = dayOfWeek === 0;
      const isSaturday = dayOfWeek === 6;
      const holiday = (typeof getThaiHoliday === 'function') ? getThaiHoliday(currentYear, currentMonth, d) : null;
      if (holiday) monthHolidays.push({ day: d, ...holiday });

      let bgArgb = 'FFE0F2FE';
      let fgArgb = 'FF0F172A';
      if (holiday) {
        bgArgb = 'FFFFE4E6';
        fgArgb = 'FFBE123C';
      } else if (isSunday) {
        bgArgb = 'FFFEE2E2';
        fgArgb = 'FFB91C1C';
      } else if (isSaturday) {
        bgArgb = 'FFF3E8FF';
        fgArgb = 'FF6B21A8';
      }

      const dayNumCell = ws.getCell(4, colIdx);
      dayNumCell.value = d;
      dayNumCell.font = { name: FONT_NAME, size: 10.5, bold: true, color: { argb: fgArgb } };
      dayNumCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bgArgb } };
      dayNumCell.alignment = { vertical: 'middle', horizontal: 'center' };
      dayNumCell.border = thinBorder;

      const dayNameCell = ws.getCell(5, colIdx);
      dayNameCell.value = `${CALENDAR_HEADERS[dayOfWeek].short}${holiday ? '★' : ''}`;
      dayNameCell.font = { name: FONT_NAME, size: 8.5, bold: true, color: { argb: fgArgb } };
      dayNameCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bgArgb } };
      dayNameCell.alignment = { vertical: 'middle', horizontal: 'center' };
      dayNameCell.border = thinBorder;
    }
    ws.getRow(4).height = 20;
    ws.getRow(5).height = 17;

    // Shift Rows (เช้า / บ่าย / ดึก)
    let curRow = 6;
    shiftDefs.forEach(sDef => {
      const row = ws.getRow(curRow);
      row.height = 27;

      const cShift = ws.getCell(curRow, 1);
      cShift.value = sDef.name;
      cShift.font = { name: FONT_NAME, size: 10.5, bold: true, color: { argb: sDef.text } };
      cShift.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: sDef.fill } };
      cShift.alignment = { vertical: 'middle', horizontal: 'center' };
      cShift.border = thinBorder;

      const cTime = ws.getCell(curRow, 2);
      cTime.value = sDef.time;
      cTime.font = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF334155' } };
      cTime.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      cTime.alignment = { vertical: 'middle', horizontal: 'center' };
      cTime.border = thinBorder;

      for (let d = 1; d <= daysCount; d++) {
        const cell = ws.getCell(curRow, 2 + d);
        cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };

        const dayShifts = (typeof getActiveShiftsForDay === 'function')
          ? getActiveShiftsForDay(d)
          : (shiftMode === 2 ? ['M', 'A'] : ['M', 'A', 'N']);

        if (sDef.key === 'N' && !dayShifts.includes('N')) {
          cell.value = '-';
          cell.font = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF94A3B8' } };
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
          cell.border = thinBorder;
        } else if (shouldShowAssignments) {
          const assigned = NURSES.filter(n => ((monthState.roster && monthState.roster[n.id] && monthState.roster[n.id][d]) || []).includes(sDef.key));
          if (assigned.length === 1) {
            const nurse = assigned[0];
            cell.value = nurse.num;
            cell.font = { name: FONT_NAME, size: 11, bold: true, color: { argb: toArgb(nurse.textColor, 'FFFFFFFF') } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: toArgb(nurse.color, 'FF2563EB') } };
            cell.border = badgeBorder;
          } else if (assigned.length > 1) {
            const richText = [];
            assigned.forEach((nurse, i) => {
              if (i > 0) richText.push({ text: ', ', font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF64748B' } } });
              richText.push({ text: String(nurse.num), font: { name: FONT_NAME, size: 10.5, bold: true, color: { argb: toArgb(nurse.color, 'FF2563EB') } } });
            });
            cell.value = { richText };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
            cell.border = thinBorder;
          } else {
            cell.value = 'ว่าง';
            cell.font = { name: FONT_NAME, size: 9, bold: true, color: { argb: 'FFE11D48' } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF1F2' } };
            cell.border = thinBorder;
          }
        } else {
          cell.value = '-';
          cell.font = { name: FONT_NAME, size: 9.5, color: { argb: 'FF94A3B8' } };
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
          cell.border = thinBorder;
        }
      }
      curRow++;
    });

    // Optional Holiday Strip Row
    if (monthHolidays.length > 0) {
      ws.mergeCells(curRow, 1, curRow, totalCols);
      const hCell = ws.getCell(curRow, 1);
      hCell.value = '★ วันหยุดนักขัตฤกษ์เดือนนี้: ' + monthHolidays.map(h => `${h.day} ${monthName} (${h.name})`).join('   •   ');
      hCell.font = { name: FONT_NAME, size: 9, bold: true, color: { argb: 'FFBE123C' } };
      hCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF1F2' } };
      hCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
      hCell.border = thinBorder;
      ws.getRow(curRow).height = 20;
      curRow++;
    }

    // Prominent Storck Pharmacy Note Row directly below Shift Table
    ws.mergeCells(curRow, 1, curRow, totalCols);
    const noteCell = ws.getCell(curRow, 1);
    noteCell.value = {
      richText: [
        { text: 'หมายเหตุ   ', font: { name: FONT_NAME, size: 10, bold: true, color: { argb: 'FFB45309' } } },
        { text: 'วันที่ ', font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF451A03' } } },
        { text: '1', font: { name: FONT_NAME, size: 10, bold: true, color: { argb: 'FFC2410C' } } },
        { text: ' และ ', font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF451A03' } } },
        { text: '15', font: { name: FONT_NAME, size: 10, bold: true, color: { argb: 'FFC2410C' } } },
        { text: ' ส่งรายการ ', font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF451A03' } } },
        { text: 'Storck ยา', font: { name: FONT_NAME, size: 10, bold: true, color: { argb: 'FFC2410C' } } },
        { text: ' และสั่งซื้อยา', font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF451A03' } } }
      ]
    };
    noteCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFEF3C7' } };
    noteCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
    const amberNoteBorder = {
      top: { style: 'thin', color: { argb: 'FFF59E0B' } },
      left: { style: 'thin', color: { argb: 'FFF59E0B' } },
      bottom: { style: 'thin', color: { argb: 'FFF59E0B' } },
      right: { style: 'thin', color: { argb: 'FFF59E0B' } }
    };
    for (let c = 1; c <= totalCols; c++) {
      ws.getCell(curRow, c).border = amberNoteBorder;
    }
    ws.getRow(curRow).height = 22;
    curRow++;

    // Spacer before Nurse Color Legend
    ws.getRow(curRow).height = 12;
    curRow++;

    // Pre-calculate shift breakdown per nurse
    const nurseStats = {};
    NURSES.forEach(n => {
      let m = 0, a = 0, ni = 0;
      const sObj = (monthState.roster && monthState.roster[n.id]) || {};
      for (let d = 1; d <= daysCount; d++) {
        const arr = Array.isArray(sObj[d]) ? sObj[d] : [];
        if (arr.includes('M')) m++;
        if (arr.includes('A')) a++;
        if (arr.includes('N') && hasNightInMonth) ni++;
      }
      nurseStats[n.id] = { m, a, n: ni, total: m + a + ni };
    });

    // Nurse Legend Section Header Banner
    ws.mergeCells(curRow, 1, curRow, totalCols);
    const legendBanner = ws.getCell(curRow, 1);
    legendBanner.value = `หมายเลข และ รายชื่อพยาบาล พร้อมสีประจำตัว (ทั้งหมด ${NURSES.length} ท่าน)`;
    legendBanner.font = { name: FONT_NAME, size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
    legendBanner.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F172A' } };
    legendBanner.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
    ws.getRow(curRow).height = 24;
    curRow++;

    // Two-column layout ranges dynamically aligned to totalCols (30..33 cols)
    const leftBlock = hasNightInMonth
      ? { num: [1, 1], id: [2, 2], name: [3, 9], m: [10, 10], a: [11, 11], n: [12, 12], total: [13, 14] }
      : { num: [1, 1], id: [2, 2], name: [3, 10], m: [11, 11], a: [12, 12], n: null, total: [13, 14] };

    const rightBlock = hasNightInMonth
      ? {
        num: [16, 16],
        id: [17, 18],
        name: [19, totalCols - 5],
        m: [totalCols - 4, totalCols - 4],
        a: [totalCols - 3, totalCols - 3],
        n: [totalCols - 2, totalCols - 2],
        total: [totalCols - 1, totalCols]
      }
      : {
        num: [16, 16],
        id: [17, 18],
        name: [19, totalCols - 4],
        m: [totalCols - 3, totalCols - 3],
        a: [totalCols - 2, totalCols - 2],
        n: null,
        total: [totalCols - 1, totalCols]
      };

    const setRangeStyle = (rowIdx, range, value, style) => {
      const [c1, c2] = range;
      if (c2 > c1) ws.mergeCells(rowIdx, c1, rowIdx, c2);
      const cell = ws.getCell(rowIdx, c1);
      cell.value = value;
      if (style.font) cell.font = style.font;
      if (style.fill) cell.fill = style.fill;
      if (style.alignment) cell.alignment = style.alignment;
      for (let c = c1; c <= c2; c++) {
        ws.getCell(rowIdx, c).border = style.border || thinBorder;
      }
    };

    // Legend Column Sub-Headers
    const subHdrFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE2E8F0' } };
    const subHdrFont = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF1E293B' } };
    const centerAlign = { vertical: 'middle', horizontal: 'center' };
    const leftAlign = { vertical: 'middle', horizontal: 'left', indent: 1 };

    [leftBlock, rightBlock].forEach(blk => {
      setRangeStyle(curRow, blk.num, 'เบอร์', { font: subHdrFont, fill: subHdrFill, alignment: centerAlign });
      setRangeStyle(curRow, blk.id, 'รหัส', { font: subHdrFont, fill: subHdrFill, alignment: centerAlign });
      setRangeStyle(curRow, blk.name, 'ชื่อ - สกุล', { font: subHdrFont, fill: subHdrFill, alignment: leftAlign });
      setRangeStyle(curRow, blk.m, 'เช้า', { font: { ...subHdrFont, color: { argb: 'FF0369A1' } }, fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE0F2FE' } }, alignment: centerAlign });
      setRangeStyle(curRow, blk.a, 'บ่าย', { font: { ...subHdrFont, color: { argb: 'FFB45309' } }, fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFEF3C7' } }, alignment: centerAlign });
      if (blk.n) {
        setRangeStyle(curRow, blk.n, 'ดึก', { font: { ...subHdrFont, color: { argb: 'FF6D28D9' } }, fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF3E8FF' } }, alignment: centerAlign });
      }
      setRangeStyle(curRow, blk.total, 'รวมเวร', { font: subHdrFont, fill: subHdrFill, alignment: centerAlign });
    });
    ws.getRow(curRow).height = 21;
    curRow++;

    // Render 2-column Nurse Rows with Personal Colors
    const half = Math.ceil(NURSES.length / 2);
    const col1List = NURSES.slice(0, half);
    const col2List = NURSES.slice(half);

    const renderNurseRowBlock = (rowIdx, blk, nurse) => {
      if (!nurse) return;
      const st = nurseStats[nurse.id] || { m: 0, a: 0, n: 0, total: 0 };
      const mainColor = toArgb(nurse.color, 'FF2563EB');
      const textOnColor = toArgb(nurse.textColor, 'FFFFFFFF');
      const softBg = toSoftTintArgb(nurse.color, 0.89);

      setRangeStyle(rowIdx, blk.num, nurse.num, {
        font: { name: FONT_NAME, size: 10.5, bold: true, color: { argb: textOnColor } },
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: mainColor } },
        alignment: centerAlign,
        border: badgeBorder
      });
      setRangeStyle(rowIdx, blk.id, nurse.id, {
        font: { name: FONT_NAME, size: 9, bold: true, color: { argb: 'FF475569' } },
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } },
        alignment: centerAlign
      });
      setRangeStyle(rowIdx, blk.name, nurse.name, {
        font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF0F172A' } },
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: softBg } },
        alignment: leftAlign
      });
      setRangeStyle(rowIdx, blk.m, shouldShowAssignments ? st.m : '-', {
        font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF0369A1' } },
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } },
        alignment: centerAlign
      });
      setRangeStyle(rowIdx, blk.a, shouldShowAssignments ? st.a : '-', {
        font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FFB45309' } },
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } },
        alignment: centerAlign
      });
      if (blk.n) {
        setRangeStyle(rowIdx, blk.n, shouldShowAssignments ? st.n : '-', {
          font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF6D28D9' } },
          fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } },
          alignment: centerAlign
        });
      }
      setRangeStyle(rowIdx, blk.total, shouldShowAssignments ? `${st.total} เวร` : '-', {
        font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: mainColor } },
        fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: softBg } },
        alignment: centerAlign
      });
    };

    for (let i = 0; i < half; i++) {
      ws.getRow(curRow).height = 22;
      renderNurseRowBlock(curRow, leftBlock, col1List[i]);
      renderNurseRowBlock(curRow, rightBlock, col2List[i]);
      curRow++;
    }

    // =========================================================================
    // SHEET 2: สรุปรายบุคคล (Individual Nurse × Day Matrix พร้อมสีประจำตัว)
    // =========================================================================
    const ws2 = wb.addWorksheet('สรุปรายบุคคล', {
      views: [{ showGridLines: false }],
      pageSetup: {
        paperSize: 9,
        orientation: 'landscape',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 1,
        margins: { left: 0.25, right: 0.25, top: 0.3, bottom: 0.3, header: 0.15, footer: 0.15 }
      }
    });

    const summaryTailCols = hasNightInMonth ? 5 : 4; // เช้า, บ่าย, (ดึก), รวมเวร, ชม.
    const totalCols2 = 3 + daysCount + summaryTailCols;

    ws2.getColumn(1).width = 7.5;
    ws2.getColumn(2).width = 11;
    ws2.getColumn(3).width = 24;
    for (let d = 1; d <= daysCount; d++) ws2.getColumn(3 + d).width = 4.4;
    for (let k = 1; k <= summaryTailCols; k++) ws2.getColumn(3 + daysCount + k).width = 7.5;

    ws2.mergeCells(1, 1, 1, totalCols2);
    const t2 = ws2.getCell(1, 1);
    t2.value = `สรุปตารางเวรรายบุคคล ประจำเดือน ${monthName} พ.ศ. ${yearBE}`;
    t2.font = { name: FONT_NAME, size: 14, bold: true, color: { argb: 'FFFFFFFF' } };
    t2.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
    t2.alignment = { vertical: 'middle', horizontal: 'center' };
    ws2.getRow(1).height = 30;

    const hdr2Labels = ['เบอร์', 'รหัส', 'ชื่อ - สกุล'];
    hdr2Labels.forEach((lbl, idx) => {
      ws2.mergeCells(2, idx + 1, 3, idx + 1);
      const c = ws2.getCell(2, idx + 1);
      c.value = lbl;
      c.font = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FFFFFFFF' } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0369A1' } };
      c.alignment = { vertical: 'middle', horizontal: 'center' };
      c.border = thinBorder;
      ws2.getCell(3, idx + 1).border = thinBorder;
    });

    for (let d = 1; d <= daysCount; d++) {
      const colIdx = 3 + d;
      const dt = new Date(currentYear, currentMonth, d);
      const dow = dt.getDay();
      const holiday = (typeof getThaiHoliday === 'function') ? getThaiHoliday(currentYear, currentMonth, d) : null;
      const bgArgb = holiday ? 'FFFFE4E6' : (dow === 0 ? 'FFFEE2E2' : (dow === 6 ? 'FFF3E8FF' : 'FFE0F2FE'));
      const fgArgb = holiday ? 'FFBE123C' : (dow === 0 ? 'FFB91C1C' : (dow === 6 ? 'FF6B21A8' : 'FF0F172A'));

      const cTop = ws2.getCell(2, colIdx);
      cTop.value = d;
      cTop.font = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: fgArgb } };
      cTop.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bgArgb } };
      cTop.alignment = centerAlign;
      cTop.border = thinBorder;

      const cBot = ws2.getCell(3, colIdx);
      cBot.value = CALENDAR_HEADERS[dow].short;
      cBot.font = { name: FONT_NAME, size: 8, bold: true, color: { argb: fgArgb } };
      cBot.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bgArgb } };
      cBot.alignment = centerAlign;
      cBot.border = thinBorder;
    }

    const tailHeaders = hasNightInMonth
      ? [
        { label: 'เช้า', bg: 'FFE0F2FE', fg: 'FF0369A1' },
        { label: 'บ่าย', bg: 'FFFEF3C7', fg: 'FFB45309' },
        { label: 'ดึก', bg: 'FFF3E8FF', fg: 'FF6D28D9' },
        { label: 'รวมเวร', bg: 'FF0F172A', fg: 'FFFFFFFF' },
        { label: 'ชม.', bg: 'FF1E293B', fg: 'FFFFFFFF' }
      ]
      : [
        { label: 'เช้า', bg: 'FFE0F2FE', fg: 'FF0369A1' },
        { label: 'บ่าย', bg: 'FFFEF3C7', fg: 'FFB45309' },
        { label: 'รวมเวร', bg: 'FF0F172A', fg: 'FFFFFFFF' },
        { label: 'ชม.', bg: 'FF1E293B', fg: 'FFFFFFFF' }
      ];

    tailHeaders.forEach((th, idx) => {
      const colIdx = 3 + daysCount + 1 + idx;
      ws2.mergeCells(2, colIdx, 3, colIdx);
      const c = ws2.getCell(2, colIdx);
      c.value = th.label;
      c.font = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: th.fg } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: th.bg } };
      c.alignment = centerAlign;
      c.border = thinBorder;
      ws2.getCell(3, colIdx).border = thinBorder;
    });
    ws2.getRow(2).height = 19;
    ws2.getRow(3).height = 16;

    const shiftCodeMap = { M: 'ช', A: 'บ', N: 'ด' };
    NURSES.forEach((n, idx) => {
      const rIdx = 4 + idx;
      ws2.getRow(rIdx).height = 21;
      const mainColor = toArgb(n.color, 'FF2563EB');
      const textOnColor = toArgb(n.textColor, 'FFFFFFFF');
      const softBg = toSoftTintArgb(n.color, 0.9);
      const st = nurseStats[n.id] || { m: 0, a: 0, n: 0, total: 0 };

      const cNum = ws2.getCell(rIdx, 1);
      cNum.value = n.num;
      cNum.font = { name: FONT_NAME, size: 10, bold: true, color: { argb: textOnColor } };
      cNum.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: mainColor } };
      cNum.alignment = centerAlign;
      cNum.border = badgeBorder;

      const cId = ws2.getCell(rIdx, 2);
      cId.value = n.id;
      cId.font = { name: FONT_NAME, size: 9, color: { argb: 'FF475569' } };
      cId.alignment = centerAlign;
      cId.border = thinBorder;

      const cName = ws2.getCell(rIdx, 3);
      cName.value = n.name;
      cName.font = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF0F172A' } };
      cName.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: softBg } };
      cName.alignment = leftAlign;
      cName.border = thinBorder;

      const shifts = (monthState.roster && monthState.roster[n.id]) || {};
      for (let d = 1; d <= daysCount; d++) {
        const cell = ws2.getCell(rIdx, 3 + d);
        cell.alignment = centerAlign;
        cell.border = thinBorder;
        const arr = shouldShowAssignments && Array.isArray(shifts[d]) ? shifts[d] : [];
        if (arr.length > 0) {
          cell.value = arr.map(s => shiftCodeMap[s] || s).join('/');
          const first = arr[0];
          const bg = first === 'M' ? 'FFE0F2FE' : (first === 'A' ? 'FFFEF3C7' : 'FFF3E8FF');
          const fg = first === 'M' ? 'FF0369A1' : (first === 'A' ? 'FFB45309' : 'FF6D28D9');
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } };
          cell.font = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: fg } };
        } else {
          cell.value = '';
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
        }
      }

      const tailValues = hasNightInMonth
        ? [st.m, st.a, st.n, st.total, st.total * 8]
        : [st.m, st.a, st.total, st.total * 8];

      tailValues.forEach((val, tIdx) => {
        const cell = ws2.getCell(rIdx, 3 + daysCount + 1 + tIdx);
        cell.value = shouldShowAssignments ? val : '-';
        cell.alignment = centerAlign;
        cell.border = thinBorder;
        const isTotalCol = (hasNightInMonth && tIdx === 3) || (!hasNightInMonth && tIdx === 2);
        cell.font = { name: FONT_NAME, size: 9.5, bold: true, color: { argb: isTotalCol ? mainColor : 'FF1E293B' } };
        if (isTotalCol) {
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: softBg } };
        }
      });
    });

    // Prominent Storck Pharmacy Note Row at bottom of Sheet 2
    const noteRow2Idx = 4 + NURSES.length + 1;
    ws2.getRow(noteRow2Idx - 1).height = 8;
    ws2.mergeCells(noteRow2Idx, 1, noteRow2Idx, totalCols2);
    const noteCell2 = ws2.getCell(noteRow2Idx, 1);
    noteCell2.value = {
      richText: [
        { text: 'หมายเหตุ   ', font: { name: FONT_NAME, size: 10, bold: true, color: { argb: 'FFB45309' } } },
        { text: 'วันที่ ', font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF451A03' } } },
        { text: '1', font: { name: FONT_NAME, size: 10, bold: true, color: { argb: 'FFC2410C' } } },
        { text: ' และ ', font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF451A03' } } },
        { text: '15', font: { name: FONT_NAME, size: 10, bold: true, color: { argb: 'FFC2410C' } } },
        { text: ' ส่งรายการ ', font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF451A03' } } },
        { text: 'Storck ยา', font: { name: FONT_NAME, size: 10, bold: true, color: { argb: 'FFC2410C' } } },
        { text: ' และสั่งซื้อยา', font: { name: FONT_NAME, size: 9.5, bold: true, color: { argb: 'FF451A03' } } }
      ]
    };
    noteCell2.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFEF3C7' } };
    noteCell2.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
    for (let c = 1; c <= totalCols2; c++) {
      ws2.getCell(noteRow2Idx, c).border = amberNoteBorder;
    }
    ws2.getRow(noteRow2Idx).height = 22;

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileNameBase}.xlsx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    window.showToast?.('✅ ส่งออก Excel สำเร็จ');
  } catch (e) {
    console.error('Export Excel Error:', e);
    window.showToast?.('❌ ส่งออก Excel ไม่สำเร็จ');
  }
}

const PRESET_NURSE_COLORS = [
  '#ec4899', '#0d9488', '#4f46e5', '#10b981',
  '#be185d', '#92400e', '#475569',
  '#c026d3', '#dc2626', '#0284c7', '#f43f5e', '#ea580c',
  '#2563eb', '#eab308', '#1e3a8a', '#06b6d4', '#f97316',
  '#d97706', '#8b5cf6', '#15803d', '#84cc16'
];

function getNextUnusedNurseColor() {
  const usedSet = new Set(NURSES.map(n => String(n.color || '').trim().toLowerCase()));
  const found = PRESET_NURSE_COLORS.find(c => !usedSet.has(c.toLowerCase()));
  return found || PRESET_NURSE_COLORS[0];
}

function renderNurseColorPalette() {
  const container = document.getElementById('nurseColorPalette');
  if (!container) return;
  const usedMap = new Map();
  NURSES.forEach(n => {
    const key = String(n.color || '').trim().toLowerCase();
    if (key && !usedMap.has(key)) usedMap.set(key, n);
  });

  container.innerHTML = PRESET_NURSE_COLORS.map(c => {
    const owner = usedMap.get(c.toLowerCase());
    const usedStyle = owner ? 'opacity-40 ring-1 ring-slate-300' : 'ring-2 ring-white shadow-sm hover:scale-125';
    const titleText = owner ? `${c} (ใช้แล้ว: #${owner.num} ${owner.name})` : `${c} (สีว่าง ยังไม่ซ้ำ)`;
    return `
      <button type="button" onclick="selectNursePresetColor('${c}')"
        class="relative w-6 h-6 rounded-lg border border-white/90 transition transform cursor-pointer flex items-center justify-center ${usedStyle}"
        style="background-color: ${c};" title="${titleText}">
        ${owner ? '<span class="text-[9px] font-black text-white drop-shadow">✓</span>' : ''}
      </button>
    `;
  }).join('');
}

window.selectNursePresetColor = function (c) {
  const picker = document.getElementById('nurseFormColorPicker');
  if (picker) picker.value = c;
  window.syncNurseColorInput(c);
};

window.openNurseManageModal = function () {
  renderNurseManageList();
  renderNurseColorPalette();
  window.resetNurseForm();
  document.getElementById('nurseManageModal')?.classList.remove('hidden');
  if (typeof window.fetchNursesFromCloud === 'function') {
    window.fetchNursesFromCloud(true).then(() => {
      renderNurseManageList();
      renderNurseColorPalette();
    });
  }
};

window.closeNurseManageModal = function () {
  document.getElementById('nurseManageModal')?.classList.add('hidden');
};

function renderNurseManageList() {
  const tbody = document.getElementById('nurseManageTableBody');
  if (!tbody) return;
  const countBadge = document.getElementById('nurseCountBadge');
  if (countBadge) countBadge.textContent = NURSES.length;

  tbody.innerHTML = NURSES.map(n => `
    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-xs transition">
      <td class="p-2 text-center">
        ${renderNurseProfileAvatar(n, 'w-8 h-8', true)}
      </td>
      <td class="p-2 font-mono text-slate-600 dark:text-slate-300 font-semibold">${n.id}</td>
      <td class="p-2 font-bold text-slate-800 dark:text-slate-100">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full shrink-0 shadow-2xs border border-white" style="background-color: ${n.color || '#2563eb'};"></span>
          <span>${n.name}</span>
        </div>
      </td>
      <td class="p-2 text-center font-mono text-slate-600 dark:text-slate-300 font-bold">${n.pin}</td>
      <td class="p-2 text-center">
        <div class="inline-flex items-center gap-1.5 justify-center">
          <button type="button" onclick="editNurse('${n.id}')"
            class="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 rounded-lg text-xs font-bold transition cursor-pointer"
            title="แก้ไขข้อมูลพยาบาล">
            ✏️ แก้ไข
          </button>
          <button type="button" onclick="deleteNurse('${n.id}')"
            class="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 rounded-lg text-xs font-bold transition cursor-pointer"
            title="ลบพยาบาล">
            🗑️ ลบ
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.editNurse = function (nurseId) {
  const n = NURSES.find(x => x.id === nurseId);
  if (!n) return;
  const idInput = document.getElementById('nurseFormId');
  if (idInput) {
    idInput.value = n.id;
    idInput.readOnly = true;
    idInput.classList.add('bg-slate-100', 'cursor-not-allowed');
  }
  const numInput = document.getElementById('nurseFormNum');
  if (numInput) numInput.value = n.num;
  const nameInput = document.getElementById('nurseFormName');
  if (nameInput) nameInput.value = n.name;
  const pinInput = document.getElementById('nurseFormPin');
  if (pinInput) pinInput.value = n.pin;
  const colorInput = document.getElementById('nurseFormColor');
  if (colorInput) colorInput.value = n.color || '#2563eb';
  const colorPicker = document.getElementById('nurseFormColorPicker');
  if (colorPicker) colorPicker.value = n.color || '#2563eb';

  window.syncNurseColorInput(n.color || '#2563eb');
  window.syncNurseFormPreviewAvatar?.(n.name);

  const cancelBtn = document.getElementById('cancelEditNurseBtn');
  const saveBtn = document.getElementById('saveNurseBtn');
  if (cancelBtn) cancelBtn.classList.remove('hidden');
  if (saveBtn) saveBtn.textContent = '💾 บันทึกการแก้ไข';

  document.getElementById('nurseManageForm')?.scrollIntoView({ behavior: 'smooth' });
};

window.deleteNurse = async function (nurseId) {
  if (!confirm('คุณแน่ใจหรือไม่ว่าต้องการลบพยาบาลท่านนี้ออกจากระบบ?')) return;

  if (supabase) {
    try {
      const { error } = await supabase
        .from('nurses')
        .delete()
        .eq('id', String(nurseId));
      if (error) throw error;
    } catch (err) {
      console.error('Delete nurse from Supabase error:', err);
      window.showToast?.('❌ ลบรายชื่อจากระบบกลางไม่สำเร็จ กรุณาลองใหม่');
      return;
    }
  }

  NURSES = NURSES.filter(x => x.id !== nurseId);
  lastKnownNursesHash = JSON.stringify(NURSES);
  saveNurses();
  if (monthState.roster && monthState.roster[nurseId]) {
    delete monthState.roster[nurseId];
    saveMonthState();
  }
  renderNurseManageList();
  renderNurseColorPalette();
  renderNurseDropdownList();
  renderBookingNurseDropdownList();
  dirtyPublicCalViews.grid = true;
  dirtyPublicCalViews.daily = true;
  renderPublicDashboard();
  if (activeView === 'personal') renderNurseCalendar();
  if (activeView === 'admin') renderAdminView();
  if (activeView === 'excel') renderExcelView('userExcelViewContent');
  window.showToast?.('🗑️ ลบรายชื่อพยาบาลแล้ว (ซิงค์ทุกเครื่อง)');
};

window.handleSaveNurse = async function (e) {
  e.preventDefault();
  const id = document.getElementById('nurseFormId')?.value.trim();
  const num = parseInt(document.getElementById('nurseFormNum')?.value.trim(), 10);
  const name = document.getElementById('nurseFormName')?.value.trim();
  const pin = document.getElementById('nurseFormPin')?.value.trim();
  const color = document.getElementById('nurseFormColor')?.value.trim() || getNextUnusedNurseColor();

  if (!id || !name || !pin || isNaN(num)) {
    window.showToast?.('⚠️ กรุณากรอกข้อมูลให้ครบถ้วน');
    return;
  }

  const existingIdx = NURSES.findIndex(x => x.id === id);
  const idInput = document.getElementById('nurseFormId');
  const isEditing = idInput && idInput.readOnly;

  if (existingIdx !== -1 && !isEditing) {
    window.showToast?.('⚠️ รหัสพยาบาลนี้มีอยู่แล้ว');
    return;
  }

  const nurseData = {
    id, num, name, pin, color,
    textColor: getContrastColor(color),
    bgSoft: hexToRgba(color, 0.15),
    border: hexToRgba(color, 0.35)
  };

  const saveBtn = document.getElementById('saveNurseBtn');
  const prevBtnText = saveBtn ? saveBtn.textContent : '';
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.textContent = '⏳ กำลังบันทึก...';
  }

  try {
    if (supabase) {
      const { error } = await supabase
        .from('nurses')
        .upsert(mapNurseToCloudRow(nurseData), { onConflict: 'id' });
      if (error) throw error;
    }

    if (existingIdx !== -1 && isEditing) {
      NURSES[existingIdx] = nurseData;
      window.showToast?.('✅ อัปเดตข้อมูลพยาบาลแล้ว (ซิงค์ทุกเครื่อง)');
    } else {
      NURSES.push(nurseData);
      window.showToast?.('✅ เพิ่มพยาบาลขึ้นระบบกลางแล้ว (แสดงผลทุกเครื่อง)');
    }

    NURSES.sort((a, b) => (a.num || 0) - (b.num || 0));
    lastKnownNursesHash = JSON.stringify(NURSES);
    localStorage.setItem('nurse_cloud_migrated_v1', '1');
    saveNurses();
    renderNurseManageList();
    renderNurseColorPalette();
    renderNurseDropdownList();
    renderBookingNurseDropdownList();
    dirtyPublicCalViews.grid = true;
    dirtyPublicCalViews.daily = true;
    renderPublicDashboard();
    if (activeView === 'personal') renderNurseCalendar();
    if (activeView === 'admin') renderAdminView();
    if (activeView === 'excel') renderExcelView('userExcelViewContent');
    window.resetNurseForm();
  } catch (err) {
    console.error('Save nurse to Supabase error:', err);
    window.showToast?.('❌ บันทึกรายชื่อขึ้นระบบกลางไม่สำเร็จ กรุณาลองใหม่');
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      if (saveBtn.textContent === '⏳ กำลังบันทึก...') {
        saveBtn.textContent = prevBtnText || '+ บันทึกพยาบาล';
      }
    }
  }
};

window.syncNurseColorInput = function (val) {
  const textInput = document.getElementById('nurseFormColor');
  const badge = document.getElementById('nurseFormPreviewBadge');
  if (textInput) textInput.value = val;
  if (badge) {
    badge.style.backgroundColor = val;
    badge.style.border = '2px solid #ffffff';
    badge.style.boxShadow = `0 0 0 2px ${val}`;
  }
};

window.syncNurseColorPicker = function (val) {
  const picker = document.getElementById('nurseFormColorPicker');
  const badge = document.getElementById('nurseFormPreviewBadge');
  if (picker && /^#[0-9A-Fa-f]{6}$/.test(val)) picker.value = val;
  if (badge) {
    badge.style.backgroundColor = val;
    badge.style.border = '2px solid #ffffff';
    badge.style.boxShadow = `0 0 0 2px ${val}`;
  }
};

window.syncNurseFormPreviewAvatar = function (nameVal) {
  const badgeImg = document.querySelector('#nurseFormPreviewBadge img');
  if (badgeImg) {
    badgeImg.src = getNurseAvatarUrl(nameVal);
  }
};

window.resetNurseForm = function () {
  document.getElementById('nurseManageForm')?.reset();
  const idInput = document.getElementById('nurseFormId');
  if (idInput) {
    idInput.readOnly = false;
    idInput.classList.remove('bg-slate-100', 'cursor-not-allowed');
  }
  const cancelBtn = document.getElementById('cancelEditNurseBtn');
  const saveBtn = document.getElementById('saveNurseBtn');
  if (cancelBtn) cancelBtn.classList.add('hidden');
  if (saveBtn) saveBtn.textContent = '+ บันทึกพยาบาล';
  const nextColor = getNextUnusedNurseColor();
  const picker = document.getElementById('nurseFormColorPicker');
  if (picker) picker.value = nextColor;
  window.syncNurseColorInput(nextColor);
  window.syncNurseFormPreviewAvatar('');
};

document.addEventListener('DOMContentLoaded', () => {
  try {
    shiftMode = getDefaultShiftModeForMonth(currentMonth);
    updateShiftModeUI();

    initTheme();
    loadMonthState();
    initAuth();
    updateCalendarViewDisplay();

    updateRealTimeClock();
    if (typeof window.loadAutoSchedules === 'function') {
      window.loadAutoSchedules(false);
    }
    setInterval(() => {
      updateRealTimeClock();
      if (typeof window.tickAutoScheduleChecker === 'function') {
        window.tickAutoScheduleChecker();
      }
    }, 1000);

    function onMonthYearChanged() {
      const autoMode = getDefaultShiftModeForMonth(currentMonth);
      shiftMode = autoMode;
      updateShiftModeUI();

      loadMonthState();
      updateNavSwitcher(activeView);
      renderPublicDashboard();
      if (activeView === 'personal') renderNurseCalendar();
      if (activeView === 'admin') renderAdminView();
      if (activeView === 'excel') renderExcelView('userExcelViewContent');

      if (typeof window.fetchRosterFromSheet === 'function') {
        window.fetchRosterFromSheet();
      }
    }

    const monthSel = document.getElementById('monthSelect');
    const yearSel = document.getElementById('yearSelect');

    if (monthSel) {
      monthSel.value = currentMonth.toString();
      monthSel.addEventListener('change', (e) => {
        currentMonth = parseInt(e.target.value, 10);
        onMonthYearChanged();
      });
    }

    if (yearSel) {
      yearSel.value = currentYear.toString();
      yearSel.addEventListener('change', (e) => {
        currentYear = parseInt(e.target.value, 10);
        onMonthYearChanged();
      });
    }

    document.getElementById('prevMonthBtn')?.addEventListener('click', () => {
      if (currentMonth === 0) { currentMonth = 11; currentYear--; }
      else currentMonth--;
      if (monthSel) monthSel.value = currentMonth.toString();
      if (yearSel) yearSel.value = currentYear.toString();
      onMonthYearChanged();
    });

    document.getElementById('nextMonthBtn')?.addEventListener('click', () => {
      if (currentMonth === 11) { currentMonth = 0; currentYear++; }
      else currentMonth++;
      if (monthSel) monthSel.value = currentMonth.toString();
      if (yearSel) yearSel.value = currentYear.toString();
      onMonthYearChanged();
    });

    document.getElementById('modalNurseLoginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      await loginAsNurse(document.getElementById('modalLoginNurseIdSelect')?.value, document.getElementById('modalLoginNursePin')?.value);
    });

    document.getElementById('modalAdminLoginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      loginAsAdmin(document.getElementById('modalAdminPasswordOnly')?.value);
    });

    document.getElementById('viewMatrixBtn')?.addEventListener('click', () => { adminActiveSubView = 'matrix'; renderAdminSubView(); });
    document.getElementById('viewExcelBtn')?.addEventListener('click', () => { adminActiveSubView = 'excel'; renderAdminSubView(); });
    document.getElementById('viewDailyBtn')?.addEventListener('click', () => { adminActiveSubView = 'daily'; renderAdminSubView(); });
    document.getElementById('viewSummaryBtn')?.addEventListener('click', () => { adminActiveSubView = 'summary'; renderAdminSubView(); });
    document.getElementById('viewVacanciesBtn')?.addEventListener('click', () => { adminActiveSubView = 'vacancies'; renderAdminSubView(); });
    document.getElementById('viewChartBtn')?.addEventListener('click', () => { adminActiveSubView = 'chart'; renderAdminSubView(); });

    document.getElementById('adminSubmitRosterBtn')?.addEventListener('click', handleAdminSubmitRoster);
    document.getElementById('openBookingModalBtn')?.addEventListener('click', openBookingModal);
    document.getElementById('exportExcelBtn')?.addEventListener('click', exportRoster);
    document.getElementById('printBtn')?.addEventListener('click', () => window.print());

    document.getElementById('closeCellEditBtn')?.addEventListener('click', closeCellEditor);
    document.getElementById('saveCellEditBtn')?.addEventListener('click', saveCellEditor);
    document.getElementById('clearCellBtn')?.addEventListener('click', clearCellShifts);

    // =========================================================================
    // 👉 จุดที่เพิ่ม: ดักจับการคลิก Checkbox ของเวร M, A, N ใน Popup ให้การ์ดเรืองแสงทันที
    // =========================================================================
    ['cellShiftM', 'cellShiftA', 'cellShiftN'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', updateCellEditCardHighlight);
    });

    document.getElementById('closeBookingModalBtn')?.addEventListener('click', closeBookingModal);
    document.getElementById('cancelBookingBtn')?.addEventListener('click', closeBookingModal);
    document.getElementById('quickBookingForm')?.addEventListener('submit', handleQuickBookingSubmit);
    document.getElementById('closeOptimizeModalBtn')?.addEventListener('click', cancelOptimization);
    document.getElementById('cancelOptimizeBtn')?.addEventListener('click', cancelOptimization);
    document.getElementById('confirmOptimizeBtn')?.addEventListener('click', confirmOptimization);

    initShiftToggleListeners();
    switchView('dashboard');

    if (typeof window.refreshAppDataOnEntry === 'function') {
      window.refreshAppDataOnEntry({ force: true, showToast: false });
    } else if (typeof window.fetchRosterFromSheet === 'function') {
      window.fetchRosterFromSheet(false, true);
    }

    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        const adminHasUnsaved = currentUser && currentUser.role === 'admin' && typeof hasAdminUnsavedChanges !== 'undefined' && hasAdminUnsavedChanges;
        if (!adminHasUnsaved) {
          window.location.reload();
          return;
        }
        window.refreshAppDataOnEntry?.({ force: true, showToast: false });
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        const bookingModal = document.getElementById('bookingModal');
        const cellModal = document.getElementById('cellEditModal');
        const isEditingModalOpen = (bookingModal && !bookingModal.classList.contains('hidden')) || (cellModal && !cellModal.classList.contains('hidden'));
        if (!isEditingModalOpen) {
          window.refreshAppDataOnEntry?.({ force: true, showToast: false });
        }
      }
    });

    window.addEventListener('online', () => {
      window.refreshAppDataOnEntry?.({ force: true, showToast: false });
    });

  } catch (err) {
    console.error("Initialization Failed:", err);
    renderPublicDashboard();
  }
});

window.handleAdminRefresh = function () {
  if (typeof window.refreshAppDataOnEntry === 'function') {
    window.refreshAppDataOnEntry({ force: true, showToast: true });
  } else if (typeof window.fetchRosterFromSheet === 'function') {
    window.fetchRosterFromSheet(true, true);
  }
};

window.handleAdminSubmitRoster = async function () {
  if (!currentUser || currentUser.role !== 'admin') return;

  const btn = document.getElementById('adminSubmitRosterBtn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<span>⏳ กำลังบันทึก...</span>`;
  }

  try {
    if (supabase) {
      await supabase.from('bookings').delete().eq('year', currentYear).eq('month', currentMonth);
      await supabase.from('schedule_status').upsert({ year: currentYear, month: currentMonth, is_confirmed: false });
      await supabase.from('confirmed_roster').delete().eq('year', currentYear).eq('month', currentMonth);

      const rowsToInsert = [];
      Object.keys(monthState.roster || {}).forEach(nurseId => {
        const dayObj = monthState.roster[nurseId] || {};
        Object.keys(dayObj).forEach(day => {
          const shifts = dayObj[day] || [];
          if (shifts.length > 0) {
            rowsToInsert.push({
              year: currentYear,
              month: currentMonth,
              day: parseInt(day, 10),
              nurse_id: String(nurseId),
              shifts: shifts,
              updated_at: new Date().toISOString()
            });
          }
        });
      });

      if (rowsToInsert.length > 0) {
        const { error } = await supabase.from('bookings').insert(rowsToInsert);
        if (error) throw error;
      }
    }

    monthState.isConfirmed = false;
    hasAdminUnsavedChanges = false;
    saveMonthState();

    window.showToast?.("✅ ยืนยันและบันทึกเวรแล้ว");
    renderAdminView();
    renderPublicDashboard();
  } catch (err) {
    alert("เกิดข้อผิดพลาด: " + err.message);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<span>💾 ยืนยันจองตารางเวร</span>`;
    }
  }
};

function checkAndOpenFastClaimModalOnLogin() {
  if (!currentUser || currentUser.role !== 'nurse') return;

  if (monthState && monthState.isConfirmed) {
    const vacantSlots = getVacantShifts();
    if (vacantSlots.length > 0) {
      setTimeout(() => {
        openFastClaimModal();
      }, 600);
    } else {
      window.showToast?.("🎉 ตารางเวรเดือนนี้เต็มครบแล้ว");
    }
  }
}

function getVacantShifts() {
  const daysCount = getDaysCount(currentYear, currentMonth);
  const activeShifts = getActiveShifts();
  const vacantList = [];

  for (let d = 1; d <= daysCount; d++) {
    activeShifts.forEach(s => {
      const isBooked = NURSES.some(n => {
        const shifts = (monthState.roster && monthState.roster[n.id] && monthState.roster[n.id][d]) || [];
        return shifts.includes(s);
      });

      if (!isBooked) {
        vacantList.push({ day: d, shift: s });
      }
    });
  }
  return vacantList;
}

window.openFastClaimModal = function () {
  renderFastClaimList();
  document.getElementById('fastClaimModal')?.classList.remove('hidden');
};

window.closeFastClaimModal = function () {
  document.getElementById('fastClaimModal')?.classList.add('hidden');
  updatePersonalCfBannerBtn();
};

function updatePersonalCfBannerBtn() {
  const nurseSection = document.getElementById('nursePersonalSection');
  if (!nurseSection) return;

  let cfBanner = document.getElementById('nursePersonalCfBannerBtn');
  const isConfirmed = !!(monthState && monthState.isConfirmed);
  const vacantList = typeof getVacantShifts === 'function' ? getVacantShifts() : [];

  if (isConfirmed && vacantList.length > 0 && currentUser && currentUser.role === 'nurse') {
    if (!cfBanner) {
      cfBanner = document.createElement('div');
      cfBanner.id = 'nursePersonalCfBannerBtn';
      cfBanner.className = 'mb-4';

      const calGrid = document.getElementById('nurseCalendarGrid');
      if (calGrid && calGrid.parentNode) {
        calGrid.parentNode.insertBefore(cfBanner, calGrid.previousElementSibling || calGrid);
      } else {
        nurseSection.prepend(cfBanner);
      }
    }

    cfBanner.innerHTML = `
      <div onclick="openFastClaimModal()"
           class="w-full p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-500/95 via-orange-500/95 to-rose-500/95 border border-amber-200/70 backdrop-blur-xl text-white shadow-xl shadow-orange-500/25 flex items-center justify-between gap-3 cursor-pointer transform hover:-translate-y-0.5 active:scale-[0.99] transition-all">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-white via-amber-50 to-orange-50 border border-white/95 shadow-md shadow-orange-900/20 ring-2 ring-white/40 flex items-center justify-center shrink-0">
            <svg class="w-6 h-6 drop-shadow-[0_1.5px_3px_rgba(234,88,12,0.35)]" viewBox="0 0 24 24" fill="#f59e0b" stroke="#ea580c" stroke-width="1.45" stroke-linejoin="round" aria-hidden="true">
              <path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z" />
            </svg>
          </div>
          <div class="text-left">
            <div class="text-xs sm:text-sm font-black flex items-center gap-2 flex-wrap">
              <span>ระบบ CF (Confirm) เวรว่าง — จองก่อนได้ก่อน!</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] bg-white text-orange-600 font-extrabold uppercase animate-pulse shadow-2xs">Live</span>
            </div>
            <div class="text-[11px] sm:text-xs text-orange-50 font-medium">
              ขณะนี้มีเวรว่างเปิดให้แย่งสิทธิ์คงเหลือ <b class="text-white underline">${vacantList.length} เวร</b> (คลิกที่นี่เพื่อเปิดหน้าต่าง CF)
            </div>
          </div>
        </div>
        <button type="button" class="btn-glass px-3.5 py-2 rounded-2xl text-xs font-black text-orange-700 shrink-0">
          <span>เปิดหน้าต่าง CF</span>
        </button>
      </div>
    `;
    cfBanner.classList.remove('hidden');
  } else {
    if (cfBanner) {
      cfBanner.classList.add('hidden');
    }
  }
}

window.refreshFastClaimVacancies = async function () {
  window.showToast?.("🔄 กำลังเช็กเวรว่าง...");
  if (typeof window.fetchRosterFromSheet === 'function') {
    await window.fetchRosterFromSheet(false);
  }
  renderFastClaimList();
};

function renderFastClaimList() {
  const container = document.getElementById('fastClaimListContainer');
  const countBadge = document.getElementById('fastClaimVacantCount');
  if (!container) return;

  const vacantList = getVacantShifts();
  if (countBadge) countBadge.innerText = vacantList.length;

  if (vacantList.length === 0) {
    container.innerHTML = `
      <div class="fast-claim-item-glass py-12 px-4 text-center rounded-3xl">
        <div class="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/25 ring-2 ring-white/80">🎉</div>
        <div class="font-black text-sm text-slate-800 dark:text-white">ไม่มีเวรว่างคงเหลือในขณะนี้</div>
        <div class="text-xs text-slate-500 dark:text-slate-300 mt-1">ทุกเวรในเดือนนี้มีพยาบาลเข้าปฏิบัติหน้าที่ครบถ้วนแล้ว</div>
      </div>
    `;
    return;
  }

  container.innerHTML = vacantList.map((v, idx) => {
    const dt = new Date(currentYear, currentMonth, v.day);
    const dayOfWeek = dt.getDay();
    const dayName = CALENDAR_HEADERS[dayOfWeek].th;
    const holiday = (typeof getThaiHoliday === 'function') ? getThaiHoliday(currentYear, currentMonth, v.day) : null;
    const shiftObj = SHIFTS[v.shift] || { name: v.shift, icon: '📅', time: '' };

    let badgeColor = 'bg-sky-100/85 text-sky-900 border-sky-200/90 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-700/70';
    if (v.shift === 'A') badgeColor = 'bg-amber-100/85 text-amber-950 border-amber-200/90 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700/70';
    if (v.shift === 'N') badgeColor = 'bg-purple-100/85 text-purple-950 border-purple-200/90 dark:bg-purple-950/60 dark:text-purple-200 dark:border-purple-700/70';

    const dateTileStyle = holiday
      ? 'bg-gradient-to-br from-rose-500 to-pink-600 text-white border-white/80 shadow-md shadow-rose-500/25'
      : (dayOfWeek === 0
        ? 'bg-gradient-to-br from-rose-100 to-pink-50 text-rose-700 border-rose-200/90 dark:from-rose-950/70 dark:to-rose-900/50 dark:text-rose-200 dark:border-rose-700/60'
        : (dayOfWeek === 6
          ? 'bg-gradient-to-br from-purple-100 to-indigo-50 text-purple-700 border-purple-200/90 dark:from-purple-950/70 dark:to-indigo-900/50 dark:text-purple-200 dark:border-purple-700/60'
          : 'bg-gradient-to-br from-sky-100/90 to-white text-slate-800 border-white/95 dark:from-slate-700 dark:to-slate-800 dark:text-white dark:border-slate-600'));

    const delayMs = Math.min(idx * 45, 360);

    return `
      <div class="fast-claim-item-glass group flex items-center justify-between gap-2.5 p-3 sm:p-3.5 rounded-2xl" style="animation-delay: ${delayMs}ms;">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-11 h-11 rounded-2xl ${dateTileStyle} flex flex-col items-center justify-center font-black border shrink-0">
            <span class="text-sm leading-none">${v.day}</span>
            <span class="text-[9px] font-bold opacity-85 leading-tight mt-0.5">${CALENDAR_HEADERS[dayOfWeek].short}</span>
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-black text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                วัน${dayName}ที่ ${v.day} ${THAI_MONTHS[currentMonth]}
              </span>
              <span class="px-2 py-0.5 rounded-xl text-[11px] font-extrabold border backdrop-blur-sm ${badgeColor}">
                ${shiftObj.icon} ${shiftObj.name}
              </span>
              ${holiday ? `<span class="px-2 py-0.5 rounded-xl text-[10px] font-extrabold bg-rose-100/90 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200 border border-rose-200/80 dark:border-rose-700/60" title="${holiday.name}">✨ ${holiday.shortName}</span>` : ''}
            </div>
            <div class="fast-claim-time-text inline-flex items-center gap-1 mt-1 whitespace-nowrap">
              <svg class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-500 dark:text-amber-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9"></circle>
                <polyline points="12 7 12 12 15.5 14"></polyline>
              </svg>
              <span class="whitespace-nowrap">${String(shiftObj.time || '').replace(/\s*-\s*/g, '–')}</span>
            </div>
          </div>
        </div>

        <button type="button" onclick="executeFastClaim(${v.day}, '${v.shift}', this)"
          class="fast-claim-cf-btn px-3.5 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black shrink-0">
          <span class="w-6 h-6 rounded-lg bg-white/95 border border-white shadow-sm shadow-orange-900/15 flex items-center justify-center shrink-0">
            <svg class="w-3.5 h-3.5 drop-shadow-[0_1px_2px_rgba(234,88,12,0.3)]" viewBox="0 0 24 24" fill="#f59e0b" stroke="#ea580c" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
              <path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z" />
            </svg>
          </span>
          <span>CF เวรนี้</span>
        </button>
      </div>
    `;
  }).join('');
}

window.executeFastClaim = async function (day, shift, btnElement) {
  if (!currentUser || currentUser.role !== 'nurse') return;
  const nurseId = currentUser.nurseId;

  if (btnElement) {
    btnElement.disabled = true;
    btnElement.innerHTML = `<span class="animate-spin text-xs">⏳</span><span>กำลัง CF...</span>`;
  }

  try {
    if (!supabase) throw new Error("Supabase is not initialized");

    const { data: existingShifts } = await supabase
      .from('confirmed_roster')
      .select('nurse_id, shifts')
      .eq('year', currentYear)
      .eq('month', currentMonth)
      .eq('day', day);

    const isTaken = (existingShifts || []).some(row => (row.shifts || []).includes(shift));
    if (isTaken) {
      alert("🚨 เสียใจด้วยครับ! มีพยาบาลท่านอื่นกด CF เวรนี้ตัดหน้าไปก่อนแล้ว");
      await window.fetchRosterFromSheet(false);
      renderFastClaimList();
      return;
    }

    const currentNurseRow = (existingShifts || []).find(r => r.nurse_id === nurseId);
    let updatedShifts = currentNurseRow ? [...currentNurseRow.shifts, shift] : [shift];

    const { error } = await supabase
      .from('confirmed_roster')
      .upsert({
        year: currentYear,
        month: currentMonth,
        day: day,
        nurse_id: nurseId,
        shifts: updatedShifts,
        claimed_at: new Date().toISOString()
      }, { onConflict: 'year,month,day,nurse_id' });

    if (error) throw error;

    window.showToast?.(`⚡ CF เวรวันที่ ${day} สำเร็จ!`);
    await window.fetchRosterFromSheet(false);
    renderFastClaimList();
  } catch (err) {
    alert("เกิดข้อผิดพลาดในการ CF: " + err.message);
  } finally {
    if (btnElement) {
      btnElement.disabled = false;
      btnElement.innerHTML = `<span>⚡ CF เวรนี้</span>`;
    }
  }
};

function showActionProgress(title, initialStatus = "กำลังเริ่มต้นระบบ...") {
  let modal = document.getElementById('actionProgressModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'actionProgressModal';
    modal.className = 'fixed inset-0 z-[99999] flex items-center justify-center bg-slate-900/60 backdrop-blur-md transition-all duration-300';
    modal.innerHTML = `
      <style>
        @keyframes shimmerPulse {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .progress-shimmer {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent);
          animation: shimmerPulse 1.6s infinite;
        }
        .modal-bounce-in {
          animation: popModal 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes popModal {
          0% { opacity: 0; transform: scale(0.92) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      </style>
      <div class="relative bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl p-6 sm:p-7 max-w-sm w-full mx-4 shadow-2xl border border-white/60 dark:border-slate-700/80 text-center modal-bounce-in overflow-hidden">
        <div class="absolute -top-10 -left-10 w-28 h-28 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>
        <div class="absolute -bottom-10 -right-10 w-28 h-28 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div class="relative w-14 h-14 mx-auto mb-3.5 flex items-center justify-center">
          <div class="absolute inset-0 rounded-2xl bg-blue-600/20 animate-ping"></div>
          <div class="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
            <span id="progressIconBadge" class="text-2xl">⚡</span>
          </div>
        </div>

        <h3 id="progressModalTitle" class="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-1">
          ${title}
        </h3>
        <p id="progressModalStatus" class="text-xs font-semibold text-slate-500 dark:text-slate-400 min-h-[18px]">
          ${initialStatus}
        </p>

        <div class="relative w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3.5 my-4 overflow-hidden p-0.5 border border-slate-200/80 dark:border-slate-700 shadow-inner">
          <div id="progressModalBar" class="relative bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-200 ease-out overflow-hidden" style="width: 5%;">
            <div class="progress-shimmer"></div>
          </div>
        </div>

        <div class="flex items-center justify-between text-[11px] font-mono font-bold text-slate-400 dark:text-slate-500 px-1">
          <span id="progressModalDetail">เริ่มต้น</span>
          <span id="progressModalPercent" class="text-blue-600 dark:text-blue-400 font-black">5%</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const titleEl = document.getElementById('progressModalTitle');
  const statusEl = document.getElementById('progressModalStatus');
  const barEl = document.getElementById('progressModalBar');
  const percentEl = document.getElementById('progressModalPercent');

  if (titleEl) titleEl.innerText = title;
  if (statusEl) statusEl.innerText = initialStatus;
  if (barEl) barEl.style.width = '6%';
  if (percentEl) percentEl.innerText = '6%';

  modal.classList.remove('hidden');
}

function updateActionProgress(percent, statusText, stepDetail = "", icon = "⚡") {
  const barEl = document.getElementById('progressModalBar');
  const statusEl = document.getElementById('progressModalStatus');
  const percentEl = document.getElementById('progressModalPercent');
  const detailEl = document.getElementById('progressModalDetail');
  const iconBadge = document.getElementById('progressIconBadge');

  const p = Math.min(100, Math.max(0, percent));
  if (barEl) barEl.style.width = `${p}%`;
  if (statusEl && statusText) statusEl.innerText = statusText;
  if (percentEl) percentEl.innerText = `${p}%`;
  if (detailEl && stepDetail) detailEl.innerText = stepDetail;
  if (iconBadge && icon) iconBadge.innerText = icon;
}

function closeActionProgress(delayMs = 250) {
  setTimeout(() => {
    const modal = document.getElementById('actionProgressModal');
    if (modal) modal.classList.add('hidden');
  }, delayMs);
}

// =========================================================================
// ⏰ SCHEDULED AUTO-OPTIMIZATION (ตั้งเวลาจัดตารางเวรอัตโนมัติล่วงหน้า)
// =========================================================================
let autoSchedulesMap = {};
const runningAutoScheduleKeys = new Set();

function getAutoScheduleLocalMap() {
  try {
    const raw = localStorage.getItem('nurse_auto_schedules');
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveAutoScheduleLocalMap(map) {
  try {
    localStorage.setItem('nurse_auto_schedules', JSON.stringify(map || {}));
  } catch (e) { }
}

function getAutoScheduleKey(year, month) {
  return `${year}_${month}`;
}

function getAutoScheduleForMonth(year = currentYear, month = currentMonth) {
  return autoSchedulesMap[getAutoScheduleKey(year, month)] || null;
}

function formatThaiDateTime(ts) {
  if (!ts) return '-';
  const d = new Date(ts);
  const thaiMonthsShort = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const day = d.getDate();
  const monthName = thaiMonthsShort[d.getMonth()];
  const yearBE = d.getFullYear() + 543;
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${day} ${monthName} ${yearBE} เวลา ${hh}:${mm}:${ss} น.`;
}

function formatCountdown(ms) {
  if (ms <= 0) return 'ถึงเวลาแล้ว';
  const totalSec = Math.ceil(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const hh = String(hours).padStart(2, '0');
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return days > 0 ? `${days} วัน ${hh}:${mm}:${ss}` : `${hh}:${mm}:${ss}`;
}

function toLocalDateInputValue(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function toLocalTimeInputValue(d) {
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

let isFetchingAutoSchedules = false;

window.loadAutoSchedules = async function (fromPoll = false) {
  if (fromPoll && isFetchingAutoSchedules) return;
  if (!fromPoll && Object.keys(autoSchedulesMap).length === 0) {
    autoSchedulesMap = getAutoScheduleLocalMap();
  }
  isFetchingAutoSchedules = true;
  try {
    const res = await fetch('/api/auto-schedules', { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json && json.schedules && typeof json.schedules === 'object') {
        autoSchedulesMap = json.schedules;
        saveAutoScheduleLocalMap(autoSchedulesMap);
      }
    }
  } catch (e) {
    if (!fromPoll) {
      autoSchedulesMap = getAutoScheduleLocalMap();
    }
  } finally {
    isFetchingAutoSchedules = false;
  }
  renderAutoScheduleBanner();
  window.tickAutoScheduleChecker();
};

function renderAutoScheduleBanner() {
  const banner = document.getElementById('adminAutoScheduleBanner');
  const btnText = document.getElementById('adminAutoScheduleBtnText');
  const sched = getAutoScheduleForMonth(currentYear, currentMonth);

  if (btnText) {
    if (sched && sched.enabled && sched.status === 'pending') {
      btnText.textContent = 'แก้ไขเวลาจัดเวร';
    } else {
      btnText.textContent = 'ตั้งเวลาจัดเวร';
    }
  }

  if (!banner) return;

  if (!sched) {
    if (!banner.classList.contains('hidden')) banner.classList.add('hidden');
    if (banner.innerHTML !== '') banner.innerHTML = '';
    return;
  }

  banner.classList.remove('hidden');
  const monthLabel = `${THAI_MONTHS[currentMonth]} ${currentYear + 543}`;
  const targetStr = formatThaiDateTime(sched.scheduledAt);
  const remaining = sched.scheduledAt - Date.now();

  if (sched.status === 'running') {
    banner.innerHTML = `
      <div class="p-3 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/40 border border-blue-300 dark:border-blue-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-2.5">
          <span class="text-lg animate-spin">⚙️</span>
          <div>
            <div class="font-black text-blue-950 dark:text-blue-200">กำลังจัดตารางเวรอัตโนมัติตามกำหนดเวลา (${monthLabel})...</div>
            <div class="text-[11px] text-blue-700 dark:text-blue-300">กรุณารอสักครู่ ระบบกำลังคำนวณและบันทึกข้อมูล</div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (sched.status === 'completed') {
    const execStr = formatThaiDateTime(sched.executedAt || sched.scheduledAt);
    const sumText = sched.summary && sched.summary.alreadyConfirmed
      ? 'ตารางเวรถูกยืนยันไว้ก่อนถึงกำหนดเวลาแล้ว'
      : `จัดเวรสำเร็จ (${sched.summary?.participatingCount || 0} ท่าน / ${sched.summary?.assignedShiftsCount || 0} เวร)`;
    banner.innerHTML = `
      <div class="p-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/30 border border-emerald-300 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-2.5">
          <span class="text-lg">✅</span>
          <div>
            <div class="font-black text-emerald-950 dark:text-emerald-200">จัดตารางเวรอัตโนมัติตามเวลาที่กำหนดแล้ว (${monthLabel})</div>
            <div class="text-[11px] text-emerald-800 dark:text-emerald-300">ดำเนินการเมื่อ ${execStr} • ${sumText}</div>
          </div>
        </div>
        <button type="button" onclick="deleteAutoScheduleForMonth(${currentYear}, ${currentMonth})"
          class="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-[11px] font-bold cursor-pointer">
          ✕ ซ่อนแจ้งเตือน
        </button>
      </div>
    `;
    return;
  }

  if (sched.status === 'failed') {
    banner.innerHTML = `
      <div class="p-3 rounded-2xl bg-gradient-to-r from-rose-50 to-orange-50 dark:from-rose-950/40 dark:to-orange-950/30 border border-rose-300 dark:border-rose-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-2.5">
          <span class="text-lg">⚠️</span>
          <div>
            <div class="font-black text-rose-950 dark:text-rose-200">ไม่สามารถจัดเวรอัตโนมัติตามกำหนดเวลา (${monthLabel})</div>
            <div class="text-[11px] text-rose-700 dark:text-rose-300">สาเหตุ: ${sched.lastError || 'เกิดข้อผิดพลาด'} (ตั้งเวลาไว้: ${targetStr})</div>
          </div>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="openAutoScheduleModal()"
            class="px-2.5 py-1 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold cursor-pointer">
            ✏️ ตั้งเวลาใหม่
          </button>
          <button type="button" onclick="deleteAutoScheduleForMonth(${currentYear}, ${currentMonth})"
            class="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-[11px] font-bold cursor-pointer">
            ลบ
          </button>
        </div>
      </div>
    `;
    return;
  }

  banner.innerHTML = `
    <div class="p-3 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-950/40 dark:to-orange-950/30 border border-amber-300/90 dark:border-amber-700 flex flex-wrap items-center justify-between gap-2.5 text-xs shadow-2xs">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center text-base shadow-xs shrink-0 animate-pulse">
          ⏰
        </div>
        <div>
          <div class="font-black text-amber-950 dark:text-amber-200 flex items-center gap-2 flex-wrap">
            <span>ตั้งเวลาจัดเวรอัตโนมัติ: ${targetStr}</span>
            <span class="px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-mono font-black">
              ⏳ เหลืออีก ${formatCountdown(remaining)}
            </span>
          </div>
          <div class="text-[11px] text-amber-800/90 dark:text-amber-300/90 mt-0.5">
            ประจำเดือน ${monthLabel} • ${sched.autoConfirm !== false ? 'จัดเวรและยืนยันตาราง (เปิด CF) อัตโนมัติ' : 'จัดเวรอัตโนมัติ'}
          </div>
        </div>
      </div>
      <div class="flex items-center gap-1.5">
        <button type="button" onclick="openAutoScheduleModal()"
          class="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-amber-100 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 text-[11px] font-bold transition cursor-pointer">
          ✏️ แก้ไขเวลา
        </button>
        <button type="button" onclick="deleteAutoScheduleForMonth(${currentYear}, ${currentMonth})"
          class="px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[11px] font-bold transition cursor-pointer">
          🗑️ ยกเลิก
        </button>
      </div>
    </div>
  `;
}

window.openAutoScheduleModal = function () {
  const modal = document.getElementById('autoScheduleModal');
  if (!modal) return;

  const sub = document.getElementById('autoScheduleModalSubtitle');
  if (sub) {
    sub.textContent = `ประจำเดือน ${THAI_MONTHS[currentMonth]} พ.ศ. ${currentYear + 543}`;
  }

  const dateInput = document.getElementById('autoScheduleDateInput');
  const timeInput = document.getElementById('autoScheduleTimeInput');
  const autoConfirmCb = document.getElementById('autoScheduleAutoConfirmInput');
  const cancelBtn = document.getElementById('cancelAutoScheduleBtn');

  const existing = getAutoScheduleForMonth(currentYear, currentMonth);
  if (existing && existing.scheduledAt) {
    const dt = new Date(existing.scheduledAt);
    if (dateInput) dateInput.value = toLocalDateInputValue(dt);
    if (timeInput) timeInput.value = toLocalTimeInputValue(dt);
    if (autoConfirmCb) autoConfirmCb.checked = existing.autoConfirm !== false;
    if (cancelBtn) cancelBtn.classList.remove('hidden');
  } else {
    const defaultDt = new Date(Date.now() + 60 * 60 * 1000);
    if (dateInput) dateInput.value = toLocalDateInputValue(defaultDt);
    if (timeInput) timeInput.value = toLocalTimeInputValue(defaultDt);
    if (autoConfirmCb) autoConfirmCb.checked = true;
    if (cancelBtn) cancelBtn.classList.add('hidden');
  }

  const isConfirmed = !!(monthState && monthState.isConfirmed);
  const confirmedNotice = document.getElementById('autoScheduleConfirmedNotice');
  const saveBtn = document.getElementById('saveAutoScheduleBtn');
  if (confirmedNotice) confirmedNotice.classList.toggle('hidden', !isConfirmed);
  if (saveBtn) {
    saveBtn.disabled = isConfirmed;
    saveBtn.classList.toggle('opacity-50', isConfirmed);
    saveBtn.classList.toggle('cursor-not-allowed', isConfirmed);
  }

  updateAutoSchedulePreview();
  modal.classList.remove('hidden');
};

window.jumpToNextMonthForAutoSchedule = function () {
  closeAutoScheduleModal();
  document.getElementById('nextMonthBtn')?.click();
  setTimeout(() => {
    window.openAutoScheduleModal?.();
  }, 500);
};

window.closeAutoScheduleModal = function () {
  document.getElementById('autoScheduleModal')?.classList.add('hidden');
};

window.applyAutoSchedulePreset = function (preset) {
  const dateInput = document.getElementById('autoScheduleDateInput');
  const timeInput = document.getElementById('autoScheduleTimeInput');
  if (!dateInput || !timeInput) return;

  const nowDt = new Date();
  let target = new Date(nowDt);

  if (preset === 'plus1m') {
    target = new Date(nowDt.getTime() + 60 * 1000);
  } else if (preset === 'today18') {
    target.setHours(18, 0, 0, 0);
    if (target.getTime() <= nowDt.getTime()) target.setDate(target.getDate() + 1);
  } else if (preset === 'today2359') {
    target.setHours(23, 59, 0, 0);
  } else if (preset === 'tomorrow08') {
    target.setDate(target.getDate() + 1);
    target.setHours(8, 0, 0, 0);
  }

  dateInput.value = toLocalDateInputValue(target);
  timeInput.value = toLocalTimeInputValue(target);
  updateAutoSchedulePreview();
};

function parseAutoScheduleModalTimestamp() {
  const dateVal = document.getElementById('autoScheduleDateInput')?.value;
  const timeVal = document.getElementById('autoScheduleTimeInput')?.value;
  if (!dateVal || !timeVal) return null;

  const [y, m, d] = dateVal.split('-').map(Number);
  const [hh, mm] = timeVal.split(':').map(Number);
  if (!y || !m || !d || isNaN(hh) || isNaN(mm)) return null;

  return new Date(y, m - 1, d, hh, mm, 0, 0).getTime();
}

window.updateAutoSchedulePreview = function () {
  const box = document.getElementById('autoSchedulePreviewBox');
  if (!box) return;

  const ts = parseAutoScheduleModalTimestamp();
  if (!ts) {
    box.className = 'p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300 font-semibold';
    box.textContent = 'กรุณาเลือกวันและเวลาที่ต้องการ';
    return;
  }

  const diff = ts - Date.now();
  if (diff <= 0) {
    box.className = 'p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-[11px] text-rose-700 dark:text-rose-300 font-bold';
    box.textContent = `⚠️ เวลาที่เลือก (${formatThaiDateTime(ts)}) ผ่านมาแล้ว กรุณาเลือกวันและเวลาในอนาคต`;
  } else {
    box.className = 'p-3 rounded-2xl bg-blue-50/90 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-[11px] text-blue-900 dark:text-blue-200 font-semibold';
    box.innerHTML = `⏰ กำหนดจัดเวรอัตโนมัติ: <b>${formatThaiDateTime(ts)}</b><br>⏳ นับถอยหลังอีก <b>${formatCountdown(diff)}</b>`;
  }
};

window.saveAutoSchedule = async function (event) {
  if (event) event.preventDefault();
  if (!currentUser || currentUser.role !== 'admin') {
    window.showToast?.('🔒 ตั้งเวลาได้เฉพาะ Admin');
    return;
  }
  if (monthState && monthState.isConfirmed) {
    window.showToast?.('🔒 ยืนยันแล้ว ยกเลิกก่อนตั้งเวลา');
    return;
  }

  const ts = parseAutoScheduleModalTimestamp();
  if (!ts) {
    window.showToast?.('⚠️ กรุณาเลือกวันและเวลา');
    return;
  }
  if (ts <= Date.now()) {
    window.showToast?.('⚠️ กรุณาเลือกเวลาในอนาคต');
    return;
  }

  const autoConfirm = document.getElementById('autoScheduleAutoConfirmInput')?.checked !== false;
  const payload = {
    year: currentYear,
    month: currentMonth,
    scheduledAt: ts,
    autoConfirm,
    shiftMode,
    customShiftStartDay: typeof customShiftStartDay !== 'undefined' ? customShiftStartDay : 11,
    customShiftDirection: typeof customShiftDirection !== 'undefined' ? customShiftDirection : 'to3'
  };

  const key = getAutoScheduleKey(currentYear, currentMonth);
  let savedItem = {
    ...payload,
    key,
    enabled: true,
    status: 'pending',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    executedAt: null,
    lastError: null,
    summary: null
  };

  try {
    const res = await fetch('/api/auto-schedules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const json = await res.json();
      if (json && json.schedule) savedItem = json.schedule;
    }
  } catch (e) {
    console.warn('Server auto-schedule save fallback to localStorage:', e);
  }

  autoSchedulesMap[key] = savedItem;
  saveAutoScheduleLocalMap(autoSchedulesMap);
  closeAutoScheduleModal();
  renderAutoScheduleBanner();
  window.showToast?.(`⏰ ตั้งเวลาจัดเวร: ${formatThaiDateTime(ts)}`);
};

window.deleteAutoScheduleForMonth = async function (year, month) {
  const key = getAutoScheduleKey(year, month);
  try {
    await fetch(`/api/auto-schedules/${year}/${month}`, { method: 'DELETE' });
  } catch (e) { }

  delete autoSchedulesMap[key];
  saveAutoScheduleLocalMap(autoSchedulesMap);
  renderAutoScheduleBanner();
  window.showToast?.('🗑️ ยกเลิกการตั้งเวลาแล้ว');
};

window.deleteCurrentAutoSchedule = async function () {
  await window.deleteAutoScheduleForMonth(currentYear, currentMonth);
  closeAutoScheduleModal();
};

function getMonthShiftListForDay(day, mode, cStartDay = 11, cDir = 'to3') {
  if (mode === 2) return ['M', 'A'];
  if (mode === 3) return ['M', 'A', 'N'];
  if (mode === 'custom') {
    if (cDir === 'to3') return day < cStartDay ? ['M', 'A'] : ['M', 'A', 'N'];
    return day < cStartDay ? ['M', 'A', 'N'] : ['M', 'A'];
  }
  return ['M', 'A', 'N'];
}

function computeOptimizedRosterForMonth(year, month, sourceRoster, mode, cStartDay = 11, cDir = 'to3') {
  const daysCount = getDaysCount(year, month);
  const rawRoster = JSON.parse(JSON.stringify(sourceRoster || {}));

  const initialRequests = {};
  NURSES.forEach(n => {
    let count = 0;
    const rObj = rawRoster[n.id] || {};
    for (let d = 1; d <= daysCount; d++) {
      const dayShifts = getMonthShiftListForDay(d, mode, cStartDay, cDir);
      count += (rObj[d] || []).filter(s => dayShifts.includes(s)).length;
    }
    initialRequests[n.id] = count;
  });

  const participatingNurses = NURSES.filter(n => (initialRequests[n.id] || 0) > 0);
  if (participatingNurses.length === 0) {
    return { error: 'ยังไม่มีพยาบาลจองเวรในเดือนนี้', participatingCount: 0 };
  }

  let assignedSlotsCount = 0;
  for (let d = 1; d <= daysCount; d++) {
    const dayShifts = getMonthShiftListForDay(d, mode, cStartDay, cDir);
    dayShifts.forEach(s => {
      const hasReq = participatingNurses.some(n => {
        const shifts = (rawRoster[n.id] && rawRoster[n.id][d]) || [];
        return shifts.includes(s);
      });
      if (hasReq) assignedSlotsCount++;
    });
  }

  const rawAvg = assignedSlotsCount / participatingNurses.length;
  const targetAvg = roundCustomHalf(rawAvg);

  const optimizedRoster = {};
  NURSES.forEach(n => { optimizedRoster[n.id] = {}; });
  const currentAssignedCount = {};
  participatingNurses.forEach(n => { currentAssignedCount[n.id] = 0; });

  function canAssign(nurseId, day, shift) {
    const todayShifts = optimizedRoster[nurseId][day] || [];
    if (todayShifts.length >= 2) return false;
    if (shift === 'M' && day > 1) {
      const prevShifts = optimizedRoster[nurseId][day - 1] || [];
      if (prevShifts.includes('A') && prevShifts.includes('N')) return false;
    }
    if ((shift === 'A' || shift === 'N') && day < daysCount) {
      const nextShifts = optimizedRoster[nurseId][day + 1] || [];
      const willHaveAN = (shift === 'A' && todayShifts.includes('N')) || (shift === 'N' && todayShifts.includes('A'));
      if (willHaveAN && nextShifts.includes('M')) return false;
    }
    return true;
  }

  const availableSlots = [];
  for (let d = 1; d <= daysCount; d++) {
    const dayShifts = getMonthShiftListForDay(d, mode, cStartDay, cDir);
    dayShifts.forEach(s => {
      const applicants = participatingNurses.filter(n => {
        const userDayShifts = (rawRoster[n.id] && rawRoster[n.id][d]) || [];
        return userDayShifts.includes(s);
      });
      if (applicants.length > 0) availableSlots.push({ day: d, shift: s, applicants });
    });
  }

  availableSlots.sort((a, b) => a.applicants.length - b.applicants.length);

  for (let idx = 0; idx < availableSlots.length; idx++) {
    const { day, shift, applicants } = availableSlots[idx];
    const validCandidates = applicants.filter(n => canAssign(n.id, day, shift));

    if (validCandidates.length > 0) {
      validCandidates.sort((a, b) => {
        const dayCountA = (optimizedRoster[a.id][day] || []).length;
        const dayCountB = (optimizedRoster[b.id][day] || []).length;
        if (dayCountA !== dayCountB) return dayCountA - dayCountB;

        const reqA = initialRequests[a.id];
        const reqB = initialRequests[b.id];
        const curA = currentAssignedCount[a.id];
        const curB = currentAssignedCount[b.id];
        const targetA = reqA < targetAvg ? reqA : targetAvg;
        const targetB = reqB < targetAvg ? reqB : targetAvg;

        const aNeedsTarget = curA < targetA;
        const bNeedsTarget = curB < targetB;
        if (aNeedsTarget && !bNeedsTarget) return -1;
        if (!aNeedsTarget && bNeedsTarget) return 1;
        if (curA !== curB) return curA - curB;

        const aBelow = reqA < targetAvg;
        const bBelow = reqB < targetAvg;
        if (aBelow && !bBelow) return -1;
        if (!aBelow && bBelow) return 1;

        return reqB - reqA;
      });

      const winner = validCandidates[0];
      const userRequestedShifts = rawRoster?.[winner.id]?.[day] || [];
      if (userRequestedShifts.includes(shift)) {
        if (!optimizedRoster[winner.id][day]) optimizedRoster[winner.id][day] = [];
        optimizedRoster[winner.id][day].push(shift);
        currentAssignedCount[winner.id]++;
      }
    }
  }

  for (const n of NURSES) {
    for (let d = 1; d <= daysCount; d++) {
      const assignedShifts = optimizedRoster[n.id]?.[d] || [];
      const requestedShifts = rawRoster?.[n.id]?.[d] || [];
      for (const s of assignedShifts) {
        if (!requestedShifts.includes(s)) {
          return { error: 'ตรวจพบความผิดพลาดในการตรวจสอบสิทธิ์เวร' };
        }
      }
    }
  }

  return {
    optimizedRoster,
    rawRoster,
    participatingCount: participatingNurses.length,
    assignedShiftsCount,
    targetAvg
  };
}

async function completeAutoScheduleOnServer(year, month, status, extra = {}) {
  const key = getAutoScheduleKey(year, month);
  if (autoSchedulesMap[key]) {
    autoSchedulesMap[key].status = status;
    autoSchedulesMap[key].executedAt = Date.now();
    autoSchedulesMap[key].lastError = extra.lastError || null;
    autoSchedulesMap[key].summary = extra.summary || null;
    saveAutoScheduleLocalMap(autoSchedulesMap);
  }
  try {
    const res = await fetch(`/api/auto-schedules/${year}/${month}/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, ...extra })
    });
    if (res.ok) {
      const json = await res.json();
      if (json && json.schedule) {
        autoSchedulesMap[key] = json.schedule;
        saveAutoScheduleLocalMap(autoSchedulesMap);
      }
    }
  } catch (e) { }
}

async function executeScheduledAutoOptimize(sched) {
  const { year, month } = sched;
  const key = getAutoScheduleKey(year, month);
  if (runningAutoScheduleKeys.has(key)) return;
  runningAutoScheduleKeys.add(key);

  try {
    // 1. Atomic claim on server so multiple tabs never run simultaneously
    try {
      const claimRes = await fetch(`/api/auto-schedules/${year}/${month}/claim`, { method: 'POST' });
      if (claimRes.ok) {
        const claimJson = await claimRes.json();
        if (!claimJson.claimed) {
          if (claimJson.schedule) {
            autoSchedulesMap[key] = claimJson.schedule;
            saveAutoScheduleLocalMap(autoSchedulesMap);
            renderAutoScheduleBanner();
          }
          return;
        }
        autoSchedulesMap[key] = claimJson.schedule;
        saveAutoScheduleLocalMap(autoSchedulesMap);
      }
    } catch (e) {
      if (autoSchedulesMap[key]) {
        autoSchedulesMap[key].status = 'running';
        saveAutoScheduleLocalMap(autoSchedulesMap);
      }
    }

    renderAutoScheduleBanner();
    window.showToast?.(`⏰ กำลังจัดเวรอัตโนมัติ ${THAI_MONTHS[month]}...`);

    // 2. Load latest state from Supabase (or localStorage) for (year, month)
    const storageKey = `nurse_system_${year}_${month}`;
    let targetState = null;
    try {
      const savedLocal = localStorage.getItem(storageKey);
      if (savedLocal) targetState = JSON.parse(savedLocal);
    } catch (e) { }
    if (!targetState || typeof targetState !== 'object') {
      targetState = { round: 1, round1: {}, round2: {}, roster: {}, isConfirmed: false };
    }

    if (supabase) {
      try {
        const { data: statusData } = await supabase
          .from('schedule_status')
          .select('is_confirmed')
          .eq('year', year)
          .eq('month', month)
          .maybeSingle();

        const remoteConfirmed = statusData ? !!statusData.is_confirmed : false;
        if (remoteConfirmed) {
          targetState.isConfirmed = true;
        } else {
          const { data: bookingsData, error: bErr } = await supabase
            .from('bookings')
            .select('day, nurse_id, shifts')
            .eq('year', year)
            .eq('month', month);

          if (!bErr && Array.isArray(bookingsData)) {
            const fetchedRoster = {};
            bookingsData.forEach(row => {
              if (!fetchedRoster[row.nurse_id]) fetchedRoster[row.nurse_id] = {};
              fetchedRoster[row.nurse_id][row.day] = row.shifts || [];
            });
            targetState.roster = fetchedRoster;
          }
        }
      } catch (e) {
        console.warn('Supabase fetch during scheduled auto-optimize failed, using local state:', e);
      }
    }

    if (targetState.isConfirmed) {
      await completeAutoScheduleOnServer(year, month, 'completed', {
        summary: { alreadyConfirmed: true }
      });
      renderAutoScheduleBanner();
      return;
    }

    const sourceRoster = (targetState.raw_roster && Object.keys(targetState.raw_roster).length > 0)
      ? targetState.raw_roster
      : (targetState.roster || {});

    const effectiveMode = sched.shiftMode || getDefaultShiftModeForMonth(month);
    const result = computeOptimizedRosterForMonth(
      year,
      month,
      sourceRoster,
      effectiveMode,
      sched.customShiftStartDay || 11,
      sched.customShiftDirection || 'to3'
    );

    if (result.error) {
      await completeAutoScheduleOnServer(year, month, 'failed', { lastError: result.error });
      renderAutoScheduleBanner();
      window.showToast?.(`⚠️ จัดเวรไม่สำเร็จ: ${result.error}`, 4500);
      return;
    }

    const shouldConfirm = sched.autoConfirm !== false;
    targetState.raw_roster = result.rawRoster;
    targetState.roster = result.optimizedRoster;
    targetState.round = shouldConfirm ? 3 : 2;
    targetState.isConfirmed = shouldConfirm;

    localStorage.setItem(storageKey, JSON.stringify(targetState));

    if (supabase) {
      if (shouldConfirm) {
        await supabase.from('schedule_status').upsert({ year, month, is_confirmed: true });
        await supabase.from('confirmed_roster').delete().eq('year', year).eq('month', month);

        const rowsToInsert = [];
        Object.keys(result.optimizedRoster || {}).forEach(nurseId => {
          const dayObj = result.optimizedRoster[nurseId] || {};
          Object.keys(dayObj).forEach(day => {
            const shifts = dayObj[day] || [];
            if (shifts.length > 0) {
              rowsToInsert.push({
                year,
                month,
                day: parseInt(day, 10),
                nurse_id: String(nurseId),
                shifts,
                claimed_at: new Date().toISOString()
              });
            }
          });
        });
        if (rowsToInsert.length > 0) {
          const { error } = await supabase.from('confirmed_roster').insert(rowsToInsert);
          if (error) throw error;
        }
      } else {
        await supabase.from('bookings').delete().eq('year', year).eq('month', month);
        const rowsToInsert = [];
        Object.keys(result.optimizedRoster || {}).forEach(nurseId => {
          const dayObj = result.optimizedRoster[nurseId] || {};
          Object.keys(dayObj).forEach(day => {
            const shifts = dayObj[day] || [];
            if (shifts.length > 0) {
              rowsToInsert.push({
                year,
                month,
                day: parseInt(day, 10),
                nurse_id: String(nurseId),
                shifts,
                updated_at: new Date().toISOString()
              });
            }
          });
        });
        if (rowsToInsert.length > 0) {
          const { error } = await supabase.from('bookings').insert(rowsToInsert);
          if (error) throw error;
        }
      }
    }

    await completeAutoScheduleOnServer(year, month, 'completed', {
      summary: {
        participatingCount: result.participatingCount,
        assignedShiftsCount: result.assignedShiftsCount,
        targetAvg: result.targetAvg
      }
    });

    if (year === currentYear && month === currentMonth) {
      monthState = targetState;
      lastKnownRosterHash = `${targetState.isConfirmed ? 1 : 0}|${JSON.stringify(targetState.roster || {})}`;
      saveMonthState();
      renderPublicDashboard();
      if (activeView === 'personal') renderNurseCalendar();
      if (activeView === 'admin') renderAdminView();
      if (activeView === 'excel') renderExcelView('userExcelViewContent');
      updateNavSwitcher(activeView);
    } else {
      renderAutoScheduleBanner();
    }

    window.showToast?.(
      `✅ จัดเวร ${THAI_MONTHS[month]} สำเร็จ (${result.participatingCount} ท่าน / ${result.assignedShiftsCount} เวร)`,
      4500
    );
  } catch (err) {
    console.error('Scheduled auto-optimize error:', err);
    await completeAutoScheduleOnServer(year, month, 'failed', {
      lastError: err?.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล'
    });
    renderAutoScheduleBanner();
  } finally {
    runningAutoScheduleKeys.delete(key);
  }
}

window.tickAutoScheduleChecker = function () {
  const currentSched = getAutoScheduleForMonth(currentYear, currentMonth);
  if (currentSched && currentSched.status === 'pending' && activeView === 'admin') {
    renderAutoScheduleBanner();
  }

  const nowTs = Date.now();
  Object.values(autoSchedulesMap || {}).forEach(sched => {
    if (sched && sched.enabled && sched.status === 'pending' && nowTs >= sched.scheduledAt) {
      executeScheduledAutoOptimize(sched);
    }
  });
};

// =========================================================================
// 📝 ใบบันทึกเวลาปฏิบัติงานพยาบาล โรงงานน้ำตาลมิตรภูเวียง (แทรก Col 6 ปฏิบัติหน้าที่แทน)
// =========================================================================
const TIME_FORM_MONTHS_SHORT = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
];

function getScheduleCompletenessStats() {
  const daysCount = getDaysCount(currentYear, currentMonth);
  const dayShiftIndex = (typeof buildDayShiftIndex === 'function') ? buildDayShiftIndex() : {};
  let totalRequired = 0;
  let coveredCount = 0;

  for (let d = 1; d <= daysCount; d++) {
    const activeShifts = (typeof getActiveShiftsForDay === 'function')
      ? getActiveShiftsForDay(d)
      : (shiftMode === 2 ? ['M', 'A'] : ['M', 'A', 'N']);
    const bucket = dayShiftIndex[d];
    for (let i = 0; i < activeShifts.length; i++) {
      totalRequired++;
      const s = activeShifts[i];
      if (bucket && bucket[s] && bucket[s].length > 0) {
        coveredCount++;
      }
    }
  }

  return {
    totalRequired,
    coveredCount,
    vacantCount: Math.max(0, totalRequired - coveredCount),
    isComplete: totalRequired > 0 && coveredCount === totalRequired
  };
}

function updateAdminTimeFormButton() {
  const btn = document.getElementById('adminTimeFormBtn');
  if (!btn) return;
  const stats = getScheduleCompletenessStats();
  const isConfirmed = Boolean(monthState && monthState.isConfirmed);

  btn.classList.remove('hidden');
  btn.title = stats.isComplete
    ? 'จัดตารางเวรครบทุกกะแล้ว — คลิกเพื่อสร้างแบบฟอร์มใบบันทึกเวลา (A4 / Excel)'
    : (isConfirmed
      ? 'ยืนยันตารางเวรแล้ว — คลิกเพื่อสร้างแบบฟอร์มใบบันทึกเวลา (A4 / Excel)'
      : 'สร้างแบบฟอร์มใบบันทึกเวลาปฏิบัติงานพยาบาล (A4 / Excel)');
}
window.updateAdminTimeFormButton = updateAdminTimeFormButton;

function formatNurseNameForTimeForm(name, stripPrefix) {
  const raw = String(name || '').trim();
  if (!stripPrefix) return raw;
  return raw.replace(/^(น\.ส\.|นางสาว|นาย|นาง|พว\.|ทพ\.|นพ\.)\s*/i, '').trim();
}

function buildTimeRecordFormData() {
  const daysCount = getDaysCount(currentYear, currentMonth);
  const monthFull = THAI_MONTHS[currentMonth] || '';
  const monthShort = TIME_FORM_MONTHS_SHORT[currentMonth] || monthFull;
  const yearBE = currentYear + 543;
  const shortYearBE = String(yearBE).slice(-2);
  const dayShiftIndex = (typeof buildDayShiftIndex === 'function') ? buildDayShiftIndex() : {};

  const stripPrefix = Boolean(document.getElementById('timeFormStripPrefixChk')?.checked);
  const fillStdTime = Boolean(document.getElementById('timeFormFillStdTimeChk')?.checked);

  const shiftDefs = [
    { key: 'M', label: 'เช้า', stdIn: '08.30', stdOut: '16.30' },
    { key: 'A', label: 'บ่าย', stdIn: '16.30', stdOut: '00.30' },
    { key: 'N', label: 'ดึก', stdIn: '00.30', stdOut: '08.30' }
  ];

  const rows = [];
  for (let d = 1; d <= daysCount; d++) {
    const activeShifts = (typeof getActiveShiftsForDay === 'function')
      ? getActiveShiftsForDay(d)
      : (shiftMode === 2 ? ['M', 'A'] : ['M', 'A', 'N']);
    const bucket = dayShiftIndex[d];

    shiftDefs.forEach((sDef, idx) => {
      const isShiftActive = activeShifts.includes(sDef.key);
      const assignedNurses = (isShiftActive && bucket && bucket[sDef.key]) ? bucket[sDef.key] : [];
      const namesList = assignedNurses.map(n => formatNurseNameForTimeForm(n.name, stripPrefix)).filter(Boolean);
      const hasNames = namesList.length > 0;

      rows.push({
        day: d,
        isFirstRowOfDay: idx === 0,
        isLastRowOfDay: idx === shiftDefs.length - 1,
        dateText: idx === 0 ? `${d} ${monthShort} ${shortYearBE}` : '',
        shiftLabel: sDef.label,
        timeIn: (fillStdTime && hasNames) ? sDef.stdIn : '',
        timeOut: (fillStdTime && hasNames) ? sDef.stdOut : '',
        nurseNames: namesList,
        substituteName: '',
        signature: '',
        note: ''
      });
    });
  }

  return {
    title: 'ใบบันทึกเวลาปฏิบัติงานพยาบาล โรงงานน้ำตาลมิตรภูเวียง',
    monthFull,
    monthShort,
    yearBE,
    rows
  };
}

function escapeHtmlSafe(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderTimeRecordFormPreview() {
  const container = document.getElementById('timeRecordFormSheetContainer');
  if (!container) return;

  const form = buildTimeRecordFormData();
  const stats = getScheduleCompletenessStats();
  const badge = document.getElementById('timeFormCompletionBadge');
  if (badge) {
    if (stats.isComplete) {
      badge.textContent = `จัดเวรครบ ${stats.coveredCount}/${stats.totalRequired} กะ`;
      badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300/80 dark:border-emerald-700/60';
    } else {
      badge.textContent = `จัดแล้ว ${stats.coveredCount}/${stats.totalRequired} กะ (ว่าง ${stats.vacantCount})`;
      badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/80 dark:border-amber-700/60';
    }
  }

  const rowsHtml = form.rows.map(r => {
    const namesHtml = r.nurseNames.map(nm => escapeHtmlSafe(nm)).join('<br>');
    return `
      <tr class="${r.isLastRowOfDay ? 'trf-day-end' : ''}">
        <td class="trf-col-date">${escapeHtmlSafe(r.dateText)}</td>
        <td class="trf-col-shift">${escapeHtmlSafe(r.shiftLabel)}</td>
        <td class="trf-col-time">${escapeHtmlSafe(r.timeIn)}</td>
        <td class="trf-col-time">${escapeHtmlSafe(r.timeOut)}</td>
        <td class="trf-col-name">${namesHtml}</td>
        <td class="trf-col-sub"></td>
        <td class="trf-col-sign"></td>
        <td class="trf-col-note"></td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <div class="trf-title">${escapeHtmlSafe(form.title)}</div>
    <div class="trf-subtitle">
      ประจำเดือน<span class="trf-dotted-fill">${escapeHtmlSafe(form.monthFull)}</span>พ.ศ.<span class="trf-dotted-fill trf-dotted-year">${form.yearBE}</span>
    </div>
    <table class="trf-table">
      <thead>
        <tr>
          <th class="trf-col-date">วัน/เดือน/ปี</th>
          <th class="trf-col-shift">กะ<br>ทำงาน</th>
          <th class="trf-col-time">เวลาเข้า</th>
          <th class="trf-col-time">เวลาออก</th>
          <th class="trf-col-name">ชื่อ-นามสกุล</th>
          <th class="trf-col-sub">ชื่อ-นามสกุล<br>(ปฏิบัติหน้าที่แทน)</th>
          <th class="trf-col-sign">ลงชื่อเข้าเวร</th>
          <th class="trf-col-note">หมายเหตุ</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>
  `;
}
window.renderTimeRecordFormPreview = renderTimeRecordFormPreview;

window.openTimeRecordFormModal = function () {
  renderTimeRecordFormPreview();
  document.getElementById('timeRecordFormModal')?.classList.remove('hidden');
};

window.closeTimeRecordFormModal = function () {
  document.getElementById('timeRecordFormModal')?.classList.add('hidden');
};

window.printTimeRecordForm = function () {
  renderTimeRecordFormPreview();

  let pageOverride = document.getElementById('timeFormPrintPageOverride');
  if (!pageOverride) {
    pageOverride = document.createElement('style');
    pageOverride.id = 'timeFormPrintPageOverride';
    pageOverride.textContent = '@media print { @page { size: A4 portrait; margin: 7mm 8mm; } }';
    document.head.appendChild(pageOverride);
  }

  document.body.classList.add('printing-time-form');
  const cleanup = () => {
    document.body.classList.remove('printing-time-form');
    if (pageOverride && pageOverride.parentNode) {
      pageOverride.parentNode.removeChild(pageOverride);
    }
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  setTimeout(() => {
    window.print();
  }, 60);
};

window.exportTimeRecordFormExcel = async function () {
  if (typeof ExcelJS === 'undefined') {
    window.showToast?.('⏳ กำลังโหลดเครื่องมือสร้างไฟล์ Excel...');
    try {
      await ensureExcelJS();
    } catch (err) {
      window.showToast?.('❌ โหลด Excel ไม่สำเร็จ กรุณาลองอีกครั้ง');
      return;
    }
  }
  if (typeof ExcelJS === 'undefined') {
    window.showToast?.('❌ โหลด Excel ไม่สำเร็จ กรุณาลองอีกครั้ง');
    return;
  }

  try {
    const form = buildTimeRecordFormData();
    const FONT_NAME = 'Tahoma';
    const wb = new ExcelJS.Workbook();
    wb.creator = 'ระบบตารางเวรพยาบาล';
    wb.created = new Date();

    const ws = wb.addWorksheet(`ใบบันทึกเวลา ${form.monthShort} ${String(form.yearBE).slice(-2)}`, {
      views: [{ showGridLines: false }],
      pageSetup: {
        paperSize: 9, // A4
        orientation: 'portrait',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
        printTitlesRow: '1:4',
        margins: { left: 0.3, right: 0.3, top: 0.4, bottom: 0.4, header: 0.2, footer: 0.2 }
      }
    });

    // 8 Columns matching form layout + inserted Col 6
    const colWidths = [12, 8.5, 9.5, 9.5, 25, 25, 18, 18];
    colWidths.forEach((w, idx) => {
      ws.getColumn(idx + 1).width = w;
    });

    // Row 1: Title
    ws.mergeCells(1, 1, 1, 8);
    const titleCell = ws.getCell(1, 1);
    titleCell.value = form.title;
    titleCell.font = { name: FONT_NAME, size: 14, bold: true, color: { argb: 'FF000000' } };
    titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(1).height = 28;

    // Row 2: Subtitle
    ws.mergeCells(2, 1, 2, 8);
    const subCell = ws.getCell(2, 1);
    subCell.value = `ประจำเดือน     ${form.monthFull}     พ.ศ.     ${form.yearBE}`;
    subCell.font = { name: FONT_NAME, size: 11, bold: true, color: { argb: 'FF000000' } };
    subCell.alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(2).height = 22;

    // Row 3: Thin spacer
    ws.getRow(3).height = 6;

    // Row 4: Table Header (8 Columns)
    const headers = [
      'วัน/เดือน/ปี',
      'กะ\nทำงาน',
      'เวลาเข้า',
      'เวลาออก',
      'ชื่อ-นามสกุล',
      'ชื่อ-นามสกุล\n(ปฏิบัติหน้าที่แทน)',
      'ลงชื่อเข้าเวร',
      'หมายเหตุ'
    ];
    const headerRow = ws.getRow(4);
    headerRow.height = 34;

    const thinBlackBorder = {
      top: { style: 'thin', color: { argb: 'FF000000' } },
      left: { style: 'thin', color: { argb: 'FF000000' } },
      bottom: { style: 'thin', color: { argb: 'FF000000' } },
      right: { style: 'thin', color: { argb: 'FF000000' } }
    };
    const headerBorder = {
      top: { style: 'medium', color: { argb: 'FF000000' } },
      left: { style: 'thin', color: { argb: 'FF000000' } },
      bottom: { style: 'medium', color: { argb: 'FF000000' } },
      right: { style: 'thin', color: { argb: 'FF000000' } }
    };

    headers.forEach((hText, idx) => {
      const c = headerRow.getCell(idx + 1);
      c.value = hText;
      c.font = { name: FONT_NAME, size: 10, bold: true, color: { argb: 'FF000000' } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      c.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      c.border = {
        ...headerBorder,
        left: { style: idx === 0 ? 'medium' : 'thin', color: { argb: 'FF000000' } },
        right: { style: idx === 7 ? 'medium' : 'thin', color: { argb: 'FF000000' } }
      };
    });

    // Data Rows (3 rows per day: เช้า, บ่าย, ดึก)
    form.rows.forEach((r, rIdx) => {
      const excelRowNum = 5 + rIdx;
      const row = ws.getRow(excelRowNum);
      const lineCount = Math.max(1, r.nurseNames.length);
      row.height = Math.max(21, lineCount * 15.5 + 5);

      const vals = [
        r.dateText,
        r.shiftLabel,
        r.timeIn,
        r.timeOut,
        r.nurseNames.join('\n'),
        '',
        '',
        ''
      ];

      vals.forEach((val, cIdx) => {
        const cell = row.getCell(cIdx + 1);
        cell.value = val;
        cell.font = {
          name: FONT_NAME,
          size: 9.5,
          bold: cIdx <= 1,
          color: { argb: 'FF000000' }
        };
        cell.alignment = {
          vertical: 'middle',
          horizontal: cIdx <= 3 ? 'center' : 'left',
          wrapText: true
        };
        cell.border = {
          ...thinBlackBorder,
          left: { style: cIdx === 0 ? 'medium' : 'thin', color: { argb: 'FF000000' } },
          right: { style: cIdx === 7 ? 'medium' : 'thin', color: { argb: 'FF000000' } },
          bottom: { style: r.isLastRowOfDay ? 'medium' : 'thin', color: { argb: 'FF000000' } }
        };
      });
    });

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ใบบันทึกเวลาปฏิบัติงานพยาบาล_${form.monthFull}_${form.yearBE}.xlsx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    window.showToast?.('✅ ดาวน์โหลดแบบฟอร์ม Excel สำเร็จ');
  } catch (err) {
    console.error('Export Time Record Form Excel error:', err);
    alert('เกิดข้อผิดพลาดในการสร้างไฟล์ Excel: ' + err.message);
  }
};