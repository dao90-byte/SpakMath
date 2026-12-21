import type {
  BarModelPictorialSpec,
  CPAConcreteGroup,
  MeasurementPictorialSpec,
  PlaceValuePictorialSpec,
  SequencePatternPictorialSpec,
  SingaporeCPASpec,
} from '../types/singaporeCPA';
import { makeBarSpec } from '../utils/singaporeCPABuilder';
import type {
  InMonthFinalExam,
  InMonthVisualModelConfig,
} from './inMonthNovemberData';
import type { InMonthWeeklyTest } from './inMonthWeeklyTestsData';

// ============================================================================
// BỘ ĐỀ KIỂM TRA CHẶNG 9 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: CỘNG TRỪ SỐ CÓ 2 CHỮ SỐ TRONG PHẠM VI 100 & TOÁN SO SÁNH
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15 · 15 phút):
//     3 câu Tính toán (60đ) + 1 câu Trình bày (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 9 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Vận dụng thực tế + 2 Trình bày),
//     phủ đủ cả 4 trụ cột năng lực Chặng 9.
// ============================================================================

function g(
  id: string,
  label: string,
  icon: string,
  count: number,
  unitValue: number,
  color: string,
  opts?: {
    isUnknown?: boolean;
    hideCountBeforeSolve?: boolean;
    showUnitValueBeforeSolve?: boolean;
    beforeSolveBadge?: string;
    displayMode?: CPAConcreteGroup['displayMode'];
  }
): CPAConcreteGroup {
  return {
    id,
    label,
    icon,
    count,
    unitValue,
    totalValue: count * unitValue,
    color,
    isUnknown: opts?.isUnknown,
    hideCountBeforeSolve: opts?.hideCountBeforeSolve,
    showUnitValueBeforeSolve: opts?.showUnitValueBeforeSolve,
    beforeSolveBadge: opts?.beforeSolveBadge,
    displayMode: opts?.displayMode ?? 'units',
  };
}

function barModel(
  title: string,
  concrete: SingaporeCPASpec['concrete'],
  pictorial: BarModelPictorialSpec,
  abstract: SingaporeCPASpec['abstract']
): InMonthVisualModelConfig {
  return {
    type: 'bar_model',
    title,
    cpaSpec: { version: '1.0', domain: 'bar_model', concrete, pictorial, abstract },
  };
}

function seqModel(
  title: string,
  concrete: SingaporeCPASpec['concrete'],
  pictorial: SequencePatternPictorialSpec,
  abstract: SingaporeCPASpec['abstract']
): InMonthVisualModelConfig {
  return {
    type: 'sequence_pattern',
    title,
    cpaSpec: { version: '1.0', domain: 'sequence_pattern', concrete, pictorial, abstract },
  };
}

function chartModel(
  title: string,
  concrete: SingaporeCPASpec['concrete'],
  pictorial: MeasurementPictorialSpec,
  abstract: SingaporeCPASpec['abstract']
): InMonthVisualModelConfig {
  return {
    type: 'measurement_lab',
    title,
    measurementSubtype: pictorial.subtype,
    chartItems: pictorial.chartItems,
    cpaSpec: { version: '1.0', domain: 'measurement_lab', concrete, pictorial, abstract },
  };
}

function pvModel(
  title: string,
  concrete: SingaporeCPASpec['concrete'],
  pictorial: PlaceValuePictorialSpec,
  abstract: SingaporeCPASpec['abstract']
): InMonthVisualModelConfig {
  return {
    type: 'place_value_chart',
    title,
    cpaSpec: { version: '1.0', domain: 'place_value_chart', concrete, pictorial, abstract },
  };
}

