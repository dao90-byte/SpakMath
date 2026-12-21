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
// BỘ ĐỀ KIỂM TRA CHẶNG 5 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: SỐ PHẠM VI 20, KHUNG MƯỜI (TEN-FRAME) & CHỤC – ĐƠN VỊ
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15 · 15 phút):
//     3 câu Tính toán (60đ) + 1 câu Trình bày (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 5 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Vận dụng thực tế + 2 Trình bày),
//     phủ đủ cả 4 trụ cột năng lực Chặng 5.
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

export const GRADE1_STAGE5_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1–4)
  {
    id: 'g1-s5-review-test-1',
    monthNumber: 5,
    monthLabel: 'Chặng 5',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Đếm & Tạo Nhóm 10 Đến 20',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s5-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [1, 2],
        prompt: 'Khung Mười thứ nhất có đủ 10 quả táo, Khung Mười thứ hai có 6 quả táo. Hỏi có tất cả bao nhiêu quả táo?',
        options: ['15 quả táo', '16 quả táo', '17 quả táo', '14 quả táo'],
        correctAnswer: '16 quả táo',
        explanation: '10 và thêm 6 bằng 16 quả táo.',
        visualModel: barModel(
          'Hai Khung Mười: 10 và 6',
          {
            itemName: 'quả táo',
            unitLabel: 'quả táo',
            actionPrompt: 'Gộp 10 quả ở Khung đầu với 6 quả ở Khung thứ hai.',
            interactiveRule: '10 và thêm 6 tạo thành 16',
            groups: [
              g('s5-rt1-q1-a', 'Khung 10 đầu', '🍎', 10, 1, '#0284C7'),
              g('s5-rt1-q1-b', 'Khung thứ hai', '🍏', 6, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quả táo',
            bars: [
              makeBarSpec({ id: 'a', label: 'Khung 10 đầu', units: 10, unitValue: 1, displayValue: '10 quả', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Khung thứ hai', units: 6, unitValue: 1, displayValue: '6 quả', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 16, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số táo} = 10 \\;?\\; 6', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 + 6 = 16\\text{ quả táo}'],
            finalAnswerLatex: '16\\text{ quả táo}',
            finalNumericValue: 16,
          }
        ),
      },
      {
        id: 'g1s5-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [3],
        prompt: 'Bé xếp 19 chiếc bánh vào 2 khay. Khay thứ nhất đã xếp đủ 10 chiếc bánh. Hỏi khay thứ hai có bao nhiêu chiếc bánh?',
        options: ['8 chiếc bánh', '9 chiếc bánh', '10 chiếc bánh', '7 chiếc bánh'],
        correctAnswer: '9 chiếc bánh',
        explanation: '19 gồm 10 và 9, nên khay thứ hai có 19 − 10 = 9 chiếc bánh.',
        visualModel: barModel(
          'Tách nhóm 10 từ 19 chiếc bánh',
          {
            itemName: 'chiếc bánh',
            unitLabel: 'chiếc bánh',
            actionPrompt: 'Từ 19 chiếc bánh, tách nhóm 10 ở khay đầu.',
            interactiveRule: 'Khay thứ hai = 19 − 10',
            groups: [
              g('s5-rt1-q2-a', 'Khay đầu', '🍪', 10, 1, '#0284C7'),
              g('s5-rt1-q2-b', 'Khay thứ hai', '🧁', 9, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'chiếc bánh',
            bars: [
              makeBarSpec({ id: 'a', label: 'Khay đầu', units: 10, unitValue: 1, displayValue: '10 chiếc', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Khay thứ hai', units: 9, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 19, displayLabel: 'Tổng = 19 chiếc' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Khay thứ hai} = 19 \\;?\\; 10', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['19 - 10 = 9\\text{ chiếc bánh}'],
            finalAnswerLatex: '9\\text{ chiếc bánh}',
            finalNumericValue: 9,
          }
        ),
      },
      {
        id: 'g1s5-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [4],
        prompt: 'Trên 2 Khung Mười đang có 14 chấm tròn. Hỏi cần vẽ thêm bao nhiêu chấm tròn nữa để lấp đầy đủ 20 chấm tròn?',
        options: ['5 chấm tròn', '6 chấm tròn', '7 chấm tròn', '4 chấm tròn'],
        correctAnswer: '6 chấm tròn',
        explanation: 'Vì 4 và 6 là bạn thân của 10 nên 14 + 6 = 20. Cần thêm 6 chấm tròn.',
        visualModel: barModel(
          'Hoàn thiện 2 Khung Mười từ 14 lên 20',
          {
            itemName: 'chấm tròn',
            unitLabel: 'chấm tròn',
            actionPrompt: 'Tìm số ô còn trống trên Khung Mười thứ hai.',
            interactiveRule: 'Cần thêm = 20 − 14',
            groups: [
              g('s5-rt1-q3-a', 'Đang có', '🔵', 14, 1, '#0284C7'),
              g('s5-rt1-q3-b', 'Vẽ thêm', '❓', 6, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'chấm tròn',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đang có', units: 14, unitValue: 1, displayValue: '14 chấm', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Vẽ thêm', units: 6, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 20, displayLabel: 'Đủ 20 chấm' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Cần thêm} = 20 \\;?\\; 14', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['20 - 14 = 6\\text{ chấm tròn}'],
            finalAnswerLatex: '6\\text{ chấm tròn}',
            finalNumericValue: 6,
          }
        ),
      },
      {
        id: 'g1s5-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'measurement',
        relatedDayNumbers: [1, 2, 4],
        prompt: 'Bé Bi xếp đầy 1 Khung Mười (10 viên bi) và xếp thêm 5 viên bi ở Khung thứ hai rồi nói: "Mình có tất cả 14 viên bi". Bé Bi nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 10 thêm 5 bằng 15 nên bé Bi có 15 viên bi',
          'Đúng, vì 10 thêm 5 bằng 14 viên bi',
          'Sai, vì bé Bi có 16 viên bi',
          'Đúng, vì 14 gồm 10 và 5',
        ],
        correctAnswer: 'Sai, vì 10 thêm 5 bằng 15 nên bé Bi có 15 viên bi',
        explanation: '1 Khung Mười đầy là 10 viên bi, thêm 5 viên bi là 10 + 5 = 15 viên bi (không phải 14).',
        reasoningPrompt: 'Hãy giải thích vì sao bé Bi nói sai và bé Bi có đúng bao nhiêu viên bi?',
        reasoningPlaceholder: 'Ví dụ: Bé Bi nói sai vì 10 + 5 = ..., nên bé Bi có ... viên bi.',
        reasoningKeywords: ['sai', '15', '10', '5'],
        reasoningSampleAnswer: 'Bé Bi nói sai vì 10 + 5 = 15, nên bé Bi có tất cả 15 viên bi.',
        visualModel: barModel(
          'Kiểm tra 10 và 5 trên Hai Khung Mười',
          {
            itemName: 'viên bi',
            unitLabel: 'viên bi',
            actionPrompt: 'Gộp 10 viên ở Khung 1 và 5 viên ở Khung 2.',
            interactiveRule: '10 + 5 = 15',
            groups: [
              g('s5-rt1-q4-a', 'Khung 10 đầu', '🔵', 10, 1, '#0284C7'),
              g('s5-rt1-q4-b', 'Khung thứ hai', '🔮', 5, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'viên bi',
            bars: [
              makeBarSpec({ id: 'a', label: 'Khung 10 đầu', units: 10, unitValue: 1, displayValue: '10 viên', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Khung thứ hai', units: 5, unitValue: 1, displayValue: '5 viên', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 15, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số bi} = 10 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 + 5 = 15\\text{ viên bi}'],
            finalAnswerLatex: '15\\text{ viên bi}',
            finalNumericValue: 15,
          }
        ),
      },
    ],
  },

  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1–9)
  {
    id: 'g1-s5-review-test-2',
    monthNumber: 5,
    monthLabel: 'Chặng 5',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Hàng Chục & Hàng Đơn Vị',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s5-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [6, 7],
        prompt: 'Số gồm 1 chục và 7 đơn vị là số nào?',
        options: ['16', '17', '18', '71'],
        correctAnswer: '17',
        explanation: '1 chục = 10, thêm 7 đơn vị là 10 + 7 = 17.',
        visualModel: pvModel(
          'Cấu tạo số: 1 chục và 7 đơn vị',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Gộp 1 bó 10 (1 chục) và 7 đơn vị lẻ.',
            interactiveRule: '1 chục + 7 đơn vị = 17',
            groups: [
              g('s5-rt2-q1-a', 'Hàng chục', '📦', 1, 10, '#0284C7', { displayMode: 'groups' }),
              g('s5-rt2-q1-b', 'Hàng đơn vị', '🔹', 7, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 10,
            secondaryNumber: 7,
            operation: 'add',
            expectedResult: 17,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số cần tìm} = 10 \\;?\\; 7', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 + 7 = 17'],
            finalAnswerLatex: '17',
            finalNumericValue: 17,
          }
        ),
      },
      {
        id: 'g1s5-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [7],
        prompt: 'Trong số 20, chữ số ở hàng chục là số mấy?',
        options: ['0', '1', '2', '20'],
        correctAnswer: '2',
        explanation: 'Số 20 gồm 2 chục và 0 đơn vị nên chữ số hàng chục là 2.',
        visualModel: pvModel(
          'Phân tích số 20',
          {
            itemName: 'chục',
            unitLabel: 'chục',
            actionPrompt: 'Số 20 gồm mấy bó 10 que tính?',
            interactiveRule: '20 = 2 chục và 0 đơn vị',
            groups: [g('s5-rt2-q2-a', 'Hàng chục', '📦', 2, 10, '#0284C7', { displayMode: 'groups' })],
          },
          {
            kind: 'place_value_chart',
            mode: 'decompose',
            primaryNumber: 20,
            highlightPlace: 'tens',
            expectedResult: 2,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['20 = ? \\text{ chục và 0 đơn vị}'],
            fullLatexSteps: ['20 \\Rightarrow \\text{hàng chục là } 2'],
            finalAnswerLatex: '2',
            finalNumericValue: 2,
          }
        ),
      },
      {
        id: 'g1s5-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [8, 9],
        prompt: 'Tính nhẩm nhanh theo cấu tạo số: 18 − 10 = ?',
        options: ['6', '7', '8', '9'],
        correctAnswer: '8',
        explanation: '18 gồm 1 chục (10) và 8 đơn vị. Bớt đi 10 còn lại 8.',
        visualModel: barModel(
          'Tách 1 chục khỏi 18',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Từ 18, bớt đi 1 chục (10) để tìm số đơn vị lẻ.',
            interactiveRule: '18 − 10 = 8',
            groups: [
              g('s5-rt2-q3-a', 'Bớt 1 chục', '📦', 10, 1, '#0284C7'),
              g('s5-rt2-q3-b', 'Còn lại', '🔹', 8, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bớt 10', units: 10, unitValue: 1, displayValue: '10', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 8, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 18, displayLabel: 'Ban đầu = 18' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 18 \\;?\\; 10', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['18 - 10 = 8'],
            finalAnswerLatex: '8',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g1s5-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'bar_model',
        relatedDayNumbers: [6, 7, 8],
        prompt: 'Bạn Nam nói: "Số 13 gồm 3 chục và 1 đơn vị". Bạn Nam nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì số 13 gồm 1 chục và 3 đơn vị',
          'Đúng, vì số 13 có chữ số 3 nên có 3 chục',
          'Sai, vì số 13 gồm 2 chục và 3 đơn vị',
          'Đúng, vì 3 chục là 10 và 1 đơn vị là 3',
        ],
        correctAnswer: 'Sai, vì số 13 gồm 1 chục và 3 đơn vị',
        explanation: 'Chữ số đứng trước (bên trái) là hàng chục (1 chục), chữ số đứng sau (bên phải) là hàng đơn vị (3 đơn vị). Vậy 13 gồm 1 chục và 3 đơn vị.',
        reasoningPrompt: 'Hãy giải thích vì sao bạn Nam nói sai và số 13 gồm mấy chục, mấy đơn vị?',
        reasoningPlaceholder: 'Ví dụ: Bạn Nam nói sai vì số 13 gồm ... chục và ... đơn vị.',
        reasoningKeywords: ['sai', '1', 'chục', '3'],
        reasoningSampleAnswer: 'Bạn Nam nói sai vì số 13 gồm 1 chục và 3 đơn vị, không phải 3 chục.',
        visualModel: pvModel(
          'Kiểm tra cấu tạo số 13',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Kiểm tra chữ số hàng chục (1) và hàng đơn vị (3) của số 13.',
            interactiveRule: '13 = 1 chục và 3 đơn vị',
            groups: [
              g('s5-rt2-q4-a', '1 chục', '📦', 1, 10, '#0284C7', { displayMode: 'groups' }),
              g('s5-rt2-q4-b', '3 đơn vị', '🔹', 3, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'decompose',
            primaryNumber: 13,
            highlightPlace: 'tens',
            expectedResult: 1,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['13 = ? \\text{ chục và 3 đơn vị}'],
            fullLatexSteps: ['13 = 1\\text{ chục} + 3\\text{ đơn vị}'],
            finalAnswerLatex: '1\\text{ chục}',
            finalNumericValue: 1,
          }
        ),
      },
    ],
  },

  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1–14)
  {
    id: 'g1-s5-review-test-3',
    monthNumber: 5,
    monthLabel: 'Chặng 5',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — So Sánh & Sắp Xếp Số Phạm Vi 20',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s5-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [11, 13],
        prompt: 'Trong các số 14, 19, 12, 17, số nào là số LỚN NHẤT?',
        options: ['14', '17', '19', '12'],
        correctAnswer: '19',
        explanation: '12 < 14 < 17 < 19 nên số lớn nhất là 19.',
        visualModel: chartModel(
          'Tìm số lớn nhất (14, 19, 12, 17)',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Quan sát thanh cao nhất trên biểu đồ.',
            interactiveRule: '19 > 17 > 14 > 12',
            groups: [
              g('s5-rt3-q1-a', '14', '🔵', 14, 1, '#0284C7'),
              g('s5-rt3-q1-b', '19', '🟢', 19, 1, '#10B981'),
              g('s5-rt3-q1-c', '12', '🟠', 12, 1, '#F59E0B'),
              g('s5-rt3-q1-d', '17', '🟣', 17, 1, '#7C3AED'),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [14, 19, 12, 17],
            expectedNumericResult: 19,
            resultUnit: 'đơn vị',
            chartItems: [
              { label: '14', value: 14, unit: 'đơn vị', color: '#0284C7' },
              { label: '19', value: 19, unit: 'đơn vị', color: '#10B981' },
              { label: '12', value: 12, unit: 'đơn vị', color: '#F59E0B' },
              { label: '17', value: 17, unit: 'đơn vị', color: '#7C3AED' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số lớn nhất} = ?'],
            fullLatexSteps: ['19 > 17 > 14 > 12 \\Rightarrow 19'],
            finalAnswerLatex: '19',
            finalNumericValue: 19,
          }
        ),
      },
      {
        id: 'g1s5-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [12],
        prompt: 'Bé An có 17 quả dâu, bé Bình có 13 quả dâu. Hỏi bé An có nhiều hơn bé Bình bao nhiêu quả dâu?',
        options: ['3 quả dâu', '4 quả dâu', '5 quả dâu', '6 quả dâu'],
        correctAnswer: '4 quả dâu',
        explanation: '17 − 13 = 4 quả dâu.',
        visualModel: barModel(
          'So sánh số dâu của An và Bình',
          {
            itemName: 'quả dâu',
            unitLabel: 'quả dâu',
            actionPrompt: 'So sánh thanh của An (17) và Bình (13).',
            interactiveRule: 'Phần nhiều hơn = 17 − 13',
            groups: [
              g('s5-rt3-q2-a', 'Bé An', '🍓', 17, 1, '#0284C7'),
              g('s5-rt3-q2-b', 'Bé Bình', '🍓', 13, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'comparison',
            unitReferenceValue: 1,
            unitName: 'quả dâu',
            bars: [
              makeBarSpec({ id: 'l', label: 'Bé An', units: 17, unitValue: 1, displayValue: '17 quả', color: '#0284C7' }),
              makeBarSpec({ id: 's', label: 'Bé Bình', units: 13, unitValue: 1, displayValue: '13 quả', color: '#10B981' }),
            ],
            differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 4, displayLabel: 'Hơn: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{An hơn Bình} = 17 \\;?\\; 13', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['17 - 13 = 4\\text{ quả dâu}'],
            finalAnswerLatex: '4\\text{ quả dâu}',
            finalNumericValue: 4,
          }
        ),
      },
      {
        id: 'g1s5-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [14],
        prompt: 'Xếp các số 18, 12, 15 theo thứ tự từ BÉ đến LỚN. Hỏi số đứng Ở GIỮA là số nào?',
        options: ['12', '15', '18', '14'],
        correctAnswer: '15',
        explanation: 'Xếp từ bé đến lớn: 12, 15, 18. Số đứng ở giữa là 15.',
        visualModel: chartModel(
          'Xếp từ bé đến lớn: 12, 15, 18',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Xếp 3 thanh theo chiều tăng dần để tìm số ở giữa.',
            interactiveRule: '12 < 15 < 18',
            groups: [
              g('s5-rt3-q3-a', '12', '🔵', 12, 1, '#0284C7'),
              g('s5-rt3-q3-b', '15', '🟢', 15, 1, '#10B981'),
              g('s5-rt3-q3-c', '18', '🟠', 18, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [12, 15, 18],
            expectedNumericResult: 15,
            resultUnit: 'đơn vị',
            chartItems: [
              { label: '12', value: 12, unit: 'đơn vị', color: '#0284C7' },
              { label: '15', value: 15, unit: 'đơn vị', color: '#10B981' },
              { label: '18', value: 18, unit: 'đơn vị', color: '#F59E0B' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['12 < ? < 18'],
            fullLatexSteps: ['12 < 15 < 18 \\Rightarrow 15'],
            finalAnswerLatex: '15',
            finalNumericValue: 15,
          }
        ),
      },
      {
        id: 'g1s5-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'remainder',
        relatedDayNumbers: [11, 13],
        prompt: 'Bạn Bo nói: "Số 9 lớn hơn số 12 vì chữ số 9 lớn hơn chữ số 1 và 2". Bạn Bo nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì số 12 có 1 chục còn số 9 chưa đủ 1 chục nên 12 lớn hơn 9',
          'Đúng, vì chữ số 9 lớn hơn chữ số 2',
          'Sai, vì 9 và 12 bằng nhau',
          'Đúng, vì số có 1 chữ số luôn lớn hơn',
        ],
        correctAnswer: 'Sai, vì số 12 có 1 chục còn số 9 chưa đủ 1 chục nên 12 lớn hơn 9',
        explanation: 'Số 12 có 1 chục và 2 đơn vị (12 > 10), còn số 9 có 0 chục và 9 đơn vị (9 < 10). Vậy 12 lớn hơn 9.',
        reasoningPrompt: 'Hãy giải thích vì sao bạn Bo nói sai và số nào lớn hơn giữa 9 và 12?',
        reasoningPlaceholder: 'Ví dụ: Bạn Bo nói sai vì 12 có 1 chục nên 12 lớn hơn 9.',
        reasoningKeywords: ['sai', '12', 'chục', '9'],
        reasoningSampleAnswer: 'Bạn Bo nói sai vì số 12 có 1 chục còn số 9 chưa đủ 1 chục, nên 12 lớn hơn 9.',
        visualModel: pvModel(
          'So sánh 12 và 9 theo hàng chục',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'So sánh số chục của 12 (1 chục) và 9 (0 chục).',
            interactiveRule: '12 > 9',
            groups: [
              g('s5-rt3-q4-a', 'Số 12', '📦', 12, 1, '#0284C7'),
              g('s5-rt3-q4-b', 'Số 9', '🔹', 9, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'compare',
            primaryNumber: 12,
            secondaryNumber: 9,
            expectedResult: 12,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số lớn hơn giữa 12 và 9} = ?'],
            fullLatexSteps: ['12 > 9 \\Rightarrow 12'],
            finalAnswerLatex: '12',
            finalNumericValue: 12,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 5 (30–40 PHÚT · 10 CÂU = 100Đ)
// ============================================================================

export const GRADE1_STAGE5_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage5-final-exam',
  monthLabel: 'Chặng 5',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 5 — Số Phạm Vi 20, Khung Mười & Chục – Đơn Vị',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 5 (5 Cơ bản + 3 Vận dụng + 2 Trình bày · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // PHẦN A: 5 CÂU CƠ BẢN
    {
      id: 'g1s5-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [1, 2],
      prompt: 'Khung Mười thứ nhất có đủ 10 ngôi sao, Khung Mười thứ hai có 8 ngôi sao. Hỏi có tất cả bao nhiêu ngôi sao?',
      options: ['17 ngôi sao', '18 ngôi sao', '19 ngôi sao', '16 ngôi sao'],
      correctAnswer: '18 ngôi sao',
      explanation: '10 và thêm 8 bằng 18 ngôi sao.',
      visualModel: barModel(
        'Hai Khung Mười: 10 và 8',
        {
          itemName: 'ngôi sao',
          unitLabel: 'ngôi sao',
          actionPrompt: 'Gộp 10 ngôi sao ở Khung đầu với 8 ngôi sao ở Khung thứ hai.',
          interactiveRule: '10 + 8 = 18',
          groups: [
            g('s5-ex-a1-a', 'Khung 10 đầu', '⭐', 10, 1, '#0284C7'),
            g('s5-ex-a1-b', 'Khung thứ hai', '🌟', 8, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'ngôi sao',
          bars: [
            makeBarSpec({ id: 'a', label: 'Khung 10 đầu', units: 10, unitValue: 1, displayValue: '10 sao', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Khung thứ hai', units: 8, unitValue: 1, displayValue: '8 sao', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 18, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng ngôi sao} = 10 \\;?\\; 8', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['10 + 8 = 18\\text{ ngôi sao}'],
          finalAnswerLatex: '18\\text{ ngôi sao}',
          finalNumericValue: 18,
        }
      ),
    },
    {
      id: 'g1s5-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [6, 7],
      prompt: 'Số gồm 1 chục và 5 đơn vị là số nào?',
      options: ['14', '15', '16', '51'],
      correctAnswer: '15',
      explanation: '1 chục = 10, gộp với 5 đơn vị là 15.',
      visualModel: pvModel(
        'Cấu tạo số: 1 chục và 5 đơn vị',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Gộp 1 chục (10) và 5 đơn vị.',
          interactiveRule: '10 + 5 = 15',
          groups: [
            g('s5-ex-a2-a', '1 chục', '📦', 1, 10, '#0284C7', { displayMode: 'groups' }),
            g('s5-ex-a2-b', '5 đơn vị', '🔹', 5, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'add_sub',
          primaryNumber: 10,
          secondaryNumber: 5,
          operation: 'add',
          expectedResult: 15,
          hideResultBeforeSolve: true,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số cần tìm} = 10 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['10 + 5 = 15'],
          finalAnswerLatex: '15',
          finalNumericValue: 15,
        }
      ),
    },
    {
      id: 'g1s5-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [8, 9],
      prompt: 'Tính nhẩm theo cấu tạo số: 16 − 6 = ?',
      options: ['9', '10', '11', '12'],
      correctAnswer: '10',
      explanation: '16 gồm 1 chục (10) và 6 đơn vị. Bớt đi 6 còn lại 10.',
      visualModel: barModel(
        'Trừ về 10: 16 − 6',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Tách 6 đơn vị lẻ khỏi 16.',
          interactiveRule: '16 − 6 = 10',
          groups: [
            g('s5-ex-a3-a', 'Còn lại', '📦', 10, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            g('s5-ex-a3-b', 'Bớt đi', '🔹', 6, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Còn lại', units: 10, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Bớt đi', units: 6, unitValue: 1, displayValue: '6', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 16, displayLabel: 'Ban đầu = 16' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 16 \\;?\\; 6', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['16 - 6 = 10'],
          finalAnswerLatex: '10',
          finalNumericValue: 10,
        }
      ),
    },
    {
      id: 'g1s5-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [11, 13],
      prompt: 'Trong các số 15, 20, 11, 18, số nào là số BÉ NHẤT?',
      options: ['11', '15', '18', '20'],
      correctAnswer: '11',
      explanation: '11 < 15 < 18 < 20 nên số bé nhất là 11.',
      visualModel: chartModel(
        'Tìm số bé nhất (15, 20, 11, 18)',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Tìm thanh ngắn nhất trên biểu đồ.',
          interactiveRule: '11 < 15 < 18 < 20',
          groups: [
            g('s5-ex-a4-a', '15', '🔵', 15, 1, '#0284C7'),
            g('s5-ex-a4-b', '20', '🟢', 20, 1, '#10B981'),
            g('s5-ex-a4-c', '11', '🟠', 11, 1, '#F59E0B'),
            g('s5-ex-a4-d', '18', '🟣', 18, 1, '#7C3AED'),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_target_value',
          operands: [15, 20, 11, 18],
          expectedNumericResult: 11,
          resultUnit: 'đơn vị',
          chartItems: [
            { label: '15', value: 15, unit: 'đơn vị', color: '#0284C7' },
            { label: '20', value: 20, unit: 'đơn vị', color: '#10B981' },
            { label: '11', value: 11, unit: 'đơn vị', color: '#F59E0B' },
            { label: '18', value: 18, unit: 'đơn vị', color: '#7C3AED' },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số bé nhất} = ?'],
          fullLatexSteps: ['11 < 15 < 18 < 20 \\Rightarrow 11'],
          finalAnswerLatex: '11',
          finalNumericValue: 11,
        }
      ),
    },
    {
      id: 'g1s5-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [16, 17],
      prompt: 'Số liền trước của số 20 là số nào?',
      options: ['18', '19', '20', '17'],
      correctAnswer: '19',
      explanation: '20 bớt 1 bằng 19 nên số liền trước của 20 là 19.',
      visualModel: seqModel(
        'Số liền trước của 20',
        {
          itemName: 'bước',
          unitLabel: 'bước',
          actionPrompt: 'Tìm số đứng ngay trước số 20 trên trục số.',
          interactiveRule: 'Số liền trước bớt 1 đơn vị',
          groups: [
            g('s5-ex-a5-a', 'Bắt đầu', '🐰', 17, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '17' }),
            g('s5-ex-a5-b', 'Số cần tìm', '🎯', 19, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [17, 18, 19, 20],
          missingIndex: 2,
          stepLabels: ['+1', '+1', '+1'],
          ruleHint: 'Dãy số liên tiếp +1 đến 20',
          expectedValue: 19,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số liền trước của 20} = ?'],
          fullLatexSteps: ['20 - 1 = 19'],
          finalAnswerLatex: '19',
          finalNumericValue: 19,
        }
      ),
    },

    // PHẦN B: 3 CÂU VẬN DỤNG THỰC TẾ
    {
      id: 'g1s5-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [4],
      prompt: 'Bé Mai có 13 bông hoa xếp trên 2 Khung Mười. Hỏi bé Mai cần hái thêm bao nhiêu bông hoa nữa để đủ 20 bông hoa?',
      options: ['6 bông hoa', '7 bông hoa', '8 bông hoa', '5 bông hoa'],
      correctAnswer: '7 bông hoa',
      explanation: '3 và 7 là bạn thân của 10 nên 13 + 7 = 20. Cần thêm 7 bông hoa.',
      visualModel: barModel(
        'Hoàn thiện đủ 20 bông hoa',
        {
          itemName: 'bông hoa',
          unitLabel: 'bông hoa',
          actionPrompt: 'Từ 13 bông hoa, tìm số bông cần thêm để đủ 20.',
          interactiveRule: 'Cần thêm = 20 − 13',
          groups: [
            g('s5-ex-b1-a', 'Đang có', '🌹', 13, 1, '#0284C7'),
            g('s5-ex-b1-b', 'Hái thêm', '🌼', 7, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'bông hoa',
          bars: [
            makeBarSpec({ id: 'a', label: 'Đang có', units: 13, unitValue: 1, displayValue: '13 bông', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Hái thêm', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 20, displayLabel: 'Đủ 20 bông' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Hái thêm} = 20 \\;?\\; 13', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['20 - 13 = 7\\text{ bông hoa}'],
          finalAnswerLatex: '7\\text{ bông hoa}',
          finalNumericValue: 7,
        }
      ),
    },
    {
      id: 'g1s5-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [12],
      prompt: 'Bé Hùng có 19 viên bi. Bé Dũng có ít hơn bé Hùng 5 viên bi. Hỏi bé Dũng có bao nhiêu viên bi?',
      options: ['13 viên bi', '14 viên bi', '15 viên bi', '16 viên bi'],
      correctAnswer: '14 viên bi',
      explanation: 'Bé Dũng có ít hơn 5 viên nên số bi của Dũng là: 19 − 5 = 14 viên bi.',
      visualModel: barModel(
        'Tìm số bi của bé Dũng',
        {
          itemName: 'viên bi',
          unitLabel: 'viên bi',
          actionPrompt: 'Lấy số bi của Hùng (19) bớt đi 5 viên.',
          interactiveRule: 'Số bi của Dũng = 19 − 5',
          groups: [
            g('s5-ex-b2-a', 'Bé Hùng', '🔮', 19, 1, '#0284C7'),
            g('s5-ex-b2-b', 'Bé Dũng', '🔵', 14, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'viên bi',
          bars: [
            makeBarSpec({ id: 'l', label: 'Bé Hùng', units: 19, unitValue: 1, displayValue: '19 viên', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Bé Dũng', units: 14, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 5, displayLabel: 'Ít hơn 5 viên' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Bé Dũng} = 19 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['19 - 5 = 14\\text{ viên bi}'],
          finalAnswerLatex: '14\\text{ viên bi}',
          finalNumericValue: 14,
        }
      ),
    },
    {
      id: 'g1s5-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [18],
      prompt: 'Chú ếch nhảy cách 2 trên các lá sen: 10, 12, 14, ?, 18, 20. Hỏi lá sen bị thiếu mang số mấy?',
      options: ['15', '16', '17', '13'],
      correctAnswer: '16',
      explanation: 'Mỗi bước nhảy tăng thêm 2: 14 + 2 = 16.',
      visualModel: seqModel(
        'Đếm cách 2 đến 20',
        {
          itemName: 'lá sen',
          unitLabel: 'lá sen',
          actionPrompt: 'Nhảy cách 2 từ 10 đến 20 để tìm lá sen còn thiếu.',
          interactiveRule: 'Đếm cách 2 (+2 mỗi bước)',
          groups: [
            g('s5-ex-b3-a', 'Xuất phát', '🐸', 10, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '10' }),
            g('s5-ex-b3-b', 'Lá sen thiếu', '🎯', 16, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [10, 12, 14, 16, 18, 20],
          missingIndex: 3,
          stepLabels: ['+2', '+2', '+2', '+2', '+2'],
          ruleHint: 'Mỗi bước tăng 2 đơn vị',
          expectedValue: 16,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Từ } 14 \\text{ nhảy cách 2 tới } ?'],
          fullLatexSteps: ['14 + 2 = 16'],
          finalAnswerLatex: '16',
          finalNumericValue: 16,
        }
      ),
    },

    // PHẦN C: 2 CÂU TRÌNH BÀY
    {
      id: 'g1s5-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [6, 7, 8],
      prompt: 'Bé Lan nói: "Số 20 gồm 1 chục và 2 đơn vị". Bé Lan nói ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì số 20 gồm 2 chục và 0 đơn vị',
        'Đúng, vì số 20 có chữ số 2',
        'Sai, vì số 20 gồm 1 chục và 9 đơn vị',
        'Đúng, vì 1 chục thêm 2 đơn vị bằng 20',
      ],
      correctAnswer: 'Sai, vì số 20 gồm 2 chục và 0 đơn vị',
      explanation: 'Số 20 bằng 10 + 10 nên gồm 2 chục và 0 đơn vị (còn 1 chục và 2 đơn vị là số 12).',
      reasoningPrompt: 'Hãy giải thích vì sao bé Lan nói sai và số 20 gồm mấy chục, mấy đơn vị?',
      reasoningPlaceholder: 'Ví dụ: Bé Lan nói sai vì số 20 gồm ... chục và ... đơn vị.',
      reasoningKeywords: ['sai', '2', 'chục', '0'],
      reasoningSampleAnswer: 'Bé Lan nói sai vì số 20 gồm 2 chục và 0 đơn vị, không phải 1 chục và 2 đơn vị.',
      visualModel: pvModel(
        'Kiểm tra cấu tạo số 20',
        {
          itemName: 'chục',
          unitLabel: 'chục',
          actionPrompt: 'Quan sát 2 bó 10 tạo thành số 20.',
          interactiveRule: '20 = 2 chục và 0 đơn vị',
          groups: [g('s5-ex-c1-a', '2 chục', '📦', 2, 10, '#0284C7', { displayMode: 'groups' })],
        },
        {
          kind: 'place_value_chart',
          mode: 'decompose',
          primaryNumber: 20,
          highlightPlace: 'tens',
          expectedResult: 2,
          hideResultBeforeSolve: true,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['20 = ? \\text{ chục và 0 đơn vị}'],
          fullLatexSteps: ['20 = 2\\text{ chục} + 0\\text{ đơn vị}'],
          finalAnswerLatex: '2\\text{ chục}',
          finalNumericValue: 2,
        }
      ),
    },
    {
      id: 'g1s5-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [16, 17, 18],
      prompt: 'Bé Minh đếm lùi từ 20 như sau: "20, 19, 17, 16". Bé Minh đếm ĐÚNG hay SAI? Bé đã bỏ quên số nào?',
      options: [
        'Sai, vì bé Minh bỏ quên số 18 ở giữa 19 và 17',
        'Đúng, vì 19 lùi 1 bước là 17',
        'Sai, vì bé Minh bỏ quên số 15',
        'Đúng, vì các số đều giảm dần',
      ],
      correctAnswer: 'Sai, vì bé Minh bỏ quên số 18 ở giữa 19 và 17',
      explanation: 'Khi đếm lùi liên tiếp từng 1 đơn vị từ 20: 20, 19, 18, 17, 16. Bé Minh đã bỏ quên số 18.',
      reasoningPrompt: 'Hãy giải thích vì sao bé Minh đếm chưa đúng và viết lại dãy đếm lùi có đủ số bị quên.',
      reasoningPlaceholder: 'Ví dụ: Bé Minh đếm sai vì bỏ quên số ... ở giữa 19 và 17.',
      reasoningKeywords: ['sai', '18', '19', '17'],
      reasoningSampleAnswer: 'Bé Minh đếm sai vì bé đã bỏ quên số 18 ở giữa 19 và 17.',
      visualModel: seqModel(
        'Kiểm tra dãy đếm lùi từ 20',
        {
          itemName: 'bước',
          unitLabel: 'bước',
          actionPrompt: 'Đếm lùi từng 1 bước từ 20 xuống 16 để tìm số bị quên.',
          interactiveRule: '20 → 19 → 18 → 17 → 16',
          groups: [
            g('s5-ex-c2-a', 'Xuất phát', '🐰', 20, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '20' }),
            g('s5-ex-c2-b', 'Số bị quên', '🎯', 18, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [20, 19, 18, 17, 16],
          missingIndex: 2,
          stepLabels: ['-1', '-1', '-1', '-1'],
          ruleHint: 'Đếm lùi từng 1 đơn vị từ 20',
          expectedValue: 18,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số bị quên giữa 19 và 17} = ?'],
          fullLatexSteps: ['19 - 1 = 18'],
          finalAnswerLatex: '18',
          finalNumericValue: 18,
        }
      ),
    },
  ],
};
