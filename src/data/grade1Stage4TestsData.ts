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
// BỘ ĐỀ KIỂM TRA CHẶNG 4 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: HÌNH HỌC 2D, KHỐI 3D & QUY LUẬT KHÔNG GIAN
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15 · 15 phút):
//     3 câu Tính toán (60đ) + 1 câu Trình bày (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 4 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Vận dụng thực tế + 2 Trình bày),
//     phủ đủ cả 4 trụ cột năng lực Chặng 4.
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

export const GRADE1_STAGE4_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1–4)
  {
    id: 'g1-s4-review-test-1',
    monthNumber: 4,
    monthLabel: 'Chặng 4',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Hình Phẳng 2D & Phân Loại',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s4-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [1, 2],
        prompt: 'Bé vẽ 1 hình vuông và 1 hình tam giác tách rời nhau. Hỏi cả hai hình có tất cả bao nhiêu cạnh thẳng?',
        options: ['6 cạnh', '7 cạnh', '8 cạnh', '5 cạnh'],
        correctAnswer: '7 cạnh',
        explanation: 'Hình vuông có 4 cạnh, hình tam giác có 3 cạnh. Tổng cộng: 4 + 3 = 7 cạnh.',
        visualModel: barModel(
          'Tổng số cạnh của hình vuông và tam giác',
          {
            itemName: 'cạnh',
            unitLabel: 'cạnh',
            actionPrompt: 'Gộp 4 cạnh hình vuông và 3 cạnh hình tam giác.',
            interactiveRule: 'Tổng số cạnh = 4 + 3',
            groups: [
              g('s4-rt1-q1-a', 'Hình vuông', '🟦', 4, 1, '#0284C7'),
              g('s4-rt1-q1-b', 'Tam giác', '🔺', 3, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'cạnh',
            bars: [
              makeBarSpec({ id: 'a', label: 'Hình vuông', units: 4, unitValue: 1, displayValue: '4 cạnh', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Tam giác', units: 3, unitValue: 1, displayValue: '3 cạnh', color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 7, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số cạnh} = 4 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['4 + 3 = 7\\text{ cạnh}'],
            finalAnswerLatex: '7\\text{ cạnh}',
            finalNumericValue: 7,
          }
        ),
      },
      {
        id: 'g1s4-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [3],
        prompt: 'Bức tranh đoàn tàu gồm 3 hình vuông làm toa tàu, 4 hình tròn làm bánh xe và 2 hình tam giác trang trí. Hỏi bức tranh có tất cả bao nhiêu hình?',
        options: ['8 hình', '9 hình', '10 hình', '7 hình'],
        correctAnswer: '9 hình',
        explanation: '3 + 4 = 7, rồi 7 + 2 = 9 hình phẳng.',
        visualModel: barModel(
          'Đếm tổng số hình phẳng trên đoàn tàu',
          {
            itemName: 'hình',
            unitLabel: 'hình',
            actionPrompt: 'Gộp cả 3 nhóm hình: vuông, tròn và tam giác.',
            interactiveRule: 'Tổng = 3 + 4 + 2',
            groups: [
              g('s4-rt1-q2-a', 'Hình vuông', '🟦', 3, 1, '#0284C7'),
              g('s4-rt1-q2-b', 'Hình tròn', '⚪', 4, 1, '#10B981'),
              g('s4-rt1-q2-c', 'Tam giác', '🔺', 2, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'hình',
            bars: [
              makeBarSpec({ id: 'a', label: 'Vuông', units: 3, unitValue: 1, displayValue: '3 hình', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Tròn', units: 4, unitValue: 1, displayValue: '4 hình', color: '#10B981' }),
              makeBarSpec({ id: 'c', label: 'Tam giác', units: 2, unitValue: 1, displayValue: '2 hình', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b', 'c'], numericValue: 9, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số hình} = 3 \\;?\\; 4 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['3 + 4 + 2 = 9\\text{ hình}'],
            finalAnswerLatex: '9\\text{ hình}',
            finalNumericValue: 9,
          }
        ),
      },
      {
        id: 'g1s4-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [4],
        prompt: 'Trên bảng có 8 hình tròn và 5 hình chữ nhật. Hỏi số hình tròn nhiều hơn số hình chữ nhật bao nhiêu hình?',
        options: ['2 hình', '3 hình', '4 hình', '5 hình'],
        correctAnswer: '3 hình',
        explanation: '8 − 5 = 3 hình.',
        visualModel: barModel(
          'So sánh số hình tròn và hình chữ nhật',
          {
            itemName: 'hình',
            unitLabel: 'hình',
            actionPrompt: 'So sánh 8 hình tròn với 5 hình chữ nhật.',
            interactiveRule: 'Nhiều hơn = 8 − 5',
            groups: [
              g('s4-rt1-q3-a', 'Hình tròn', '🔴', 8, 1, '#0284C7'),
              g('s4-rt1-q3-b', 'Chữ nhật', '▭', 5, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'comparison',
            unitReferenceValue: 1,
            unitName: 'hình',
            bars: [
              makeBarSpec({ id: 'l', label: 'Hình tròn', units: 8, unitValue: 1, displayValue: '8 hình', color: '#0284C7' }),
              makeBarSpec({ id: 's', label: 'Chữ nhật', units: 5, unitValue: 1, displayValue: '5 hình', color: '#10B981' }),
            ],
            differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 3, displayLabel: 'Nhiều hơn: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Nhiều hơn} = 8 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 - 5 = 3\\text{ hình}'],
            finalAnswerLatex: '3\\text{ hình}',
            finalNumericValue: 3,
          }
        ),
      },
      {
        id: 'g1s4-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'interval',
        relatedDayNumbers: [1, 2],
        prompt: 'Bé Bo nói: "Hình tròn có 1 cạnh thẳng và hình tam giác có 3 cạnh thẳng". Bé Bo nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì hình tròn có 0 cạnh thẳng (chỉ có đường cong khép kín), còn tam giác có 3 cạnh thẳng',
          'Đúng, vì hình tròn có 1 cạnh thẳng uốn cong lại',
          'Sai, vì hình tam giác có 4 cạnh thẳng',
          'Đúng, vì hình tròn có 1 đỉnh và 1 cạnh',
        ],
        correctAnswer: 'Sai, vì hình tròn có 0 cạnh thẳng (chỉ có đường cong khép kín), còn tam giác có 3 cạnh thẳng',
        explanation: 'Hình tròn được tạo bởi đường cong khép kín nên có 0 cạnh thẳng (không phải 1 cạnh thẳng).',
        reasoningPrompt: 'Hãy giải thích vì sao bé Bo nói sai và hình tròn có bao nhiêu cạnh thẳng?',
        reasoningPlaceholder: 'Ví dụ: Bé Bo nói sai vì hình tròn có 0 cạnh thẳng, chỉ có đường cong khép kín.',
        reasoningKeywords: ['sai', '0', 'hình tròn', 'cong'],
        reasoningSampleAnswer: 'Bé Bo nói sai vì hình tròn chỉ có đường cong khép kín nên có 0 cạnh thẳng.',
        visualModel: pvModel(
          'Kiểm tra số cạnh thẳng của hình tròn',
          {
            itemName: 'cạnh thẳng',
            unitLabel: 'cạnh thẳng',
            actionPrompt: 'Hình tròn không có cạnh thẳng nào (0 cạnh thẳng).',
            interactiveRule: 'Hình tròn có 0 cạnh thẳng',
            groups: [g('s4-rt1-q4-a', 'Tam giác (3 cạnh)', '🔺', 3, 1, '#0284C7')],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 3,
            secondaryNumber: 3,
            operation: 'subtract',
            expectedResult: 0,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số cạnh thẳng hình tròn} = ?'],
            fullLatexSteps: ['3 - 3 = 0\\text{ cạnh thẳng}'],
            finalAnswerLatex: '0\\text{ cạnh thẳng}',
            finalNumericValue: 0,
          }
        ),
      },
    ],
  },

  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1–9)
  {
    id: 'g1-s4-review-test-2',
    monthNumber: 4,
    monthLabel: 'Chặng 4',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Khối Hình 3D Trong Đời Sống',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s4-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [6],
        prompt: 'Một viên xúc xắc dạng khối lập phương có bao nhiêu mặt hình vuông?',
        options: ['4 mặt', '5 mặt', '6 mặt', '8 mặt'],
        correctAnswer: '6 mặt',
        explanation: 'Mỗi khối lập phương có đúng 6 mặt hình vuông bằng nhau.',
        visualModel: chartModel(
          'Số mặt khối lập phương',
          {
            itemName: 'mặt',
            unitLabel: 'mặt',
            actionPrompt: 'Đếm 6 mặt của viên xúc xắc.',
            interactiveRule: 'Khối lập phương có 6 mặt vuông',
            groups: [g('s4-rt2-q1-a', 'Khối lập phương', '🎲', 6, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true })],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [2, 6],
            expectedNumericResult: 6,
            resultUnit: 'mặt',
            chartItems: [
              { label: 'Mặt đáy khối trụ', value: 2, unit: 'mặt', color: '#10B981' },
              { label: 'Mặt lập phương', value: 6, unit: 'mặt', color: '#0284C7', masked: true },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số mặt lập phương} = ?'],
            fullLatexSteps: ['4 + 2 = 6\\text{ mặt}'],
            finalAnswerLatex: '6\\text{ mặt}',
            finalNumericValue: 6,
          }
        ),
      },
      {
        id: 'g1s4-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [8],
        prompt: 'Bé xếp một bậc thang gồm 3 tầng: tầng 1 có 4 khối, tầng 2 có 3 khối, tầng 3 có 2 khối. Hỏi bậc thang có tất cả bao nhiêu khối?',
        options: ['8 khối', '9 khối', '10 khối', '7 khối'],
        correctAnswer: '9 khối',
        explanation: '4 + 3 = 7, rồi 7 + 2 = 9 khối.',
        visualModel: barModel(
          'Đếm tổng số khối của bậc thang',
          {
            itemName: 'khối',
            unitLabel: 'khối',
            actionPrompt: 'Gộp số khối của cả 3 tầng.',
            interactiveRule: 'Tổng = 4 + 3 + 2',
            groups: [
              g('s4-rt2-q2-a', 'Tầng 1', '🧊', 4, 1, '#0284C7'),
              g('s4-rt2-q2-b', 'Tầng 2', '🧊', 3, 1, '#10B981'),
              g('s4-rt2-q2-c', 'Tầng 3', '🧊', 2, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'khối',
            bars: [
              makeBarSpec({ id: 'a', label: 'Tầng 1', units: 4, unitValue: 1, displayValue: '4 khối', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Tầng 2', units: 3, unitValue: 1, displayValue: '3 khối', color: '#10B981' }),
              makeBarSpec({ id: 'c', label: 'Tầng 3', units: 2, unitValue: 1, displayValue: '2 khối', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b', 'c'], numericValue: 9, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số khối} = 4 \\;?\\; 3 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['4 + 3 + 2 = 9\\text{ khối}'],
            finalAnswerLatex: '9\\text{ khối}',
            finalNumericValue: 9,
          }
        ),
      },
      {
        id: 'g1s4-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [9],
        prompt: 'Bé có 10 khối gỗ. Bé dùng 6 khối để xếp tòa tháp. Hỏi bé còn lại bao nhiêu khối gỗ?',
        options: ['3 khối', '4 khối', '5 khối', '6 khối'],
        correctAnswer: '4 khối',
        explanation: '10 − 6 = 4 khối gỗ.',
        visualModel: barModel(
          'Số khối gỗ còn lại: 10 − 6',
          {
            itemName: 'khối',
            unitLabel: 'khối',
            actionPrompt: 'Từ 10 khối gỗ, bớt 6 khối đã xếp tháp.',
            interactiveRule: 'Còn lại = 10 − 6',
            groups: [
              g('s4-rt2-q3-a', 'Đã xếp', '🏢', 6, 1, '#F59E0B'),
              g('s4-rt2-q3-b', 'Còn lại', '🧊', 4, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'khối',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã xếp', units: 6, unitValue: 1, displayValue: '6 khối', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Ban đầu = 10 khối' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 10 \\;?\\; 6', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 - 6 = 4\\text{ khối}'],
            finalAnswerLatex: '4\\text{ khối}',
            finalNumericValue: 4,
          }
        ),
      },
      {
        id: 'g1s4-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'measurement',
        relatedDayNumbers: [6, 7],
        prompt: 'Bé Na muốn xếp 2 khối chồng lên nhau cho thật vững chắc. Bé chọn 2 quả bóng (khối cầu) để chồng lên nhau. Cách chọn của bé Na có HỢP LÝ không? Vì sao?',
        options: [
          'Không hợp lý, vì khối cầu có 0 mặt phẳng nên bị lăn và không chồng vững lên nhau được; nên chọn khối lập phương có 6 mặt phẳng',
          'Hợp lý, vì khối cầu có 6 mặt phẳng nên chồng rất vững',
          'Hợp lý, vì quả bóng không bao giờ lăn',
          'Không hợp lý, vì khối cầu chỉ có 2 mặt phẳng',
        ],
        correctAnswer: 'Không hợp lý, vì khối cầu có 0 mặt phẳng nên bị lăn và không chồng vững lên nhau được; nên chọn khối lập phương có 6 mặt phẳng',
        explanation: 'Khối cầu có 0 mặt phẳng nên rất dễ lăn, không thể xếp chồng vững. Cần chọn khối lập phương (6 mặt phẳng) hoặc khối hộp chữ nhật.',
        reasoningPrompt: 'Hãy giải thích vì sao không thể xếp chồng 2 khối cầu lên nhau và nên chọn khối nào thay thế?',
        reasoningPlaceholder: 'Ví dụ: Không hợp lý vì khối cầu có 0 mặt phẳng nên dễ lăn; nên chọn khối lập phương có 6 mặt phẳng.',
        reasoningKeywords: ['không', 'lăn', '0', 'lập phương'],
        reasoningSampleAnswer: 'Không hợp lý vì khối cầu có 0 mặt phẳng nên dễ lăn; nên chọn khối lập phương có 6 mặt phẳng.',
        visualModel: chartModel(
          'So sánh mặt phẳng của khối lập phương và khối trụ',
          {
            itemName: 'mặt phẳng',
            unitLabel: 'mặt phẳng',
            actionPrompt: 'Khối lập phương có 6 mặt phẳng nên xếp chồng rất vững chắc.',
            interactiveRule: 'Khối lập phương: 6 mặt phẳng',
            groups: [g('s4-rt2-q4-a', 'Lập phương', '🧊', 6, 1, '#0284C7')],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [6, 2],
            expectedNumericResult: 6,
            resultUnit: 'mặt phẳng',
            chartItems: [
              { label: 'Khối lập phương', value: 6, unit: 'mặt phẳng', color: '#0284C7', masked: true },
              { label: 'Khối trụ', value: 2, unit: 'mặt phẳng', color: '#10B981' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số mặt phẳng lập phương} = ?'],
            fullLatexSteps: ['6\\text{ mặt phẳng}'],
            finalAnswerLatex: '6\\text{ mặt phẳng}',
            finalNumericValue: 6,
          }
        ),
      },
    ],
  },

  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1–14)
  {
    id: 'g1-s4-review-test-3',
    monthNumber: 4,
    monthLabel: 'Chặng 4',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — Ghép & Cắt Hình Sáng Tạo',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s4-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [11],
        prompt: 'Mỗi hình vuông được ghép từ 2 mảnh tam giác vuông. Hỏi để ghép 3 hình vuông như vậy cần tất cả bao nhiêu mảnh tam giác?',
        options: ['4 mảnh', '5 mảnh', '6 mảnh', '8 mảnh'],
        correctAnswer: '6 mảnh',
        explanation: '3 hình vuông cần: 2 + 2 + 2 = 6 mảnh tam giác.',
        visualModel: barModel(
          'Ghép 3 hình vuông từ mảnh tam giác',
          {
            itemName: 'mảnh',
            unitLabel: 'mảnh',
            actionPrompt: 'Mỗi hình vuông dùng 2 mảnh tam giác.',
            interactiveRule: 'Tổng = 2 + 2 + 2',
            groups: [
              g('s4-rt3-q1-a', 'Vuông 1', '🔺', 2, 1, '#0284C7'),
              g('s4-rt3-q1-b', 'Vuông 2', '🔺', 2, 1, '#10B981'),
              g('s4-rt3-q1-c', 'Vuông 3', '🔺', 2, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'mảnh',
            bars: [
              makeBarSpec({ id: 'a', label: 'Vuông 1', units: 2, unitValue: 1, displayValue: '2 mảnh', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Vuông 2', units: 2, unitValue: 1, displayValue: '2 mảnh', color: '#10B981' }),
              makeBarSpec({ id: 'c', label: 'Vuông 3', units: 2, unitValue: 1, displayValue: '2 mảnh', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b', 'c'], numericValue: 6, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng mảnh} = 2 \\;?\\; 2 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['2 + 2 + 2 = 6\\text{ mảnh}'],
            finalAnswerLatex: '6\\text{ mảnh}',
            finalNumericValue: 6,
          }
        ),
      },
      {
        id: 'g1s4-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [12],
        prompt: 'Một bộ xếp hình Tangram chuẩn có 7 mảnh. Bé đã xếp 3 mảnh làm đầu chú chó. Hỏi bé còn bao nhiêu mảnh để xếp thân và đuôi chú chó?',
        options: ['3 mảnh', '4 mảnh', '5 mảnh', '2 mảnh'],
        correctAnswer: '4 mảnh',
        explanation: '7 − 3 = 4 mảnh Tangram.',
        visualModel: barModel(
          'Xếp hình chú chó bằng Tangram 7 mảnh',
          {
            itemName: 'mảnh',
            unitLabel: 'mảnh',
            actionPrompt: 'Tách 3 mảnh đã xếp khỏi 7 mảnh Tangram.',
            interactiveRule: 'Còn lại = 7 − 3',
            groups: [
              g('s4-rt3-q2-a', 'Đầu chó', '🐶', 3, 1, '#F59E0B'),
              g('s4-rt3-q2-b', 'Thân & đuôi', '🧩', 4, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'mảnh',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đầu chó', units: 3, unitValue: 1, displayValue: '3 mảnh', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 7, displayLabel: 'Bộ Tangram = 7 mảnh' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 7 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['7 - 3 = 4\\text{ mảnh}'],
            finalAnswerLatex: '4\\text{ mảnh}',
            finalNumericValue: 4,
          }
        ),
      },
      {
        id: 'g1s4-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [13, 14],
        prompt: 'Một chiếc bánh hình chữ nhật được cắt đều thành 8 miếng. Bé ăn 3 miếng và em ăn 2 miếng. Hỏi còn lại bao nhiêu miếng bánh?',
        options: ['2 miếng', '3 miếng', '4 miếng', '5 miếng'],
        correctAnswer: '3 miếng',
        explanation: '8 − 3 = 5, rồi 5 − 2 = 3 miếng bánh.',
        visualModel: barModel(
          'Chia bánh hình chữ nhật: 8 − 3 − 2',
          {
            itemName: 'miếng',
            unitLabel: 'miếng',
            actionPrompt: 'Bớt 3 miếng bé ăn và 2 miếng em ăn từ 8 miếng.',
            interactiveRule: 'Còn lại = 8 − 3 − 2',
            groups: [
              g('s4-rt3-q3-a', 'Bé ăn', '🍰', 3, 1, '#F59E0B'),
              g('s4-rt3-q3-b', 'Em ăn', '🍰', 2, 1, '#EC4899'),
              g('s4-rt3-q3-c', 'Còn lại', '❓', 3, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'miếng',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bé ăn', units: 3, unitValue: 1, displayValue: '3 miếng', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Em ăn', units: 2, unitValue: 1, displayValue: '2 miếng', color: '#EC4899' }),
              makeBarSpec({ id: 'c', label: 'Còn lại', units: 3, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b', 'c'], numericValue: 8, displayLabel: 'Cả bánh = 8 miếng' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 8 \\;?\\; 3 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 - 3 = 5', '5 - 2 = 3\\text{ miếng}'],
            finalAnswerLatex: '3\\text{ miếng}',
            finalNumericValue: 3,
          }
        ),
      },
      {
        id: 'g1s4-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'bar_model',
        relatedDayNumbers: [11, 13],
        prompt: 'Bé Minh có 2 tờ giấy hình vuông. Bé cắt đôi mỗi tờ giấy thành 2 hình tam giác rồi nói: "Mình có tất cả 3 hình tam giác". Bé Minh nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì mỗi tờ cắt được 2 hình tam giác nên 2 tờ cắt được 2 + 2 = 4 hình tam giác',
          'Đúng, vì 2 tờ cộng 1 nhát cắt bằng 3 hình tam giác',
          'Sai, vì 2 tờ cắt đôi chỉ được 2 hình tam giác',
          'Đúng, vì cắt đôi luôn ra 3 mảnh',
        ],
        correctAnswer: 'Sai, vì mỗi tờ cắt được 2 hình tam giác nên 2 tờ cắt được 2 + 2 = 4 hình tam giác',
        explanation: 'Mỗi tờ giấy cắt đôi được 2 hình tam giác, vậy 2 tờ giấy cắt được: 2 + 2 = 4 hình tam giác (không phải 3).',
        reasoningPrompt: 'Hãy giải thích vì sao bé Minh nói sai và bé Minh cắt được đúng bao nhiêu hình tam giác?',
        reasoningPlaceholder: 'Ví dụ: Bé Minh nói sai vì mỗi tờ được 2 tam giác nên 2 tờ được 2 + 2 = 4 hình tam giác.',
        reasoningKeywords: ['sai', '4', '2', 'tam giác'],
        reasoningSampleAnswer: 'Bé Minh nói sai vì mỗi tờ cắt đôi được 2 tam giác nên 2 tờ được 2 + 2 = 4 hình tam giác.',
        visualModel: barModel(
          'Cắt đôi 2 tờ giấy vuông: 2 + 2',
          {
            itemName: 'tam giác',
            unitLabel: 'tam giác',
            actionPrompt: 'Mỗi tờ cắt đôi cho 2 hình tam giác.',
            interactiveRule: '2 + 2 = 4 hình tam giác',
            groups: [
              g('s4-rt3-q4-a', 'Tờ giấy 1', '🔺', 2, 1, '#0284C7'),
              g('s4-rt3-q4-b', 'Tờ giấy 2', '🔺', 2, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'tam giác',
            bars: [
              makeBarSpec({ id: 'a', label: 'Tờ giấy 1', units: 2, unitValue: 1, displayValue: '2 tam giác', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Tờ giấy 2', units: 2, unitValue: 1, displayValue: '2 tam giác', color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 4, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng tam giác} = 2 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['2 + 2 = 4\\text{ tam giác}'],
            finalAnswerLatex: '4\\text{ tam giác}',
            finalNumericValue: 4,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 4 (30–40 PHÚT · 10 CÂU = 100Đ)
// ============================================================================

export const GRADE1_STAGE4_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage4-final-exam',
  monthLabel: 'Chặng 4',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 4 — Hình Học 2D, Khối 3D & Quy Luật Không Gian',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 4 (5 Cơ bản + 3 Vận dụng + 2 Trình bày · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // PHẦN A: 5 CÂU CƠ BẢN (phủ đủ 4 trụ cột)
    {
      id: 'g1s4-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [1, 2],
      prompt: 'Bé xếp 2 hình vuông tách rời nhau bằng que tính. Hỏi bé cần dùng tất cả bao nhiêu que tính?',
      options: ['6 que tính', '7 que tính', '8 que tính', '9 que tính'],
      correctAnswer: '8 que tính',
      explanation: 'Mỗi hình vuông có 4 cạnh nên 2 hình vuông rời cần: 4 + 4 = 8 que tính.',
      visualModel: barModel(
        'Số que tính xếp 2 hình vuông rời',
        {
          itemName: 'que tính',
          unitLabel: 'que tính',
          actionPrompt: 'Mỗi hình vuông cần 4 que tính.',
          interactiveRule: 'Tổng = 4 + 4',
          groups: [
            g('s4-ex-a1-a', 'Vuông 1', '🟦', 4, 1, '#0284C7'),
            g('s4-ex-a1-b', 'Vuông 2', '🟩', 4, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'que tính',
          bars: [
            makeBarSpec({ id: 'a', label: 'Vuông 1', units: 4, unitValue: 1, displayValue: '4 que', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Vuông 2', units: 4, unitValue: 1, displayValue: '4 que', color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 8, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng que tính} = 4 \\;?\\; 4', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['4 + 4 = 8\\text{ que tính}'],
          finalAnswerLatex: '8\\text{ que tính}',
          finalNumericValue: 8,
        }
      ),
    },
    {
      id: 'g1s4-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [3],
      prompt: 'Bức tranh ngôi nhà gồm 1 mái tam giác, 2 cửa sổ hình vuông và 3 hình tròn làm đám mây. Hỏi bức tranh có tất cả bao nhiêu hình phẳng?',
      options: ['5 hình', '6 hình', '7 hình', '8 hình'],
      correctAnswer: '6 hình',
      explanation: '1 + 2 + 3 = 6 hình phẳng.',
      visualModel: barModel(
        'Đếm tổng số hình phẳng trong bức tranh',
        {
          itemName: 'hình',
          unitLabel: 'hình',
          actionPrompt: 'Cộng số lượng 3 loại hình phẳng.',
          interactiveRule: '1 + 2 + 3 = 6',
          groups: [
            g('s4-ex-a2-a', 'Tam giác', '🔺', 1, 1, '#F59E0B'),
            g('s4-ex-a2-b', 'Hình vuông', '🟦', 2, 1, '#0284C7'),
            g('s4-ex-a2-c', 'Hình tròn', '⚪', 3, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'hình',
          bars: [
            makeBarSpec({ id: 'a', label: 'Tam giác', units: 1, unitValue: 1, displayValue: '1 hình', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Vuông', units: 2, unitValue: 1, displayValue: '2 hình', color: '#0284C7' }),
            makeBarSpec({ id: 'c', label: 'Tròn', units: 3, unitValue: 1, displayValue: '3 hình', color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b', 'c'], numericValue: 6, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng số hình} = 1 \\;?\\; 2 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['1 + 2 + 3 = 6\\text{ hình}'],
          finalAnswerLatex: '6\\text{ hình}',
          finalNumericValue: 6,
        }
      ),
    },
    {
      id: 'g1s4-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [6, 7],
      prompt: 'Một hộp sữa dạng khối hộp chữ nhật có tất cả bao nhiêu mặt phẳng?',
      options: ['4 mặt', '5 mặt', '6 mặt', '2 mặt'],
      correctAnswer: '6 mặt',
      explanation: 'Khối hộp chữ nhật có 4 mặt xung quanh và 2 mặt trên – dưới, tổng cộng 6 mặt.',
      visualModel: chartModel(
        'Số mặt của khối hộp chữ nhật',
        {
          itemName: 'mặt',
          unitLabel: 'mặt',
          actionPrompt: 'Đếm 6 mặt phẳng của hộp sữa.',
          interactiveRule: 'Khối hộp chữ nhật có 6 mặt',
          groups: [g('s4-ex-a3-a', 'Hộp chữ nhật', '🧃', 6, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true })],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_target_value',
          operands: [2, 6],
          expectedNumericResult: 6,
          resultUnit: 'mặt',
          chartItems: [
            { label: 'Mặt đáy khối trụ', value: 2, unit: 'mặt', color: '#10B981' },
            { label: 'Hộp chữ nhật', value: 6, unit: 'mặt', color: '#0284C7', masked: true },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số mặt hộp chữ nhật} = ?'],
          fullLatexSteps: ['4 + 2 = 6\\text{ mặt}'],
          finalAnswerLatex: '6\\text{ mặt}',
          finalNumericValue: 6,
        }
      ),
    },
    {
      id: 'g1s4-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [12],
      prompt: 'Bộ xếp hình Tangram chuẩn có tất cả bao nhiêu mảnh ghép?',
      options: ['5 mảnh', '6 mảnh', '7 mảnh', '8 mảnh'],
      correctAnswer: '7 mảnh',
      explanation: 'Bộ Tangram chuẩn gồm 5 tam giác, 1 hình vuông và 1 hình bình hành: 5 + 1 + 1 = 7 mảnh.',
      visualModel: chartModel(
        'Số mảnh bộ Tangram chuẩn',
        {
          itemName: 'mảnh',
          unitLabel: 'mảnh',
          actionPrompt: 'Bộ Tangram chuẩn có 7 mảnh.',
          interactiveRule: '5 + 1 + 1 = 7 mảnh',
          groups: [g('s4-ex-a4-a', 'Bộ Tangram', '🧩', 7, 1, '#7C3AED', { isUnknown: true, hideCountBeforeSolve: true })],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_target_value',
          operands: [5, 7],
          expectedNumericResult: 7,
          resultUnit: 'mảnh',
          chartItems: [
            { label: 'Mảnh tam giác', value: 5, unit: 'mảnh', color: '#F59E0B' },
            { label: 'Cả bộ Tangram', value: 7, unit: 'mảnh', color: '#7C3AED', masked: true },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng mảnh Tangram} = ?'],
          fullLatexSteps: ['5 + 1 + 1 = 7\\text{ mảnh}'],
          finalAnswerLatex: '7\\text{ mảnh}',
          finalNumericValue: 7,
        }
      ),
    },
    {
      id: 'g1s4-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [16, 18],
      prompt: 'Dãy hình lặp ABAB có tổng số hình sau 1, 2, 3, 4 chu kỳ là: 2, 4, 6, ? Hỏi sau 4 chu kỳ có bao nhiêu hình?',
      options: ['7 hình', '8 hình', '9 hình', '10 hình'],
      correctAnswer: '8 hình',
      explanation: 'Mỗi chu kỳ AB thêm 2 hình nên sau 4 chu kỳ có: 6 + 2 = 8 hình.',
      visualModel: seqModel(
        'Quy luật lặp ABAB (+2)',
        {
          itemName: 'hình',
          unitLabel: 'hình',
          actionPrompt: 'Mỗi chu kỳ AB tăng thêm 2 hình.',
          interactiveRule: 'Mỗi bước +2 hình',
          groups: [
            g('s4-ex-a5-a', '3 chu kỳ', '🔴', 6, 1, '#0284C7'),
            g('s4-ex-a5-b', '4 chu kỳ', '🎯', 8, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [2, 4, 6, 8],
          missingIndex: 3,
          stepLabels: ['+2', '+2', '+2'],
          ruleHint: 'Mỗi chu kỳ AB thêm 2 hình',
          expectedValue: 8,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Sau 4 chu kỳ} = 6 \\;?\\; 2', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['6 + 2 = 8\\text{ hình}'],
          finalAnswerLatex: '8\\text{ hình}',
          finalNumericValue: 8,
        }
      ),
    },

    // PHẦN B: 3 CÂU VẬN DỤNG THỰC TẾ
    {
      id: 'g1s4-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [8, 9],
      prompt: 'Bé An xếp tòa tháp cao 9 khối lập phương, bé Bình xếp tòa tháp cao 5 khối lập phương. Hỏi tháp của bé An nhiều hơn tháp của bé Bình bao nhiêu khối?',
      options: ['3 khối', '4 khối', '5 khối', '6 khối'],
      correctAnswer: '4 khối',
      explanation: '9 − 5 = 4 khối lập phương.',
      visualModel: barModel(
        'So sánh tháp khối của An và Bình',
        {
          itemName: 'khối',
          unitLabel: 'khối',
          actionPrompt: 'So sánh 9 khối của An và 5 khối của Bình.',
          interactiveRule: 'Nhiều hơn = 9 − 5',
          groups: [
            g('s4-ex-b1-a', 'Tháp An', '🧊', 9, 1, '#0284C7'),
            g('s4-ex-b1-b', 'Tháp Bình', '🟩', 5, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'khối',
          bars: [
            makeBarSpec({ id: 'l', label: 'Tháp An', units: 9, unitValue: 1, displayValue: '9 khối', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Tháp Bình', units: 5, unitValue: 1, displayValue: '5 khối', color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 4, displayLabel: 'Hơn: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{An hơn Bình} = 9 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 - 5 = 4\\text{ khối}'],
          finalAnswerLatex: '4\\text{ khối}',
          finalNumericValue: 4,
        }
      ),
    },
    {
      id: 'g1s4-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [13, 14],
      prompt: 'Bé có 10 mảnh ghép hình học. Bé dùng 4 mảnh xếp ngôi nhà và 3 mảnh xếp con thuyền. Hỏi bé còn thừa bao nhiêu mảnh ghép?',
      options: ['2 mảnh', '3 mảnh', '4 mảnh', '5 mảnh'],
      correctAnswer: '3 mảnh',
      explanation: '10 − 4 = 6, rồi 6 − 3 = 3 mảnh ghép.',
      visualModel: barModel(
        'Ghép hình còn thừa: 10 − 4 − 3',
        {
          itemName: 'mảnh',
          unitLabel: 'mảnh',
          actionPrompt: 'Bớt 4 mảnh ngôi nhà và 3 mảnh con thuyền từ 10 mảnh.',
          interactiveRule: 'Còn thừa = 10 − 4 − 3',
          groups: [
            g('s4-ex-b2-a', 'Ngôi nhà', '🏠', 4, 1, '#F59E0B'),
            g('s4-ex-b2-b', 'Con thuyền', '⛵', 3, 1, '#EC4899'),
            g('s4-ex-b2-c', 'Còn thừa', '🧩', 3, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'mảnh',
          bars: [
            makeBarSpec({ id: 'p1', label: 'Ngôi nhà', units: 4, unitValue: 1, displayValue: '4 mảnh', color: '#F59E0B' }),
            makeBarSpec({ id: 'p2', label: 'Con thuyền', units: 3, unitValue: 1, displayValue: '3 mảnh', color: '#EC4899' }),
            makeBarSpec({ id: 'p3', label: 'Còn thừa', units: 3, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['p1', 'p2', 'p3'], numericValue: 10, displayLabel: 'Ban đầu = 10 mảnh' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn thừa} = 10 \\;?\\; 4 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['10 - 4 = 6', '6 - 3 = 3\\text{ mảnh}'],
          finalAnswerLatex: '3\\text{ mảnh}',
          finalNumericValue: 3,
        }
      ),
    },
    {
      id: 'g1s4-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [17, 18],
      prompt: 'Bé xếp dãy hình lặp ABC (Tròn – Vuông – Tam giác). Tổng số hình sau 1, 2, 3, 4 chu kỳ là: 3, 6, 9, ? Hỏi sau 4 chu kỳ có bao nhiêu hình?',
      options: ['10 hình', '11 hình', '12 hình', '13 hình'],
      correctAnswer: '12 hình',
      explanation: 'Mỗi chu kỳ ABC thêm 3 hình nên sau 4 chu kỳ có: 9 + 3 = 12 hình.',
      visualModel: seqModel(
        'Đếm hình theo chu kỳ ABC (+3)',
        {
          itemName: 'hình',
          unitLabel: 'hình',
          actionPrompt: 'Mỗi chu kỳ ABC tăng thêm 3 hình.',
          interactiveRule: 'Mỗi bước +3 hình',
          groups: [
            g('s4-ex-b3-a', '3 chu kỳ', '🔺', 9, 1, '#0284C7'),
            g('s4-ex-b3-b', '4 chu kỳ', '🎯', 12, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [3, 6, 9, 12],
          missingIndex: 3,
          stepLabels: ['+3', '+3', '+3'],
          ruleHint: 'Mỗi chu kỳ ABC thêm 3 hình',
          expectedValue: 12,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Sau 4 chu kỳ} = 9 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 + 3 = 12\\text{ hình}'],
          finalAnswerLatex: '12\\text{ hình}',
          finalNumericValue: 12,
        }
      ),
    },

    // PHẦN C: 2 CÂU TRÌNH BÀY
    {
      id: 'g1s4-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [2, 3],
      prompt: 'Bé Lan xếp 2 hình tam giác tách rời nhau rồi nói: "Cả 2 hình có tất cả 8 cạnh". Bé Lan nói ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì mỗi hình tam giác có 3 cạnh nên 2 hình tam giác có 3 + 3 = 6 cạnh',
        'Đúng, vì mỗi hình tam giác có 4 cạnh nên 4 + 4 = 8 cạnh',
        'Sai, vì 2 hình tam giác chỉ có 5 cạnh',
        'Đúng, vì 3 + 3 = 8 cạnh',
      ],
      correctAnswer: 'Sai, vì mỗi hình tam giác có 3 cạnh nên 2 hình tam giác có 3 + 3 = 6 cạnh',
      explanation: 'Mỗi hình tam giác có đúng 3 cạnh thẳng, vậy 2 hình tam giác tách rời có: 3 + 3 = 6 cạnh (không phải 8 cạnh).',
      reasoningPrompt: 'Hãy giải thích vì sao bé Lan nói sai và 2 hình tam giác tách rời có tất cả bao nhiêu cạnh?',
      reasoningPlaceholder: 'Ví dụ: Bé Lan nói sai vì mỗi tam giác có 3 cạnh nên 2 tam giác có 3 + 3 = 6 cạnh.',
      reasoningKeywords: ['sai', '3', '6', 'cạnh'],
      reasoningSampleAnswer: 'Bé Lan nói sai vì mỗi hình tam giác có 3 cạnh nên 2 hình tam giác có 3 + 3 = 6 cạnh.',
      visualModel: barModel(
        'Kiểm tra số cạnh của 2 hình tam giác',
        {
          itemName: 'cạnh',
          unitLabel: 'cạnh',
          actionPrompt: 'Gộp 3 cạnh của tam giác 1 và 3 cạnh của tam giác 2.',
          interactiveRule: '3 + 3 = 6 cạnh',
          groups: [
            g('s4-ex-c1-a', 'Tam giác 1', '🔺', 3, 1, '#0284C7'),
            g('s4-ex-c1-b', 'Tam giác 2', '🔺', 3, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'cạnh',
          bars: [
            makeBarSpec({ id: 'a', label: 'Tam giác 1', units: 3, unitValue: 1, displayValue: '3 cạnh', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Tam giác 2', units: 3, unitValue: 1, displayValue: '3 cạnh', color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 6, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng số cạnh} = 3 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['3 + 3 = 6\\text{ cạnh}'],
          finalAnswerLatex: '6\\text{ cạnh}',
          finalNumericValue: 6,
        }
      ),
    },
    {
      id: 'g1s4-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [6, 7],
      prompt: 'Bé Nam cầm 1 lon nước ngọt (khối trụ) và 1 viên xúc xắc (khối lập phương), rồi nói: "Khối trụ có nhiều mặt phẳng hơn khối lập phương". Bé Nam nói ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì khối trụ chỉ có 2 mặt đáy phẳng còn khối lập phương có 6 mặt phẳng (nhiều hơn 4 mặt)',
        'Đúng, vì khối trụ có 8 mặt phẳng còn lập phương có 6 mặt',
        'Đúng, vì khối trụ và khối lập phương đều có 6 mặt phẳng',
        'Sai, vì khối trụ có 0 mặt phẳng',
      ],
      correctAnswer: 'Sai, vì khối trụ chỉ có 2 mặt đáy phẳng còn khối lập phương có 6 mặt phẳng (nhiều hơn 4 mặt)',
      explanation: 'Khối trụ chỉ có 2 mặt đáy phẳng hình tròn, trong khi khối lập phương có tới 6 mặt phẳng hình vuông (6 > 2).',
      reasoningPrompt: 'Hãy giải thích vì sao bé Nam nói sai bằng cách nêu số mặt phẳng của mỗi khối?',
      reasoningPlaceholder: 'Ví dụ: Bé Nam nói sai vì khối trụ chỉ có 2 mặt phẳng còn khối lập phương có 6 mặt phẳng.',
      reasoningKeywords: ['sai', '2', '6', 'mặt'],
      reasoningSampleAnswer: 'Bé Nam nói sai vì khối trụ chỉ có 2 mặt đáy phẳng còn khối lập phương có 6 mặt phẳng.',
      visualModel: barModel(
        'So sánh số mặt phẳng: Lập phương (6) và Trụ (2)',
        {
          itemName: 'mặt phẳng',
          unitLabel: 'mặt phẳng',
          actionPrompt: 'So sánh 6 mặt phẳng của lập phương với 2 mặt đáy phẳng của khối trụ.',
          interactiveRule: 'Lập phương nhiều hơn trụ: 6 − 2 = 4 mặt',
          groups: [
            g('s4-ex-c2-a', 'Lập phương', '🎲', 6, 1, '#0284C7'),
            g('s4-ex-c2-b', 'Khối trụ', '🥫', 2, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'mặt phẳng',
          bars: [
            makeBarSpec({ id: 'l', label: 'Lập phương', units: 6, unitValue: 1, displayValue: '6 mặt', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Khối trụ', units: 2, unitValue: 1, displayValue: '2 mặt', color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 4, displayLabel: 'Hơn: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Hơn kém} = 6 \\;?\\; 2', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['6 - 2 = 4\\text{ mặt phẳng}'],
          finalAnswerLatex: '4\\text{ mặt phẳng}',
          finalNumericValue: 4,
        }
      ),
    },
  ],
};