export const GRADE1_STAGE9_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1–4)
  {
    id: 'g1-s9-review-test-1',
    monthNumber: 9,
    monthLabel: 'Chặng 9',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Cộng Trừ Nhẩm Số Tròn Chục',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s9-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [1, 4],
        prompt: 'Hộp đỏ có 40 bút màu, hộp xanh có 30 bút màu. Hỏi cả hai hộp có tất cả bao nhiêu bút màu?',
        options: ['60 bút màu', '70 bút màu', '80 bút màu', '50 bút màu'],
        correctAnswer: '70 bút màu',
        explanation: '4 chục + 3 chục = 7 chục. Vậy 40 + 30 = 70 bút màu.',
        visualModel: barModel(
          'Cộng số tròn chục: 40 + 30',
          {
            itemName: 'bút màu',
            unitLabel: 'bút màu',
            actionPrompt: 'Gộp 4 bó chục với 3 bó chục.',
            interactiveRule: '4 chục + 3 chục = 7 chục',
            groups: [
              g('s9-rt1-q1-a', 'Hộp đỏ', '🖍️', 4, 10, '#0284C7', { showUnitValueBeforeSolve: true }),
              g('s9-rt1-q1-b', 'Hộp xanh', '✏️', 3, 10, '#F59E0B', { showUnitValueBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 10,
            unitName: 'bút màu',
            bars: [
              makeBarSpec({ id: 'a', label: 'Hộp đỏ', units: 4, unitValue: 10, displayValue: '40 bút', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Hộp xanh', units: 3, unitValue: 10, displayValue: '30 bút', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 70, displayLabel: 'Tất cả: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tất cả} = 40 \\;?\\; 30', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['40 + 30 = 70\\text{ bút màu}'],
            finalAnswerLatex: '70\\text{ bút màu}',
            finalNumericValue: 70,
          }
        ),
      },
      {
        id: 'g1s9-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [2],
        prompt: 'Tính nhẩm: 90 − 40 = ?',
        options: ['40', '50', '60', '30'],
        correctAnswer: '50',
        explanation: '9 chục − 4 chục = 5 chục. Vậy 90 − 40 = 50.',
        visualModel: barModel(
          'Trừ số tròn chục: 90 − 40',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Từ 9 bó chục, bớt đi 4 bó chục.',
            interactiveRule: '9 chục − 4 chục = 5 chục',
            groups: [
              g('s9-rt1-q2-a', 'Bớt đi', '🟨', 4, 10, '#F59E0B', { showUnitValueBeforeSolve: true }),
              g('s9-rt1-q2-b', 'Còn lại', '🟦', 5, 10, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true, showUnitValueBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 10,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bớt đi', units: 4, unitValue: 10, displayValue: '40', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 5, unitValue: 10, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 90, displayLabel: 'Ban đầu = 90' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 90 \\;?\\; 40', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['90 - 40 = 50'],
            finalAnswerLatex: '50',
            finalNumericValue: 50,
          }
        ),
      },
      {
        id: 'g1s9-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [3],
        prompt: 'Tìm số tròn chục còn thiếu: ? + 30 = 80',
        options: ['40', '50', '60', '30'],
        correctAnswer: '50',
        explanation: 'Vì 80 − 30 = 50 nên 50 + 30 = 80.',
        visualModel: barModel(
          'Tìm số tròn chục còn thiếu',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Tách 8 bó chục thành 3 bó chục và phần cần tìm.',
            interactiveRule: 'Số cần tìm = 80 − 30',
            groups: [
              g('s9-rt1-q3-a', 'Cần tìm', '❓', 5, 10, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true, showUnitValueBeforeSolve: true }),
              g('s9-rt1-q3-b', 'Đã biết', '🟦', 3, 10, '#0284C7', { showUnitValueBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 10,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Cần tìm', units: 5, unitValue: 10, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Đã biết', units: 3, unitValue: 10, displayValue: '30', color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 80, displayLabel: 'Tổng = 80' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số cần tìm} = 80 \\;?\\; 30', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['80 - 30 = 50'],
            finalAnswerLatex: '50',
            finalNumericValue: 50,
          }
        ),
      },
      {
        id: 'g1s9-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'bar_model',
        relatedDayNumbers: [2, 4],
        prompt: 'Trong hộp có 80 viên bi. Bé Bi lấy ra 30 viên bi để chơi rồi nói: "Trong hộp còn lại 60 viên bi". Bé Bi nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 80 − 30 = 50 nên trong hộp còn lại 50 viên bi',
          'Đúng, vì 80 bớt 30 còn 60 viên bi',
          'Sai, vì trong hộp còn lại 40 viên bi',
          'Đúng, vì 60 + 30 = 80',
        ],
        correctAnswer: 'Sai, vì 80 − 30 = 50 nên trong hộp còn lại 50 viên bi',
        explanation: '8 chục bớt 3 chục còn 5 chục (80 − 30 = 50 viên bi), nên bé Bi nói sai.',
        reasoningPrompt: 'Hãy giải thích vì sao bé Bi nói sai và trong hộp còn lại đúng bao nhiêu viên bi?',
        reasoningPlaceholder: 'Ví dụ: Bé Bi nói sai vì 80 - 30 = ..., nên trong hộp còn lại ... viên bi.',
        reasoningKeywords: ['sai', '50', '80', '30'],
        reasoningSampleAnswer: 'Bé Bi nói sai vì 80 - 30 = 50, nên trong hộp còn lại 50 viên bi.',
        visualModel: barModel(
          'Kiểm tra 80 − 30',
          {
            itemName: 'viên bi',
            unitLabel: 'viên bi',
            actionPrompt: 'Từ 8 bó chục, bớt đi 3 bó chục.',
            interactiveRule: '80 − 30 = 50',
            groups: [
              g('s9-rt1-q4-a', 'Lấy ra', '🔵', 3, 10, '#F59E0B', { showUnitValueBeforeSolve: true }),
              g('s9-rt1-q4-b', 'Còn lại', '🔮', 5, 10, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true, showUnitValueBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 10,
            unitName: 'viên bi',
            bars: [
              makeBarSpec({ id: 'a', label: 'Lấy ra', units: 3, unitValue: 10, displayValue: '30 viên', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 5, unitValue: 10, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 80, displayLabel: 'Ban đầu = 80 viên' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 80 \\;?\\; 30', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['80 - 30 = 50\\text{ viên bi}'],
            finalAnswerLatex: '50\\text{ viên bi}',
            finalNumericValue: 50,
          }
        ),
      },
    ],
  },

  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1–9)
  {
    id: 'g1-s9-review-test-2',
    monthNumber: 9,
    monthLabel: 'Chặng 9',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Cộng Số 2 Chữ Số Không Nhớ',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s9-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [6, 7],
        prompt: 'Tính nhẩm: 35 + 40 = ?',
        options: ['65', '75', '85', '39'],
        correctAnswer: '75',
        explanation: '3 chục + 4 chục = 7 chục, giữ nguyên 5 đơn vị -> 35 + 40 = 75.',
        visualModel: pvModel(
          'Cộng với số tròn chục: 35 + 40',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Cộng 3 chục với 4 chục, giữ nguyên 5 đơn vị.',
            interactiveRule: 'Đơn vị thẳng đơn vị, chục thẳng chục',
            groups: [
              g('s9-rt2-q1-a', 'Số thứ nhất', '🟦', 1, 35, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '35' }),
              g('s9-rt2-q1-b', 'Số thứ hai', '🟨', 1, 40, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '40' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 35,
            secondaryNumber: 40,
            operation: 'add',
            highlightPlace: 'tens',
            expectedResult: 75,
            hideResultBeforeSolve: true,
            chartHint: 'Cộng hàng chục với hàng chục',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 35 \\;?\\; 40', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['35 + 40 = 75'],
            finalAnswerLatex: '75',
            finalNumericValue: 75,
          }
        ),
      },
      {
        id: 'g1s9-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [8],
        prompt: 'Đặt tính rồi tính: 42 + 26 = ?',
        options: ['66', '68', '78', '58'],
        correctAnswer: '68',
        explanation: 'Đơn vị: 2 + 6 = 8; Chục: 4 + 2 = 6. Vậy 42 + 26 = 68.',
        visualModel: pvModel(
          'Đặt tính cộng không nhớ: 42 + 26',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Cộng hàng đơn vị trước (2 + 6), hàng chục sau (4 + 2).',
            interactiveRule: 'Cộng thẳng cột từ phải sang trái',
            groups: [
              g('s9-rt2-q2-a', 'Số 42', '🟦', 1, 42, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '42' }),
              g('s9-rt2-q2-b', 'Số 26', '🟨', 1, 26, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '26' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 42,
            secondaryNumber: 26,
            operation: 'add',
            highlightPlace: 'ones',
            expectedResult: 68,
            hideResultBeforeSolve: true,
            chartHint: 'Cộng đơn vị trước, chục sau',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 42 \\;?\\; 26', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['42 + 26 = 68'],
            finalAnswerLatex: '68',
            finalNumericValue: 68,
          }
        ),
      },
      {
        id: 'g1s9-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [9],
        prompt: 'Tìm số còn thiếu: 24 + ? = 57',
        options: ['32', '33', '34', '23'],
        correctAnswer: '33',
        explanation: 'Lấy 57 − 24 = 33. Kiểm tra: 24 + 33 = 57.',
        visualModel: barModel(
          'Tìm số hạng chưa biết: 24 + ? = 57',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Tách 57 thành 24 và phần còn thiếu.',
            interactiveRule: 'Số cần tìm = 57 − 24',
            groups: [
              g('s9-rt2-q3-a', 'Đã biết', '🟦', 1, 24, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '24' }),
              g('s9-rt2-q3-b', 'Cần tìm', '❓', 1, 33, '#F59E0B', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã biết', units: 1, unitValue: 24, displayValue: '24', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Cần tìm', units: 1, unitValue: 33, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 57, displayLabel: 'Tổng = 57' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số cần tìm} = 57 \\;?\\; 24', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['57 - 24 = 33'],
            finalAnswerLatex: '33',
            finalNumericValue: 33,
          }
        ),
      },
      {
        id: 'g1s9-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'interval',
        relatedDayNumbers: [6, 8],
        prompt: 'Khi tính 32 + 4, bạn Bo đặt số 4 thẳng cột với chữ số 3 rồi tính ra 72. Bạn Bo làm ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 4 ở hàng đơn vị nên phải cộng với 2: 32 + 4 = 36',
          'Đúng, vì 3 + 4 = 7 nên kết quả là 72',
          'Sai, vì 32 + 4 = 38',
          'Đúng, vì số 4 đặt ở cột nào cũng được',
        ],
        correctAnswer: 'Sai, vì 4 ở hàng đơn vị nên phải cộng với 2: 32 + 4 = 36',
        explanation: 'Số 4 là 4 đơn vị nên phải đặt thẳng cột hàng đơn vị (thẳng với chữ số 2): 32 + 4 = 36.',
        reasoningPrompt: 'Hãy giải thích vì sao bạn Bo tính sai và kết quả đúng của 32 + 4 là bao nhiêu?',
        reasoningPlaceholder: 'Ví dụ: Bạn Bo tính sai vì 4 ở hàng đơn vị nên 32 + 4 = ...',
        reasoningKeywords: ['sai', '36', 'đơn vị', '32'],
        reasoningSampleAnswer: 'Bạn Bo tính sai vì 4 ở hàng đơn vị nên phải tính 32 + 4 = 36.',
        visualModel: pvModel(
          'Kiểm tra đặt tính: 32 + 4',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Đặt 4 thẳng cột hàng đơn vị với chữ số 2 của số 32.',
            interactiveRule: 'Đơn vị cộng đơn vị: 2 + 4 = 6',
            groups: [
              g('s9-rt2-q4-a', 'Số 32', '🟦', 1, 32, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '32' }),
              g('s9-rt2-q4-b', 'Số 4', '🟨', 1, 4, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '4' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 32,
            secondaryNumber: 4,
            operation: 'add',
            highlightPlace: 'ones',
            expectedResult: 36,
            hideResultBeforeSolve: true,
            chartHint: 'Số 4 phải thẳng cột hàng đơn vị',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 32 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['32 + 4 = 36'],
            finalAnswerLatex: '36',
            finalNumericValue: 36,
          }
        ),
      },
    ],
  },

  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1–14)
  {
    id: 'g1-s9-review-test-3',
    monthNumber: 9,
    monthLabel: 'Chặng 9',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — Trừ Số 2 Chữ Số Không Nhớ',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s9-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [11, 12],
        prompt: 'Tính nhẩm: 78 − 30 = ?',
        options: ['38', '48', '58', '75'],
        correctAnswer: '48',
        explanation: '7 chục − 3 chục = 4 chục, giữ nguyên 8 đơn vị -> 78 − 30 = 48.',
        visualModel: pvModel(
          'Trừ cho số tròn chục: 78 − 30',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Trừ 7 chục cho 3 chục, giữ nguyên 8 đơn vị.',
            interactiveRule: 'Trừ hàng chục với hàng chục',
            groups: [
              g('s9-rt3-q1-a', 'Số 78', '🟦', 1, 78, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '78' }),
              g('s9-rt3-q1-b', 'Số 30', '🟨', 1, 30, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '30' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 78,
            secondaryNumber: 30,
            operation: 'subtract',
            highlightPlace: 'tens',
            expectedResult: 48,
            hideResultBeforeSolve: true,
            chartHint: 'Trừ hàng chục trước, giữ nguyên đơn vị',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hiệu} = 78 \\;?\\; 30', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['78 - 30 = 48'],
            finalAnswerLatex: '48',
            finalNumericValue: 48,
          }
        ),
      },
      {
        id: 'g1s9-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [13],
        prompt: 'Đặt tính rồi tính: 89 − 35 = ?',
        options: ['44', '54', '64', '53'],
        correctAnswer: '54',
        explanation: 'Đơn vị: 9 − 5 = 4; Chục: 8 − 3 = 5. Vậy 89 − 35 = 54.',
        visualModel: pvModel(
          'Đặt tính trừ không nhớ: 89 − 35',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Trừ hàng đơn vị trước (9 − 5), hàng chục sau (8 − 3).',
            interactiveRule: 'Trừ thẳng cột từ phải sang trái',
            groups: [
              g('s9-rt3-q2-a', 'Số 89', '🟦', 1, 89, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '89' }),
              g('s9-rt3-q2-b', 'Số 35', '🟨', 1, 35, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '35' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 89,
            secondaryNumber: 35,
            operation: 'subtract',
            highlightPlace: 'ones',
            expectedResult: 54,
            hideResultBeforeSolve: true,
            chartHint: 'Trừ đơn vị trước, chục sau',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hiệu} = 89 \\;?\\; 35', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['89 - 35 = 54'],
            finalAnswerLatex: '54',
            finalNumericValue: 54,
          }
        ),
      },
      {
        id: 'g1s9-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [14],
        prompt: 'Tìm số còn thiếu: ? − 24 = 53',
        options: ['67', '77', '87', '29'],
        correctAnswer: '77',
        explanation: 'Muốn tìm số ban đầu, ta lấy 53 + 24 = 77.',
        visualModel: barModel(
          'Tìm số ban đầu: ? − 24 = 53',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Gộp phần đã bớt (24) và phần còn lại (53).',
            interactiveRule: 'Ban đầu = 24 + 53',
            groups: [
              g('s9-rt3-q3-a', 'Đã bớt', '🟨', 1, 24, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '24' }),
              g('s9-rt3-q3-b', 'Còn lại', '🟦', 1, 53, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '53' }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã bớt', units: 1, unitValue: 24, displayValue: '24', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 1, unitValue: 53, displayValue: '53', color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 77, displayLabel: 'Ban đầu: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Ban đầu} = 53 \\;?\\; 24', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['53 + 24 = 77'],
            finalAnswerLatex: '77',
            finalNumericValue: 77,
          }
        ),
      },
      {
        id: 'g1s9-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'measurement',
        relatedDayNumbers: [13, 14],
        prompt: 'Bé Lan tính 68 − 25 = 42. Bé Lan tính ĐÚNG hay SAI? Hãy dùng phép tính kiểm tra để giải thích.',
        options: [
          'Sai, vì 68 − 25 = 43 (thử lại: 43 + 25 = 68)',
          'Đúng, vì 8 − 5 = 2 và 6 − 2 = 4',
          'Sai, vì 68 − 25 = 44',
          'Đúng, vì 42 + 25 = 68',
        ],
        correctAnswer: 'Sai, vì 68 − 25 = 43 (thử lại: 43 + 25 = 68)',
        explanation: 'Ở hàng đơn vị 8 − 5 = 3 (không phải 2), nên 68 − 25 = 43. Thử lại: 43 + 25 = 68.',
        reasoningPrompt: 'Hãy giải thích vì sao bé Lan tính sai và nêu kết quả đúng của 68 − 25?',
        reasoningPlaceholder: 'Ví dụ: Bé Lan tính sai vì 68 - 25 = ..., kiểm tra lại ...',
        reasoningKeywords: ['sai', '43', '68', '25'],
        reasoningSampleAnswer: 'Bé Lan tính sai vì 68 - 25 = 43, kiểm tra lại 43 + 25 = 68.',
        visualModel: pvModel(
          'Kiểm tra phép trừ: 68 − 25',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Trừ hàng đơn vị 8 − 5 = 3, hàng chục 6 − 2 = 4.',
            interactiveRule: '68 − 25 = 43',
            groups: [
              g('s9-rt3-q4-a', 'Số 68', '🟦', 1, 68, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '68' }),
              g('s9-rt3-q4-b', 'Số 25', '🟨', 1, 25, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '25' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 68,
            secondaryNumber: 25,
            operation: 'subtract',
            highlightPlace: 'ones',
            expectedResult: 43,
            hideResultBeforeSolve: true,
            chartHint: 'Kiểm tra kỹ hàng đơn vị: 8 − 5',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hiệu} = 68 \\;?\\; 25', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['68 - 25 = 43'],
            finalAnswerLatex: '43',
            finalNumericValue: 43,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 9 (30–40 PHÚT · 10 CÂU = 100Đ)
// ============================================================================

export const GRADE1_STAGE9_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage9-final-exam',
  monthLabel: 'Chặng 9',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 9 — Cộng Trừ Phạm Vi 100 & Toán So Sánh',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 9 (5 Cơ bản + 3 Vận dụng + 2 Trình bày · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // PHẦN A: 5 CÂU CƠ BẢN
    {
      id: 'g1s9-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [1, 2],
      prompt: 'Tính nhẩm: 50 + 40 = ?',
      options: ['80', '90', '100', '70'],
      correctAnswer: '90',
      explanation: '5 chục + 4 chục = 9 chục. Vậy 50 + 40 = 90.',
      visualModel: barModel(
        'Cộng số tròn chục: 50 + 40',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Gộp 5 bó chục với 4 bó chục.',
          interactiveRule: '5 chục + 4 chục = 9 chục',
          groups: [
            g('s9-ex-a1-a', '5 chục', '🟦', 5, 10, '#0284C7', { showUnitValueBeforeSolve: true }),
            g('s9-ex-a1-b', '4 chục', '🟨', 4, 10, '#F59E0B', { showUnitValueBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 10,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: '5 chục', units: 5, unitValue: 10, displayValue: '50', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: '4 chục', units: 4, unitValue: 10, displayValue: '40', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 90, displayLabel: 'Tổng: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 50 \\;?\\; 40', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['50 + 40 = 90'],
          finalAnswerLatex: '90',
          finalNumericValue: 90,
        }
      ),
    },
    {
      id: 'g1s9-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [2, 3],
      prompt: 'Tìm số tròn chục còn thiếu: 80 − ? = 30',
      options: ['40', '50', '60', '30'],
      correctAnswer: '50',
      explanation: '80 − 30 = 50, nên 80 − 50 = 30.',
      visualModel: barModel(
        'Tìm số trừ tròn chục: 80 − ? = 30',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Từ 8 bó chục, tách ra 3 bó chục còn lại.',
          interactiveRule: '80 − 30 = 50',
          groups: [
            g('s9-ex-a2-a', 'Cần tìm', '❓', 5, 10, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true, showUnitValueBeforeSolve: true }),
            g('s9-ex-a2-b', 'Còn lại', '🟦', 3, 10, '#0284C7', { showUnitValueBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 10,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Cần tìm', units: 5, unitValue: 10, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Còn lại', units: 3, unitValue: 10, displayValue: '30', color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 80, displayLabel: 'Ban đầu = 80' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số cần tìm} = 80 \\;?\\; 30', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['80 - 30 = 50'],
          finalAnswerLatex: '50',
          finalNumericValue: 50,
        }
      ),
    },
    {
      id: 'g1s9-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [8],
      prompt: 'Đặt tính rồi tính: 41 + 26 = ?',
      options: ['65', '67', '77', '57'],
      correctAnswer: '67',
      explanation: '1 + 6 = 7; 4 + 2 = 6. Vậy 41 + 26 = 67.',
      visualModel: pvModel(
        'Cộng hai số 2 chữ số: 41 + 26',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Cộng đơn vị trước (1 + 6), cộng chục sau (4 + 2).',
          interactiveRule: '41 + 26 = 67',
          groups: [
            g('s9-ex-a3-a', 'Số 41', '🟦', 1, 41, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '41' }),
            g('s9-ex-a3-b', 'Số 26', '🟨', 1, 26, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '26' }),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'add_sub',
          primaryNumber: 41,
          secondaryNumber: 26,
          operation: 'add',
          highlightPlace: 'ones',
          expectedResult: 67,
          hideResultBeforeSolve: true,
          chartHint: 'Cộng thẳng cột từ phải sang trái',
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 41 \\;?\\; 26', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['41 + 26 = 67'],
          finalAnswerLatex: '67',
          finalNumericValue: 67,
        }
      ),
    },
    {
      id: 'g1s9-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [13],
      prompt: 'Đặt tính rồi tính: 76 − 42 = ?',
      options: ['24', '34', '44', '33'],
      correctAnswer: '34',
      explanation: '6 − 2 = 4; 7 − 4 = 3. Vậy 76 − 42 = 34.',
      visualModel: pvModel(
        'Trừ hai số 2 chữ số: 76 − 42',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Trừ đơn vị trước (6 − 2), trừ chục sau (7 − 4).',
          interactiveRule: '76 − 42 = 34',
          groups: [
            g('s9-ex-a4-a', 'Số 76', '🟦', 1, 76, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '76' }),
            g('s9-ex-a4-b', 'Số 42', '🟨', 1, 42, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '42' }),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'add_sub',
          primaryNumber: 76,
          secondaryNumber: 42,
          operation: 'subtract',
          highlightPlace: 'ones',
          expectedResult: 34,
          hideResultBeforeSolve: true,
          chartHint: 'Trừ thẳng cột từ phải sang trái',
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Hiệu} = 76 \\;?\\; 42', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['76 - 42 = 34'],
          finalAnswerLatex: '34',
          finalNumericValue: 34,
        }
      ),
    },
    {
      id: 'g1s9-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [7, 9],
      prompt: 'Tìm số còn thiếu theo quy luật dãy số: 24, 34, 44, ?',
      options: ['52', '54', '64', '45'],
      correctAnswer: '54',
      explanation: 'Mỗi số tăng thêm 10 đơn vị: 44 + 10 = 54.',
      visualModel: seqModel(
        'Dãy số tăng đều 10 đơn vị',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Cộng thêm 10 vào số đứng liền trước.',
          interactiveRule: 'Mỗi bước tăng thêm 10',
          groups: [
            g('s9-ex-a5-a', 'Số đầu', '🐰', 1, 24, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '24' }),
            g('s9-ex-a5-b', 'Số cần tìm', '🎯', 1, 54, '#F59E0B', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [24, 34, 44, 54],
          missingIndex: 3,
          stepLabels: ['+10', '+10', '+10'],
          ruleHint: 'Mỗi bước tăng thêm 10',
          expectedValue: 54,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số cần tìm} = 44 \\;?\\; 10', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['44 + 10 = 54'],
          finalAnswerLatex: '54',
          finalNumericValue: 54,
        }
      ),
    },

    // PHẦN B: 3 CÂU VẬN DỤNG THỰC TẾ
    {
      id: 'g1s9-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [17],
      prompt: 'Bé An gấp được 68 ngôi sao giấy, bé Bình gấp được 43 ngôi sao giấy. Hỏi bé An gấp nhiều hơn bé Bình bao nhiêu ngôi sao giấy?',
      options: ['23 ngôi sao', '25 ngôi sao', '26 ngôi sao', '15 ngôi sao'],
      correctAnswer: '25 ngôi sao',
      explanation: '68 − 43 = 25 ngôi sao.',
      visualModel: barModel(
        'So sánh số ngôi sao của An và Bình',
        {
          itemName: 'ngôi sao',
          unitLabel: 'ngôi sao',
          actionPrompt: 'So sánh thanh của An (68) và Bình (43).',
          interactiveRule: 'Phần nhiều hơn = 68 − 43',
          groups: [
            g('s9-ex-b1-a', 'Bé An', '⭐', 1, 68, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '68' }),
            g('s9-ex-b1-b', 'Bé Bình', '🌟', 1, 43, '#10B981', { displayMode: 'measurement', beforeSolveBadge: '43' }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'ngôi sao',
          bars: [
            makeBarSpec({ id: 'l', label: 'Bé An', units: 1, unitValue: 68, displayValue: '68 sao', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Bé Bình', units: 1, unitValue: 43, displayValue: '43 sao', color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 25, displayLabel: 'Hơn: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{An hơn Bình} = 68 \\;?\\; 43', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['68 - 43 = 25\\text{ ngôi sao}'],
          finalAnswerLatex: '25\\text{ ngôi sao}',
          finalNumericValue: 25,
        }
      ),
    },
    {
      id: 'g1s9-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [18],
      prompt: 'Đoạn dây thứ nhất dài 34 cm. Đoạn dây thứ hai dài hơn đoạn thứ nhất 25 cm. Hỏi đoạn dây thứ hai dài bao nhiêu cm?',
      options: ['49 cm', '59 cm', '69 cm', '58 cm'],
      correctAnswer: '59 cm',
      explanation: 'Đoạn thứ hai dài hơn nên ta làm phép cộng: 34 + 25 = 59 cm.',
      visualModel: chartModel(
        'Độ dài đoạn dây thứ hai',
        {
          itemName: 'cm',
          unitLabel: 'cm',
          actionPrompt: 'Cộng độ dài đoạn 1 (34 cm) với phần dài hơn (25 cm).',
          interactiveRule: 'Đoạn 2 = 34 + 25',
          groups: [
            g('s9-ex-b2-a', 'Đoạn 1', '📏', 1, 34, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '34' }),
            g('s9-ex-b2-b', 'Dài hơn', '📐', 1, 25, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '25' }),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_target_value',
          operands: [34, 25],
          expectedNumericResult: 59,
          resultUnit: 'cm',
          chartItems: [
            { label: 'Đoạn 1', value: 34, unit: 'cm', color: '#0284C7' },
            { label: 'Dài hơn', value: 25, unit: 'cm', color: '#F59E0B' },
            { label: 'Đoạn 2', value: 59, unit: 'cm', color: '#10B981', masked: true },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Đoạn 2} = 34 \\;?\\; 25', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['34 + 25 = 59\\text{ cm}'],
          finalAnswerLatex: '59\\text{ cm}',
          finalNumericValue: 59,
        }
      ),
    },
    {
      id: 'g1s9-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [13, 16],
      prompt: 'Cửa hàng có 89 quyển vở. Buổi sáng bán 23 quyển, buổi chiều bán 34 quyển. Hỏi cửa hàng còn lại bao nhiêu quyển vở?',
      options: ['31 quyển vở', '32 quyển vở', '33 quyển vở', '42 quyển vở'],
      correctAnswer: '32 quyển vở',
      explanation: '89 − 23 = 66, rồi 66 − 34 = 32 quyển vở.',
      visualModel: barModel(
        'Trừ liên tiếp: 89 − 23 − 34',
        {
          itemName: 'quyển vở',
          unitLabel: 'quyển vở',
          actionPrompt: 'Từ 89 quyển vở, bớt 23 quyển buổi sáng và 34 quyển buổi chiều.',
          interactiveRule: 'Còn lại = 89 − 23 − 34',
          groups: [
            g('s9-ex-b3-a', 'Bán sáng', '📘', 1, 23, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '23' }),
            g('s9-ex-b3-b', 'Bán chiều', '📗', 1, 34, '#EC4899', { displayMode: 'measurement', beforeSolveBadge: '34' }),
            g('s9-ex-b3-c', 'Còn lại', '❓', 1, 32, '#0284C7', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'quyển vở',
          bars: [
            makeBarSpec({ id: 'p1', label: 'Bán sáng', units: 1, unitValue: 23, displayValue: '23 quyển', color: '#F59E0B' }),
            makeBarSpec({ id: 'p2', label: 'Bán chiều', units: 1, unitValue: 34, displayValue: '34 quyển', color: '#EC4899' }),
            makeBarSpec({ id: 'p3', label: 'Còn lại', units: 1, unitValue: 32, displayValue: '?', isUnknown: true, color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['p1', 'p2', 'p3'], numericValue: 89, displayLabel: 'Ban đầu = 89 quyển' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 89 \\;?\\; 23 \\;?\\; 34', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['89 - 23 = 66', '66 - 34 = 32\\text{ quyển vở}'],
          finalAnswerLatex: '32\\text{ quyển vở}',
          finalNumericValue: 32,
        }
      ),
    },

    // PHẦN C: 2 CÂU TRÌNH BÀY
    {
      id: 'g1s9-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [7, 8],
      prompt: 'Bạn Tí tính nhẩm 45 + 30 = 48. Bạn Tí tính ĐÚNG hay SAI? Hãy giải thích vì sao.',
      options: [
        'Sai, vì 30 là 3 chục nên phải cộng vào hàng chục: 45 + 30 = 75',
        'Đúng, vì 5 + 3 = 8 nên 45 + 30 = 48',
        'Sai, vì 45 + 30 = 65',
        'Đúng, vì bỏ số 0 đi rồi cộng 3 vào 45',
      ],
      correctAnswer: 'Sai, vì 30 là 3 chục nên phải cộng vào hàng chục: 45 + 30 = 75',
      explanation: '30 gồm 3 chục và 0 đơn vị. Cộng 4 chục với 3 chục được 7 chục, giữ nguyên 5 đơn vị -> 45 + 30 = 75.',
      reasoningPrompt: 'Hãy giải thích vì sao bạn Tí tính sai và kết quả đúng của 45 + 30 là bao nhiêu?',
      reasoningPlaceholder: 'Ví dụ: Bạn Tí tính sai vì 30 là 3 chục nên 45 + 30 = ...',
      reasoningKeywords: ['sai', '75', 'chục', '45'],
      reasoningSampleAnswer: 'Bạn Tí tính sai vì 30 là 3 chục, cộng 4 chục với 3 chục được 7 chục nên 45 + 30 = 75.',
      visualModel: pvModel(
        'Kiểm tra 45 + 30',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Cộng 4 chục với 3 chục, giữ nguyên 5 đơn vị.',
          interactiveRule: '45 + 30 = 75',
          groups: [
            g('s9-ex-c1-a', 'Số 45', '🟦', 1, 45, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '45' }),
            g('s9-ex-c1-b', 'Số 30', '🟨', 1, 30, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '30' }),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'add_sub',
          primaryNumber: 45,
          secondaryNumber: 30,
          operation: 'add',
          highlightPlace: 'tens',
          expectedResult: 75,
          hideResultBeforeSolve: true,
          chartHint: '30 là 3 chục, cộng vào cột hàng chục',
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 45 \\;?\\; 30', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['45 + 30 = 75'],
          finalAnswerLatex: '75',
          finalNumericValue: 75,
        }
      ),
    },
    {
      id: 'g1s9-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [17, 18],
      prompt: 'Bé Nam có 58 viên bi, bé Hùng có ít hơn bé Nam 23 viên bi. Để tìm số bi của Hùng, bạn Bo làm phép cộng 58 + 23. Bạn Bo chọn phép tính ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì Hùng có ít hơn nên phải làm phép trừ 58 − 23 = 35 viên bi',
        'Đúng, vì muốn tìm số bi của Hùng ta lấy 58 + 23 = 81 viên bi',
        'Sai, vì phải lấy 58 − 23 = 34 viên bi',
        'Đúng, vì ít hơn nghĩa là cộng thêm 23',
      ],
      correctAnswer: 'Sai, vì Hùng có ít hơn nên phải làm phép trừ 58 − 23 = 35 viên bi',
      explanation: 'Vì bé Hùng có ÍT HƠN bé Nam 23 viên bi nên phải dùng phép trừ: 58 − 23 = 35 viên bi.',
      reasoningPrompt: 'Hãy giải thích vì sao bạn Bo chọn phép tính sai và bé Hùng có bao nhiêu viên bi?',
      reasoningPlaceholder: 'Ví dụ: Bạn Bo làm sai vì bé Hùng có ít hơn nên phải dùng phép trừ 58 - 23 = ... viên bi.',
      reasoningKeywords: ['sai', 'trừ', '35', '58'],
      reasoningSampleAnswer: 'Bạn Bo chọn phép tính sai vì bé Hùng có ít hơn nên phải làm phép trừ 58 - 23 = 35 viên bi.',
      visualModel: barModel(
        'Tìm số bi của bé Hùng',
        {
          itemName: 'viên bi',
          unitLabel: 'viên bi',
          actionPrompt: 'Hùng ít hơn Nam 23 viên -> lấy 58 trừ 23.',
          interactiveRule: 'Số bé = Số lớn − Phần ít hơn',
          groups: [
            g('s9-ex-c2-a', 'Bé Nam', '🔮', 1, 58, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '58' }),
            g('s9-ex-c2-b', 'Bé Hùng', '🔵', 1, 35, '#10B981', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'viên bi',
          bars: [
            makeBarSpec({ id: 'l', label: 'Bé Nam', units: 1, unitValue: 58, displayValue: '58 viên', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Bé Hùng', units: 1, unitValue: 35, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 23, displayLabel: 'Ít hơn 23 viên' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Bé Hùng} = 58 \\;?\\; 23', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['58 - 23 = 35\\text{ viên bi}'],
          finalAnswerLatex: '35\\text{ viên bi}',
          finalNumericValue: 35,
        }
      ),
    },
  ],
};
