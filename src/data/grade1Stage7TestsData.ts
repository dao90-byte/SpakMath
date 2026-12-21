import type {
  BarModelPictorialSpec,
  CPAConcreteGroup,
  MeasurementPictorialSpec,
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
// BỘ ĐỀ KIỂM TRA CHẶNG 7 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: ĐO LƯỜNG ĐỘ DÀI, KHỐI LƯỢNG & XEM ĐỒNG HỒ
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15 · 15 phút):
//     3 câu Tính toán (60đ) + 1 câu Trình bày (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 7 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Vận dụng thực tế + 2 Trình bày),
//     phủ đủ cả 4 trụ cột năng lực Chặng 7.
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

export const GRADE1_STAGE7_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1–4)
  {
    id: 'g1-s7-review-test-1',
    monthNumber: 7,
    monthLabel: 'Chặng 7',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — So Sánh & Đo Độ Dài (cm)',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s7-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [1, 2],
        prompt: 'Bút chì đặt từ vạch 0 đến vạch 12 trên thước kẻ cm. Hỏi chiếc bút chì dài bao nhiêu cm?',
        options: ['10 cm', '11 cm', '12 cm', '13 cm'],
        correctAnswer: '12 cm',
        explanation: 'Đặt từ vạch 0 đến vạch 12 trên thước cm nên bút chì dài 12 cm.',
        visualModel: chartModel(
          'Đọc thước cm: Bút chì 12 cm',
          {
            itemName: 'cm',
            unitLabel: 'cm',
            actionPrompt: 'Đọc số tại vạch kết thúc khi đặt vật từ vạch 0.',
            interactiveRule: 'Từ 0 đến 12 là 12 cm',
            groups: [
              g('s7-rt1-q1-a', 'Bút chì', '✏️', 12, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [12, 4],
            expectedNumericResult: 12,
            resultUnit: 'cm',
            chartItems: [
              { label: 'Bút chì', value: 12, unit: 'cm', color: '#0284C7', masked: true },
              { label: 'Cục tẩy', value: 4, unit: 'cm', color: '#94A3B8' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Chiều dài bút chì} = ?'],
            fullLatexSteps: ['\\text{Bút chì dài } 12\\text{ cm}'],
            finalAnswerLatex: '12\\text{ cm}',
            finalNumericValue: 12,
          }
        ),
      },
      {
        id: 'g1s7-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [3],
        prompt: 'Bé nối sợi dây đỏ dài 7 cm với sợi dây xanh dài 8 cm. Hỏi sợi dây mới dài bao nhiêu cm?',
        options: ['14 cm', '15 cm', '16 cm', '13 cm'],
        correctAnswer: '15 cm',
        explanation: '7 cm + 8 cm = 15 cm.',
        visualModel: barModel(
          'Nối hai sợi dây: 7 cm + 8 cm',
          {
            itemName: 'cm',
            unitLabel: 'cm',
            actionPrompt: 'Gộp chiều dài dây đỏ (7 cm) và dây xanh (8 cm).',
            interactiveRule: 'Tổng chiều dài = 7 + 8',
            groups: [
              g('s7-rt1-q2-a', 'Dây đỏ', '🧶', 7, 1, '#EF4444'),
              g('s7-rt1-q2-b', 'Dây xanh', '🧵', 8, 1, '#0284C7'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'cm',
            bars: [
              makeBarSpec({ id: 'a', label: 'Dây đỏ', units: 7, unitValue: 1, displayValue: '7 cm', color: '#EF4444' }),
              makeBarSpec({ id: 'b', label: 'Dây xanh', units: 8, unitValue: 1, displayValue: '8 cm', color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 15, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng độ dài} = 7 \\;?\\; 8', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['7 + 8 = 15\\text{ cm}'],
            finalAnswerLatex: '15\\text{ cm}',
            finalNumericValue: 15,
          }
        ),
      },
      {
        id: 'g1s7-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [4],
        prompt: 'Băng giấy dài 16 cm. Bé cắt đi 7 cm để làm ngôi sao. Hỏi băng giấy còn lại dài bao nhiêu cm?',
        options: ['8 cm', '9 cm', '10 cm', '11 cm'],
        correctAnswer: '9 cm',
        explanation: '16 cm − 7 cm = 9 cm.',
        visualModel: barModel(
          'Cắt băng giấy: 16 cm − 7 cm',
          {
            itemName: 'cm',
            unitLabel: 'cm',
            actionPrompt: 'Từ 16 cm, cắt bớt 7 cm để tìm phần còn lại.',
            interactiveRule: 'Còn lại = 16 − 7',
            groups: [
              g('s7-rt1-q3-a', 'Đã cắt', '✂️', 7, 1, '#F59E0B'),
              g('s7-rt1-q3-b', 'Còn lại', '🎀', 9, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'cm',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã cắt', units: 7, unitValue: 1, displayValue: '7 cm', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 9, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 16, displayLabel: 'Ban đầu = 16 cm' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 16 \\;?\\; 7', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['16 - 7 = 9\\text{ cm}'],
            finalAnswerLatex: '9\\text{ cm}',
            finalNumericValue: 9,
          }
        ),
      },
      {
        id: 'g1s7-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'measurement',
        relatedDayNumbers: [2, 4],
        prompt: 'Bé đặt cục tẩy từ vạch 2 đến vạch 7 trên thước cm rồi nói: "Cục tẩy dài 7 cm". Bé nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì đặt từ vạch 2 đến vạch 7 nên cục tẩy dài 7 − 2 = 5 cm',
          'Đúng, vì đầu cục tẩy chạm đúng vạch số 7',
          'Sai, vì cục tẩy phải dài 9 cm',
          'Đúng, vì vạch cuối luôn là độ dài của vật',
        ],
        correctAnswer: 'Sai, vì đặt từ vạch 2 đến vạch 7 nên cục tẩy dài 7 − 2 = 5 cm',
        explanation: 'Vì đầu cục tẩy đặt ở vạch 2 (không phải vạch 0), nên độ dài thực là 7 − 2 = 5 cm.',
        reasoningPrompt: 'Hãy giải thích vì sao bé nói sai và cục tẩy dài đúng bao nhiêu cm?',
        reasoningPlaceholder: 'Ví dụ: Bé nói sai vì đặt từ vạch 2 đến vạch 7 nên dài 7 - 2 = ... cm.',
        reasoningKeywords: ['sai', '5', '7', '2'],
        reasoningSampleAnswer: 'Bé nói sai vì cục tẩy đặt từ vạch 2 đến vạch 7 nên dài 7 - 2 = 5 cm.',
        visualModel: barModel(
          'Kiểm tra độ dài từ vạch 2 đến vạch 7',
          {
            itemName: 'cm',
            unitLabel: 'cm',
            actionPrompt: 'Lấy vạch cuối (7) trừ vạch đầu (2).',
            interactiveRule: 'Độ dài = 7 − 2 = 5 cm',
            groups: [
              g('s7-rt1-q4-a', 'Vạch cuối', '📏', 7, 1, '#0284C7'),
              g('s7-rt1-q4-b', 'Vạch đầu', '🧽', 2, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'comparison',
            unitReferenceValue: 1,
            unitName: 'cm',
            bars: [
              makeBarSpec({ id: 'l', label: 'Vạch cuối', units: 7, unitValue: 1, displayValue: '7 cm', color: '#0284C7' }),
              makeBarSpec({ id: 's', label: 'Vạch đầu', units: 2, unitValue: 1, displayValue: '2 cm', color: '#10B981' }),
            ],
            differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 5, displayLabel: 'Độ dài: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Độ dài} = 7 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['7 - 2 = 5\\text{ cm}'],
            finalAnswerLatex: '5\\text{ cm}',
            finalNumericValue: 5,
          }
        ),
      },
    ],
  },

  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1–9)
  {
    id: 'g1-s7-review-test-2',
    monthNumber: 7,
    monthLabel: 'Chặng 7',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Cân Thăng Bằng & Ki-lô-gam (kg)',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s7-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [6, 7],
        prompt: 'Quả dưa hấu thăng bằng với 1 quả cân 5 kg và 1 quả cân 3 kg. Hỏi quả dưa hấu nặng bao nhiêu kg?',
        options: ['7 kg', '8 kg', '9 kg', '2 kg'],
        correctAnswer: '8 kg',
        explanation: '5 kg + 3 kg = 8 kg.',
        visualModel: barModel(
          'Cân quả dưa hấu: 5 kg + 3 kg',
          {
            itemName: 'kg',
            unitLabel: 'kg',
            actionPrompt: 'Gộp hai quả cân 5 kg và 3 kg.',
            interactiveRule: 'Quả dưa hấu = 5 + 3',
            groups: [
              g('s7-rt2-q1-a', 'Quả cân 5 kg', '⚖️', 5, 1, '#0284C7'),
              g('s7-rt2-q1-b', 'Quả cân 3 kg', '⚖️', 3, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'kg',
            bars: [
              makeBarSpec({ id: 'a', label: 'Quả cân 5 kg', units: 5, unitValue: 1, displayValue: '5 kg', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Quả cân 3 kg', units: 3, unitValue: 1, displayValue: '3 kg', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 8, displayLabel: 'Dưa hấu = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Dưa hấu} = 5 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['5 + 3 = 8\\text{ kg}'],
            finalAnswerLatex: '8\\text{ kg}',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g1s7-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [8],
        prompt: 'Bao gạo nặng 15 kg, bao khoai nặng 9 kg. Hỏi bao gạo nặng hơn bao khoai bao nhiêu kg?',
        options: ['5 kg', '6 kg', '7 kg', '8 kg'],
        correctAnswer: '6 kg',
        explanation: '15 kg − 9 kg = 6 kg.',
        visualModel: barModel(
          'So sánh bao gạo và bao khoai',
          {
            itemName: 'kg',
            unitLabel: 'kg',
            actionPrompt: 'So sánh thanh bao gạo (15 kg) và bao khoai (9 kg).',
            interactiveRule: 'Nặng hơn = 15 − 9',
            groups: [
              g('s7-rt2-q2-a', 'Bao gạo', '🌾', 15, 1, '#0284C7'),
              g('s7-rt2-q2-b', 'Bao khoai', '🥔', 9, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'comparison',
            unitReferenceValue: 1,
            unitName: 'kg',
            bars: [
              makeBarSpec({ id: 'l', label: 'Bao gạo', units: 15, unitValue: 1, displayValue: '15 kg', color: '#0284C7' }),
              makeBarSpec({ id: 's', label: 'Bao khoai', units: 9, unitValue: 1, displayValue: '9 kg', color: '#10B981' }),
            ],
            differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 6, displayLabel: 'Nặng hơn: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Nặng hơn} = 15 \\;?\\; 9', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['15 - 9 = 6\\text{ kg}'],
            finalAnswerLatex: '6\\text{ kg}',
            finalNumericValue: 6,
          }
        ),
      },
      {
        id: 'g1s7-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [9],
        prompt: 'Đĩa cân trái có túi cam 12 kg. Đĩa phải mới có quả cân 7 kg. Cần đặt thêm mấy kg vào đĩa phải để cân thăng bằng?',
        options: ['4 kg', '5 kg', '6 kg', '7 kg'],
        correctAnswer: '5 kg',
        explanation: '12 kg − 7 kg = 5 kg. Cần đặt thêm 5 kg.',
        visualModel: barModel(
          'Thêm quả cân để thăng bằng 12 kg',
          {
            itemName: 'kg',
            unitLabel: 'kg',
            actionPrompt: 'Từ 12 kg, tách phần đã có (7 kg) để tìm phần cần thêm.',
            interactiveRule: 'Cần thêm = 12 − 7',
            groups: [
              g('s7-rt2-q3-a', 'Đã có', '⚖️', 7, 1, '#0284C7'),
              g('s7-rt2-q3-b', 'Cần thêm', '➕', 5, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'kg',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã có', units: 7, unitValue: 1, displayValue: '7 kg', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Cần thêm', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 12, displayLabel: 'Túi cam = 12 kg' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Cần thêm} = 12 \\;?\\; 7', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['12 - 7 = 5\\text{ kg}'],
            finalAnswerLatex: '5\\text{ kg}',
            finalNumericValue: 5,
          }
        ),
      },
      {
        id: 'g1s7-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'remainder',
        relatedDayNumbers: [6, 8],
        prompt: 'Trên cân thăng bằng, 1 quả xoài nặng bằng 6 khối gỗ, 1 quả táo nặng bằng 4 khối gỗ. Bé Bin nói: "Quả táo nặng hơn quả xoài". Bé Bin nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 6 khối gỗ lớn hơn 4 khối gỗ nên quả xoài nặng hơn quả táo 2 khối gỗ',
          'Đúng, vì quả táo luôn nặng hơn quả xoài',
          'Sai, vì hai quả nặng bằng nhau',
          'Đúng, vì 4 lớn hơn 6',
        ],
        correctAnswer: 'Sai, vì 6 khối gỗ lớn hơn 4 khối gỗ nên quả xoài nặng hơn quả táo 2 khối gỗ',
        explanation: 'Quả xoài nặng 6 khối gỗ, quả táo nặng 4 khối gỗ. Vì 6 > 4 nên quả xoài nặng hơn quả táo 6 − 4 = 2 khối gỗ.',
        reasoningPrompt: 'Hãy giải thích vì sao bé Bin nói sai và quả nào nặng hơn mấy khối gỗ?',
        reasoningPlaceholder: 'Ví dụ: Bé Bin nói sai vì quả xoài nặng 6 khối gỗ, quả táo 4 khối gỗ nên xoài nặng hơn 2 khối gỗ.',
        reasoningKeywords: ['sai', 'xoài', '6', '4'],
        reasoningSampleAnswer: 'Bé Bin nói sai vì quả xoài nặng 6 khối gỗ còn quả táo nặng 4 khối gỗ nên quả xoài nặng hơn 2 khối gỗ.',
        visualModel: barModel(
          'So sánh quả xoài (6) và quả táo (4)',
          {
            itemName: 'khối gỗ',
            unitLabel: 'khối gỗ',
            actionPrompt: 'So sánh 6 khối gỗ của xoài với 4 khối gỗ của táo.',
            interactiveRule: '6 − 4 = 2 khối gỗ',
            groups: [
              g('s7-rt2-q4-a', 'Quả xoài', '🥭', 6, 1, '#F59E0B'),
              g('s7-rt2-q4-b', 'Quả táo', '🍎', 4, 1, '#EF4444'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'comparison',
            unitReferenceValue: 1,
            unitName: 'khối gỗ',
            bars: [
              makeBarSpec({ id: 'l', label: 'Quả xoài', units: 6, unitValue: 1, displayValue: '6 khối', color: '#F59E0B' }),
              makeBarSpec({ id: 's', label: 'Quả táo', units: 4, unitValue: 1, displayValue: '4 khối', color: '#EF4444' }),
            ],
            differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 2, displayLabel: 'Nặng hơn: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Xoài nặng hơn} = 6 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['6 - 4 = 2\\text{ khối gỗ}'],
            finalAnswerLatex: '2\\text{ khối gỗ}',
            finalNumericValue: 2,
          }
        ),
      },
    ],
  },

  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1–14)
  {
    id: 'g1-s7-review-test-3',
    monthNumber: 7,
    monthLabel: 'Chặng 7',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — Xem Đồng Hồ & Tính Khoảng Thời Gian',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s7-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [11, 12],
        prompt: 'Trên đồng hồ, kim dài chỉ số 6, kim ngắn nằm giữa số 7 và số 8. Hỏi đồng hồ đang chỉ mấy giờ rưỡi?',
        options: ['6 giờ rưỡi', '7 giờ rưỡi', '8 giờ rưỡi', '9 giờ rưỡi'],
        correctAnswer: '7 giờ rưỡi',
        explanation: 'Kim dài chỉ số 6 là giờ rưỡi; kim ngắn nằm giữa 7 và 8 (vừa đi qua số 7) nên là 7 giờ rưỡi.',
        visualModel: chartModel(
          'Đọc giờ rưỡi: 7 giờ rưỡi',
          {
            itemName: 'giờ rưỡi',
            unitLabel: 'giờ rưỡi',
            actionPrompt: 'Kim ngắn vừa qua số 7, kim dài chỉ số 6.',
            interactiveRule: '7 giờ rưỡi',
            groups: [
              g('s7-rt3-q1-a', 'Giờ hiện tại', '🕢', 7, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [7, 8],
            expectedNumericResult: 7,
            resultUnit: 'giờ rưỡi',
            chartItems: [
              { label: 'Giờ hiện tại', value: 7, unit: 'giờ rưỡi', color: '#0284C7', masked: true },
              { label: 'Số tiếp theo', value: 8, unit: 'giờ', color: '#94A3B8' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Đồng hồ chỉ} = ?'],
            fullLatexSteps: ['\\text{Đồng hồ chỉ } 7\\text{ giờ rưỡi}'],
            finalAnswerLatex: '7\\text{ giờ rưỡi}',
            finalNumericValue: 7,
          }
        ),
      },
      {
        id: 'g1s7-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [13],
        prompt: 'Bé bắt đầu học lúc 8 giờ sáng và học trong 2 giờ. Hỏi bé học xong lúc mấy giờ?',
        options: ['9 giờ', '10 giờ', '11 giờ', '6 giờ'],
        correctAnswer: '10 giờ',
        explanation: '8 giờ + 2 giờ = 10 giờ.',
        visualModel: seqModel(
          'Thêm 2 giờ từ 8 giờ',
          {
            itemName: 'giờ',
            unitLabel: 'giờ',
            actionPrompt: 'Từ 8 giờ đếm tiến thêm 2 giờ.',
            interactiveRule: '8 + 2 = 10 giờ',
            groups: [
              g('s7-rt3-q2-a', 'Bắt đầu', '🕗', 8, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '8' }),
              g('s7-rt3-q2-b', 'Học xong', '🕙', 10, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'sequence_pattern',
            patternKind: 'arithmetic',
            terms: [7, 8, 9, 10],
            missingIndex: 3,
            stepLabels: ['+1', '+1', '+1'],
            ruleHint: 'Từ 8 giờ cộng thêm 2 giờ',
            expectedValue: 10,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Giờ xong} = 8 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 + 2 = 10\\text{ giờ}'],
            finalAnswerLatex: '10\\text{ giờ}',
            finalNumericValue: 10,
          }
        ),
      },
      {
        id: 'g1s7-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [14],
        prompt: 'Bé đi công viên từ 3 giờ chiều đến 6 giờ chiều. Hỏi bé ở công viên mấy giờ?',
        options: ['2 giờ', '3 giờ', '4 giờ', '5 giờ'],
        correctAnswer: '3 giờ',
        explanation: '6 giờ − 3 giờ = 3 giờ.',
        visualModel: barModel(
          'Khoảng thời gian từ 3 giờ đến 6 giờ',
          {
            itemName: 'giờ',
            unitLabel: 'giờ',
            actionPrompt: 'Lấy giờ về (6) trừ giờ bắt đầu (3).',
            interactiveRule: 'Thời gian = 6 − 3',
            groups: [
              g('s7-rt3-q3-a', 'Giờ về', '🕕', 6, 1, '#0284C7'),
              g('s7-rt3-q3-b', 'Giờ đi', '🕒', 3, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'comparison',
            unitReferenceValue: 1,
            unitName: 'giờ',
            bars: [
              makeBarSpec({ id: 'l', label: 'Giờ về', units: 6, unitValue: 1, displayValue: '6 giờ', color: '#0284C7' }),
              makeBarSpec({ id: 's', label: 'Giờ đi', units: 3, unitValue: 1, displayValue: '3 giờ', color: '#10B981' }),
            ],
            differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 3, displayLabel: 'Thời gian: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Thời gian} = 6 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['6 - 3 = 3\\text{ giờ}'],
            finalAnswerLatex: '3\\text{ giờ}',
            finalNumericValue: 3,
          }
        ),
      },
      {
        id: 'g1s7-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'interval',
        relatedDayNumbers: [11, 12],
        prompt: 'Bé Na thấy kim dài chỉ số 12 và kim ngắn chỉ số 5, bé đọc là "12 giờ". Bé Na đọc ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì kim ngắn chỉ giờ ở số 5 còn kim dài chỉ số 12 là giờ đúng nên phải là 5 giờ',
          'Đúng, vì kim dài chỉ số 12 nên là 12 giờ',
          'Sai, vì đó là 5 giờ rưỡi',
          'Đúng, vì hai kim đều đang chỉ giờ',
        ],
        correctAnswer: 'Sai, vì kim ngắn chỉ giờ ở số 5 còn kim dài chỉ số 12 là giờ đúng nên phải là 5 giờ',
        explanation: 'Kim ngắn mới là kim chỉ giờ (số 5), còn kim dài chỉ số 12 báo hiệu giờ đúng. Vậy đồng hồ chỉ 5 giờ đúng.',
        reasoningPrompt: 'Hãy giải thích vì sao bé Na đọc sai và đồng hồ đang chỉ đúng mấy giờ?',
        reasoningPlaceholder: 'Ví dụ: Bé Na đọc sai vì kim ngắn chỉ giờ ở số 5, kim dài chỉ 12 nên là 5 giờ.',
        reasoningKeywords: ['sai', 'kim ngắn', '5', '12'],
        reasoningSampleAnswer: 'Bé Na đọc sai vì kim ngắn chỉ giờ ở số 5 còn kim dài chỉ số 12 nên đồng hồ chỉ 5 giờ.',
        visualModel: chartModel(
          'Kiểm tra cách đọc 5 giờ đúng',
          {
            itemName: 'giờ',
            unitLabel: 'giờ',
            actionPrompt: 'Kim ngắn chỉ số 5, kim dài chỉ số 12 -> 5 giờ.',
            interactiveRule: 'Kim ngắn chỉ giờ = 5 giờ',
            groups: [
              g('s7-rt3-q4-a', 'Kim ngắn', '🕔', 5, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [5, 12],
            expectedNumericResult: 5,
            resultUnit: 'giờ',
            chartItems: [
              { label: 'Kim ngắn (giờ)', value: 5, unit: 'giờ', color: '#0284C7', masked: true },
              { label: 'Kim dài (số 12)', value: 12, unit: 'giờ', color: '#94A3B8' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Đồng hồ chỉ} = ?'],
            fullLatexSteps: ['\\text{Đồng hồ chỉ } 5\\text{ giờ}'],
            finalAnswerLatex: '5\\text{ giờ}',
            finalNumericValue: 5,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 7 (30–40 PHÚT · 10 CÂU = 100Đ)
// ============================================================================

export const GRADE1_STAGE7_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage7-final-exam',
  monthLabel: 'Chặng 7',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 7 — Đo Lường Độ Dài, Khối Lượng & Xem Đồng Hồ',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 7 (5 Cơ bản + 3 Vận dụng + 2 Trình bày · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // PHẦN A: 5 CÂU CƠ BẢN
    {
      id: 'g1s7-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [2, 3],
      prompt: 'Bé nối đoạn dây đỏ dài 8 cm với đoạn dây vàng dài 6 cm. Hỏi sợi dây mới dài bao nhiêu cm?',
      options: ['12 cm', '13 cm', '14 cm', '15 cm'],
      correctAnswer: '14 cm',
      explanation: '8 cm + 6 cm = 14 cm.',
      visualModel: barModel(
        'Nối dây đỏ và dây vàng: 8 cm + 6 cm',
        {
          itemName: 'cm',
          unitLabel: 'cm',
          actionPrompt: 'Gộp 8 cm và 6 cm.',
          interactiveRule: 'Tổng = 8 + 6',
          groups: [
            g('s7-ex-a1-a', 'Dây đỏ', '🧶', 8, 1, '#EF4444'),
            g('s7-ex-a1-b', 'Dây vàng', '🎗️', 6, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'cm',
          bars: [
            makeBarSpec({ id: 'a', label: 'Dây đỏ', units: 8, unitValue: 1, displayValue: '8 cm', color: '#EF4444' }),
            makeBarSpec({ id: 'b', label: 'Dây vàng', units: 6, unitValue: 1, displayValue: '6 cm', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 14, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng chiều dài} = 8 \\;?\\; 6', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['8 + 6 = 14\\text{ cm}'],
          finalAnswerLatex: '14\\text{ cm}',
          finalNumericValue: 14,
        }
      ),
    },
    {
      id: 'g1s7-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [4],
      prompt: 'Băng giấy dài 17 cm. Bé cắt bớt đi 8 cm. Hỏi băng giấy còn lại dài bao nhiêu cm?',
      options: ['8 cm', '9 cm', '10 cm', '11 cm'],
      correctAnswer: '9 cm',
      explanation: '17 cm − 8 cm = 9 cm.',
      visualModel: barModel(
        'Cắt băng giấy: 17 cm − 8 cm',
        {
          itemName: 'cm',
          unitLabel: 'cm',
          actionPrompt: 'Từ 17 cm, cắt bớt 8 cm.',
          interactiveRule: 'Còn lại = 17 − 8',
          groups: [
            g('s7-ex-a2-a', 'Đã cắt', '✂️', 8, 1, '#F59E0B'),
            g('s7-ex-a2-b', 'Còn lại', '🎀', 9, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'cm',
          bars: [
            makeBarSpec({ id: 'a', label: 'Đã cắt', units: 8, unitValue: 1, displayValue: '8 cm', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Còn lại', units: 9, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 17, displayLabel: 'Ban đầu = 17 cm' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 17 \\;?\\; 8', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['17 - 8 = 9\\text{ cm}'],
          finalAnswerLatex: '9\\text{ cm}',
          finalNumericValue: 9,
        }
      ),
    },
    {
      id: 'g1s7-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [7],
      prompt: 'Mẹ mua 6 kg cam và 7 kg táo. Hỏi mẹ mua tất cả bao nhiêu kg trái cây?',
      options: ['12 kg', '13 kg', '14 kg', '11 kg'],
      correctAnswer: '13 kg',
      explanation: '6 kg + 7 kg = 13 kg.',
      visualModel: barModel(
        'Tổng khối lượng cam và táo: 6 kg + 7 kg',
        {
          itemName: 'kg',
          unitLabel: 'kg',
          actionPrompt: 'Gộp 6 kg cam và 7 kg táo.',
          interactiveRule: 'Tổng = 6 + 7',
          groups: [
            g('s7-ex-a3-a', 'Cam', '🍊', 6, 1, '#F59E0B'),
            g('s7-ex-a3-b', 'Táo', '🍎', 7, 1, '#EF4444'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'kg',
          bars: [
            makeBarSpec({ id: 'a', label: 'Cam', units: 6, unitValue: 1, displayValue: '6 kg', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Táo', units: 7, unitValue: 1, displayValue: '7 kg', color: '#EF4444' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 13, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng khối lượng} = 6 \\;?\\; 7', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['6 + 7 = 13\\text{ kg}'],
          finalAnswerLatex: '13\\text{ kg}',
          finalNumericValue: 13,
        }
      ),
    },
    {
      id: 'g1s7-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [12],
      prompt: 'Trên đồng hồ, kim dài chỉ số 6, kim ngắn nằm giữa số 4 và số 5. Hỏi đồng hồ đang chỉ mấy giờ rưỡi?',
      options: ['3 giờ rưỡi', '4 giờ rưỡi', '5 giờ rưỡi', '6 giờ rưỡi'],
      correctAnswer: '4 giờ rưỡi',
      explanation: 'Kim ngắn vừa đi qua số 4, kim dài chỉ số 6 nên là 4 giờ rưỡi.',
      visualModel: chartModel(
        'Xem đồng hồ giờ rưỡi: 4 giờ rưỡi',
        {
          itemName: 'giờ rưỡi',
          unitLabel: 'giờ rưỡi',
          actionPrompt: 'Kim ngắn giữa 4 và 5, kim dài chỉ 6.',
          interactiveRule: '4 giờ rưỡi',
          groups: [
            g('s7-ex-a4-a', 'Giờ hiện tại', '🕟', 4, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_target_value',
          operands: [4, 5],
          expectedNumericResult: 4,
          resultUnit: 'giờ rưỡi',
          chartItems: [
            { label: 'Giờ hiện tại', value: 4, unit: 'giờ rưỡi', color: '#0284C7', masked: true },
            { label: 'Số tiếp theo', value: 5, unit: 'giờ', color: '#94A3B8' },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Đồng hồ chỉ} = ?'],
          fullLatexSteps: ['\\text{Đồng hồ chỉ } 4\\text{ giờ rưỡi}'],
          finalAnswerLatex: '4\\text{ giờ rưỡi}',
          finalNumericValue: 4,
        }
      ),
    },
    {
      id: 'g1s7-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [16],
      prompt: 'Một tuần lễ có 7 ngày. Hỏi 2 tuần lễ có tất cả bao nhiêu ngày?',
      options: ['12 ngày', '13 ngày', '14 ngày', '15 ngày'],
      correctAnswer: '14 ngày',
      explanation: '2 tuần lễ có: 7 + 7 = 14 ngày.',
      visualModel: barModel(
        'Số ngày trong 2 tuần lễ',
        {
          itemName: 'ngày',
          unitLabel: 'ngày',
          actionPrompt: 'Gộp 7 ngày của tuần 1 và 7 ngày của tuần 2.',
          interactiveRule: '2 tuần = 7 + 7 = 14 ngày',
          groups: [
            g('s7-ex-a5-a', 'Tuần 1', '📅', 7, 1, '#0284C7'),
            g('s7-ex-a5-b', 'Tuần 2', '📅', 7, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'ngày',
          bars: [
            makeBarSpec({ id: 'a', label: 'Tuần 1', units: 7, unitValue: 1, displayValue: '7 ngày', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Tuần 2', units: 7, unitValue: 1, displayValue: '7 ngày', color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 14, displayLabel: '2 tuần = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{2 tuần có} = 7 \\;?\\; 7', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['7 + 7 = 14\\text{ ngày}'],
          finalAnswerLatex: '14\\text{ ngày}',
          finalNumericValue: 14,
        }
      ),
    },

    // PHẦN B: 3 CÂU VẬN DỤNG THỰC TẾ
    {
      id: 'g1s7-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [8, 9],
      prompt: 'Bao gạo nặng 16 kg. Bao đậu nhẹ hơn bao gạo 7 kg. Hỏi bao đậu nặng bao nhiêu kg?',
      options: ['8 kg', '9 kg', '10 kg', '11 kg'],
      correctAnswer: '9 kg',
      explanation: 'Bao đậu nhẹ hơn bao gạo 7 kg nên bao đậu nặng: 16 − 7 = 9 kg.',
      visualModel: barModel(
        'Tìm khối lượng bao đậu',
        {
          itemName: 'kg',
          unitLabel: 'kg',
          actionPrompt: 'Lấy khối lượng bao gạo (16 kg) trừ đi 7 kg.',
          interactiveRule: 'Bao đậu = 16 − 7',
          groups: [
            g('s7-ex-b1-a', 'Bao gạo', '🌾', 16, 1, '#0284C7'),
            g('s7-ex-b1-b', 'Bao đậu', '🫘', 9, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'kg',
          bars: [
            makeBarSpec({ id: 'l', label: 'Bao gạo', units: 16, unitValue: 1, displayValue: '16 kg', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Bao đậu', units: 9, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 7, displayLabel: 'Nhẹ hơn 7 kg' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Bao đậu} = 16 \\;?\\; 7', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['16 - 7 = 9\\text{ kg}'],
          finalAnswerLatex: '9\\text{ kg}',
          finalNumericValue: 9,
        }
      ),
    },
    {
      id: 'g1s7-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [13, 14],
      prompt: 'Bé bắt đầu học buổi sáng từ 8 giờ đến 11 giờ. Hỏi buổi sáng bé học mấy giờ?',
      options: ['2 giờ', '3 giờ', '4 giờ', '5 giờ'],
      correctAnswer: '3 giờ',
      explanation: '11 giờ − 8 giờ = 3 giờ.',
      visualModel: barModel(
        'Thời gian học buổi sáng: 8 giờ đến 11 giờ',
        {
          itemName: 'giờ',
          unitLabel: 'giờ',
          actionPrompt: 'Lấy giờ kết thúc (11) trừ giờ bắt đầu (8).',
          interactiveRule: 'Thời gian = 11 − 8',
          groups: [
            g('s7-ex-b2-a', 'Giờ xong', '🕚', 11, 1, '#0284C7'),
            g('s7-ex-b2-b', 'Giờ bắt đầu', '🕗', 8, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'giờ',
          bars: [
            makeBarSpec({ id: 'l', label: 'Giờ xong', units: 11, unitValue: 1, displayValue: '11 giờ', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Giờ bắt đầu', units: 8, unitValue: 1, displayValue: '8 giờ', color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 3, displayLabel: 'Thời gian: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Thời gian} = 11 \\;?\\; 8', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['11 - 8 = 3\\text{ giờ}'],
          finalAnswerLatex: '3\\text{ giờ}',
          finalNumericValue: 3,
        }
      ),
    },
    {
      id: 'g1s7-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [18, 19],
      prompt: 'Sợi dây dài 18 cm. Lần đầu bé cắt 5 cm, lần sau bé cắt tiếp 4 cm. Hỏi sợi dây còn lại dài bao nhiêu cm?',
      options: ['8 cm', '9 cm', '10 cm', '11 cm'],
      correctAnswer: '9 cm',
      explanation: '18 − 5 = 13 cm, rồi 13 − 4 = 9 cm.',
      visualModel: barModel(
        'Cắt dây 2 lần: 18 cm − 5 cm − 4 cm',
        {
          itemName: 'cm',
          unitLabel: 'cm',
          actionPrompt: 'Từ 18 cm, lần lượt cắt 5 cm và 4 cm.',
          interactiveRule: 'Còn lại = 18 − 5 − 4',
          groups: [
            g('s7-ex-b3-a', 'Cắt lần 1', '✂️', 5, 1, '#F59E0B'),
            g('s7-ex-b3-b', 'Cắt lần 2', '✂️', 4, 1, '#EC4899'),
            g('s7-ex-b3-c', 'Còn lại', '🧶', 9, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'cm',
          bars: [
            makeBarSpec({ id: 'p1', label: 'Cắt lần 1', units: 5, unitValue: 1, displayValue: '5 cm', color: '#F59E0B' }),
            makeBarSpec({ id: 'p2', label: 'Cắt lần 2', units: 4, unitValue: 1, displayValue: '4 cm', color: '#EC4899' }),
            makeBarSpec({ id: 'p3', label: 'Còn lại', units: 9, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['p1', 'p2', 'p3'], numericValue: 18, displayLabel: 'Ban đầu = 18 cm' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 18 \\;?\\; 5 \\;?\\; 4', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['18 - 5 = 13', '13 - 4 = 9\\text{ cm}'],
          finalAnswerLatex: '9\\text{ cm}',
          finalNumericValue: 9,
        }
      ),
    },

    // PHẦN C: 2 CÂU TRÌNH BÀY
    {
      id: 'g1s7-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [2, 4],
      prompt: 'Bé Nam đặt chiếc bút màu từ vạch 2 đến vạch 9 trên thước cm rồi nói: "Bút màu dài 9 cm". Bé Nam nói ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì bút màu đặt từ vạch 2 đến vạch 9 nên dài 9 − 2 = 7 cm',
        'Đúng, vì đầu bút chạm đúng vạch số 9',
        'Sai, vì bút màu dài 11 cm',
        'Đúng, vì thước đo luôn đọc theo số ở đầu bút',
      ],
      correctAnswer: 'Sai, vì bút màu đặt từ vạch 2 đến vạch 9 nên dài 9 − 2 = 7 cm',
      explanation: 'Vì đầu bút đặt ở vạch 2 (không phải vạch 0) nên độ dài bút là 9 − 2 = 7 cm.',
      reasoningPrompt: 'Hãy giải thích vì sao bé Nam nói sai và chiếc bút màu dài đúng bao nhiêu cm?',
      reasoningPlaceholder: 'Ví dụ: Bé Nam nói sai vì đặt từ vạch 2 đến vạch 9 nên bút dài 9 - 2 = ... cm.',
      reasoningKeywords: ['sai', '7', '9', '2'],
      reasoningSampleAnswer: 'Bé Nam nói sai vì bút đặt từ vạch 2 đến vạch 9 nên dài 9 - 2 = 7 cm.',
      visualModel: barModel(
        'Kiểm tra độ dài từ vạch 2 đến vạch 9',
        {
          itemName: 'cm',
          unitLabel: 'cm',
          actionPrompt: 'Lấy vạch cuối (9) trừ vạch đầu (2).',
          interactiveRule: '9 − 2 = 7 cm',
          groups: [
            g('s7-ex-c1-a', 'Vạch cuối', '📏', 9, 1, '#0284C7'),
            g('s7-ex-c1-b', 'Vạch đầu', '🖍️', 2, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'cm',
          bars: [
            makeBarSpec({ id: 'l', label: 'Vạch cuối', units: 9, unitValue: 1, displayValue: '9 cm', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Vạch đầu', units: 2, unitValue: 1, displayValue: '2 cm', color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 7, displayLabel: 'Độ dài: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Độ dài} = 9 \\;?\\; 2', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 - 2 = 7\\text{ cm}'],
          finalAnswerLatex: '7\\text{ cm}',
          finalNumericValue: 7,
        }
      ),
    },
    {
      id: 'g1s7-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [12, 13],
      prompt: 'Kim dài chỉ số 6, kim ngắn nằm giữa số 8 và số 9. Bạn Bo đọc là "9 giờ rưỡi". Bạn Bo đọc ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì kim ngắn mới đi qua số 8 chưa tới số 9 nên đồng hồ chỉ 8 giờ rưỡi',
        'Đúng, vì kim ngắn đang tiến gần về phía số 9',
        'Sai, vì đồng hồ đang chỉ 6 giờ rưỡi',
        'Đúng, vì giờ rưỡi luôn đọc theo số lớn hơn',
      ],
      correctAnswer: 'Sai, vì kim ngắn mới đi qua số 8 chưa tới số 9 nên đồng hồ chỉ 8 giờ rưỡi',
      explanation: 'Khi kim ngắn nằm giữa số 8 và số 9, kim mới đi qua số 8 và chưa tới số 9, nên đồng hồ chỉ 8 giờ rưỡi.',
      reasoningPrompt: 'Hãy giải thích vì sao bạn Bo đọc sai và đồng hồ đang chỉ đúng mấy giờ rưỡi?',
      reasoningPlaceholder: 'Ví dụ: Bạn Bo đọc sai vì kim ngắn mới qua số 8 chưa tới số 9 nên là 8 giờ rưỡi.',
      reasoningKeywords: ['sai', '8', '9', 'rưỡi'],
      reasoningSampleAnswer: 'Bạn Bo đọc sai vì kim ngắn mới đi qua số 8 chưa tới số 9 nên đồng hồ chỉ 8 giờ rưỡi.',
      visualModel: chartModel(
        'Kiểm tra cách đọc 8 giờ rưỡi',
        {
          itemName: 'giờ rưỡi',
          unitLabel: 'giờ rưỡi',
          actionPrompt: 'Kim ngắn giữa 8 và 9 -> vừa đi qua số 8 -> 8 giờ rưỡi.',
          interactiveRule: 'Đọc theo số nhỏ hơn: 8 giờ rưỡi',
          groups: [
            g('s7-ex-c2-a', 'Giờ đúng thực tế', '🕣', 8, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_target_value',
          operands: [8, 9],
          expectedNumericResult: 8,
          resultUnit: 'giờ rưỡi',
          chartItems: [
            { label: 'Giờ hiện tại', value: 8, unit: 'giờ rưỡi', color: '#0284C7', masked: true },
            { label: 'Số tiếp theo', value: 9, unit: 'giờ', color: '#94A3B8' },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Đồng hồ chỉ} = ?'],
          fullLatexSteps: ['\\text{Đồng hồ chỉ } 8\\text{ giờ rưỡi}'],
          finalAnswerLatex: '8\\text{ giờ rưỡi}',
          finalNumericValue: 8,
        }
      ),
    },
  ],
};
