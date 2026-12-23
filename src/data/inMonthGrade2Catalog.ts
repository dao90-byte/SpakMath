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
import { GRADE2_STAGE1_DAYS } from './grade2Stage1Data';
import {
  GRADE2_STAGE1_FINAL_EXAM,
  GRADE2_STAGE1_REVIEW_TESTS,
} from './grade2Stage1TestsData';

// ============================================================================
// DANH MỤC CHƯƠNG TRÌNH TOÁN LỚP 2 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// - Mỗi Chặng gồm 20 Ngày (198 câu hỏi chuẩn Singapore CPA phù hợp lứa tuổi 7–8 tuổi):
//     • 16 ngày bài học chính khóa × 11 câu = 176 câu / chặng
//     • 3 ngày Kiểm tra Ôn tập 15 phút (Ngày 5, 10, 15) × 4 câu Thực hành = 12 câu / chặng
//     • 1 ngày Kiểm tra Toàn bộ Chặng (Ngày 20) × 10 câu (5 Cơ bản + 5 Vận dụng) = 10 câu / chặng
// ============================================================================

const WEEK_COLORS = ['#0284C7', '#0D9488', '#7C3AED', '#EA580C'] as const;

function buildGrade2StageProgram(config: {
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
    id: `inmonth-g2-s${s}`,
    grade: 2,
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

export const GRADE_2_IN_MONTH_PROGRAMS: InMonthMonthProgram[] = [
  buildGrade2StageProgram({
    stageNumber: 1,
    semester: 1,
    isFeatured: true,
    title: 'Ôn Tập & Làm Chủ Phép Cộng – Trừ Có Nhớ Trong Phạm Vi 100',
    heroTitle: 'Hành Trình 20 Ngày Chặng 1 Lớp 2: Làm Chủ Cộng – Trừ Có Nhớ Phạm Vi 100 & Toán Đố 2 Bước',
    topics: [
      'Số phạm vi 100: cấu tạo chục – đơn vị, so sánh, trục số & thành phần phép tính',
      'Phép cộng – trừ có nhớ qua 10 (Make 10) và cộng – trừ số có 2 chữ số có nhớ đến 100',
      'Toán lời văn nhiều hơn – ít hơn, tìm thành phần chưa biết & toán đố 2 bước thực tế',
    ],
    accentGradient: 'from-cyan-400 via-emerald-400 to-amber-300',
    weekShortLabels: [
      'Tuần 1 · Số 0–100',
      'Tuần 2 · Cộng Có Nhớ',
      'Tuần 3 · Trừ Có Nhớ',
      'Tuần 4 · Toán Đố 2 Bước',
    ],
    weekTitles: [
      'Tuần 1 · Số Phạm Vi 100 & Thành Phần Phép Tính',
      'Tuần 2 · Phép Cộng Có Nhớ Qua 10 & Trong Phạm Vi 100',
      'Tuần 3 · Phép Trừ Có Nhớ Qua 10 & Trong Phạm Vi 100',
      'Tuần 4 · Toán Lời Văn Nhiều–Ít Hơn, Tìm x & Tổng Ôn Chặng 1',
    ],
    domainOrder: ['measurement', 'bar_model', 'remainder', 'interval'],
    days: GRADE2_STAGE1_DAYS,
    weeklyTests: GRADE2_STAGE1_REVIEW_TESTS,
    finalExam: GRADE2_STAGE1_FINAL_EXAM,
  }),
];
