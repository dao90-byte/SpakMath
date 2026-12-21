import type {
  InMonthMonthProgram,
  InMonthWeekMeta,
} from './inMonthGrade3Catalog';
import type {
  InMonthDayPlan,
  InMonthFinalExam,
  InMonthQuestion,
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

// ============================================================================
// DANH MỤC CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (10 CHẶNG × 20 NGÀY = 200 NGÀY)
// - Mỗi chặng gồm 20 ngày học chia đều 4 chu kỳ (mỗi chu kỳ 5 ngày):
//     • 16 ngày bài học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19)
//     • 3 ngày Kiểm tra Ôn tập kiến thức trước đó (Ngày 5, Ngày 10, Ngày 15)
//     • 1 ngày Kiểm tra Toàn bộ Chặng (Ngày 20)
// - Phương pháp: Toán Tư Duy Singapore CPA (Concrete - Pictorial - Abstract)
// ============================================================================

const STAGE_1_WEEKS_META: InMonthWeekMeta[] = [
  {
    weekNumber: 1,
    title: 'Tuần 1 · Đếm 0–10, Khung 10 & So Sánh',
    shortLabel: 'Tuần 1 · Số 0–10',
    daysRange: [1, 5],
    skillDomain: 'measurement',
    color: '#0284C7',
    description: 'Đếm 0–10, Khung 10 (Ten-Frame), so sánh nhiều–ít, liền trước/sau (Ngày 1–4) & Kiểm tra Ôn tập 1 (Ngày 5)',
  },
  {
    weekNumber: 2,
    title: 'Tuần 2 · Liên Kết Số (Number Bonds) 2–7',
    shortLabel: 'Tuần 2 · Bonds 2–7',
    daysRange: [6, 10],
    skillDomain: 'bar_model',
    color: '#0D9488',
    description: 'Tách–gộp số 2 đến 7, tìm phần còn thiếu, câu chuyện toán học (Ngày 6–9) & Kiểm tra Ôn tập 2 (Ngày 10)',
  },
  {
    weekNumber: 3,
    title: 'Tuần 3 · Liên Kết Số 8–10 & Bạn Thân 10',
    shortLabel: 'Tuần 3 · Bạn Thân 10',
    daysRange: [11, 15],
    skillDomain: 'remainder',
    color: '#7C3AED',
    description: 'Tách–gộp 8, 9, 10, 5 cặp Bạn thân của 10 & cân bằng hai vế (Ngày 11–14) & Kiểm tra Ôn tập 3 (Ngày 15)',
  },
  {
    weekNumber: 4,
    title: 'Tuần 4 · Số Thứ Tự, Xếp Hàng & Quy Luật',
    shortLabel: 'Tuần 4 · Thứ Tự & Quy Luật',
    daysRange: [16, 20],
    skillDomain: 'interval',
    color: '#EA580C',
    description: 'Số thứ tự 1–10, bài toán xếp hàng, dãy số quy luật (Ngày 16–19) & Kiểm tra Toàn bộ Chặng 1 (Ngày 20)',
  },
];

const GRADE1_STAGE1_PROGRAM: InMonthMonthProgram = {
  id: 'inmonth-g1-s1',
  grade: 1,
  monthNumber: 1,
  semester: 1,
  programKind: 'stage',
  isFeatured: true,
  label: 'Chặng 1',
  shortLabel: 'C1',
  unitLabel: 'Ngày',
  title: 'Số Phạm Vi 10, Liên Kết Số (Number Bonds) & Thứ Tự – Quy Luật',
  heroTitle: 'Hành Trình 20 Ngày Chặng 1: Làm Chủ Số 0–10 & Liên Kết Số Singapore CPA',
  topics: [
    'Đếm 0–10, nhận diện Khung 10 (Ten-Frame), so sánh nhiều hơn – ít hơn',
    'Liên kết số (Number Bonds) 2–10 & thuộc phản xạ 5 cặp Bạn thân của 10',
    'Số thứ tự 1–10, bài toán xếp hàng, quy luật số & 4 ngày kiểm tra định kỳ',
  ],
  accentGradient: 'from-cyan-400 via-sky-400 to-fuchsia-400',
  days: GRADE1_STAGE1_DAYS,
  finalExam: GRADE1_STAGE1_FINAL_EXAM,
  weeksMeta: STAGE_1_WEEKS_META,
  weeklyTests: GRADE1_STAGE1_REVIEW_TESTS,
};

const STAGE_2_WEEKS_META: InMonthWeekMeta[] = [
  {
    weekNumber: 1,
    title: 'Tuần 1 · Khái Niệm Phép Cộng & Gộp Nhóm',
    shortLabel: 'Tuần 1 · Cộng Gộp',
    daysRange: [1, 5],
    skillDomain: 'bar_model',
    color: '#0284C7',
    description: 'Ý nghĩa phép cộng, Liên kết số sang phép cộng, tình huống thêm vào & tìm số hạng thiếu (Ngày 1–4) + KT Ôn tập 1 (Ngày 5)',
  },
  {
    weekNumber: 2,
    title: 'Tuần 2 · Đếm Tiếp Trên Trục Số & Cộng Với 0',
    shortLabel: 'Tuần 2 · Đếm Tiếp',
    daysRange: [6, 10],
    skillDomain: 'measurement',
    color: '#0D9488',
    description: 'Đếm tiếp +1/+2/+3, đếm tiếp từ số lớn, phép cộng với số 0 & Khung 10 (Ngày 6–9) + KT Ôn tập 2 (Ngày 10)',
  },
  {
    weekNumber: 3,
    title: 'Tuần 3 · Bảng Cộng Phạm Vi 10 & Giao Hoán',
    shortLabel: 'Tuần 3 · Bảng Cộng 10',
    daysRange: [11, 15],
    skillDomain: 'remainder',
    color: '#7C3AED',
    description: 'Tính chất giao hoán, cộng đôi – gần đôi, bảng cộng 10, cộng 3 số & cân bằng hai vế (Ngày 11–14) + KT Ôn tập 3 (Ngày 15)',
  },
  {
    weekNumber: 4,
    title: 'Tuần 4 · Câu Chuyện Toán Học & Tổng Ôn Chặng 2',
    shortLabel: 'Tuần 4 · Toán Đố Cộng',
    daysRange: [16, 20],
    skillDomain: 'interval',
    color: '#EA580C',
    description: 'Câu chuyện toán học gộp chung, dạng nhiều hơn, ghép 3 nhóm & Tổng ôn (Ngày 16–19) + Kiểm tra Toàn bộ Chặng 2 (Ngày 20)',
  },
];

const GRADE1_STAGE2_PROGRAM: InMonthMonthProgram = {
  id: 'inmonth-g1-s2',
  grade: 1,
  monthNumber: 2,
  semester: 1,
  programKind: 'stage',
  isFeatured: false,
  label: 'Chặng 2',
  shortLabel: 'C2',
  unitLabel: 'Ngày',
  title: 'Phép Cộng Trong Phạm Vi 10 & Câu Chuyện Toán Học',
  heroTitle: 'Hành Trình 20 Ngày Chặng 2: Làm Chủ Phép Cộng 0–10, Đếm Tiếp & Tính Chất Giao Hoán',
  topics: [
    'Cộng bằng Liên kết số (Number Bonds), sơ đồ Phần–Tổng & đếm tiếp từ số lớn trên trục số',
    'Phép cộng với 0, tính chất giao hoán, cộng đôi – gần đôi, bảng cộng 10 & cộng 3 số',
    'Câu chuyện toán học cộng, dạng nhiều hơn & 4 ngày kiểm tra định kỳ (Ngày 5, 10, 15, 20)',
  ],
  accentGradient: 'from-emerald-400 to-teal-500',
  days: GRADE1_STAGE2_DAYS,
  finalExam: GRADE1_STAGE2_FINAL_EXAM,
  weeksMeta: STAGE_2_WEEKS_META,
  weeklyTests: GRADE1_STAGE2_REVIEW_TESTS,
};

interface Grade1StageBlueprint {
  stageNumber: number;
  semester: 1 | 2;
  title: string;
  heroTitle: string;
  topics: string[];
  accentGradient: string;
  weekShortLabels: [string, string, string, string];
  weekTitles: [string, string, string, string];
  domainOrder: [InMonthSkillDomain, InMonthSkillDomain, InMonthSkillDomain, InMonthSkillDomain];
}

const UPCOMING_STAGE_BLUEPRINTS: Grade1StageBlueprint[] = [
  {
    stageNumber: 3,
    semester: 1,
    title: 'Phép Trừ Trong Phạm Vi 10 & Gia Đình Số (Fact Families)',
    heroTitle: 'Chặng 3: Phép Trừ Tách Bớt, So Sánh Hơn–Kém & Gia Đình Cộng–Trừ',
    topics: [
      'Trừ bằng cách gạch bớt, tách Liên kết số & đếm lùi trên trục số',
      'Gia đình số (Fact Families): 4 phép tính cộng trừ từ 3 số',
      '16 ngày học CPA + 3 ngày kiểm tra ôn tập (Ngày 5, 10, 15) + Ngày 20 thi Chặng',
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
  },
  {
    stageNumber: 4,
    semester: 1,
    title: 'Hình Học 2D, Khối 3D & Quy Luật Không Gian',
    heroTitle: 'Chặng 4: Khám Phá Hình Phẳng 2D, Khối Lập Phương – Cầu – Trụ & Ghép Hình',
    topics: [
      'Nhận diện, phân loại hình tròn, vuông, tam giác, chữ nhật theo cạnh & đỉnh',
      'Khối 3D cơ bản (lập phương, hộp chữ nhật, cầu, trụ), ghép hình & đối xứng sơ khai',
      '16 ngày học CPA + 3 ngày kiểm tra ôn tập (Ngày 5, 10, 15) + Ngày 20 thi Chặng',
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
  },
  {
    stageNumber: 5,
    semester: 1,
    title: 'Số Phạm Vi 20, Khung Mười (Ten-Frame) & Chục – Đơn Vị',
    heroTitle: 'Chặng 5: Chinh Phục Số 11–20 Bằng Mô Hình Nhóm 10 (1 Chục & Đơn Vị)',
    topics: [
      'Cấu tạo số 11–20 gồm 1 chục (10) và các đơn vị lẻ trên 2 Khung 10',
      'So sánh, sắp xếp thứ tự số đến 20 & tìm số lớn nhất, bé nhất',
      '16 ngày học CPA + 3 ngày kiểm tra ôn tập (Ngày 5, 10, 15) + Ngày 20 thi Chặng',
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
  },
  {
    stageNumber: 6,
    semester: 2,
    title: 'Cộng Trừ Trong Phạm Vi 20 & Kỹ Thuật Tròn Chục (Make 10)',
    heroTitle: 'Chặng 6: Bứt Phá Cộng Qua 10 (Make 10) & Trừ Tách Qua 10 Chuẩn Singapore',
    topics: [
      'Kỹ thuật Tròn chục (Make 10 to Add): 8 + 5 = 8 + 2 + 3 = 13',
      'Kỹ thuật Trừ tách qua 10 (Subtract from 10) & toán lời văn 1 bước phạm vi 20',
      '16 ngày học CPA + 3 ngày kiểm tra ôn tập (Ngày 5, 10, 15) + Ngày 20 thi Chặng',
    ],
    accentGradient: 'from-rose-400 to-pink-500',
    weekShortLabels: ['Tuần 1 · Make 10 Cộng', 'Tuần 2 · Cộng Đôi & Gần Đôi', 'Tuần 3 · Trừ Qua 10', 'Tuần 4 · Toán Đố ≤ 20'],
    weekTitles: [
      'Tuần 1 · Cộng Qua 10 Bằng Kỹ Thuật Tròn Chục (Make 10)',
      'Tuần 2 · Phép Cộng Đôi (Doubles) & Luyện Phản Xạ',
      'Tuần 3 · Trừ Qua 10 Bằng Cách Tách Số 10',
      'Tuần 4 · Giải Toán Lời Văn Phạm Vi 20 & Tổng Ôn Chặng 6',
    ],
    domainOrder: ['bar_model', 'remainder', 'measurement', 'interval'],
  },
  {
    stageNumber: 7,
    semester: 2,
    title: 'Đo Lường Độ Dài, Khối Lượng & Xem Đồng Hồ',
    heroTitle: 'Chặng 7: Thực Hành Đo Độ Dài (cm), Cân Thăng Bằng & Xem Giờ Đúng – Giờ Rưỡi',
    topics: [
      'So sánh dài–ngắn, đo bằng đơn vị không chuẩn và thước xăng-ti-mét (cm)',
      'Cân thăng bằng nặng–nhẹ & xem đồng hồ kim giờ đúng, giờ rưỡi, ngày trong tuần',
      '16 ngày học CPA + 3 ngày kiểm tra ôn tập (Ngày 5, 10, 15) + Ngày 20 thi Chặng',
    ],
    accentGradient: 'from-teal-400 to-emerald-500',
    weekShortLabels: ['Tuần 1 · Độ Dài', 'Tuần 2 · Khối Lượng', 'Tuần 3 · Xem Đồng Hồ', 'Tuần 4 · Lịch & Ứng Dụng'],
    weekTitles: [
      'Tuần 1 · So Sánh & Đo Độ Dài (Đơn Vị Chuẩn cm)',
      'Tuần 2 · Cân Thăng Bằng: Nặng Hơn – Nhẹ Hơn',
      'Tuần 3 · Xem Đồng Hồ: Giờ Đúng & Giờ Rưỡi',
      'Tuần 4 · Ngày Trong Tuần & Tổng Ôn Chặng 7',
    ],
    domainOrder: ['measurement', 'measurement', 'interval', 'bar_model'],
  },
  {
    stageNumber: 8,
    semester: 2,
    title: 'Số Phạm Vi 100, Bảng Trăm & Đếm Nhảy 2–5–10',
    heroTitle: 'Chặng 8: Làm Chủ Số Có 2 Chữ Số Đến 100, Chục – Đơn Vị & Đếm Cách Đều',
    topics: [
      'Đọc, viết, phân tích hàng chục & hàng đơn vị các số tròn chục và số đến 100',
      'Khám phá Bảng Trăm (100 Chart), so sánh số 2 chữ số & đếm nhảy cách 2, 5, 10',
      '16 ngày học CPA + 3 ngày kiểm tra ôn tập (Ngày 5, 10, 15) + Ngày 20 thi Chặng',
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
  },
  {
    stageNumber: 9,
    semester: 2,
    title: 'Cộng Trừ Số Có 2 Chữ Số Trong Phạm Vi 100 & Toán So Sánh',
    heroTitle: 'Chặng 9: Cộng Trừ Tròn Chục, Đặt Tính Không Nhớ & Nhập Môn Có Nhớ',
    topics: [
      'Cộng trừ số tròn chục và cộng trừ số 2 chữ số không nhớ bằng que chục – đơn vị',
      'Nhập môn cộng trừ có nhớ cơ bản & giải toán lời văn so sánh bằng Sơ đồ thanh',
      '16 ngày học CPA + 3 ngày kiểm tra ôn tập (Ngày 5, 10, 15) + Ngày 20 thi Chặng',
    ],
    accentGradient: 'from-orange-400 to-amber-500',
    weekShortLabels: ['Tuần 1 · Cộng Tròn Chục', 'Tuần 2 · Cộng Không Nhớ', 'Tuần 3 · Trừ Không Nhớ', 'Tuần 4 · Có Nhớ & Toán Đố'],
    weekTitles: [
      'Tuần 1 · Cộng Trừ Nhẩm Số Tròn Chục',
      'Tuần 2 · Cộng Số 2 Chữ Số Không Nhớ (Mô Hình Chục–Đơn Vị)',
      'Tuần 3 · Trừ Số 2 Chữ Số Không Nhớ',
      'Tuần 4 · Nhập Môn Có Nhớ & Toán Đố Tổng Hợp Chặng 9',
    ],
    domainOrder: ['bar_model', 'bar_model', 'measurement', 'remainder'],
  },
  {
    stageNumber: 10,
    semester: 2,
    title: 'Biểu Đồ Tranh, Tiền Tệ & Tư Duy Sơ Khai Nhân Chia',
    heroTitle: 'Chặng 10: Phân Tích Biểu Đồ Tranh, Đếm Tiền & Làm Quen Nhóm Bằng Nhau',
    topics: [
      'Đọc, thống kê và so sánh dữ liệu trên Biểu đồ tranh (Picture Graphs)',
      'Làm quen tiền tệ mua sắm cơ bản & tư duy nhóm bằng nhau – chia đều (tiền đề Lớp 2)',
      '16 ngày học CPA + 3 ngày kiểm tra ôn tập (Ngày 5, 10, 15) + Ngày 20 thi Chặng',
    ],
    accentGradient: 'from-fuchsia-400 to-purple-500',
    weekShortLabels: ['Tuần 1 · Biểu Đồ Tranh', 'Tuần 2 · Tiền Tệ', 'Tuần 3 · Nhóm Bằng Nhau', 'Tuần 4 · Tổng Kết Lớp 1'],
    weekTitles: [
      'Tuần 1 · Đọc & Giải Toán Với Biểu Đồ Tranh',
      'Tuần 2 · Nhận Biết Mệnh Giá & Mua Sắm Đơn Giản',
      'Tuần 3 · Nhóm Bằng Nhau & Chia Đều Sơ Khai',
      'Tuần 4 · Tổng Duyệt Tư Duy Quốc Tế Lớp 1',
    ],
    domainOrder: ['measurement', 'bar_model', 'remainder', 'interval'],
  },
];

function buildPlaceholderStageProgram(bp: Grade1StageBlueprint): InMonthMonthProgram {
  const s = bp.stageNumber;
  const weeksMeta: InMonthWeekMeta[] = [0, 1, 2, 3].map((idx) => ({
    weekNumber: (idx + 1) as 1 | 2 | 3 | 4,
    title: bp.weekTitles[idx],
    shortLabel: bp.weekShortLabels[idx],
    daysRange: [idx * 5 + 1, idx * 5 + 5] as [number, number],
    skillDomain: bp.domainOrder[idx],
    color: ['#0284C7', '#0D9488', '#7C3AED', '#EA580C'][idx],
    description:
      idx < 3
        ? `4 ngày học chính khóa CPA + Ngày ${(idx + 1) * 5} Kiểm tra Ôn tập ${idx + 1}`
        : `4 ngày học chính khóa CPA + Ngày 20 Kiểm tra Toàn bộ Chặng ${s}`,
  }));

  const makeSampleQuestions = (day: number): InMonthQuestion[] => {
    const a = 2 + ((day + s) % 5);
    const b = 1 + ((day * 2 + s) % 4);
    const sum = a + b;
    return [
      {
        id: `g1-s${s}-d${day}-q1`,
        stage: 'warmup',
        skillDomain: bp.domainOrder[0],
        prompt: `Khởi động Chặng ${s} (Ngày ${day}): Gộp ${a} ngôi sao và ${b} ngôi sao thì được tất cả bao nhiêu ngôi sao?`,
        options: [`${sum} ngôi sao`, `${sum + 1} ngôi sao`, `${Math.max(1, sum - 1)} ngôi sao`, `${sum + 2} ngôi sao`],
        correctAnswer: `${sum} ngôi sao`,
        hint: `Cộng ${a} với ${b}.`,
        stepByStepExplanation: [`${a} + ${b} = ${sum} ngôi sao.`],
        visualModel: {
          type: 'bar_model',
          title: `Sơ đồ Phần - Tổng Chặng ${s}`,
          bars: [
            { label: 'Phần 1', valueLabel: `${a}`, units: a, color: '#0284C7' },
            { label: 'Phần 2', valueLabel: `${b}`, units: b, color: '#F59E0B' },
          ],
          totalBracketLabel: 'Tổng = ?',
        },
      },
    ];
  };

  const days: InMonthDayPlan[] = [];
  for (let day = 1; day <= 20; day++) {
    const weekNumber = (Math.floor((day - 1) / 5) + 1) as 1 | 2 | 3 | 4;
    const weekIdx = weekNumber - 1;
    const isReviewTest = day === 5 || day === 10 || day === 15;
    const isStageExam = day === 20;

    days.push({
      id: `g1-s${s}-day-${day}`,
      dayNumber: day,
      weekNumber,
      weekTitle: bp.weekTitles[weekIdx],
      title: isStageExam
        ? `Ngày 20: Kiểm Tra Toàn Bộ Chặng ${s}`
        : isReviewTest
        ? `Ngày ${day}: Kiểm Tra Ôn Tập ${weekNumber} (Chặng ${s})`
        : `Ngày ${day}: ${bp.weekShortLabels[weekIdx]} (Đang biên soạn chi tiết)`,
      subtitle: isStageExam
        ? 'Đề kiểm tra tổng kết toàn bộ Chặng · 30–40 phút'
        : isReviewTest
        ? 'Đề kiểm tra ôn tập kiến thức trước đó · 15 phút'
        : 'Khung lộ trình 20 ngày chuẩn Quốc tế Lớp 1',
      topicTag: isStageExam
        ? `Thi Chặng ${s}`
        : isReviewTest
        ? `KT Ôn tập ${weekNumber}`
        : bp.weekShortLabels[weekIdx],
      skillDomain: bp.domainOrder[weekIdx],
      estimatedMinutes: isStageExam ? 35 : isReviewTest ? 15 : 25,
      planetIcon: isStageExam ? '🏆' : isReviewTest ? '📝' : '🪐',
      accentColor: isStageExam ? '#EC4899' : isReviewTest ? '#F59E0B' : '#0284C7',
      learningGoals: [bp.topics[0], bp.topics[1]],
      questions: isReviewTest || isStageExam ? [] : makeSampleQuestions(day),
      dayType: isStageExam ? 'stage_exam' : isReviewTest ? 'review_test' : 'lesson',
      linkedWeeklyTestWeek: isReviewTest ? (weekNumber as 1 | 2 | 3) : undefined,
    });
  }

  const weeklyTests: InMonthWeeklyTest[] = ([1, 2, 3] as const).map((w) => ({
    id: `g1-s${s}-review-test-${w}`,
    monthNumber: s,
    monthLabel: `Chặng ${s}`,
    weekNumber: w,
    weekTitle: `Ngày ${w * 5} · Kiểm Tra Ôn Tập ${w}`,
    triggerAfterDayNumber: w * 5 - 1,
    unlocksWeekNumber: (w + 1) as 2 | 3 | 4,
    unlocksDayNumber: w * 5 + 1,
    title: `Ngày ${w * 5}: Kiểm Tra Ôn Tập ${w} — Chặng ${s}`,
    subtitle: 'Khung kiểm tra ôn tập 15 phút (sẽ được biên soạn chi tiết tiếp theo)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: `g1-s${s}-rt${w}-q1`,
        section: 'calculation',
        points: 100,
        skillDomain: bp.domainOrder[w - 1],
        relatedDayNumbers: [(w - 1) * 5 + 1, (w - 1) * 5 + 2],
        prompt: `Câu mẫu Kiểm tra Ôn tập ${w} (Chặng ${s}): 4 + ${w} bằng bao nhiêu?`,
        options: [`${4 + w}`, `${5 + w}`, `${3 + w}`, `${6 + w}`],
        correctAnswer: `${4 + w}`,
        explanation: `4 + ${w} = ${4 + w}.`,
        visualModel: {
          type: 'bar_model',
          title: 'Sơ đồ Phần - Tổng',
          bars: [
            { label: 'Phần 1', valueLabel: '4', units: 4, color: '#0284C7' },
            { label: 'Phần 2', valueLabel: `${w}`, units: w, color: '#F59E0B' },
          ],
          totalBracketLabel: 'Tổng = ?',
        },
      },
    ],
  }));

  const finalExam: InMonthFinalExam = {
    id: `g1-stage${s}-final-exam`,
    monthLabel: `Chặng ${s}`,
    title: `Ngày 20: Kiểm Tra Toàn Bộ Chặng ${s}`,
    subtitle: `Tổng kết toàn bộ 4 trụ cột Chặng ${s} (30–40 phút)`,
    durationMinutes: 35,
    durationRangeLabel: '30–40 phút',
    passingScore: 70,
    excellenceScore: 90,
    questions: [
      {
        id: `g1-s${s}-exam-a1`,
        part: 'A',
        points: 100,
        skillDomain: bp.domainOrder[0],
        relatedDayNumbers: [1, 2, 3, 4],
        prompt: `Câu mẫu Kiểm tra Toàn Chặng ${s}: 5 + 5 bằng bao nhiêu?`,
        options: ['10', '9', '8', '7'],
        correctAnswer: '10',
        explanation: '5 + 5 = 10.',
        visualModel: {
          type: 'bar_model',
          title: 'Bạn thân của 10',
          bars: [
            { label: 'Phần 1', valueLabel: '5', units: 5, color: '#0284C7' },
            { label: 'Phần 2', valueLabel: '5', units: 5, color: '#10B981' },
          ],
          totalBracketLabel: 'Tổng = ?',
        },
      },
    ],
  };

  return {
    id: `inmonth-g1-s${s}`,
    grade: 1,
    monthNumber: s,
    semester: bp.semester,
    programKind: 'stage',
    isFeatured: false,
    label: `Chặng ${s}`,
    shortLabel: `C${s}`,
    unitLabel: 'Ngày',
    title: bp.title,
    heroTitle: bp.heroTitle,
    topics: bp.topics,
    accentGradient: bp.accentGradient,
    days,
    finalExam,
    weeksMeta,
    weeklyTests,
  };
}

export const GRADE_1_IN_MONTH_PROGRAMS: InMonthMonthProgram[] = [
  GRADE1_STAGE1_PROGRAM,
  GRADE1_STAGE2_PROGRAM,
  ...UPCOMING_STAGE_BLUEPRINTS.map(buildPlaceholderStageProgram),
];
