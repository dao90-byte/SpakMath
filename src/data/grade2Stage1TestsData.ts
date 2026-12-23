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
// BỘ ĐỀ KIỂM TRA CHẶNG 1 — LỚP 2 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: ÔN TẬP & LÀM CHỦ PHÉP CỘNG – TRỪ CÓ NHỚ TRONG PHẠM VI 100
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15 · 15 phút):
//     4 câu Thực hành (25đ × 4 = 100đ).
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 1 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 5 Vận dụng thực tế),
//     phủ đủ cả 4 trụ cột năng lực Chặng 1.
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

export const GRADE2_STAGE1_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1–4)
  {
    id: 'g2-s1-review-test-1',
    monthNumber: 1,
    monthLabel: 'Chặng 1',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Số Phạm Vi 100 & Thành Phần Phép Tính',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 4 câu Thực hành (100đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g2s1-rt1-q1',
        section: 'calculation',
        points: 25,
        skillDomain: 'measurement',
        relatedDayNumbers: [1],
        prompt: 'Số gồm 7 chục và 5 đơn vị là số nào?',
        options: ['57', '70', '75', '85'],
        correctAnswer: '75',
        explanation: '7 chục là 70, thêm 5 đơn vị được 70 + 5 = 75.',
        visualModel: pvModel(
          'Cấu tạo số: 7 chục và 5 đơn vị',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Ghép 7 bó chục với 5 đơn vị lẻ.',
            interactiveRule: '7 chục + 5 đơn vị = 75',
            groups: [
              g('g2s1-rt1-q1-a', 'Hàng chục', '🟦', 7, 10, '#0284C7', { showUnitValueBeforeSolve: true }),
              g('g2s1-rt1-q1-b', 'Hàng đơn vị', '🟨', 5, 1, '#F59E0B', { showUnitValueBeforeSolve: true }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'decompose',
            primaryNumber: 75,
            highlightPlace: 'tens',
            expectedResult: 75,
            hideResultBeforeSolve: true,
            chartHint: '7 chục và 5 đơn vị ghép thành số có 2 chữ số',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số cần tìm} = 70 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['70 + 5 = 75'],
            finalAnswerLatex: '75',
            finalNumericValue: 75,
          }
        ),
      },
      {
        id: 'g2s1-rt1-q2',
        section: 'calculation',
        points: 25,
        skillDomain: 'measurement',
        relatedDayNumbers: [2],
        prompt: 'Số liền trước của số 80 là số nào?',
        options: ['78', '79', '81', '70'],
        correctAnswer: '79',
        explanation: 'Số liền trước của 80 kém 80 một đơn vị: 80 − 1 = 79.',
        visualModel: seqModel(
          'Số liền trước của 80 trên trục số',
          {
            itemName: 'số',
            unitLabel: 'đơn vị',
            actionPrompt: 'Lùi lại 1 đơn vị từ 80 trên trục số.',
            interactiveRule: 'Số liền trước = Số đã cho − 1',
            groups: [
              g('g2s1-rt1-q2-a', 'Số 80', '🔵', 1, 80, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '80' }),
              g('g2s1-rt1-q2-b', 'Bước lùi', '⬅️', 1, 1, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '1' }),
            ],
          },
          {
            kind: 'sequence_pattern',
            patternKind: 'arithmetic',
            terms: [78, 79, 80, 81],
            missingIndex: 1,
            stepLabels: ['+1', '+1', '+1'],
            ruleHint: 'Lùi 1 đơn vị từ 80',
            expectedValue: 79,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số liền trước} = 80 \\;?\\; 1', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['80 - 1 = 79'],
            finalAnswerLatex: '79',
            finalNumericValue: 79,
          }
        ),
      },
      {
        id: 'g2s1-rt1-q3',
        section: 'calculation',
        points: 25,
        skillDomain: 'measurement',
        relatedDayNumbers: [3],
        prompt: 'Tính tổng khi biết hai số hạng lần lượt là 34 và 45.',
        options: ['69', '79', '89', '78'],
        correctAnswer: '79',
        explanation: 'Tổng = 34 + 45 = 79.',
        visualModel: pvModel(
          'Tính tổng hai số hạng: 34 và 45',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Cộng thẳng cột hàng đơn vị (4 + 5) rồi hàng chục (3 + 4).',
            interactiveRule: 'Tổng = Số hạng + Số hạng',
            groups: [
              g('g2s1-rt1-q3-a', 'Số hạng 1', '🟦', 1, 34, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '34' }),
              g('g2s1-rt1-q3-b', 'Số hạng 2', '🟨', 1, 45, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '45' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 34,
            secondaryNumber: 45,
            operation: 'add',
            highlightPlace: 'ones',
            expectedResult: 79,
            hideResultBeforeSolve: true,
            chartHint: 'Cộng đơn vị trước, chục sau',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 34 \\;?\\; 45', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['34 + 45 = 79'],
            finalAnswerLatex: '79',
            finalNumericValue: 79,
          }
        ),
      },
      {
        id: 'g2s1-rt1-q4',
        section: 'calculation',
        points: 25,
        skillDomain: 'measurement',
        relatedDayNumbers: [4],
        prompt: 'Biết số bị trừ là 87 và số trừ là 32. Hỏi hiệu bằng bao nhiêu?',
        options: ['45', '55', '65', '54'],
        correctAnswer: '55',
        explanation: 'Hiệu = Số bị trừ − Số trừ = 87 − 32 = 55.',
        visualModel: barModel(
          'Tìm hiệu: 87 − 32',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Từ số bị trừ 87, tách ra số trừ 32 để tìm hiệu.',
            interactiveRule: 'Hiệu = Số bị trừ − Số trừ',
            groups: [
              g('g2s1-rt1-q4-a', 'Số trừ', '🟨', 1, 32, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '32' }),
              g('g2s1-rt1-q4-b', 'Hiệu', '🟦', 1, 55, '#0284C7', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Số trừ', units: 1, unitValue: 32, displayValue: '32', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Hiệu', units: 1, unitValue: 55, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 87, displayLabel: 'Số bị trừ = 87' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hiệu} = 87 \\;?\\; 32', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['87 - 32 = 55'],
            finalAnswerLatex: '55',
            finalNumericValue: 55,
          }
        ),
      },
    ],
  },

  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 6–9)
  {
    id: 'g2-s1-review-test-2',
    monthNumber: 1,
    monthLabel: 'Chặng 1',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 6–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Phép Cộng Có Nhớ Trong Phạm Vi 100',
    subtitle: 'Kiểm tra kiến thức Ngày 6–9 · 4 câu Thực hành (100đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g2s1-rt2-q1',
        section: 'calculation',
        points: 25,
        skillDomain: 'bar_model',
        relatedDayNumbers: [6, 7],
        prompt: 'Tính nhẩm theo chiến lược Make 10: 8 + 7 = ?',
        options: ['14', '15', '16', '13'],
        correctAnswer: '15',
        explanation: 'Tách 7 = 2 + 5 -> 8 + 2 = 10, 10 + 5 = 15.',
        visualModel: barModel(
          'Make 10: 8 + 7',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Gộp 8 với 2 cho đủ 10, rồi cộng thêm 5.',
            interactiveRule: '8 + 7 = 8 + 2 + 5',
            groups: [
              g('g2s1-rt2-q1-a', '8', '🔵', 1, 8, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '8' }),
              g('g2s1-rt2-q1-b', '7', '🟡', 1, 7, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '7' }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: '8', units: 1, unitValue: 8, displayValue: '8', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: '7', units: 1, unitValue: 7, displayValue: '7', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 15, displayLabel: 'Tổng: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 8 \\;?\\; 7', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 + 7 = 15'],
            finalAnswerLatex: '15',
            finalNumericValue: 15,
          }
        ),
      },
      {
        id: 'g2s1-rt2-q2',
        section: 'calculation',
        points: 25,
        skillDomain: 'bar_model',
        relatedDayNumbers: [8],
        prompt: 'Đặt tính rồi tính: 38 + 27 = ?',
        options: ['55', '65', '75', '64'],
        correctAnswer: '65',
        explanation: '8 + 7 = 15, viết 5 nhớ 1. 3 + 2 + 1 = 6. Vậy 38 + 27 = 65.',
        visualModel: pvModel(
          'Cộng có nhớ: 38 + 27',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Cộng đơn vị 8 + 7 = 15 (viết 5 nhớ 1), chục 3 + 2 + 1 = 6.',
            interactiveRule: 'Đủ 10 đơn vị nhớ 1 sang hàng chục',
            groups: [
              g('g2s1-rt2-q2-a', 'Số 38', '🟦', 1, 38, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '38' }),
              g('g2s1-rt2-q2-b', 'Số 27', '🟨', 1, 27, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '27' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 38,
            secondaryNumber: 27,
            operation: 'add',
            highlightPlace: 'ones',
            expectedResult: 65,
            hideResultBeforeSolve: true,
            chartHint: 'Nhớ 1 sang cột hàng chục',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 38 \\;?\\; 27', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['38 + 27 = 65'],
            finalAnswerLatex: '65',
            finalNumericValue: 65,
          }
        ),
      },
      {
        id: 'g2s1-rt2-q3',
        section: 'calculation',
        points: 25,
        skillDomain: 'bar_model',
        relatedDayNumbers: [8, 9],
        prompt: 'Đặt tính rồi tính: 49 + 35 = ?',
        options: ['74', '84', '94', '83'],
        correctAnswer: '84',
        explanation: '9 + 5 = 14, viết 4 nhớ 1. 4 + 3 + 1 = 8. Vậy 49 + 35 = 84.',
        visualModel: pvModel(
          'Cộng có nhớ: 49 + 35',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: '9 + 5 = 14 (viết 4 nhớ 1), 4 + 3 + 1 = 8.',
            interactiveRule: 'Cộng có nhớ sang hàng chục',
            groups: [
              g('g2s1-rt2-q3-a', 'Số 49', '🟦', 1, 49, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '49' }),
              g('g2s1-rt2-q3-b', 'Số 35', '🟨', 1, 35, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '35' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 49,
            secondaryNumber: 35,
            operation: 'add',
            highlightPlace: 'ones',
            expectedResult: 84,
            hideResultBeforeSolve: true,
            chartHint: '9 + 5 = 14, nhớ 1 sang hàng chục',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 49 \\;?\\; 35', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['49 + 35 = 84'],
            finalAnswerLatex: '84',
            finalNumericValue: 84,
          }
        ),
      },
      {
        id: 'g2s1-rt2-q4',
        section: 'calculation',
        points: 25,
        skillDomain: 'bar_model',
        relatedDayNumbers: [9],
        prompt: 'Vườn nhà bác An có 56 cây vải và 28 cây nhãn. Hỏi vườn nhà bác An có tất cả bao nhiêu cây?',
        options: ['74 cây', '84 cây', '94 cây', '83 cây'],
        correctAnswer: '84 cây',
        explanation: '56 + 28 = 84 cây.',
        visualModel: barModel(
          'Tổng số cây trong vườn',
          {
            itemName: 'cây',
            unitLabel: 'cây',
            actionPrompt: 'Gộp 56 cây vải và 28 cây nhãn.',
            interactiveRule: 'Tất cả = 56 + 28',
            groups: [
              g('g2s1-rt2-q4-a', 'Cây vải', '🌳', 1, 56, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '56' }),
              g('g2s1-rt2-q4-b', 'Cây nhãn', '🌲', 1, 28, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '28' }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'cây',
            bars: [
              makeBarSpec({ id: 'a', label: 'Cây vải', units: 1, unitValue: 56, displayValue: '56 cây', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Cây nhãn', units: 1, unitValue: 28, displayValue: '28 cây', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 84, displayLabel: 'Tất cả: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số cây} = 56 \\;?\\; 28', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['56 + 28 = 84\\text{ cây}'],
            finalAnswerLatex: '84\\text{ cây}',
            finalNumericValue: 84,
          }
        ),
      },
    ],
  },

  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 11–14)
  {
    id: 'g2-s1-review-test-3',
    monthNumber: 1,
    monthLabel: 'Chặng 1',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 11–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — Phép Trừ Có Nhớ Trong Phạm Vi 100',
    subtitle: 'Kiểm tra kiến thức Ngày 11–14 · 4 câu Thực hành (100đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g2s1-rt3-q1',
        section: 'calculation',
        points: 25,
        skillDomain: 'remainder',
        relatedDayNumbers: [11, 12],
        prompt: 'Tính nhẩm: 14 − 6 = ?',
        options: ['7', '8', '9', '6'],
        correctAnswer: '8',
        explanation: '14 − 4 = 10, 10 − 2 = 8. Vậy 14 − 6 = 8.',
        visualModel: pvModel(
          'Trừ qua 10: 14 − 6',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Trừ về 10 trước: 14 − 4 = 10, rồi trừ tiếp 2.',
            interactiveRule: '14 − 6 = 14 − 4 − 2',
            groups: [
              g('g2s1-rt3-q1-a', 'Số 14', '🟦', 1, 14, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '14' }),
              g('g2s1-rt3-q1-b', 'Số 6', '🟨', 1, 6, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '6' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 14,
            secondaryNumber: 6,
            operation: 'subtract',
            highlightPlace: 'ones',
            expectedResult: 8,
            hideResultBeforeSolve: true,
            chartHint: 'Tách 6 = 4 + 2 để trừ qua 10',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hiệu} = 14 \\;?\\; 6', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['14 - 6 = 8'],
            finalAnswerLatex: '8',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g2s1-rt3-q2',
        section: 'calculation',
        points: 25,
        skillDomain: 'remainder',
        relatedDayNumbers: [13],
        prompt: 'Đặt tính rồi tính: 74 − 29 = ?',
        options: ['55', '45', '35', '44'],
        correctAnswer: '45',
        explanation: '14 − 9 = 5, viết 5 nhớ 1. 7 − 2 − 1 = 4. Vậy 74 − 29 = 45.',
        visualModel: pvModel(
          'Trừ có nhớ: 74 − 29',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Mượn 1 chục thành 14 đơn vị: 14 − 9 = 5, 7 − 2 − 1 = 4.',
            interactiveRule: 'Mượn 1 chục khi hàng đơn vị không đủ trừ',
            groups: [
              g('g2s1-rt3-q2-a', 'Số 74', '🟦', 1, 74, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '74' }),
              g('g2s1-rt3-q2-b', 'Số 29', '🟨', 1, 29, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '29' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 74,
            secondaryNumber: 29,
            operation: 'subtract',
            highlightPlace: 'ones',
            expectedResult: 45,
            hideResultBeforeSolve: true,
            chartHint: '14 − 9 = 5, nhớ trả 1 vào hàng chục',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hiệu} = 74 \\;?\\; 29', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['74 - 29 = 45'],
            finalAnswerLatex: '45',
            finalNumericValue: 45,
          }
        ),
      },
      {
        id: 'g2s1-rt3-q3',
        section: 'calculation',
        points: 25,
        skillDomain: 'remainder',
        relatedDayNumbers: [14],
        prompt: 'Đặt tính rồi tính: 80 − 36 = ?',
        options: ['54', '44', '46', '34'],
        correctAnswer: '44',
        explanation: '10 − 6 = 4, viết 4 nhớ 1. 8 − 3 − 1 = 4. Vậy 80 − 36 = 44.',
        visualModel: pvModel(
          'Trừ từ số tròn chục: 80 − 36',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: '10 − 6 = 4 (viết 4 nhớ 1), 8 − 3 − 1 = 4.',
            interactiveRule: 'Trừ từ số tròn chục: mượn 1 chục thành 10 đơn vị',
            groups: [
              g('g2s1-rt3-q3-a', 'Số 80', '🟦', 1, 80, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '80' }),
              g('g2s1-rt3-q3-b', 'Số 36', '🟨', 1, 36, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '36' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 80,
            secondaryNumber: 36,
            operation: 'subtract',
            highlightPlace: 'ones',
            expectedResult: 44,
            hideResultBeforeSolve: true,
            chartHint: '10 − 6 = 4, nhớ 1 sang hàng chục',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hiệu} = 80 \\;?\\; 36', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['80 - 36 = 44'],
            finalAnswerLatex: '44',
            finalNumericValue: 44,
          }
        ),
      },
      {
        id: 'g2s1-rt3-q4',
        section: 'calculation',
        points: 25,
        skillDomain: 'remainder',
        relatedDayNumbers: [14],
        prompt: 'Một cửa hàng có 100 quyển vở, đã bán 45 quyển. Hỏi cửa hàng còn lại bao nhiêu quyển vở?',
        options: ['65 quyển vở', '55 quyển vở', '45 quyển vở', '54 quyển vở'],
        correctAnswer: '55 quyển vở',
        explanation: '100 − 45 = 55 quyển vở.',
        visualModel: barModel(
          'Trừ từ 100: 100 − 45',
          {
            itemName: 'quyển vở',
            unitLabel: 'quyển vở',
            actionPrompt: 'Từ 100 quyển vở, bớt 45 quyển đã bán.',
            interactiveRule: 'Còn lại = 100 − 45',
            groups: [
              g('g2s1-rt3-q4-a', 'Đã bán', '📘', 1, 45, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '45' }),
              g('g2s1-rt3-q4-b', 'Còn lại', '📦', 1, 55, '#0284C7', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quyển vở',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã bán', units: 1, unitValue: 45, displayValue: '45 quyển', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 1, unitValue: 55, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 100, displayLabel: 'Ban đầu = 100 quyển' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 100 \\;?\\; 45', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['100 - 45 = 55\\text{ quyển vở}'],
            finalAnswerLatex: '55\\text{ quyển vở}',
            finalNumericValue: 55,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 1 — LỚP 2 (30–40 PHÚT · 10 CÂU = 100Đ)
//   • Phần A: 5 câu Cơ bản (50đ)
//   • Phần B: 5 câu Vận dụng thực tế (50đ)
//   • Phủ đủ cả 4 trụ cột năng lực: measurement, bar_model, remainder, interval
// ============================================================================

export const GRADE2_STAGE1_FINAL_EXAM: InMonthFinalExam = {
  id: 'g2-s1-final-exam',
  monthLabel: 'Chặng 1',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 1 — Làm Chủ Phép Cộng Trừ Có Nhớ Phạm Vi 100',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 1 (5 Cơ bản + 5 Vận dụng thực tế · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // PHẦN A: 5 CÂU CƠ BẢN (50Đ)
    {
      id: 'g2s1-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [1, 2],
      prompt: 'Số liền sau của số gồm 6 chục và 9 đơn vị là số nào?',
      options: ['68', '69', '70', '71'],
      correctAnswer: '70',
      explanation: 'Số gồm 6 chục và 9 đơn vị là 69. Số liền sau của 69 là 69 + 1 = 70.',
      visualModel: seqModel(
        'Số liền sau của 69 trên trục số',
        {
          itemName: 'số',
          unitLabel: 'đơn vị',
          actionPrompt: 'Xác định số 69 rồi tiến thêm 1 đơn vị.',
          interactiveRule: '69 + 1 = 70',
          groups: [
            g('g2s1-ex-a1-a', 'Số 69', '🔵', 1, 69, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '69' }),
            g('g2s1-ex-a1-b', 'Bước tiến', '➡️', 1, 1, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '1' }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [68, 69, 70, 71],
          missingIndex: 2,
          stepLabels: ['+1', '+1', '+1'],
          ruleHint: 'Số liền sau hơn số đã cho 1 đơn vị',
          expectedValue: 70,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số liền sau} = 69 \\;?\\; 1', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['69 + 1 = 70'],
          finalAnswerLatex: '70',
          finalNumericValue: 70,
        }
      ),
    },
    {
      id: 'g2s1-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [6, 7],
      prompt: 'Tính nhẩm: 9 + 7 = ?',
      options: ['15', '16', '17', '14'],
      correctAnswer: '16',
      explanation: 'Tách 7 = 1 + 6 -> 9 + 1 = 10, 10 + 6 = 16.',
      visualModel: barModel(
        'Make 10: 9 + 7',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Gộp 9 với 1 thành 10, rồi cộng thêm 6.',
          interactiveRule: '9 + 7 = 10 + 6',
          groups: [
            g('g2s1-ex-a2-a', '9', '🔵', 1, 9, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '9' }),
            g('g2s1-ex-a2-b', '7', '🟡', 1, 7, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '7' }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: '9', units: 1, unitValue: 9, displayValue: '9', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: '7', units: 1, unitValue: 7, displayValue: '7', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 16, displayLabel: 'Tổng: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 9 \\;?\\; 7', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 + 7 = 16'],
          finalAnswerLatex: '16',
          finalNumericValue: 16,
        }
      ),
    },
    {
      id: 'g2s1-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [8],
      prompt: 'Đặt tính rồi tính: 47 + 36 = ?',
      options: ['73', '83', '93', '82'],
      correctAnswer: '83',
      explanation: '7 + 6 = 13 (viết 3 nhớ 1). 4 + 3 + 1 = 8. Vậy 47 + 36 = 83.',
      visualModel: pvModel(
        'Cộng có nhớ: 47 + 36',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Cộng đơn vị 7 + 6 = 13 (viết 3 nhớ 1), chục 4 + 3 + 1 = 8.',
          interactiveRule: 'Cộng có nhớ sang hàng chục',
          groups: [
            g('g2s1-ex-a3-a', 'Số 47', '🟦', 1, 47, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '47' }),
            g('g2s1-ex-a3-b', 'Số 36', '🟨', 1, 36, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '36' }),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'add_sub',
          primaryNumber: 47,
          secondaryNumber: 36,
          operation: 'add',
          highlightPlace: 'ones',
          expectedResult: 83,
          hideResultBeforeSolve: true,
          chartHint: '7 + 6 = 13, nhớ 1 sang hàng chục',
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 47 \\;?\\; 36', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['47 + 36 = 83'],
          finalAnswerLatex: '83',
          finalNumericValue: 83,
        }
      ),
    },
    {
      id: 'g2s1-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [13],
      prompt: 'Đặt tính rồi tính: 62 − 28 = ?',
      options: ['44', '34', '24', '36'],
      correctAnswer: '34',
      explanation: '12 − 8 = 4 (viết 4 nhớ 1). 6 − 2 − 1 = 3. Vậy 62 − 28 = 34.',
      visualModel: pvModel(
        'Trừ có nhớ: 62 − 28',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: '12 − 8 = 4 (viết 4 nhớ 1), 6 − 2 − 1 = 3.',
          interactiveRule: 'Trừ có nhớ: mượn 1 chục',
          groups: [
            g('g2s1-ex-a4-a', 'Số 62', '🟦', 1, 62, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '62' }),
            g('g2s1-ex-a4-b', 'Số 28', '🟨', 1, 28, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '28' }),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'add_sub',
          primaryNumber: 62,
          secondaryNumber: 28,
          operation: 'subtract',
          highlightPlace: 'ones',
          expectedResult: 34,
          hideResultBeforeSolve: true,
          chartHint: 'Mượn 1 chục thành 12 đơn vị rồi trừ 8',
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Hiệu} = 62 \\;?\\; 28', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['62 - 28 = 34'],
          finalAnswerLatex: '34',
          finalNumericValue: 34,
        }
      ),
    },
    {
      id: 'g2s1-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [14],
      prompt: 'Tính: 100 − 37 = ?',
      options: ['73', '63', '53', '67'],
      correctAnswer: '63',
      explanation: '100 − 30 = 70, 70 − 7 = 63.',
      visualModel: pvModel(
        'Trừ từ 100: 100 − 37',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: '10 − 7 = 3 (viết 3 nhớ 1), 10 − 3 − 1 = 6.',
          interactiveRule: '100 − 37 = 63',
          groups: [
            g('g2s1-ex-a5-a', 'Số 100', '🟦', 1, 100, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '100' }),
            g('g2s1-ex-a5-b', 'Số 37', '🟨', 1, 37, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '37' }),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'add_sub',
          primaryNumber: 100,
          secondaryNumber: 37,
          operation: 'subtract',
          highlightPlace: 'ones',
          expectedResult: 63,
          hideResultBeforeSolve: true,
          chartHint: 'Trừ 30 trước rồi trừ tiếp 7',
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Hiệu} = 100 \\;?\\; 37', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['100 - 37 = 63'],
          finalAnswerLatex: '63',
          finalNumericValue: 63,
        }
      ),
    },

    // PHẦN B: 5 CÂU VẬN DỤNG THỰC TẾ (50Đ)
    {
      id: 'g2s1-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [16],
      prompt: 'Lớp 2A quyên góp được 38 quyển truyện. Lớp 2B quyên góp nhiều hơn lớp 2A là 17 quyển truyện. Hỏi lớp 2B quyên góp được bao nhiêu quyển truyện?',
      options: ['45 quyển', '55 quyển', '65 quyển', '21 quyển'],
      correctAnswer: '55 quyển',
      explanation: 'Lớp 2B nhiều hơn nên ta làm phép cộng: 38 + 17 = 55 quyển truyện.',
      visualModel: barModel(
        'So sánh số truyện lớp 2A và 2B',
        {
          itemName: 'quyển',
          unitLabel: 'quyển',
          actionPrompt: 'Cộng số truyện lớp 2A (38) với phần nhiều hơn (17).',
          interactiveRule: 'Số lớn = Số bé + Phần nhiều hơn',
          groups: [
            g('g2s1-ex-b1-a', 'Lớp 2B', '📚', 1, 55, '#0284C7', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
            g('g2s1-ex-b1-b', 'Lớp 2A', '📖', 1, 38, '#10B981', { displayMode: 'measurement', beforeSolveBadge: '38' }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'quyển',
          bars: [
            makeBarSpec({ id: 'l', label: 'Lớp 2B', units: 1, unitValue: 55, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Lớp 2A', units: 1, unitValue: 38, displayValue: '38 quyển', color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 17, displayLabel: 'Nhiều hơn 17 quyển' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Lớp 2B} = 38 \\;?\\; 17', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['38 + 17 = 55\\text{ quyển}'],
          finalAnswerLatex: '55\\text{ quyển}',
          finalNumericValue: 55,
        }
      ),
    },
    {
      id: 'g2s1-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [16],
      prompt: 'Sợi dây đỏ dài 73 cm, dài hơn sợi dây xanh 26 cm. Hỏi sợi dây xanh dài bao nhiêu cm?',
      options: ['57 cm', '47 cm', '37 cm', '99 cm'],
      correctAnswer: '47 cm',
      explanation: 'Sợi dây đỏ dài hơn sợi dây xanh 26 cm nghĩa là sợi dây xanh ngắn hơn 26 cm: 73 − 26 = 47 cm.',
      visualModel: chartModel(
        'So sánh độ dài sợi dây đỏ và dây xanh',
        {
          itemName: 'cm',
          unitLabel: 'cm',
          actionPrompt: 'Lấy độ dài dây đỏ (73 cm) trừ đi phần dài hơn (26 cm).',
          interactiveRule: 'Dây xanh = 73 − 26',
          groups: [
            g('g2s1-ex-b2-a', 'Dây đỏ', '🔴', 1, 73, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '73' }),
            g('g2s1-ex-b2-b', 'Dây xanh', '🔵', 1, 47, '#10B981', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_target_value',
          operands: [73, 26],
          expectedNumericResult: 47,
          resultUnit: 'cm',
          chartItems: [
            { label: 'Dây đỏ', value: 73, unit: 'cm', color: '#0284C7' },
            { label: 'Hơn kém', value: 26, unit: 'cm', color: '#F59E0B' },
            { label: 'Dây xanh', value: 47, unit: 'cm', color: '#10B981', masked: true },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Dây xanh} = 73 \\;?\\; 26', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['73 - 26 = 47\\text{ cm}'],
          finalAnswerLatex: '47\\text{ cm}',
          finalNumericValue: 47,
        }
      ),
    },
    {
      id: 'g2s1-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [17],
      prompt: 'Tìm x biết: x + 29 = 75',
      options: ['56', '46', '36', '44'],
      correctAnswer: '46',
      explanation: 'Muốn tìm số hạng chưa biết, lấy tổng trừ số hạng đã biết: x = 75 − 29 = 46.',
      visualModel: barModel(
        'Tìm x: x + 29 = 75',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Tách tổng 75 thành phần đã biết 29 và phần cần tìm x.',
          interactiveRule: 'Số hạng chưa biết = Tổng − Số hạng đã biết',
          groups: [
            g('g2s1-ex-b3-a', 'x', '❓', 1, 46, '#F59E0B', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
            g('g2s1-ex-b3-b', '29', '🟦', 1, 29, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '29' }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'x', units: 1, unitValue: 46, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: '29', units: 1, unitValue: 29, displayValue: '29', color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 75, displayLabel: 'Tổng = 75' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['x = 75 \\;?\\; 29', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['x = 75 - 29 = 46'],
          finalAnswerLatex: '46',
          finalNumericValue: 46,
        }
      ),
    },
    {
      id: 'g2s1-exam-b4',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [17],
      prompt: 'Tìm x biết: x − 38 = 47',
      options: ['75', '85', '95', '9'],
      correctAnswer: '85',
      explanation: 'Muốn tìm số bị trừ, lấy hiệu cộng với số trừ: x = 47 + 38 = 85.',
      visualModel: barModel(
        'Tìm x: x − 38 = 47',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Gộp số trừ (38) và hiệu (47) để tìm số bị trừ x.',
          interactiveRule: 'Số bị trừ = Hiệu + Số trừ',
          groups: [
            g('g2s1-ex-b4-a', 'Số trừ 38', '🟨', 1, 38, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '38' }),
            g('g2s1-ex-b4-b', 'Hiệu 47', '🟦', 1, 47, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '47' }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Số trừ', units: 1, unitValue: 38, displayValue: '38', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Hiệu', units: 1, unitValue: 47, displayValue: '47', color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 85, displayLabel: 'Số bị trừ x: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['x = 47 \\;?\\; 38', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['x = 47 + 38 = 85'],
          finalAnswerLatex: '85',
          finalNumericValue: 85,
        }
      ),
    },
    {
      id: 'g2s1-exam-b5',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [18, 19],
      prompt: 'Cửa hàng có 92 kg gạo. Buổi sáng bán 28 kg, buổi chiều bán 35 kg. Hỏi cửa hàng còn lại bao nhiêu kg gạo?',
      options: ['39 kg', '29 kg', '19 kg', '28 kg'],
      correctAnswer: '29 kg',
      explanation: 'Cả hai buổi bán: 28 + 35 = 63 kg. Còn lại: 92 − 63 = 29 kg gạo.',
      visualModel: barModel(
        'Toán 2 bước: 92 − 28 − 35',
        {
          itemName: 'kg',
          unitLabel: 'kg',
          actionPrompt: 'Từ 92 kg gạo, trừ 28 kg buổi sáng và 35 kg buổi chiều.',
          interactiveRule: 'Còn lại = 92 − 28 − 35',
          groups: [
            g('g2s1-ex-b5-a', 'Bán sáng', '🍚', 1, 28, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '28' }),
            g('g2s1-ex-b5-b', 'Bán chiều', '🌾', 1, 35, '#EC4899', { displayMode: 'measurement', beforeSolveBadge: '35' }),
            g('g2s1-ex-b5-c', 'Còn lại', '📦', 1, 29, '#0284C7', { displayMode: 'measurement', isUnknown: true, hideCountBeforeSolve: true, beforeSolveBadge: '?' }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'kg',
          bars: [
            makeBarSpec({ id: 'p1', label: 'Bán sáng', units: 1, unitValue: 28, displayValue: '28 kg', color: '#F59E0B' }),
            makeBarSpec({ id: 'p2', label: 'Bán chiều', units: 1, unitValue: 35, displayValue: '35 kg', color: '#EC4899' }),
            makeBarSpec({ id: 'p3', label: 'Còn lại', units: 1, unitValue: 29, displayValue: '?', isUnknown: true, color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['p1', 'p2', 'p3'], numericValue: 92, displayLabel: 'Ban đầu = 92 kg' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 92 \\;?\\; 28 \\;?\\; 35', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['92 - 28 = 64', '64 - 35 = 29\\text{ kg}'],
          finalAnswerLatex: '29\\text{ kg}',
          finalNumericValue: 29,
        }
      ),
    },
  ],
};
