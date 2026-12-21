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
// BỘ ĐỀ KIỂM TRA CHẶNG 10 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: BIỂU ĐỒ TRANH, TIỀN TỆ & TƯ DUY SƠ KHAI NHÂN CHIA
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15 · 15 phút):
//     3 câu Tính toán (60đ) + 1 câu Trình bày (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 10 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Vận dụng thực tế + 2 Trình bày),
//     phủ đủ cả 4 trụ cột năng lực Chặng 10.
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

export const GRADE1_STAGE10_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1–4)
  {
    id: 'g1-s10-review-test-1',
    monthNumber: 10,
    monthLabel: 'Chặng 10',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Đọc & Giải Toán Với Biểu Đồ Tranh',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s10-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [1, 2],
        prompt: 'Biểu đồ tranh trái cây có: Táo 6 quả, Cam 9 quả, Chuối 4 quả. Loại trái cây NHIỀU NHẤT có bao nhiêu quả?',
        options: ['6 quả', '8 quả', '9 quả', '4 quả'],
        correctAnswer: '9 quả',
        explanation: 'So sánh 6, 9 và 4: cột Cam cao nhất với 9 quả.',
        visualModel: chartModel(
          'Biểu đồ Trái cây',
          {
            itemName: 'quả',
            unitLabel: 'quả',
            actionPrompt: 'Quan sát 3 cột để tìm cột cao nhất.',
            interactiveRule: 'Cột cao nhất có số lượng nhiều nhất',
            groups: [
              g('s10-rt1-q1-a', 'Táo', '🍎', 6, 1, '#EF4444'),
              g('s10-rt1-q1-b', 'Cam', '🍊', 9, 1, '#F59E0B'),
              g('s10-rt1-q1-c', 'Chuối', '🍌', 4, 1, '#EAB308'),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [9],
            expectedNumericResult: 9,
            resultUnit: 'quả',
            chartItems: [
              { label: 'Táo', value: 6, unit: 'quả', color: '#EF4444' },
              { label: 'Cam', value: 9, unit: 'quả', color: '#F59E0B' },
              { label: 'Chuối', value: 4, unit: 'quả', color: '#EAB308' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Cột nhiều nhất (Cam)} = ?'],
            fullLatexSteps: ['\\text{Cam} = 9\\text{ quả}'],
            finalAnswerLatex: '9\\text{ quả}',
            finalNumericValue: 9,
          }
        ),
      },
      {
        id: 'g1s10-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [3],
        prompt: 'Biểu đồ thú cưng lớp 1A: Mèo 7 bạn, Chó 8 bạn, Thỏ 5 bạn. Tổng số bạn thích Mèo và Thỏ là bao nhiêu?',
        options: ['11 bạn', '12 bạn', '13 bạn', '15 bạn'],
        correctAnswer: '12 bạn',
        explanation: 'Tổng số bạn thích Mèo và Thỏ là: 7 + 5 = 12 bạn.',
        visualModel: chartModel(
          'Biểu đồ Thú cưng lớp 1A',
          {
            itemName: 'bạn',
            unitLabel: 'bạn',
            actionPrompt: 'Cộng số bạn ở cột Mèo (7) và cột Thỏ (5).',
            interactiveRule: 'Tổng 2 cột = 7 + 5',
            groups: [
              g('s10-rt1-q2-a', 'Mèo', '🐱', 7, 1, '#0284C7'),
              g('s10-rt1-q2-b', 'Chó', '🐶', 8, 1, '#10B981'),
              g('s10-rt1-q2-c', 'Thỏ', '🐰', 5, 1, '#EC4899'),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'unit_add',
            operands: [7, 5],
            expectedNumericResult: 12,
            resultUnit: 'bạn',
            chartItems: [
              { label: 'Mèo', value: 7, unit: 'bạn', color: '#0284C7' },
              { label: 'Chó', value: 8, unit: 'bạn', color: '#10B981' },
              { label: 'Thỏ', value: 5, unit: 'bạn', color: '#EC4899' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng Mèo và Thỏ} = 7 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['7 + 5 = 12\\text{ bạn}'],
            finalAnswerLatex: '12\\text{ bạn}',
            finalNumericValue: 12,
          }
        ),
      },
      {
        id: 'g1s10-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [4],
        prompt: 'Biểu đồ đồ chơi có: 11 quả bóng, 6 chiếc ô tô, 4 con búp bê. Quả bóng nhiều hơn búp bê bao nhiêu món?',
        options: ['5 món', '6 món', '7 món', '8 món'],
        correctAnswer: '7 món',
        explanation: '11 − 4 = 7 món.',
        visualModel: chartModel(
          'So sánh Bóng và Búp bê',
          {
            itemName: 'món',
            unitLabel: 'món',
            actionPrompt: 'Lấy cột cao nhất (Bóng: 11) trừ cột thấp nhất (Búp bê: 4).',
            interactiveRule: 'Hơn kém = 11 − 4',
            groups: [
              g('s10-rt1-q3-a', 'Bóng', '⚽', 11, 1, '#10B981'),
              g('s10-rt1-q3-b', 'Ô tô', '🚗', 6, 1, '#0284C7'),
              g('s10-rt1-q3-c', 'Búp bê', '🪆', 4, 1, '#EC4899'),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_extremes_diff',
            operands: [11, 4],
            expectedNumericResult: 7,
            resultUnit: 'món',
            chartItems: [
              { label: 'Bóng', value: 11, unit: 'món', color: '#10B981' },
              { label: 'Ô tô', value: 6, unit: 'món', color: '#0284C7' },
              { label: 'Búp bê', value: 4, unit: 'món', color: '#EC4899' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hơn kém} = 11 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['11 - 4 = 7\\text{ món}'],
            finalAnswerLatex: '7\\text{ món}',
            finalNumericValue: 7,
          }
        ),
      },
      {
        id: 'g1s10-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'measurement',
        relatedDayNumbers: [2, 4],
        prompt: 'Trên biểu đồ vườn hoa có 10 bông hoa hồng và 6 bông hoa cúc. Bé Bin nói: "Hoa hồng nhiều hơn hoa cúc 3 bông". Bé Bin nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 10 − 6 = 4 nên hoa hồng nhiều hơn hoa cúc 4 bông',
          'Đúng, vì 10 bớt 6 còn 3 bông',
          'Sai, vì hoa hồng nhiều hơn hoa cúc 5 bông',
          'Đúng, vì 6 thêm 3 bằng 10',
        ],
        correctAnswer: 'Sai, vì 10 − 6 = 4 nên hoa hồng nhiều hơn hoa cúc 4 bông',
        explanation: 'Lấy 10 − 6 = 4 bông hoa, nên bé Bin nói sai.',
        reasoningPrompt: 'Hãy giải thích vì sao bé Bin nói sai và hoa hồng nhiều hơn hoa cúc đúng bao nhiêu bông?',
        reasoningPlaceholder: 'Ví dụ: Bé Bin nói sai vì 10 - 6 = ..., nên hoa hồng nhiều hơn ... bông.',
        reasoningKeywords: ['sai', '4', '10', '6'],
        reasoningSampleAnswer: 'Bé Bin nói sai vì 10 - 6 = 4, nên hoa hồng nhiều hơn hoa cúc 4 bông.',
        visualModel: chartModel(
          'Kiểm tra so sánh Hoa hồng và Hoa cúc',
          {
            itemName: 'bông hoa',
            unitLabel: 'bông hoa',
            actionPrompt: 'So sánh 10 bông hoa hồng và 6 bông hoa cúc.',
            interactiveRule: '10 − 6 = 4',
            groups: [
              g('s10-rt1-q4-a', 'Hoa hồng', '🌹', 10, 1, '#EF4444'),
              g('s10-rt1-q4-b', 'Hoa cúc', '🌼', 6, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_extremes_diff',
            operands: [10, 6],
            expectedNumericResult: 4,
            resultUnit: 'bông hoa',
            chartItems: [
              { label: 'Hoa hồng', value: 10, unit: 'bông hoa', color: '#EF4444' },
              { label: 'Hoa cúc', value: 6, unit: 'bông hoa', color: '#F59E0B' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hơn kém} = 10 \\;?\\; 6', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 - 6 = 4\\text{ bông hoa}'],
            finalAnswerLatex: '4\\text{ bông hoa}',
            finalNumericValue: 4,
          }
        ),
      },
    ],
  },

  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1–9)
  {
    id: 'g1-s10-review-test-2',
    monthNumber: 10,
    monthLabel: 'Chặng 10',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Tiền Tệ & Mua Sắm Đơn Giản',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s10-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [6],
        prompt: 'Trong ví bé có 1 đồng 10 xu và 1 đồng 5 xu. Hỏi bé có tất cả bao nhiêu xu?',
        options: ['12 xu', '15 xu', '16 xu', '14 xu'],
        correctAnswer: '15 xu',
        explanation: '10 + 5 = 15 xu.',
        visualModel: barModel(
          'Đếm tổng số xu: 10 + 5',
          {
            itemName: 'xu',
            unitLabel: 'xu',
            actionPrompt: 'Gộp đồng 10 xu và đồng 5 xu.',
            interactiveRule: 'Tổng xu = 10 + 5',
            groups: [
              g('s10-rt2-q1-a', 'Đồng 10 xu', '🪙', 10, 1, '#F59E0B'),
              g('s10-rt2-q1-b', 'Đồng 5 xu', '🪙', 5, 1, '#0284C7'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'xu',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đồng 10 xu', units: 10, unitValue: 1, displayValue: '10 xu', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Đồng 5 xu', units: 5, unitValue: 1, displayValue: '5 xu', color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 15, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số xu} = 10 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 + 5 = 15\\text{ xu}'],
            finalAnswerLatex: '15\\text{ xu}',
            finalNumericValue: 15,
          }
        ),
      },
      {
        id: 'g1s10-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [7, 8],
        prompt: 'Hộp sữa giá 8 nghìn đồng, chiếc bánh mì giá 7 nghìn đồng. Mua cả 2 món hết bao nhiêu nghìn đồng?',
        options: ['14 nghìn đồng', '15 nghìn đồng', '16 nghìn đồng', '13 nghìn đồng'],
        correctAnswer: '15 nghìn đồng',
        explanation: '8 + 7 = 15 nghìn đồng.',
        visualModel: barModel(
          'Mua 2 món hàng: 8 + 7',
          {
            itemName: 'nghìn đồng',
            unitLabel: 'nghìn đồng',
            actionPrompt: 'Cộng giá hộp sữa (8) và bánh mì (7).',
            interactiveRule: 'Tổng tiền = 8 + 7',
            groups: [
              g('s10-rt2-q2-a', 'Hộp sữa', '🥛', 8, 1, '#0284C7'),
              g('s10-rt2-q2-b', 'Bánh mì', '🥐', 7, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'nghìn đồng',
            bars: [
              makeBarSpec({ id: 'a', label: 'Hộp sữa', units: 8, unitValue: 1, displayValue: '8 nghìn', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Bánh mì', units: 7, unitValue: 1, displayValue: '7 nghìn', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 15, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng tiền} = 8 \\;?\\; 7', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 + 7 = 15\\text{ nghìn đồng}'],
            finalAnswerLatex: '15\\text{ nghìn đồng}',
            finalNumericValue: 15,
          }
        ),
      },
      {
        id: 'g1s10-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [9],
        prompt: 'Bé đưa tờ 20 nghìn đồng để mua 1 quyển vở giá 13 nghìn đồng. Hỏi bé nhận lại bao nhiêu nghìn đồng tiền thừa?',
        options: ['6 nghìn đồng', '7 nghìn đồng', '8 nghìn đồng', '9 nghìn đồng'],
        correctAnswer: '7 nghìn đồng',
        explanation: '20 − 13 = 7 nghìn đồng.',
        visualModel: barModel(
          'Tính tiền thừa: 20 − 13',
          {
            itemName: 'nghìn đồng',
            unitLabel: 'nghìn đồng',
            actionPrompt: 'Từ 20 nghìn đồng trừ đi 13 nghìn tiền vở.',
            interactiveRule: 'Tiền thừa = 20 − 13',
            groups: [
              g('s10-rt2-q3-a', 'Quyển vở', '📓', 13, 1, '#F59E0B'),
              g('s10-rt2-q3-b', 'Tiền thừa', '💵', 7, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'nghìn đồng',
            bars: [
              makeBarSpec({ id: 'a', label: 'Quyển vở', units: 13, unitValue: 1, displayValue: '13 nghìn', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Tiền thừa', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 20, displayLabel: 'Tiền đưa = 20 nghìn' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tiền thừa} = 20 \\;?\\; 13', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['20 - 13 = 7\\text{ nghìn đồng}'],
            finalAnswerLatex: '7\\text{ nghìn đồng}',
            finalNumericValue: 7,
          }
        ),
      },
      {
        id: 'g1s10-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'bar_model',
        relatedDayNumbers: [7, 9],
        prompt: 'Bé Na có 10 xu. Bé muốn mua 1 bút chì giá 6 xu và 1 cục tẩy giá 5 xu. Bé Na có ĐỦ tiền để mua cả 2 món không? Vì sao?',
        options: [
          'Không đủ, vì 6 + 5 = 11 xu nhiều hơn 10 xu bé đang có',
          'Đủ, vì 6 + 5 = 9 xu ít hơn 10 xu',
          'Đủ, vì 10 xu mua được mọi thứ',
          'Không đủ, vì 6 + 5 = 12 xu',
        ],
        correctAnswer: 'Không đủ, vì 6 + 5 = 11 xu nhiều hơn 10 xu bé đang có',
        explanation: 'Tổng 2 món là 6 + 5 = 11 xu. Vì 11 > 10 nên bé Na không đủ tiền.',
        reasoningPrompt: 'Hãy giải thích vì sao bé Na không đủ tiền mua cả 2 món (tính tổng tiền 2 món rồi so sánh với 10 xu)?',
        reasoningPlaceholder: 'Ví dụ: Bé Na không đủ vì 6 + 5 = 11 xu, lớn hơn 10 xu.',
        reasoningKeywords: ['không', '11', '10', '6'],
        reasoningSampleAnswer: 'Bé Na không đủ tiền vì tổng 2 món là 6 + 5 = 11 xu, nhiều hơn 10 xu bé có.',
        visualModel: barModel(
          'Kiểm tra tổng tiền 2 món: 6 + 5',
          {
            itemName: 'xu',
            unitLabel: 'xu',
            actionPrompt: 'Cộng 6 xu và 5 xu rồi so sánh với 10 xu.',
            interactiveRule: '6 + 5 = 11 xu > 10 xu',
            groups: [
              g('s10-rt2-q4-a', 'Bút chì', '✏️', 6, 1, '#F59E0B'),
              g('s10-rt2-q4-b', 'Cục tẩy', '🧽', 5, 1, '#0284C7'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'xu',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bút chì', units: 6, unitValue: 1, displayValue: '6 xu', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Cục tẩy', units: 5, unitValue: 1, displayValue: '5 xu', color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 11, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng 2 món} = 6 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['6 + 5 = 11\\text{ xu}'],
            finalAnswerLatex: '11\\text{ xu}',
            finalNumericValue: 11,
          }
        ),
      },
    ],
  },

  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1–14)
  {
    id: 'g1-s10-review-test-3',
    monthNumber: 10,
    monthLabel: 'Chặng 10',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — Nhóm Bằng Nhau & Chia Đều Sơ Khai',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s10-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [11],
        prompt: 'Có 4 đĩa táo, mỗi đĩa có 3 quả táo. Hỏi có tất cả bao nhiêu quả táo?',
        options: ['10 quả táo', '12 quả táo', '14 quả táo', '9 quả táo'],
        correctAnswer: '12 quả táo',
        explanation: 'Cộng lặp 4 đĩa: 3 + 3 + 3 + 3 = 12 quả táo.',
        visualModel: barModel(
          '4 đĩa táo, mỗi đĩa 3 quả',
          {
            itemName: 'quả táo',
            unitLabel: 'quả táo',
            actionPrompt: 'Cộng lặp 4 nhóm, mỗi nhóm 3 quả táo.',
            interactiveRule: '3 + 3 + 3 + 3 = 12',
            groups: [
              g('s10-rt3-q1-a', 'Đĩa 1', '🍎', 3, 1, '#0284C7'),
              g('s10-rt3-q1-b', 'Đĩa 2', '🍎', 3, 1, '#10B981'),
              g('s10-rt3-q1-c', 'Đĩa 3', '🍎', 3, 1, '#F59E0B'),
              g('s10-rt3-q1-d', 'Đĩa 4', '🍎', 3, 1, '#7C3AED'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quả táo',
            bars: [
              makeBarSpec({ id: 'g1', label: 'Đĩa 1', units: 3, unitValue: 1, displayValue: '3 quả', color: '#0284C7' }),
              makeBarSpec({ id: 'g2', label: 'Đĩa 2', units: 3, unitValue: 1, displayValue: '3 quả', color: '#10B981' }),
              makeBarSpec({ id: 'g3', label: 'Đĩa 3', units: 3, unitValue: 1, displayValue: '3 quả', color: '#F59E0B' }),
              makeBarSpec({ id: 'g4', label: 'Đĩa 4', units: 3, unitValue: 1, displayValue: '3 quả', color: '#7C3AED' }),
            ],
            totalBracket: { targetBarIds: ['g1', 'g2', 'g3', 'g4'], numericValue: 12, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 3 \\;?\\; 3 \\;?\\; 3 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['3 + 3 + 3 + 3 = 12\\text{ quả táo}'],
            finalAnswerLatex: '12\\text{ quả táo}',
            finalNumericValue: 12,
          }
        ),
      },
      {
        id: 'g1s10-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [13],
        prompt: 'Chia đều 14 cái kẹo cho 2 bạn. Hỏi mỗi bạn nhận được bao nhiêu cái kẹo?',
        options: ['6 cái kẹo', '7 cái kẹo', '8 cái kẹo', '5 cái kẹo'],
        correctAnswer: '7 cái kẹo',
        explanation: 'Vì 7 + 7 = 14 nên mỗi bạn nhận được 7 cái kẹo.',
        visualModel: barModel(
          'Chia đều 14 cái kẹo cho 2 bạn',
          {
            itemName: 'cái kẹo',
            unitLabel: 'cái kẹo',
            actionPrompt: 'Chia đều 14 cái kẹo thành 2 phần bằng nhau.',
            interactiveRule: '7 + 7 = 14',
            groups: [
              g('s10-rt3-q2-a', 'Bạn 1', '🍬', 7, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
              g('s10-rt3-q2-b', 'Bạn 2', '🍬', 7, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'cái kẹo',
            bars: [
              makeBarSpec({ id: 'g1', label: 'Bạn 1', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
              makeBarSpec({ id: 'g2', label: 'Bạn 2', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['g1', 'g2'], numericValue: 14, displayLabel: 'Tổng = 14 cái' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Chia đều } 14 \\text{ cho } 2 \\text{ bạn} = ?', '\\text{Mỗi bạn} = ?'],
            fullLatexSteps: ['7 + 7 = 14', '\\text{Mỗi bạn có } 7\\text{ cái kẹo}'],
            finalAnswerLatex: '7\\text{ cái kẹo}',
            finalNumericValue: 7,
          }
        ),
      },
      {
        id: 'g1s10-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [14],
        prompt: 'Mẹ chia đều 15 quả cam vào 3 rổ. Hỏi mỗi rổ có bao nhiêu quả cam?',
        options: ['4 quả cam', '5 quả cam', '6 quả cam', '3 quả cam'],
        correctAnswer: '5 quả cam',
        explanation: 'Vì 5 + 5 + 5 = 15 nên mỗi rổ có 5 quả cam.',
        visualModel: barModel(
          'Chia đều 15 quả cam vào 3 rổ',
          {
            itemName: 'quả cam',
            unitLabel: 'quả cam',
            actionPrompt: 'Chia đều 15 quả cam vào 3 rổ bằng nhau.',
            interactiveRule: '5 + 5 + 5 = 15',
            groups: [
              g('s10-rt3-q3-a', 'Rổ 1', '🍊', 5, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
              g('s10-rt3-q3-b', 'Rổ 2', '🍊', 5, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
              g('s10-rt3-q3-c', 'Rổ 3', '🍊', 5, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quả cam',
            bars: [
              makeBarSpec({ id: 'g1', label: 'Rổ 1', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
              makeBarSpec({ id: 'g2', label: 'Rổ 2', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
              makeBarSpec({ id: 'g3', label: 'Rổ 3', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['g1', 'g2', 'g3'], numericValue: 15, displayLabel: 'Tổng = 15 quả' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Chia đều } 15 \\text{ vào } 3 \\text{ rổ} = ?', '\\text{Mỗi rổ} = ?'],
            fullLatexSteps: ['5 + 5 + 5 = 15', '\\text{Mỗi rổ có } 5\\text{ quả cam}'],
            finalAnswerLatex: '5\\text{ quả cam}',
            finalNumericValue: 5,
          }
        ),
      },
      {
        id: 'g1s10-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'remainder',
        relatedDayNumbers: [13, 14],
        prompt: 'Cô giáo chia đều 12 cái bánh cho 3 bạn. Bé Bo nói: "Mỗi bạn được 3 cái bánh". Bé Bo nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 4 + 4 + 4 = 12 nên mỗi bạn được 4 cái bánh',
          'Đúng, vì 3 + 3 + 3 = 12 cái bánh',
          'Sai, vì mỗi bạn được 5 cái bánh',
          'Đúng, vì có 3 bạn nên mỗi bạn 3 cái',
        ],
        correctAnswer: 'Sai, vì 4 + 4 + 4 = 12 nên mỗi bạn được 4 cái bánh',
        explanation: 'Nếu mỗi bạn 3 cái thì 3 + 3 + 3 = 9 (chưa đủ 12). Đúng phải là 4 + 4 + 4 = 12 nên mỗi bạn được 4 cái bánh.',
        reasoningPrompt: 'Hãy giải thích vì sao bé Bo nói sai và mỗi bạn nhận đúng bao nhiêu cái bánh?',
        reasoningPlaceholder: 'Ví dụ: Bé Bo nói sai vì 4 + 4 + 4 = 12 nên mỗi bạn được 4 cái bánh.',
        reasoningKeywords: ['sai', '4', '12', 'bánh'],
        reasoningSampleAnswer: 'Bé Bo nói sai vì 4 + 4 + 4 = 12 nên mỗi bạn nhận được 4 cái bánh.',
        visualModel: barModel(
          'Kiểm tra chia đều 12 cái bánh cho 3 bạn',
          {
            itemName: 'cái bánh',
            unitLabel: 'cái bánh',
            actionPrompt: 'Chia đều 12 cái bánh cho 3 bạn: 4 + 4 + 4 = 12.',
            interactiveRule: '4 + 4 + 4 = 12',
            groups: [
              g('s10-rt3-q4-a', 'Bạn 1', '🧁', 4, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
              g('s10-rt3-q4-b', 'Bạn 2', '🧁', 4, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
              g('s10-rt3-q4-c', 'Bạn 3', '🧁', 4, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'cái bánh',
            bars: [
              makeBarSpec({ id: 'g1', label: 'Bạn 1', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
              makeBarSpec({ id: 'g2', label: 'Bạn 2', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
              makeBarSpec({ id: 'g3', label: 'Bạn 3', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['g1', 'g2', 'g3'], numericValue: 12, displayLabel: 'Tổng = 12 cái' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Chia đều } 12 \\text{ cho } 3 \\text{ bạn} = ?', '\\text{Mỗi bạn} = ?'],
            fullLatexSteps: ['4 + 4 + 4 = 12', '\\text{Mỗi bạn có } 4\\text{ cái bánh}'],
            finalAnswerLatex: '4\\text{ cái bánh}',
            finalNumericValue: 4,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 10 (30–40 PHÚT · 10 CÂU = 100Đ)
// ============================================================================

export const GRADE1_STAGE10_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage10-final-exam',
  monthLabel: 'Chặng 10',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 10 — Tổng Kết Lớp 1',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 10 (5 Cơ bản + 3 Vận dụng + 2 Trình bày · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // PHẦN A: 5 CÂU CƠ BẢN (10đ × 5 = 50đ)
    {
      id: 'g1s10-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [1, 3],
      prompt: 'Biểu đồ trái cây có: Táo 5 quả, Cam 8 quả, Lê 6 quả. Tổng số quả Táo và Lê là bao nhiêu quả?',
      options: ['10 quả', '11 quả', '12 quả', '13 quả'],
      correctAnswer: '11 quả',
      explanation: '5 + 6 = 11 quả.',
      visualModel: chartModel(
        'Biểu đồ Trái cây',
        {
          itemName: 'quả',
          unitLabel: 'quả',
          actionPrompt: 'Cộng số quả Táo (5) và Lê (6).',
          interactiveRule: 'Tổng = 5 + 6',
          groups: [
            g('s10-ex-a1-a', 'Táo', '🍎', 5, 1, '#EF4444'),
            g('s10-ex-a1-b', 'Cam', '🍊', 8, 1, '#F59E0B'),
            g('s10-ex-a1-c', 'Lê', '🍐', 6, 1, '#10B981'),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'unit_add',
          operands: [5, 6],
          expectedNumericResult: 11,
          resultUnit: 'quả',
          chartItems: [
            { label: 'Táo', value: 5, unit: 'quả', color: '#EF4444' },
            { label: 'Cam', value: 8, unit: 'quả', color: '#F59E0B' },
            { label: 'Lê', value: 6, unit: 'quả', color: '#10B981' },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng Táo và Lê} = 5 \\;?\\; 6', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['5 + 6 = 11\\text{ quả}'],
          finalAnswerLatex: '11\\text{ quả}',
          finalNumericValue: 11,
        }
      ),
    },
    {
      id: 'g1s10-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [6, 7],
      prompt: 'Cục tẩy giá 4 xu, chiếc bút chì giá 6 xu. Bé mua cả 2 món hết bao nhiêu xu?',
      options: ['8 xu', '9 xu', '10 xu', '11 xu'],
      correctAnswer: '10 xu',
      explanation: '4 + 6 = 10 xu.',
      visualModel: barModel(
        'Mua 2 món hàng: 4 + 6',
        {
          itemName: 'xu',
          unitLabel: 'xu',
          actionPrompt: 'Cộng giá cục tẩy (4) và bút chì (6).',
          interactiveRule: 'Tổng tiền = 4 + 6',
          groups: [
            g('s10-ex-a2-a', 'Cục tẩy', '🧽', 4, 1, '#F59E0B'),
            g('s10-ex-a2-b', 'Bút chì', '✏️', 6, 1, '#0284C7'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'xu',
          bars: [
            makeBarSpec({ id: 'a', label: 'Cục tẩy', units: 4, unitValue: 1, displayValue: '4 xu', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Bút chì', units: 6, unitValue: 1, displayValue: '6 xu', color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng tiền} = 4 \\;?\\; 6', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['4 + 6 = 10\\text{ xu}'],
          finalAnswerLatex: '10\\text{ xu}',
          finalNumericValue: 10,
        }
      ),
    },
    {
      id: 'g1s10-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [11, 12],
      prompt: 'Có 3 hộp bút, mỗi hộp có 5 chiếc bút màu. Hỏi có tất cả bao nhiêu chiếc bút màu?',
      options: ['12 chiếc bút màu', '15 chiếc bút màu', '18 chiếc bút màu', '10 chiếc bút màu'],
      correctAnswer: '15 chiếc bút màu',
      explanation: '5 + 5 + 5 = 15 chiếc bút màu.',
      visualModel: barModel(
        '3 hộp bút, mỗi hộp 5 chiếc',
        {
          itemName: 'chiếc bút màu',
          unitLabel: 'chiếc bút màu',
          actionPrompt: 'Cộng lặp 3 hộp bút: 5 + 5 + 5.',
          interactiveRule: '5 + 5 + 5 = 15',
          groups: [
            g('s10-ex-a3-a', 'Hộp 1', '🖍️', 5, 1, '#0284C7'),
            g('s10-ex-a3-b', 'Hộp 2', '🖍️', 5, 1, '#10B981'),
            g('s10-ex-a3-c', 'Hộp 3', '🖍️', 5, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'chiếc bút màu',
          bars: [
            makeBarSpec({ id: 'g1', label: 'Hộp 1', units: 5, unitValue: 1, displayValue: '5 chiếc', color: '#0284C7' }),
            makeBarSpec({ id: 'g2', label: 'Hộp 2', units: 5, unitValue: 1, displayValue: '5 chiếc', color: '#10B981' }),
            makeBarSpec({ id: 'g3', label: 'Hộp 3', units: 5, unitValue: 1, displayValue: '5 chiếc', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['g1', 'g2', 'g3'], numericValue: 15, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 5 \\;?\\; 5 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['5 + 5 + 5 = 15\\text{ chiếc bút màu}'],
          finalAnswerLatex: '15\\text{ chiếc bút màu}',
          finalNumericValue: 15,
        }
      ),
    },
    {
      id: 'g1s10-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [16],
      prompt: 'Tính phép cộng không nhớ: 34 + 25 = ?',
      options: ['57', '58', '59', '69'],
      correctAnswer: '59',
      explanation: 'Hàng đơn vị 4 + 5 = 9, hàng chục 3 + 2 = 5. Vậy 34 + 25 = 59.',
      visualModel: pvModel(
        'Cộng số hai chữ số: 34 + 25',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Cộng hàng đơn vị (4 + 5) rồi hàng chục (3 + 2).',
          interactiveRule: '34 + 25 = 59',
          groups: [
            g('s10-ex-a4-a', 'Số 34', '🧱', 34, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '34' }),
            g('s10-ex-a4-b', 'Số 25', '🧱', 25, 1, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '25' }),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'add_sub',
          primaryNumber: 34,
          secondaryNumber: 25,
          operation: 'add',
          expectedResult: 59,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 34 \\;?\\; 25', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['34 + 25 = 59'],
          finalAnswerLatex: '59',
          finalNumericValue: 59,
        }
      ),
    },
    {
      id: 'g1s10-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [19],
      prompt: 'Tìm số tiếp theo trong dãy đếm cách 5: 5, 10, 15, ?',
      options: ['18', '19', '20', '25'],
      correctAnswer: '20',
      explanation: 'Mỗi số tăng thêm 5 nên 15 + 5 = 20.',
      visualModel: seqModel(
        'Dãy số cách 5: 5, 10, 15, ?',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Cộng thêm 5 từ số 15.',
          interactiveRule: 'Mỗi bước tăng thêm 5',
          groups: [
            g('s10-ex-a5-a', 'Số đầu', '🐸', 5, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '5' }),
            g('s10-ex-a5-b', 'Số cần tìm', '🎯', 20, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [5, 10, 15, 20],
          missingIndex: 3,
          stepLabels: ['+5', '+5', '+5'],
          ruleHint: 'Mỗi bước cộng thêm 5',
          expectedValue: 20,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Quy luật (tăng thêm 5)} \\Rightarrow ?', '\\text{Số cần tìm} = ?'],
          fullLatexSteps: ['15 + 5 = 20'],
          finalAnswerLatex: '20',
          finalNumericValue: 20,
        }
      ),
    },

    // PHẦN B: 3 CÂU VẬN DỤNG THỰC TẾ (10đ × 3 = 30đ)
    {
      id: 'g1s10-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [2, 4],
      prompt: 'Biểu đồ sao thi đua lớp 1A: Tổ 1 có 12 sao, Tổ 2 có 9 sao, Tổ 3 có 7 sao. Hỏi Tổ 1 nhiều hơn Tổ 3 bao nhiêu ngôi sao?',
      options: ['3 ngôi sao', '4 ngôi sao', '5 ngôi sao', '6 ngôi sao'],
      correctAnswer: '5 ngôi sao',
      explanation: '12 − 7 = 5 ngôi sao.',
      visualModel: chartModel(
        'So sánh sao thi đua Tổ 1 và Tổ 3',
        {
          itemName: 'ngôi sao',
          unitLabel: 'ngôi sao',
          actionPrompt: 'Lấy số sao Tổ 1 (12) trừ số sao Tổ 3 (7).',
          interactiveRule: 'Hơn kém = 12 − 7',
          groups: [
            g('s10-ex-b1-a', 'Tổ 1', '⭐', 12, 1, '#F59E0B'),
            g('s10-ex-b1-b', 'Tổ 2', '🌟', 9, 1, '#0284C7'),
            g('s10-ex-b1-c', 'Tổ 3', '✨', 7, 1, '#7C3AED'),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_extremes_diff',
          operands: [12, 7],
          expectedNumericResult: 5,
          resultUnit: 'ngôi sao',
          chartItems: [
            { label: 'Tổ 1', value: 12, unit: 'ngôi sao', color: '#F59E0B' },
            { label: 'Tổ 2', value: 9, unit: 'ngôi sao', color: '#0284C7' },
            { label: 'Tổ 3', value: 7, unit: 'ngôi sao', color: '#7C3AED' },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Hơn kém} = 12 \\;?\\; 7', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['12 - 7 = 5\\text{ ngôi sao}'],
          finalAnswerLatex: '5\\text{ ngôi sao}',
          finalNumericValue: 5,
        }
      ),
    },
    {
      id: 'g1s10-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [8, 9],
      prompt: 'Bé mang tờ 20 nghìn đồng đi mua 1 quyển vở giá 8 nghìn đồng và 1 hộp sữa giá 7 nghìn đồng. Hỏi bé còn thừa bao nhiêu nghìn đồng?',
      options: ['4 nghìn đồng', '5 nghìn đồng', '6 nghìn đồng', '7 nghìn đồng'],
      correctAnswer: '5 nghìn đồng',
      explanation: 'Tổng 2 món là 8 + 7 = 15 nghìn đồng. Bé còn thừa: 20 − 15 = 5 nghìn đồng.',
      visualModel: barModel(
        'Mua 2 món và tính tiền thừa từ 20 nghìn',
        {
          itemName: 'nghìn đồng',
          unitLabel: 'nghìn đồng',
          actionPrompt: 'Cộng 8 nghìn và 7 nghìn rồi lấy 20 nghìn trừ đi.',
          interactiveRule: 'Tiền thừa = 20 − (8 + 7)',
          groups: [
            g('s10-ex-b2-a', 'Quyển vở', '📓', 8, 1, '#F59E0B'),
            g('s10-ex-b2-b', 'Hộp sữa', '🥛', 7, 1, '#EC4899'),
            g('s10-ex-b2-c', 'Tiền thừa', '💵', 5, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'nghìn đồng',
          bars: [
            makeBarSpec({ id: 'p1', label: 'Quyển vở', units: 8, unitValue: 1, displayValue: '8 nghìn', color: '#F59E0B' }),
            makeBarSpec({ id: 'p2', label: 'Hộp sữa', units: 7, unitValue: 1, displayValue: '7 nghìn', color: '#EC4899' }),
            makeBarSpec({ id: 'p3', label: 'Tiền thừa', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['p1', 'p2', 'p3'], numericValue: 20, displayLabel: 'Mang theo = 20 nghìn' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tiền thừa} = 20 \\;?\\; 8 \\;?\\; 7', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['8 + 7 = 15', '20 - 15 = 5\\text{ nghìn đồng}'],
          finalAnswerLatex: '5\\text{ nghìn đồng}',
          finalNumericValue: 5,
        }
      ),
    },
    {
      id: 'g1s10-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [13, 14],
      prompt: 'Cô giáo chia đều 16 cái bánh vào 4 đĩa cho 4 tổ liên hoan tổng kết Lớp 1. Hỏi mỗi đĩa có bao nhiêu cái bánh?',
      options: ['3 cái bánh', '4 cái bánh', '5 cái bánh', '6 cái bánh'],
      correctAnswer: '4 cái bánh',
      explanation: 'Vì 4 + 4 + 4 + 4 = 16 nên mỗi đĩa có 4 cái bánh.',
      visualModel: barModel(
        'Chia đều 16 cái bánh vào 4 đĩa',
        {
          itemName: 'cái bánh',
          unitLabel: 'cái bánh',
          actionPrompt: 'Chia đều 16 cái bánh vào 4 đĩa bằng nhau.',
          interactiveRule: '4 + 4 + 4 + 4 = 16',
          groups: [
            g('s10-ex-b3-a', 'Đĩa 1', '🧁', 4, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            g('s10-ex-b3-b', 'Đĩa 2', '🧁', 4, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
            g('s10-ex-b3-c', 'Đĩa 3', '🧁', 4, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            g('s10-ex-b3-d', 'Đĩa 4', '🧁', 4, 1, '#7C3AED', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'cái bánh',
          bars: [
            makeBarSpec({ id: 'g1', label: 'Đĩa 1', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            makeBarSpec({ id: 'g2', label: 'Đĩa 2', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
            makeBarSpec({ id: 'g3', label: 'Đĩa 3', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            makeBarSpec({ id: 'g4', label: 'Đĩa 4', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#7C3AED' }),
          ],
          totalBracket: { targetBarIds: ['g1', 'g2', 'g3', 'g4'], numericValue: 16, displayLabel: 'Tổng = 16 cái' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Chia đều } 16 \\text{ vào } 4 \\text{ đĩa} = ?', '\\text{Mỗi đĩa} = ?'],
          fullLatexSteps: ['4 + 4 + 4 + 4 = 16', '\\text{Mỗi đĩa có } 4\\text{ cái bánh}'],
          finalAnswerLatex: '4\\text{ cái bánh}',
          finalNumericValue: 4,
        }
      ),
    },

    // PHẦN C: 2 CÂU TRÌNH BÀY (10đ × 2 = 20đ)
    {
      id: 'g1s10-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [9],
      prompt: 'Bé An đưa 10 nghìn đồng để mua 1 cây kem giá 6 nghìn đồng. Cô bán hàng trả lại bé 3 nghìn đồng. Cô trả lại ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì 10 − 6 = 4 nên cô phải trả lại 4 nghìn đồng',
        'Đúng, vì 10 bớt 6 còn 3 nghìn đồng',
        'Sai, vì cô phải trả lại 5 nghìn đồng',
        'Đúng, vì 6 + 3 = 10 nghìn đồng',
      ],
      correctAnswer: 'Sai, vì 10 − 6 = 4 nên cô phải trả lại 4 nghìn đồng',
      explanation: 'Tiền thừa đúng là 10 − 6 = 4 nghìn đồng, nên trả 3 nghìn đồng là sai.',
      reasoningPrompt: 'Hãy giải thích vì sao trả lại 3 nghìn đồng là sai và số tiền thừa đúng là bao nhiêu?',
      reasoningPlaceholder: 'Ví dụ: Sai vì 10 - 6 = ..., nên cô phải trả lại ... nghìn đồng.',
      reasoningKeywords: ['sai', '4', '10', '6'],
      reasoningSampleAnswer: 'Cô trả lại sai vì 10 - 6 = 4, nên số tiền thừa đúng phải là 4 nghìn đồng.',
      visualModel: barModel(
        'Kiểm tra tiền thừa: 10 − 6',
        {
          itemName: 'nghìn đồng',
          unitLabel: 'nghìn đồng',
          actionPrompt: 'Từ 10 nghìn đồng trừ đi 6 nghìn mua kem.',
          interactiveRule: '10 − 6 = 4',
          groups: [
            g('s10-ex-c1-a', 'Cây kem', '🍦', 6, 1, '#F59E0B'),
            g('s10-ex-c1-b', 'Tiền thừa', '💵', 4, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'nghìn đồng',
          bars: [
            makeBarSpec({ id: 'a', label: 'Cây kem', units: 6, unitValue: 1, displayValue: '6 nghìn', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Tiền thừa', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tiền đưa = 10 nghìn' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tiền thừa} = 10 \\;?\\; 6', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['10 - 6 = 4\\text{ nghìn đồng}'],
          finalAnswerLatex: '4\\text{ nghìn đồng}',
          finalNumericValue: 4,
        }
      ),
    },
    {
      id: 'g1s10-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [11, 13],
      prompt: 'Có 3 đĩa táo, mỗi đĩa có 2 quả táo. Bé Nam tính tổng bằng phép cộng 3 + 2 = 5 quả táo. Bé Nam làm ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì 3 đĩa mỗi đĩa 2 quả phải cộng lặp 2 + 2 + 2 = 6 quả táo',
        'Đúng, vì lấy 3 + 2 = 5 quả táo',
        'Sai, vì phải lấy 3 + 3 + 3 = 9 quả táo',
        'Đúng, vì có số 3 và số 2 nên cộng lại',
      ],
      correctAnswer: 'Sai, vì 3 đĩa mỗi đĩa 2 quả phải cộng lặp 2 + 2 + 2 = 6 quả táo',
      explanation: '3 đĩa mỗi đĩa 2 quả nghĩa là 3 nhóm bằng nhau, mỗi nhóm 2 quả: 2 + 2 + 2 = 6 quả táo (không phải 3 + 2).',
      reasoningPrompt: 'Hãy giải thích vì sao bé Nam làm sai và có tất cả bao nhiêu quả táo?',
      reasoningPlaceholder: 'Ví dụ: Bé Nam làm sai vì 3 đĩa mỗi đĩa 2 quả phải tính 2 + 2 + 2 = 6 quả táo.',
      reasoningKeywords: ['sai', '6', '2', '3'],
      reasoningSampleAnswer: 'Bé Nam làm sai vì 3 đĩa mỗi đĩa 2 quả phải cộng lặp 2 + 2 + 2 = 6 quả táo.',
      visualModel: barModel(
        'Kiểm tra 3 đĩa táo, mỗi đĩa 2 quả',
        {
          itemName: 'quả táo',
          unitLabel: 'quả táo',
          actionPrompt: 'Cộng lặp 3 đĩa, mỗi đĩa 2 quả táo.',
          interactiveRule: '2 + 2 + 2 = 6',
          groups: [
            g('s10-ex-c2-a', 'Đĩa 1', '🍎', 2, 1, '#0284C7'),
            g('s10-ex-c2-b', 'Đĩa 2', '🍎', 2, 1, '#10B981'),
            g('s10-ex-c2-c', 'Đĩa 3', '🍎', 2, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'quả táo',
          bars: [
            makeBarSpec({ id: 'g1', label: 'Đĩa 1', units: 2, unitValue: 1, displayValue: '2 quả', color: '#0284C7' }),
            makeBarSpec({ id: 'g2', label: 'Đĩa 2', units: 2, unitValue: 1, displayValue: '2 quả', color: '#10B981' }),
            makeBarSpec({ id: 'g3', label: 'Đĩa 3', units: 2, unitValue: 1, displayValue: '2 quả', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['g1', 'g2', 'g3'], numericValue: 6, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 2 \\;?\\; 2 \\;?\\; 2', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['2 + 2 + 2 = 6\\text{ quả táo}'],
          finalAnswerLatex: '6\\text{ quả táo}',
          finalNumericValue: 6,
        }
      ),
    },
  ],
};
