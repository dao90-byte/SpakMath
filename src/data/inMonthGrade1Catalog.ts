import type {
  InMonthMonthProgram,
  InMonthWeekMeta,
} from './inMonthGrade3Catalog';
import type {
  InMonthDayPlan,
  InMonthFinalExam,
  InMonthSkillDomain,
} from './inMonthNovemberData';
import type { InMonthWeeklyTest } from './inMonthWeeklyTestsData';
import { GRADE1_STAGE1_DAYS } from './grade1Stage1Data';
import {
  GRADE1_STAGE1_FINAL_EXAM,
  GRADE1_STAGE1_REVIEW_TESTS,
} from './grade1Stage1TestsData';
import { GRADE1_STAGE2_DAYS } from './grade1Stage2Data';
import {
  GRADE1_STAGE2_FINAL_EXAM,
  GRADE1_STAGE2_REVIEW_TESTS,
} from './grade1Stage2TestsData';
import { GRADE1_STAGE3_DAYS } from './grade1Stage3Data';
import {
  GRADE1_STAGE3_FINAL_EXAM,
  GRADE1_STAGE3_REVIEW_TESTS,
} from './grade1Stage3TestsData';
import { GRADE1_STAGE4_DAYS } from './grade1Stage4Data';
import {
  GRADE1_STAGE4_FINAL_EXAM,
  GRADE1_STAGE4_REVIEW_TESTS,
} from './grade1Stage4TestsData';
import { GRADE1_STAGE5_DAYS } from './grade1Stage5Data';
import {
  GRADE1_STAGE5_FINAL_EXAM,
  GRADE1_STAGE5_REVIEW_TESTS,
} from './grade1Stage5TestsData';
import { GRADE1_STAGE6_DAYS } from './grade1Stage6Data';
import {
  GRADE1_STAGE6_FINAL_EXAM,
  GRADE1_STAGE6_REVIEW_TESTS,
} from './grade1Stage6TestsData';
import { GRADE1_STAGE7_DAYS } from './grade1Stage7Data';
import {
  GRADE1_STAGE7_FINAL_EXAM,
  GRADE1_STAGE7_REVIEW_TESTS,
} from './grade1Stage7TestsData';
import { GRADE1_STAGE8_DAYS } from './grade1Stage8Data';
import {
  GRADE1_STAGE8_FINAL_EXAM,
  GRADE1_STAGE8_REVIEW_TESTS,
} from './grade1Stage8TestsData';
import { GRADE1_STAGE9_DAYS } from './grade1Stage9Data';
import {
  GRADE1_STAGE9_FINAL_EXAM,
  GRADE1_STAGE9_REVIEW_TESTS,
} from './grade1Stage9TestsData';
import { GRADE1_STAGE10_DAYS } from './grade1Stage10Data';
import {
  GRADE1_STAGE10_FINAL_EXAM,
  GRADE1_STAGE10_REVIEW_TESTS,
} from './grade1Stage10TestsData';

// ============================================================================
// DANH MỤC CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (10 CHẶNG × 20 NGÀY = 200 NGÀY)
// - Đầy đủ 10/10 Chặng (1.980 câu hỏi chuẩn Singapore CPA phù hợp lứa tuổi 6–7 tuổi):
//     • 16 ngày bài học chính khóa × 11 câu = 176 câu / chặng
//     • 3 ngày Kiểm tra Ôn tập (Ngày 5, 10, 15) × 4 câu = 12 câu / chặng
//     • 1 ngày Kiểm tra Toàn bộ Chặng (Ngày 20) × 10 câu = 10 câu / chặng
// ============================================================================

const WEEK_COLORS = ['#0284C7', '#0D9488', '#7C3AED', '#EA580C'] as const;

