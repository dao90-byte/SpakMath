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
// BỘ ĐỀ KIỂM TRA CHẶNG 6 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: CỘNG TRỪ TRONG PHẠM VI 20 & KỸ THUẬT TRÒN CHỤC (MAKE 10)
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15 · 15 phút):
//     3 câu Tính toán (60đ) + 1 câu Trình bày (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 6 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Vận dụng thực tế + 2 Trình bày),
//     phủ đủ cả 4 trụ cột năng lực Chặng 6.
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

export const GRADE1_STAGE6_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1–4)
  {
    id: 'g1-s6-review-test-1',
    monthNumber: 6,
    monthLabel: 'Chặng 6',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Cộng Qua 10 Bằng Kỹ Thuật Tròn Chục (Make 10)',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s6-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [1],
        prompt: 'Trong giỏ có 9 quả táo đỏ và 5 quả táo xanh. Hỏi trong giỏ có tất cả bao nhiêu quả táo?',
        options: ['13 quả táo', '14 quả táo', '15 quả táo', '12 quả táo'],
        correctAnswer: '14 quả táo',
        explanation: 'Tách 5 = 1 + 4. Gộp 9 + 1 = 10, rồi 10 + 4 = 14 quả táo.',
        visualModel: barModel(
          'Make 10: 9 + 5',
          {
            itemName: 'quả táo',
            unitLabel: 'quả táo',
            actionPrompt: 'Tách 5 thành 1 và 4 để gộp 9 + 1 = 10.',
            interactiveRule: '9 + 1 = 10, 10 + 4 = 14',
            groups: [
              g('s6-rt1-q1-a', 'Táo đỏ', '🍎', 9, 1, '#0284C7'),
              g('s6-rt1-q1-b', 'Táo xanh', '🍏', 5, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quả táo',
            bars: [
              makeBarSpec({ id: 'a', label: 'Táo đỏ', units: 9, unitValue: 1, displayValue: '9 quả', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Táo xanh', units: 5, unitValue: 1, displayValue: '5 quả', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 14, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số táo} = 9 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['9 + 1 = 10', '10 + 4 = 14\\text{ quả táo}'],
            finalAnswerLatex: '14\\text{ quả táo}',
            finalNumericValue: 14,
          }
        ),
      },
      {
        id: 'g1s6-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [2, 3],
        prompt: 'Dùng kỹ thuật Tròn chục tính: 8 + 6 = ?',
        options: ['13', '14', '15', '12'],
        correctAnswer: '14',
        explanation: 'Tách 6 = 2 + 4. Lấy 8 + 2 = 10, rồi 10 + 4 = 14.',
        visualModel: barModel(
          'Make 10: 8 + 6',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Tách 6 thành 2 và 4 để gộp 8 + 2 = 10.',
            interactiveRule: '8 + 2 = 10, 10 + 4 = 14',
            groups: [
              g('s6-rt1-q2-a', 'Số 8', '🔵', 8, 1, '#0284C7'),
              g('s6-rt1-q2-b', 'Số 6', '🟠', 6, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Số 8', units: 8, unitValue: 1, displayValue: '8', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Số 6', units: 6, unitValue: 1, displayValue: '6', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 14, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 8 \\;?\\; 6', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 + 2 = 10', '10 + 4 = 14'],
            finalAnswerLatex: '14',
            finalNumericValue: 14,
          }
        ),
      },
      {
        id: 'g1s6-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [3, 4],
        prompt: 'Tìm số còn thiếu: 7 + ? = 13',
        options: ['5', '6', '7', '8'],
        correctAnswer: '6',
        explanation: '7 thêm 3 bằng 10, thêm 3 nữa bằng 13. Vậy số cần tìm là 3 + 3 = 6.',
        visualModel: barModel(
          'Tìm số hạng: 7 + ? = 13',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Từ 7 đến 10 cần 3, từ 10 đến 13 cần 3.',
            interactiveRule: '7 + 6 = 13',
            groups: [
              g('s6-rt1-q3-a', 'Số 7', '🔵', 7, 1, '#0284C7'),
              g('s6-rt1-q3-b', 'Cần tìm', '❓', 6, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Số 7', units: 7, unitValue: 1, displayValue: '7', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Cần tìm', units: 6, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 13, displayLabel: 'Tổng = 13' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số cần tìm} = 13 \\;?\\; 7', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['13 - 7 = 6'],
            finalAnswerLatex: '6',
            finalNumericValue: 6,
          }
        ),
      },
      {
        id: 'g1s6-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'bar_model',
        relatedDayNumbers: [2, 3],
        prompt: 'Khi tính 8 + 5, bé An tách 5 thành 2 và 3, gộp 8 + 2 = 10 rồi lấy 10 + 3 = 13. Cách làm của bé An ĐÚNG hay SAI? Vì sao?',
        options: [
          'Đúng, vì 8 + 2 = 10 tròn chục rồi cộng thêm 3 bằng 13',
          'Sai, vì 8 + 5 phải bằng 14',
          'Sai, vì không được tách số 5 thành 2 và 3',
          'Đúng, nhưng kết quả phải là 12',
        ],
        correctAnswer: 'Đúng, vì 8 + 2 = 10 tròn chục rồi cộng thêm 3 bằng 13',
        explanation: 'Bé An áp dụng rất chính xác kỹ thuật Tròn chục (Make 10): tách 5 = 2 + 3 để gộp 8 + 2 = 10, rồi 10 + 3 = 13.',
        reasoningPrompt: 'Hãy giải thích vì sao cách tính 8 + 5 của bé An là đúng?',
        reasoningPlaceholder: 'Ví dụ: Bé An làm đúng vì tách 5 thành 2 và 3, gộp 8 + 2 = 10 rồi 10 + 3 = 13.',
        reasoningKeywords: ['đúng', '10', '13', '2'],
        reasoningSampleAnswer: 'Bé An làm đúng vì tách 5 thành 2 và 3, gộp 8 + 2 = 10 rồi cộng 3 bằng 13.',
        visualModel: barModel(
          'Kiểm tra Make 10: 8 + 5',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Gộp 8 với 2 thành 10 rồi cộng tiếp 3.',
            interactiveRule: '8 + 2 = 10, 10 + 3 = 13',
            groups: [
              g('s6-rt1-q4-a', 'Số 8', '🔵', 8, 1, '#0284C7'),
              g('s6-rt1-q4-b', 'Số 5', '🟠', 5, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Số 8', units: 8, unitValue: 1, displayValue: '8', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Số 5', units: 5, unitValue: 1, displayValue: '5', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 13, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 8 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 + 2 = 10', '10 + 3 = 13'],
            finalAnswerLatex: '13',
            finalNumericValue: 13,
          }
        ),
      },
    ],
  },

  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1–9)
  {
    id: 'g1-s6-review-test-2',
    monthNumber: 6,
    monthLabel: 'Chặng 6',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Phép Cộng Đôi & Cộng Không Nhớ Phạm Vi 20',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s6-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [6],
        prompt: 'Mỗi hộp có 8 chiếc bánh quy. Hỏi 2 hộp như thế có tất cả bao nhiêu chiếc bánh quy?',
        options: ['14 chiếc bánh', '16 chiếc bánh', '18 chiếc bánh', '15 chiếc bánh'],
        correctAnswer: '16 chiếc bánh',
        explanation: 'Phép cộng đôi: 8 + 8 = 16 chiếc bánh.',
        visualModel: barModel(
          'Phép cộng đôi: 8 + 8',
          {
            itemName: 'chiếc bánh',
            unitLabel: 'chiếc bánh',
            actionPrompt: 'Gộp 2 hộp mỗi hộp 8 chiếc bánh.',
            interactiveRule: '8 + 8 = 16',
            groups: [
              g('s6-rt2-q1-a', 'Hộp 1', '🍪', 8, 1, '#0284C7'),
              g('s6-rt2-q1-b', 'Hộp 2', '🍪', 8, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'chiếc bánh',
            bars: [
              makeBarSpec({ id: 'a', label: 'Hộp 1', units: 8, unitValue: 1, displayValue: '8 chiếc', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Hộp 2', units: 8, unitValue: 1, displayValue: '8 chiếc', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 16, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số bánh} = 8 \\;?\\; 8', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 + 8 = 16\\text{ chiếc bánh}'],
            finalAnswerLatex: '16\\text{ chiếc bánh}',
            finalNumericValue: 16,
          }
        ),
      },
      {
        id: 'g1s6-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [8],
        prompt: 'Tính phép cộng không nhớ: 13 + 5 = ?',
        options: ['17', '18', '19', '16'],
        correctAnswer: '18',
        explanation: 'Giữ nguyên 1 chục, lấy 3 + 5 = 8 nên 13 + 5 = 18.',
        visualModel: pvModel(
          'Cộng không nhớ: 13 + 5',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Cộng 3 + 5 = 8 rồi ghép với 1 chục.',
            interactiveRule: '13 + 5 = 18',
            groups: [
              g('s6-rt2-q2-a', 'Số 13', '🔵', 13, 1, '#0284C7'),
              g('s6-rt2-q2-b', 'Thêm 5', '🟠', 5, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 13,
            secondaryNumber: 5,
            operation: 'add',
            expectedResult: 18,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 13 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['13 + 5 = 18'],
            finalAnswerLatex: '18',
            finalNumericValue: 18,
          }
        ),
      },
      {
        id: 'g1s6-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [9],
        prompt: 'Tính nhanh bằng cách nhóm tròn 10: 7 + 3 + 6 = ?',
        options: ['15', '16', '17', '14'],
        correctAnswer: '16',
        explanation: 'Nhóm 7 + 3 = 10, rồi lấy 10 + 6 = 16.',
        visualModel: barModel(
          'Cộng 3 số: 7 + 3 + 6',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Gộp 7 + 3 = 10 trước, rồi cộng 6.',
            interactiveRule: '7 + 3 = 10, 10 + 6 = 16',
            groups: [
              g('s6-rt2-q3-a', 'Số 7', '🔵', 7, 1, '#0284C7'),
              g('s6-rt2-q3-b', 'Số 3', '🟢', 3, 1, '#10B981'),
              g('s6-rt2-q3-c', 'Số 6', '🟠', 6, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Số 7', units: 7, unitValue: 1, displayValue: '7', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Số 3', units: 3, unitValue: 1, displayValue: '3', color: '#10B981' }),
              makeBarSpec({ id: 'c', label: 'Số 6', units: 6, unitValue: 1, displayValue: '6', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b', 'c'], numericValue: 16, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 7 \\;?\\; 3 \\;?\\; 6', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['7 + 3 = 10', '10 + 6 = 16'],
            finalAnswerLatex: '16',
            finalNumericValue: 16,
          }
        ),
      },
      {
        id: 'g1s6-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'remainder',
        relatedDayNumbers: [6, 7],
        prompt: 'Để tính 7 + 8, bé Mai dùng phép cộng đôi 7 + 7 = 14 rồi cộng thêm 1 để được 15. Cách làm của bé Mai ĐÚNG hay SAI? Vì sao?',
        options: [
          'Đúng, vì 8 = 7 + 1 nên 7 + 8 = 7 + 7 + 1 = 15',
          'Sai, vì 7 + 8 phải bằng 16',
          'Sai, vì không thể dùng phép cộng đôi cho 7 + 8',
          'Đúng, nhưng 14 thêm 1 phải bằng 13',
        ],
        correctAnswer: 'Đúng, vì 8 = 7 + 1 nên 7 + 8 = 7 + 7 + 1 = 15',
        explanation: 'Vì 8 lớn hơn 7 đúng 1 đơn vị nên 7 + 8 = (7 + 7) + 1 = 14 + 1 = 15. Bé Mai làm hoàn toàn đúng.',
        reasoningPrompt: 'Hãy giải thích vì sao cách dùng phép cộng đôi để tính 7 + 8 của bé Mai là đúng?',
        reasoningPlaceholder: 'Ví dụ: Bé Mai làm đúng vì 7 + 7 = 14, thêm 1 bằng 15.',
        reasoningKeywords: ['đúng', '14', '15', '1'],
        reasoningSampleAnswer: 'Bé Mai làm đúng vì 7 + 7 = 14 rồi cộng thêm 1 bằng 15.',
        visualModel: barModel(
          'Phép cộng gần đôi: 7 + 8',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Dùng 7 + 7 = 14 rồi cộng thêm 1.',
            interactiveRule: '7 + 8 = 14 + 1 = 15',
            groups: [
              g('s6-rt2-q4-a', 'Số 7', '🔵', 7, 1, '#0284C7'),
              g('s6-rt2-q4-b', 'Số 8', '🟠', 8, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Số 7', units: 7, unitValue: 1, displayValue: '7', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Số 8', units: 8, unitValue: 1, displayValue: '8', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 15, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 7 \\;?\\; 8', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['7 + 7 = 14', '14 + 1 = 15'],
            finalAnswerLatex: '15',
            finalNumericValue: 15,
          }
        ),
      },
    ],
  },

  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1–14)
  {
    id: 'g1-s6-review-test-3',
    monthNumber: 6,
    monthLabel: 'Chặng 6',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — Trừ Qua 10 Bằng Cách Tách Số 10 & Trừ Không Nhớ',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s6-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [11],
        prompt: 'Tính phép trừ không nhớ: 17 − 4 = ?',
        options: ['12', '13', '14', '11'],
        correctAnswer: '13',
        explanation: 'Lấy 7 − 4 = 3, giữ nguyên 1 chục nên 17 − 4 = 13.',
        visualModel: pvModel(
          'Trừ không nhớ: 17 − 4',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Trừ phần đơn vị 7 − 4 = 3, giữ nguyên 1 chục.',
            interactiveRule: '17 − 4 = 13',
            groups: [
              g('s6-rt3-q1-a', 'Số 17', '🔵', 17, 1, '#0284C7'),
              g('s6-rt3-q1-b', 'Bớt 4', '🟠', 4, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 17,
            secondaryNumber: 4,
            operation: 'subtract',
            expectedResult: 13,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 17 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['17 - 4 = 13'],
            finalAnswerLatex: '13',
            finalNumericValue: 13,
          }
        ),
      },
      {
        id: 'g1s6-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [12, 13],
        prompt: 'Trên đĩa có 13 quả dâu tây, bé ăn hết 6 quả. Hỏi trên đĩa còn lại bao nhiêu quả dâu tây?',
        options: ['6 quả dâu', '7 quả dâu', '8 quả dâu', '5 quả dâu'],
        correctAnswer: '7 quả dâu',
        explanation: 'Tách 13 = 10 + 3. Lấy 10 − 6 = 4, rồi 4 + 3 = 7 quả dâu.',
        visualModel: barModel(
          'Trừ qua 10: 13 − 6',
          {
            itemName: 'quả dâu',
            unitLabel: 'quả dâu',
            actionPrompt: 'Tách 13 thành 10 và 3, lấy 10 − 6 = 4 rồi cộng 3.',
            interactiveRule: '10 − 6 = 4, 4 + 3 = 7',
            groups: [
              g('s6-rt3-q2-a', 'Đã ăn', '🍓', 6, 1, '#F59E0B'),
              g('s6-rt3-q2-b', 'Còn lại', '🍓', 7, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quả dâu',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã ăn', units: 6, unitValue: 1, displayValue: '6 quả', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 13, displayLabel: 'Ban đầu = 13 quả' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 13 \\;?\\; 6', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['13 = 10 + 3', '10 - 6 = 4', '4 + 3 = 7\\text{ quả dâu}'],
            finalAnswerLatex: '7\\text{ quả dâu}',
            finalNumericValue: 7,
          }
        ),
      },
      {
        id: 'g1s6-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [14],
        prompt: 'Tính bằng cách tách số 10: 17 − 9 = ?',
        options: ['7', '8', '9', '6'],
        correctAnswer: '8',
        explanation: 'Tách 17 = 10 + 7. Lấy 10 − 9 = 1, rồi 1 + 7 = 8.',
        visualModel: barModel(
          'Trừ qua 10: 17 − 9',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Lấy 10 − 9 = 1 rồi cộng với 7.',
            interactiveRule: '10 − 9 = 1, 1 + 7 = 8',
            groups: [
              g('s6-rt3-q3-a', 'Bớt 9', '🟠', 9, 1, '#F59E0B'),
              g('s6-rt3-q3-b', 'Còn lại', '❓', 8, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bớt 9', units: 9, unitValue: 1, displayValue: '9', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 8, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 17, displayLabel: 'Ban đầu = 17' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 17 \\;?\\; 9', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['17 = 10 + 7', '10 - 9 = 1', '1 + 7 = 8'],
            finalAnswerLatex: '8',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g1s6-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'measurement',
        relatedDayNumbers: [13, 14],
        prompt: 'Khi tính 15 − 8, bé Bo tách 15 = 10 + 5, lấy 10 − 8 = 2 rồi nói: "Vậy 15 − 8 = 2". Bé Bo nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì bé Bo quên cộng thêm 5 nên kết quả đúng phải là 2 + 5 = 7',
          'Đúng, vì 10 − 8 = 2 nên 15 − 8 = 2',
          'Sai, vì 15 − 8 bằng 8',
          'Đúng, vì số 5 không cần dùng đến',
        ],
        correctAnswer: 'Sai, vì bé Bo quên cộng thêm 5 nên kết quả đúng phải là 2 + 5 = 7',
        explanation: 'Khi tách 15 = 10 + 5, sau khi lấy 10 − 8 = 2 ta phải cộng lại phần 5 đơn vị lẻ: 2 + 5 = 7.',
        reasoningPrompt: 'Hãy giải thích vì sao bé Bo tính chưa đúng và kết quả đúng của 15 − 8 là bao nhiêu?',
        reasoningPlaceholder: 'Ví dụ: Bé Bo nói sai vì sau khi lấy 10 - 8 = 2 phải cộng thêm 5 để được 7.',
        reasoningKeywords: ['sai', '5', '7', '2'],
        reasoningSampleAnswer: 'Bé Bo nói sai vì sau khi lấy 10 - 8 = 2 còn phải cộng thêm 5 để được kết quả đúng là 7.',
        visualModel: barModel(
          'Kiểm tra 15 − 8',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Tách 15 = 10 + 5; 10 − 8 = 2; 2 + 5 = 7.',
            interactiveRule: '15 − 8 = 7',
            groups: [
              g('s6-rt3-q4-a', 'Bớt 8', '🟠', 8, 1, '#F59E0B'),
              g('s6-rt3-q4-b', 'Còn lại', '🔵', 7, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bớt 8', units: 8, unitValue: 1, displayValue: '8', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 15, displayLabel: 'Ban đầu = 15' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 15 \\;?\\; 8', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['15 = 10 + 5', '10 - 8 = 2', '2 + 5 = 7'],
            finalAnswerLatex: '7',
            finalNumericValue: 7,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 6 (30–40 PHÚT · 10 CÂU = 100Đ)
// ============================================================================

export const GRADE1_STAGE6_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage6-final-exam',
  monthLabel: 'Chặng 6',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 6 — Cộng Trừ Phạm Vi 20 & Kỹ Thuật Make 10',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 6 (5 Cơ bản + 3 Vận dụng + 2 Trình bày · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // PHẦN A: 5 CÂU CƠ BẢN
    {
      id: 'g1s6-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [1, 2],
      prompt: 'Dùng kỹ thuật Tròn chục (Make 10) tính: 9 + 7 = ?',
      options: ['15', '16', '17', '14'],
      correctAnswer: '16',
      explanation: 'Tách 7 = 1 + 6. Gộp 9 + 1 = 10, rồi 10 + 6 = 16.',
      visualModel: barModel(
        'Make 10: 9 + 7',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Tách 7 thành 1 và 6 để gộp 9 + 1 = 10.',
          interactiveRule: '9 + 1 = 10, 10 + 6 = 16',
          groups: [
            g('s6-ex-a1-a', 'Số 9', '🔵', 9, 1, '#0284C7'),
            g('s6-ex-a1-b', 'Số 7', '🟠', 7, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Số 9', units: 9, unitValue: 1, displayValue: '9', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Số 7', units: 7, unitValue: 1, displayValue: '7', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 16, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 9 \\;?\\; 7', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 + 1 = 10', '10 + 6 = 16'],
          finalAnswerLatex: '16',
          finalNumericValue: 16,
        }
      ),
    },
    {
      id: 'g1s6-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [6],
      prompt: 'Tính phép cộng đôi: 9 + 9 = ?',
      options: ['16', '17', '18', '19'],
      correctAnswer: '18',
      explanation: 'Phép cộng đôi: 9 + 9 = 18.',
      visualModel: barModel(
        'Phép cộng đôi: 9 + 9',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Gộp hai nhóm bằng nhau, mỗi nhóm 9 đơn vị.',
          interactiveRule: '9 + 9 = 18',
          groups: [
            g('s6-ex-a2-a', 'Nhóm 1', '⭐', 9, 1, '#0284C7'),
            g('s6-ex-a2-b', 'Nhóm 2', '🌟', 9, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Nhóm 1', units: 9, unitValue: 1, displayValue: '9', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Nhóm 2', units: 9, unitValue: 1, displayValue: '9', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 18, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 9 \\;?\\; 9', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 + 9 = 18'],
          finalAnswerLatex: '18',
          finalNumericValue: 18,
        }
      ),
    },
    {
      id: 'g1s6-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [8],
      prompt: 'Tính phép cộng không nhớ: 14 + 5 = ?',
      options: ['18', '19', '20', '17'],
      correctAnswer: '19',
      explanation: '4 + 5 = 9, ghép với 1 chục thành 19.',
      visualModel: pvModel(
        'Cộng không nhớ: 14 + 5',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Cộng 4 + 5 = 9 rồi ghép với 1 chục.',
          interactiveRule: '14 + 5 = 19',
          groups: [
            g('s6-ex-a3-a', 'Số 14', '🔵', 14, 1, '#0284C7'),
            g('s6-ex-a3-b', 'Thêm 5', '🟠', 5, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'add_sub',
          primaryNumber: 14,
          secondaryNumber: 5,
          operation: 'add',
          expectedResult: 19,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 14 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['14 + 5 = 19'],
          finalAnswerLatex: '19',
          finalNumericValue: 19,
        }
      ),
    },
    {
      id: 'g1s6-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [13, 14],
      prompt: 'Dùng cách tách số 10 tính: 14 − 6 = ?',
      options: ['7', '8', '9', '6'],
      correctAnswer: '8',
      explanation: 'Tách 14 = 10 + 4. Lấy 10 − 6 = 4, rồi 4 + 4 = 8.',
      visualModel: barModel(
        'Trừ qua 10: 14 − 6',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Tách 14 = 10 + 4, lấy 10 − 6 = 4 rồi cộng 4.',
          interactiveRule: '10 − 6 = 4, 4 + 4 = 8',
          groups: [
            g('s6-ex-a4-a', 'Bớt 6', '🟠', 6, 1, '#F59E0B'),
            g('s6-ex-a4-b', 'Còn lại', '🔵', 8, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Bớt 6', units: 6, unitValue: 1, displayValue: '6', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Còn lại', units: 8, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 14, displayLabel: 'Ban đầu = 14' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 14 \\;?\\; 6', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['14 = 10 + 4', '10 - 6 = 4', '4 + 4 = 8'],
          finalAnswerLatex: '8',
          finalNumericValue: 8,
        }
      ),
    },
    {
      id: 'g1s6-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [18],
      prompt: 'Tìm số còn thiếu trong dãy số: 18, 15, 12, ?',
      options: ['8', '9', '10', '11'],
      correctAnswer: '9',
      explanation: 'Mỗi số giảm đi 3 đơn vị: 12 − 3 = 9.',
      visualModel: seqModel(
        'Dãy số giảm đều 3',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Mỗi bước lùi giảm đi 3 đơn vị.',
          interactiveRule: 'Quy luật giảm 3 (−3)',
          groups: [
            g('s6-ex-a5-a', 'Số liền trước', '🐰', 12, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '12' }),
            g('s6-ex-a5-b', 'Số cần tìm', '🎯', 9, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [18, 15, 12, 9],
          missingIndex: 3,
          stepLabels: ['-3', '-3', '-3'],
          ruleHint: 'Mỗi số giảm đi 3 (−3)',
          expectedValue: 9,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số cần tìm} = 12 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['12 - 3 = 9'],
          finalAnswerLatex: '9',
          finalNumericValue: 9,
        }
      ),
    },

    // PHẦN B: 3 CÂU VẬN DỤNG THỰC TẾ
    {
      id: 'g1s6-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [3, 16],
      prompt: 'Bé Lan gấp được 7 chiếc thuyền giấy, bé Minh gấp được 8 chiếc thuyền giấy. Hỏi cả hai bạn gấp được bao nhiêu chiếc thuyền giấy?',
      options: ['14 chiếc thuyền', '15 chiếc thuyền', '16 chiếc thuyền', '13 chiếc thuyền'],
      correctAnswer: '15 chiếc thuyền',
      explanation: '7 + 8 = 15 chiếc thuyền giấy.',
      visualModel: barModel(
        'Gộp số thuyền của Lan và Minh',
        {
          itemName: 'chiếc thuyền',
          unitLabel: 'chiếc thuyền',
          actionPrompt: 'Gộp 7 chiếc của Lan và 8 chiếc của Minh.',
          interactiveRule: '7 + 3 = 10, 10 + 5 = 15',
          groups: [
            g('s6-ex-b1-a', 'Bé Lan', '⛵', 7, 1, '#0284C7'),
            g('s6-ex-b1-b', 'Bé Minh', '🚤', 8, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'chiếc thuyền',
          bars: [
            makeBarSpec({ id: 'a', label: 'Bé Lan', units: 7, unitValue: 1, displayValue: '7 chiếc', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Bé Minh', units: 8, unitValue: 1, displayValue: '8 chiếc', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 15, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng số thuyền} = 7 \\;?\\; 8', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['7 + 3 = 10', '10 + 5 = 15\\text{ chiếc thuyền}'],
          finalAnswerLatex: '15\\text{ chiếc thuyền}',
          finalNumericValue: 15,
        }
      ),
    },
    {
      id: 'g1s6-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [17],
      prompt: 'Bé An có 16 viên bi, bé Bình có 9 viên bi. Hỏi bé An có nhiều hơn bé Bình bao nhiêu viên bi?',
      options: ['6 viên bi', '7 viên bi', '8 viên bi', '5 viên bi'],
      correctAnswer: '7 viên bi',
      explanation: '16 − 9 = 7 viên bi.',
      visualModel: barModel(
        'So sánh số bi của An và Bình',
        {
          itemName: 'viên bi',
          unitLabel: 'viên bi',
          actionPrompt: 'So sánh thanh của An (16) và Bình (9).',
          interactiveRule: 'Phần nhiều hơn = 16 − 9',
          groups: [
            g('s6-ex-b2-a', 'Bé An', '🔮', 16, 1, '#0284C7'),
            g('s6-ex-b2-b', 'Bé Bình', '🔵', 9, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'viên bi',
          bars: [
            makeBarSpec({ id: 'l', label: 'Bé An', units: 16, unitValue: 1, displayValue: '16 viên', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Bé Bình', units: 9, unitValue: 1, displayValue: '9 viên', color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 7, displayLabel: 'Hơn: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{An hơn Bình} = 16 \\;?\\; 9', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['16 - 9 = 7\\text{ viên bi}'],
          finalAnswerLatex: '7\\text{ viên bi}',
          finalNumericValue: 7,
        }
      ),
    },
    {
      id: 'g1s6-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [14, 17],
      prompt: 'Biểu đồ ghi số quả cam thu hoạch: Giỏ A có 18 quả, Giỏ B có 9 quả. Hỏi Giỏ A nhiều hơn Giỏ B bao nhiêu quả cam?',
      options: ['8 quả cam', '9 quả cam', '10 quả cam', '7 quả cam'],
      correctAnswer: '9 quả cam',
      explanation: '18 − 9 = 9 quả cam.',
      visualModel: chartModel(
        'So sánh Giỏ A và Giỏ B',
        {
          itemName: 'quả cam',
          unitLabel: 'quả cam',
          actionPrompt: 'Tìm hiệu giữa Giỏ A (18 quả) và Giỏ B (9 quả).',
          interactiveRule: '18 − 9 = 9',
          groups: [
            g('s6-ex-b3-a', 'Giỏ A', '🍊', 18, 1, '#0284C7'),
            g('s6-ex-b3-b', 'Giỏ B', '🍊', 9, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_extremes_diff',
          operands: [18, 9],
          expectedNumericResult: 9,
          resultUnit: 'quả cam',
          chartItems: [
            { label: 'Giỏ A', value: 18, unit: 'quả cam', color: '#0284C7' },
            { label: 'Giỏ B', value: 9, unit: 'quả cam', color: '#F59E0B' },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Hơn kém} = 18 \\;?\\; 9', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['18 - 9 = 9\\text{ quả cam}'],
          finalAnswerLatex: '9\\text{ quả cam}',
          finalNumericValue: 9,
        }
      ),
    },

    // PHẦN C: 2 CÂU TRÌNH BÀY
    {
      id: 'g1s6-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [1, 2],
      prompt: 'Trong khay có 9 quả trứng, mẹ bỏ thêm 6 quả trứng nữa. Bé Nam nói: "Trong khay có 14 quả trứng". Bé Nam nói ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì 9 + 6 = 9 + 1 + 5 = 15 nên trong khay có 15 quả trứng',
        'Đúng, vì 9 + 6 = 14 quả trứng',
        'Sai, vì trong khay có 16 quả trứng',
        'Đúng, vì 10 + 4 = 14 quả trứng',
      ],
      correctAnswer: 'Sai, vì 9 + 6 = 9 + 1 + 5 = 15 nên trong khay có 15 quả trứng',
      explanation: 'Dùng kỹ thuật Tròn chục: tách 6 = 1 + 5, gộp 9 + 1 = 10 rồi 10 + 5 = 15 quả trứng. Vậy bé Nam nói sai.',
      reasoningPrompt: 'Hãy giải thích vì sao bé Nam nói sai và trong khay có đúng bao nhiêu quả trứng?',
      reasoningPlaceholder: 'Ví dụ: Bé Nam nói sai vì tách 6 thành 1 và 5, gộp 9 + 1 = 10 rồi 10 + 5 = 15 quả trứng.',
      reasoningKeywords: ['sai', '10', '15', '5'],
      reasoningSampleAnswer: 'Bé Nam nói sai vì 9 + 1 = 10 rồi cộng thêm 5 bằng 15 quả trứng.',
      visualModel: barModel(
        'Kiểm tra 9 + 6',
        {
          itemName: 'quả trứng',
          unitLabel: 'quả trứng',
          actionPrompt: 'Tách 6 thành 1 và 5 để gộp 9 + 1 = 10.',
          interactiveRule: '9 + 6 = 15',
          groups: [
            g('s6-ex-c1-a', 'Ban đầu', '🥚', 9, 1, '#0284C7'),
            g('s6-ex-c1-b', 'Bỏ thêm', '🥚', 6, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'quả trứng',
          bars: [
            makeBarSpec({ id: 'a', label: 'Ban đầu', units: 9, unitValue: 1, displayValue: '9 quả', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Bỏ thêm', units: 6, unitValue: 1, displayValue: '6 quả', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 15, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng số trứng} = 9 \\;?\\; 6', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 + 1 = 10', '10 + 5 = 15\\text{ quả trứng}'],
          finalAnswerLatex: '15\\text{ quả trứng}',
          finalNumericValue: 15,
        }
      ),
    },
    {
      id: 'g1s6-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [13, 17],
      prompt: 'Chị Hoa có 14 bông hoa, em Mai có ít hơn chị Hoa 5 bông hoa. Để tìm số hoa của Mai, bạn Bo tính 14 + 5 = 19. Bạn Bo chọn phép tính ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì em Mai có ít hơn nên phải làm phép trừ 14 − 5 = 9 bông hoa',
        'Đúng, vì 14 + 5 = 19 bông hoa',
        'Sai, vì phải lấy 14 − 4 = 10 bông hoa',
        'Đúng, vì ít hơn nghĩa là cộng thêm 5',
      ],
      correctAnswer: 'Sai, vì em Mai có ít hơn nên phải làm phép trừ 14 − 5 = 9 bông hoa',
      explanation: 'Vì em Mai có ÍT HƠN chị Hoa 5 bông nên phải dùng phép trừ: 14 − 5 = 9 bông hoa.',
      reasoningPrompt: 'Hãy giải thích vì sao bạn Bo chọn phép tính sai và em Mai có bao nhiêu bông hoa?',
      reasoningPlaceholder: 'Ví dụ: Bạn Bo làm sai vì em Mai có ít hơn nên phải dùng phép trừ 14 - 5 = 9 bông hoa.',
      reasoningKeywords: ['sai', 'trừ', '9', '14'],
      reasoningSampleAnswer: 'Bạn Bo làm sai vì em Mai có ít hơn nên phải dùng phép trừ 14 - 5 = 9 bông hoa.',
      visualModel: barModel(
        'Tìm số hoa của em Mai',
        {
          itemName: 'bông hoa',
          unitLabel: 'bông hoa',
          actionPrompt: 'Em Mai ít hơn chị Hoa 5 bông -> lấy 14 trừ 5.',
          interactiveRule: 'Số bé = 14 − 5 = 9',
          groups: [
            g('s6-ex-c2-a', 'Chị Hoa', '🌹', 14, 1, '#0284C7'),
            g('s6-ex-c2-b', 'Em Mai', '🌼', 9, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'bông hoa',
          bars: [
            makeBarSpec({ id: 'l', label: 'Chị Hoa', units: 14, unitValue: 1, displayValue: '14 bông', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Em Mai', units: 9, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 5, displayLabel: 'Ít hơn 5 bông' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Em Mai} = 14 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['14 = 10 + 4', '10 - 5 = 5', '5 + 4 = 9\\text{ bông hoa}'],
          finalAnswerLatex: '9\\text{ bông hoa}',
          finalNumericValue: 9,
        }
      ),
    },
  ],
};