function buildStageProgram(config: {
  stageNumber: number;
  semester: 1 | 2;
  isFeatured?: boolean;
  title: string;
  heroTitle: string;
  topics: string[];
  accentGradient: string;
  weekShortLabels: [string, string, string, string];
  weekTitles: [string, string, string, string];
  weekDescriptions?: [string, string, string, string];
  domainOrder: [InMonthSkillDomain, InMonthSkillDomain, InMonthSkillDomain, InMonthSkillDomain];
  days: InMonthDayPlan[];
  weeklyTests: InMonthWeeklyTest[];
  finalExam: InMonthFinalExam;
}): InMonthMonthProgram {
  const s = config.stageNumber;
  const weeksMeta: InMonthWeekMeta[] = [0, 1, 2, 3].map((idx) => ({
    weekNumber: (idx + 1) as 1 | 2 | 3 | 4,
    title: config.weekTitles[idx],
    shortLabel: config.weekShortLabels[idx],
    daysRange: [idx * 5 + 1, idx * 5 + 5] as [number, number],
    skillDomain: config.domainOrder[idx],
    color: WEEK_COLORS[idx],
    description:
      config.weekDescriptions?.[idx] ??
      (idx < 3
        ? `4 ngày học chính khóa CPA + Ngày ${(idx + 1) * 5} Kiểm tra Ôn tập ${idx + 1}`
        : `4 ngày học chính khóa CPA + Ngày 20 Kiểm tra Toàn bộ Chặng ${s}`),
  }));

  return {
    id: `inmonth-g1-s${s}`,
    grade: 1,
    monthNumber: s,
    semester: config.semester,
    programKind: 'stage',
    isFeatured: config.isFeatured ?? false,
    label: `Chặng ${s}`,
    shortLabel: `C${s}`,
    unitLabel: 'Ngày',
    title: config.title,
    heroTitle: config.heroTitle,
    topics: config.topics,
    accentGradient: config.accentGradient,
    days: config.days,
    finalExam: config.finalExam,
    weeksMeta,
    weeklyTests: config.weeklyTests,
  };
}

export const GRADE_1_IN_MONTH_PROGRAMS: InMonthMonthProgram[] = [
  buildStageProgram({
    stageNumber: 1,
    semester: 1,
    isFeatured: true,
    title: 'Số Phạm Vi 10, Liên Kết Số (Number Bonds) & Thứ Tự – Quy Luật',
    heroTitle: 'Hành Trình 20 Ngày Chặng 1: Làm Chủ Số 0–10 & Liên Kết Số Singapore CPA',
    topics: [
      'Đếm 0–10, nhận diện Khung 10 (Ten-Frame), so sánh nhiều hơn – ít hơn',
      'Liên kết số (Number Bonds) 2–10 & thuộc phản xạ 5 cặp Bạn thân của 10',
      'Số thứ tự 1–10, bài toán xếp hàng, quy luật số & 4 ngày kiểm tra định kỳ',
    ],
    accentGradient: 'from-cyan-400 via-sky-400 to-fuchsia-400',
    weekShortLabels: ['Tuần 1 · Số 0–10', 'Tuần 2 · Bonds 2–7', 'Tuần 3 · Bạn Thân 10', 'Tuần 4 · Thứ Tự & Quy Luật'],
    weekTitles: [
      'Tuần 1 · Đếm 0–10, Khung 10 & So Sánh',
      'Tuần 2 · Liên Kết Số (Number Bonds) 2–7',
      'Tuần 3 · Liên Kết Số 8–10 & Bạn Thân 10',
      'Tuần 4 · Số Thứ Tự, Xếp Hàng & Quy Luật',
    ],
    domainOrder: ['measurement', 'bar_model', 'remainder', 'interval'],
    days: GRADE1_STAGE1_DAYS,
    weeklyTests: GRADE1_STAGE1_REVIEW_TESTS,
    finalExam: GRADE1_STAGE1_FINAL_EXAM,
  }),
  buildStageProgram({
    stageNumber: 2,
    semester: 1,
    title: 'Phép Cộng Trong Phạm Vi 10 & Câu Chuyện Toán Học',
    heroTitle: 'Hành Trình 20 Ngày Chặng 2: Làm Chủ Phép Cộng 0–10, Đếm Tiếp & Tính Chất Giao Hoán',
    topics: [
      'Cộng bằng Liên kết số (Number Bonds), sơ đồ Phần–Tổng & đếm tiếp từ số lớn trên trục số',
      'Phép cộng với 0, tính chất giao hoán, cộng đôi – gần đôi, bảng cộng 10 & cộng 3 số',
      'Câu chuyện toán học cộng, dạng nhiều hơn & 4 ngày kiểm tra định kỳ (Ngày 5, 10, 15, 20)',
    ],
    accentGradient: 'from-emerald-400 to-teal-500',
    weekShortLabels: ['Tuần 1 · Cộng Gộp', 'Tuần 2 · Đếm Tiếp', 'Tuần 3 · Bảng Cộng 10', 'Tuần 4 · Toán Đố Cộng'],
    weekTitles: [
      'Tuần 1 · Khái Niệm Phép Cộng & Gộp Nhóm',
      'Tuần 2 · Đếm Tiếp Trên Trục Số & Cộng Với 0',
      'Tuần 3 · Bảng Cộng Phạm Vi 10 & Giao Hoán',
      'Tuần 4 · Câu Chuyện Toán Học & Tổng Ôn Chặng 2',
    ],
    domainOrder: ['bar_model', 'measurement', 'remainder', 'interval'],
    days: GRADE1_STAGE2_DAYS,
    weeklyTests: GRADE1_STAGE2_REVIEW_TESTS,
    finalExam: GRADE1_STAGE2_FINAL_EXAM,
  }),
  buildStageProgram({
    stageNumber: 3,
    semester: 1,
    title: 'Phép Trừ Trong Phạm Vi 10 & Gia Đình Số (Fact Families)',
    heroTitle: 'Hành Trình 20 Ngày Chặng 3: Phép Trừ Tách Bớt, So Sánh Hơn–Kém & Gia Đình Cộng–Trừ',
    topics: [
      'Trừ bằng cách gạch bớt, tách Liên kết số & đếm lùi trên trục số',
      'Trừ với 0, Gia đình số (Fact Families) & bảng trừ phạm vi 10',
      'Toán lời văn còn lại, so sánh hơn–kém & 4 ngày kiểm tra định kỳ (Ngày 5, 10, 15, 20)',
    ],
    accentGradient: 'from-amber-400 to-orange-500',
    weekShortLabels: ['Tuần 1 · Trừ Tách Bớt', 'Tuần 2 · Đếm Lùi', 'Tuần 3 · Gia Đình Số', 'Tuần 4 · Toán So Sánh'],
    weekTitles: [
      'Tuần 1 · Phép Trừ Tách Bớt & Gạch Bỏ',
      'Tuần 2 · Đếm Lùi Trên Trục Số & Trừ Với 0',
      'Tuần 3 · Gia Đình Số Cộng – Trừ (Fact Families)',
      'Tuần 4 · Toán Đố Hơn Kém & Tổng Ôn Chặng 3',
    ],
    domainOrder: ['bar_model', 'interval', 'remainder', 'measurement'],
    days: GRADE1_STAGE3_DAYS,
    weeklyTests: GRADE1_STAGE3_REVIEW_TESTS,
    finalExam: GRADE1_STAGE3_FINAL_EXAM,
  }),
  buildStageProgram({
    stageNumber: 4,
    semester: 1,
    title: 'Hình Học 2D, Khối 3D & Quy Luật Không Gian',
    heroTitle: 'Hành Trình 20 Ngày Chặng 4: Khám Phá Hình Phẳng 2D, Khối 3D & Ghép Hình',
    topics: [
      'Nhận diện, phân loại hình tròn, vuông, tam giác, chữ nhật theo cạnh & đỉnh',
      'Khối 3D cơ bản (lập phương, hộp chữ nhật, cầu, trụ), ghép hình & cắt hình sáng tạo',
      'Quy luật hình học lặp lại & 4 ngày kiểm tra định kỳ (Ngày 5, 10, 15, 20)',
    ],
    accentGradient: 'from-violet-400 to-purple-500',
    weekShortLabels: ['Tuần 1 · Hình 2D', 'Tuần 2 · Khối 3D', 'Tuần 3 · Ghép Hình', 'Tuần 4 · Quy Luật Hình'],
    weekTitles: [
      'Tuần 1 · Hình Phẳng 2D & Phân Loại Theo Thuộc Tính',
      'Tuần 2 · Khối Hình 3D Trong Đời Sống',
      'Tuần 3 · Ghép & Cắt Hình Sáng Tạo (Tangram)',
      'Tuần 4 · Quy Luật Hình Học & Tổng Ôn Chặng 4',
    ],
    domainOrder: ['interval', 'measurement', 'bar_model', 'remainder'],
    days: GRADE1_STAGE4_DAYS,
    weeklyTests: GRADE1_STAGE4_REVIEW_TESTS,
    finalExam: GRADE1_STAGE4_FINAL_EXAM,
  }),
  buildStageProgram({
    stageNumber: 5,
    semester: 1,
    title: 'Số Phạm Vi 20, Khung Mười (Ten-Frame) & Chục – Đơn Vị',
    heroTitle: 'Hành Trình 20 Ngày Chặng 5: Chinh Phục Số 11–20 Bằng Mô Hình Nhóm 10',
    topics: [
      'Cấu tạo số 11–20 gồm 1 chục (10) và các đơn vị lẻ trên 2 Khung 10',
      'So sánh, sắp xếp thứ tự số đến 20 & tìm số lớn nhất, bé nhất',
      'Chuỗi số liền trước – liền sau đến 20 & 4 ngày kiểm tra định kỳ (Ngày 5, 10, 15, 20)',
    ],
    accentGradient: 'from-sky-400 to-indigo-500',
    weekShortLabels: ['Tuần 1 · Nhóm 10', 'Tuần 2 · Chục & Đơn Vị', 'Tuần 3 · So Sánh ≤ 20', 'Tuần 4 · Dãy Số 20'],
    weekTitles: [
      'Tuần 1 · Đếm & Tạo Nhóm 10 Đến 20',
      'Tuần 2 · Giá Trị Vị Trí: Hàng Chục & Hàng Đơn Vị',
      'Tuần 3 · So Sánh & Sắp Xếp Số Phạm Vi 20',
      'Tuần 4 · Chuỗi Số Đến 20 & Tổng Ôn Chặng 5',
    ],
    domainOrder: ['measurement', 'bar_model', 'remainder', 'interval'],
    days: GRADE1_STAGE5_DAYS,
    weeklyTests: GRADE1_STAGE5_REVIEW_TESTS,
    finalExam: GRADE1_STAGE5_FINAL_EXAM,
  }),
  buildStageProgram({
    stageNumber: 6,
    semester: 2,
    title: 'Cộng Trừ Trong Phạm Vi 20 & Kỹ Thuật Tròn Chục (Make 10)',
    heroTitle: 'Hành Trình 20 Ngày Chặng 6: Cộng Qua 10 (Make 10) & Trừ Tách Qua 10',
    topics: [
      'Kỹ thuật Tròn chục (Make 10): 8 + 5 = 8 + 2 + 3 = 13 & phép cộng đôi phạm vi 20',
      'Kỹ thuật Trừ tách qua 10 & cộng trừ không nhớ trong phạm vi 20',
      'Giải toán lời văn 1 bước phạm vi 20 & 4 ngày kiểm tra định kỳ (Ngày 5, 10, 15, 20)',
    ],
    accentGradient: 'from-rose-400 to-pink-500',
    weekShortLabels: ['Tuần 1 · Make 10 Cộng', 'Tuần 2 · Cộng Đôi', 'Tuần 3 · Trừ Qua 10', 'Tuần 4 · Toán Đố ≤ 20'],
    weekTitles: [
      'Tuần 1 · Cộng Qua 10 Bằng Kỹ Thuật Tròn Chục (Make 10)',
      'Tuần 2 · Phép Cộng Đôi (Doubles) & Luyện Phản Xạ',
      'Tuần 3 · Trừ Qua 10 Bằng Cách Tách Số 10',
      'Tuần 4 · Giải Toán Lời Văn Phạm Vi 20 & Tổng Ôn Chặng 6',
    ],
    domainOrder: ['bar_model', 'remainder', 'measurement', 'interval'],
    days: GRADE1_STAGE6_DAYS,
    weeklyTests: GRADE1_STAGE6_REVIEW_TESTS,
    finalExam: GRADE1_STAGE6_FINAL_EXAM,
  }),
  buildStageProgram({
    stageNumber: 7,
    semester: 2,
    title: 'Đo Lường Độ Dài, Khối Lượng & Xem Đồng Hồ',
    heroTitle: 'Hành Trình 20 Ngày Chặng 7: Đo Độ Dài (cm), Cân Thăng Bằng & Xem Đồng Hồ',
    topics: [
      'So sánh dài–ngắn, đo bằng đơn vị quen thuộc và thước xăng-ti-mét (cm)',
      'Cân thăng bằng nặng–nhẹ & xem đồng hồ kim giờ đúng, giờ rưỡi',
      'Ngày trong tuần, lịch học & 4 ngày kiểm tra định kỳ (Ngày 5, 10, 15, 20)',
    ],
    accentGradient: 'from-teal-400 to-emerald-500',
    weekShortLabels: ['Tuần 1 · Độ Dài', 'Tuần 2 · Khối Lượng', 'Tuần 3 · Xem Đồng Hồ', 'Tuần 4 · Lịch & Ứng Dụng'],
    weekTitles: [
      'Tuần 1 · So Sánh & Đo Độ Dài (Đơn Vị Chuẩn cm)',
      'Tuần 2 · Cân Thăng Bằng: Nặng Hơn – Nhẹ Hơn',
      'Tuần 3 · Xem Đồng Hồ: Giờ Đúng & Giờ Rưỡi',
      'Tuần 4 · Ngày Trong Tuần & Tổng Ôn Chặng 7',
    ],
    domainOrder: ['measurement', 'remainder', 'interval', 'bar_model'],
    days: GRADE1_STAGE7_DAYS,
    weeklyTests: GRADE1_STAGE7_REVIEW_TESTS,
    finalExam: GRADE1_STAGE7_FINAL_EXAM,
  }),
  buildStageProgram({
    stageNumber: 8,
    semester: 2,
    title: 'Số Phạm Vi 100, Bảng Trăm & Đếm Nhảy 2–5–10',
    heroTitle: 'Hành Trình 20 Ngày Chặng 8: Làm Chủ Số Đến 100, Chục – Đơn Vị & Đếm Nhảy',
    topics: [
      'Đọc, viết, phân tích hàng chục & hàng đơn vị các số tròn chục và số đến 100',
      'Khám phá Bảng Trăm (100 Chart), so sánh số 2 chữ số & liền trước – liền sau',
      'Đếm nhảy cách 2, 5, 10 & 4 ngày kiểm tra định kỳ (Ngày 5, 10, 15, 20)',
    ],
    accentGradient: 'from-indigo-400 to-blue-500',
    weekShortLabels: ['Tuần 1 · Số Tròn Chục', 'Tuần 2 · Số Đến 100', 'Tuần 3 · So Sánh ≤ 100', 'Tuần 4 · Đếm Nhảy 2–5–10'],
    weekTitles: [
      'Tuần 1 · Số Tròn Chục & Đếm Theo Nhóm 10',
      'Tuần 2 · Cấu Tạo Số Đến 100 (Chục & Đơn Vị)',
      'Tuần 3 · So Sánh & Sắp Xếp Số Trên Bảng Trăm',
      'Tuần 4 · Đếm Nhảy Cách 2, 5, 10 & Tổng Ôn Chặng 8',
    ],
    domainOrder: ['measurement', 'bar_model', 'interval', 'remainder'],
    days: GRADE1_STAGE8_DAYS,
    weeklyTests: GRADE1_STAGE8_REVIEW_TESTS,
    finalExam: GRADE1_STAGE8_FINAL_EXAM,
  }),
  buildStageProgram({
    stageNumber: 9,
    semester: 2,
    title: 'Cộng Trừ Số Có 2 Chữ Số Trong Phạm Vi 100 & Toán So Sánh',
    heroTitle: 'Hành Trình 20 Ngày Chặng 9: Cộng Trừ Tròn Chục & Đặt Tính Không Nhớ ≤ 100',
    topics: [
      'Cộng trừ nhẩm số tròn chục trong phạm vi 100',
      'Cộng và trừ số có 2 chữ số không nhớ bằng mô hình Chục – Đơn vị',
      'Toán lời văn cộng trừ, so sánh phạm vi 100 & 4 ngày kiểm tra định kỳ',
    ],
    accentGradient: 'from-orange-400 to-amber-500',
    weekShortLabels: ['Tuần 1 · Cộng Tròn Chục', 'Tuần 2 · Cộng Không Nhớ', 'Tuần 3 · Trừ Không Nhớ', 'Tuần 4 · Toán Đố ≤ 100'],
    weekTitles: [
      'Tuần 1 · Cộng Trừ Nhẩm Số Tròn Chục',
      'Tuần 2 · Cộng Số 2 Chữ Số Không Nhớ (Mô Hình Chục–Đơn Vị)',
      'Tuần 3 · Trừ Số 2 Chữ Số Không Nhớ',
      'Tuần 4 · Toán Đố Cộng Trừ Phạm Vi 100 & Tổng Ôn Chặng 9',
    ],
    domainOrder: ['bar_model', 'interval', 'measurement', 'remainder'],
    days: GRADE1_STAGE9_DAYS,
    weeklyTests: GRADE1_STAGE9_REVIEW_TESTS,
    finalExam: GRADE1_STAGE9_FINAL_EXAM,
  }),
  buildStageProgram({
    stageNumber: 10,
    semester: 2,
    title: 'Biểu Đồ Tranh, Tiền Tệ & Tư Duy Sơ Khai Nhân Chia',
    heroTitle: 'Hành Trình 20 Ngày Chặng 10: Biểu Đồ Tranh, Mua Sắm & Nhóm Bằng Nhau',
    topics: [
      'Đọc, thống kê và so sánh dữ liệu trên Biểu đồ tranh (Picture Graphs)',
      'Làm quen tiền tệ mua sắm đơn giản & nhóm bằng nhau – chia đều (tiền đề Lớp 2)',
      'Tổng kết toàn diện Toán Lớp 1 & 4 ngày kiểm tra định kỳ (Ngày 5, 10, 15, 20)',
    ],
    accentGradient: 'from-fuchsia-400 to-purple-500',
    weekShortLabels: ['Tuần 1 · Biểu Đồ Tranh', 'Tuần 2 · Tiền Tệ', 'Tuần 3 · Nhóm Bằng Nhau', 'Tuần 4 · Tổng Kết Lớp 1'],
    weekTitles: [
      'Tuần 1 · Đọc & Giải Toán Với Biểu Đồ Tranh',
      'Tuần 2 · Nhận Biết Mệnh Giá & Mua Sắm Đơn Giản',
      'Tuần 3 · Nhóm Bằng Nhau & Chia Đều Sơ Khai',
      'Tuần 4 · Tổng Kết Lớp 1 — Vui Học Toán Toàn Diện',
    ],
    domainOrder: ['measurement', 'bar_model', 'remainder', 'interval'],
    days: GRADE1_STAGE10_DAYS,
    weeklyTests: GRADE1_STAGE10_REVIEW_TESTS,
    finalExam: GRADE1_STAGE10_FINAL_EXAM,
  }),
];
