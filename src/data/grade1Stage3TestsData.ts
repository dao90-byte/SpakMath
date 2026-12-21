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
// BỘ ĐỀ KIỂM TRA CHẶNG 3 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: PHÉP TRỪ TRONG PHẠM VI 10 & GIA ĐÌNH SỐ (FACT FAMILIES)
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15 · 15 phút):
//     3 câu Tính toán (60đ) + 1 câu Trình bày (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 3 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Vận dụng thực tế + 2 Trình bày),
//     phủ đủ cả 4 trụ cột năng lực Chặng 3.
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

export const GRADE1_STAGE3_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1–4)
  {
    id: 'g1-s3-review-test-1',
    monthNumber: 3,
    monthLabel: 'Chặng 3',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Phép Trừ Tách Bớt & Liên Kết Số',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s3-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [1, 2],
        prompt: 'Trên đĩa có 8 quả dâu. Bé ăn mất 3 quả dâu. Hỏi trên đĩa còn lại bao nhiêu quả dâu?',
        options: ['4 quả dâu', '5 quả dâu', '6 quả dâu', '3 quả dâu'],
        correctAnswer: '5 quả dâu',
        explanation: '8 quả bớt đi 3 quả còn: 8 − 3 = 5 quả dâu.',
        visualModel: barModel(
          'Phép trừ tách bớt: 8 − 3',
          {
            itemName: 'quả dâu',
            unitLabel: 'quả dâu',
            actionPrompt: 'Từ 8 quả dâu, bớt đi 3 quả đã ăn.',
            interactiveRule: 'Còn lại = Ban đầu − Đã ăn',
            groups: [
              g('s3-rt1-q1-a', 'Đã ăn', '🍓', 3, 1, '#F59E0B'),
              g('s3-rt1-q1-b', 'Còn lại', '🍓', 5, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quả dâu',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã ăn', units: 3, unitValue: 1, displayValue: '3 quả', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 8, displayLabel: 'Ban đầu = 8 quả' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 8 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 - 3 = 5\\text{ quả dâu}'],
            finalAnswerLatex: '5\\text{ quả dâu}',
            finalNumericValue: 5,
          }
        ),
      },
      {
        id: 'g1s3-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [3],
        prompt: 'Hộp có 10 chiếc bánh. Bé chia cho bạn 4 chiếc. Hỏi trong hộp còn lại bao nhiêu chiếc bánh?',
        options: ['5 chiếc bánh', '6 chiếc bánh', '7 chiếc bánh', '4 chiếc bánh'],
        correctAnswer: '6 chiếc bánh',
        explanation: '10 − 4 = 6 chiếc bánh.',
        visualModel: barModel(
          'Phép trừ từ 10: 10 − 4',
          {
            itemName: 'chiếc bánh',
            unitLabel: 'chiếc bánh',
            actionPrompt: 'Từ 10 chiếc bánh, chia bớt 4 chiếc.',
            interactiveRule: 'Còn lại = 10 − 4',
            groups: [
              g('s3-rt1-q2-a', 'Chia bạn', '🍪', 4, 1, '#F59E0B'),
              g('s3-rt1-q2-b', 'Còn lại', '🧁', 6, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'chiếc bánh',
            bars: [
              makeBarSpec({ id: 'a', label: 'Chia bạn', units: 4, unitValue: 1, displayValue: '4 chiếc', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 6, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Ban đầu = 10 chiếc' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 10 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 - 4 = 6\\text{ chiếc bánh}'],
            finalAnswerLatex: '6\\text{ chiếc bánh}',
            finalNumericValue: 6,
          }
        ),
      },
      {
        id: 'g1s3-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [4],
        prompt: 'Tìm số còn thiếu: 9 − ? = 5',
        options: ['3', '4', '5', '6'],
        correctAnswer: '4',
        explanation: 'Vì 9 − 4 = 5 nên số cần tìm là 4.',
        visualModel: barModel(
          'Tìm số bớt đi: 9 − ? = 5',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Tách 9 thành 5 và phần đã bớt.',
            interactiveRule: 'Số bớt đi = 9 − 5',
            groups: [
              g('s3-rt1-q3-a', 'Số bớt đi', '❓', 4, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
              g('s3-rt1-q3-b', 'Còn lại', '🔵', 5, 1, '#0284C7'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bớt đi', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 5, unitValue: 1, displayValue: '5', color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Ban đầu = 9' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số bớt đi} = 9 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['9 - 5 = 4'],
            finalAnswerLatex: '4',
            finalNumericValue: 4,
          }
        ),
      },
      {
        id: 'g1s3-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'bar_model',
        relatedDayNumbers: [2, 3, 4],
        prompt: 'Bé Bi có 10 viên bi. Bé cho bạn 3 viên bi rồi nói: "Mình còn lại 6 viên bi". Bé Bi nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 10 − 3 = 7 nên bé Bi còn lại 7 viên bi',
          'Đúng, vì 10 bớt 3 còn 6 viên bi',
          'Sai, vì bé Bi còn lại 8 viên bi',
          'Đúng, vì 6 thêm 3 bằng 10',
        ],
        correctAnswer: 'Sai, vì 10 − 3 = 7 nên bé Bi còn lại 7 viên bi',
        explanation: 'Vì 3 và 7 là cặp Bạn thân của 10 (3 + 7 = 10) nên 10 − 3 = 7 viên bi (không phải 6).',
        reasoningPrompt: 'Hãy giải thích vì sao bé Bi tính chưa đúng và bé Bi còn lại đúng bao nhiêu viên bi?',
        reasoningPlaceholder: 'Ví dụ: Bé Bi nói sai vì 10 - 3 = ..., nên bé Bi còn lại ... viên bi.',
        reasoningKeywords: ['sai', '7', '10', '3'],
        reasoningSampleAnswer: 'Bé Bi nói sai vì 10 - 3 = 7, nên bé Bi còn lại 7 viên bi.',
        visualModel: barModel(
          'Kiểm tra 10 − 3',
          {
            itemName: 'viên bi',
            unitLabel: 'viên bi',
            actionPrompt: 'Từ 10 viên bi, bớt đi 3 viên cho bạn.',
            interactiveRule: '10 − 3 = 7',
            groups: [
              g('s3-rt1-q4-a', 'Cho bạn', '🔵', 3, 1, '#F59E0B'),
              g('s3-rt1-q4-b', 'Còn lại', '🔮', 7, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'viên bi',
            bars: [
              makeBarSpec({ id: 'a', label: 'Cho bạn', units: 3, unitValue: 1, displayValue: '3 viên', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Ban đầu = 10 viên' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 10 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 - 3 = 7\\text{ viên bi}'],
            finalAnswerLatex: '7\\text{ viên bi}',
            finalNumericValue: 7,
          }
        ),
      },
    ],
  },

  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1–9)
  {
    id: 'g1-s3-review-test-2',
    monthNumber: 3,
    monthLabel: 'Chặng 3',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Đếm Lùi, Trừ Với 0 & Khung 10',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s3-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [6, 7],
        prompt: 'Chú thỏ đứng ở vạch số 9 trên trục số và nhảy lùi 3 bước. Chú thỏ dừng ở số nào?',
        options: ['5', '6', '7', '8'],
        correctAnswer: '6',
        explanation: 'Đếm lùi 3 bước từ 9: 8, 7, 6. Vậy 9 − 3 = 6.',
        visualModel: seqModel(
          'Đếm lùi từ 9 bớt 3 bước',
          {
            itemName: 'bước',
            unitLabel: 'bước',
            actionPrompt: 'Xuất phát từ 9, nhảy lùi 3 bước trên trục số.',
            interactiveRule: 'Mỗi bước lùi giảm 1 đơn vị',
            groups: [
              g('s3-rt2-q1-a', 'Xuất phát', '🐰', 9, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '9' }),
              g('s3-rt2-q1-b', 'Đích đến', '🎯', 6, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'sequence_pattern',
            patternKind: 'arithmetic',
            terms: [9, 8, 7, 6],
            missingIndex: 3,
            stepLabels: ['-1', '-1', '-1'],
            ruleHint: 'Đếm lùi 3 bước từ 9',
            expectedValue: 6,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Đếm lùi} = 9 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['9 - 3 = 6'],
            finalAnswerLatex: '6',
            finalNumericValue: 6,
          }
        ),
      },
      {
        id: 'g1s3-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [8],
        prompt: 'Tính phép trừ với số 0: 8 − 0 = ?',
        options: ['0', '7', '8', '9'],
        correctAnswer: '8',
        explanation: 'Số nào trừ đi 0 cũng bằng chính số đó: 8 − 0 = 8.',
        visualModel: chartModel(
          'Phép trừ với số 0: 8 − 0',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Không bớt đi đơn vị nào nên kết quả giữ nguyên là 8.',
            interactiveRule: 'a − 0 = a',
            groups: [g('s3-rt2-q2-a', 'Ban đầu', '⭐', 8, 1, '#0284C7')],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [8, 0],
            expectedNumericResult: 8,
            resultUnit: 'đơn vị',
            chartItems: [
              { label: 'Ban đầu', value: 8, unit: 'đơn vị', color: '#0284C7' },
              { label: 'Bớt đi (0)', value: 0, unit: 'đơn vị', color: '#94A3B8' },
              { label: 'Còn lại', value: 8, unit: 'đơn vị', color: '#10B981', masked: true },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 8 \\;?\\; 0', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 - 0 = 8'],
            finalAnswerLatex: '8',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g1s3-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [8],
        prompt: 'Trên đĩa có 7 quả cam, cả nhà ăn hết cả 7 quả. Hỏi trên đĩa còn lại bao nhiêu quả cam?',
        options: ['0 quả cam', '1 quả cam', '2 quả cam', '7 quả cam'],
        correctAnswer: '0 quả cam',
        explanation: 'Một số trừ đi chính nó luôn bằng 0: 7 − 7 = 0 quả cam.',
        visualModel: pvModel(
          'Trừ hết: 7 − 7 = 0',
          {
            itemName: 'quả cam',
            unitLabel: 'quả cam',
            actionPrompt: 'Có 7 quả, ăn hết cả 7 quả thì còn 0 quả.',
            interactiveRule: 'a − a = 0',
            groups: [g('s3-rt2-q3-a', 'Ban đầu', '🍊', 7, 1, '#F59E0B')],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 7,
            secondaryNumber: 7,
            operation: 'subtract',
            expectedResult: 0,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 7 \\;?\\; 7', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['7 - 7 = 0\\text{ quả cam}'],
            finalAnswerLatex: '0\\text{ quả cam}',
            finalNumericValue: 0,
          }
        ),
      },
      {
        id: 'g1s3-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'interval',
        relatedDayNumbers: [8, 9],
        prompt: 'Bé Na nói: "9 trừ 0 bằng 0". Bé Na nói ĐÚNG hay SAI? Hãy giải thích vì sao.',
        options: [
          'Sai, vì trừ 0 là không bớt đi gì cả nên 9 − 0 = 9',
          'Đúng, vì phép tính có số 0 thì kết quả luôn bằng 0',
          'Sai, vì 9 − 0 phải bằng 8',
          'Đúng, vì 9 bớt 0 sẽ hết sạch',
        ],
        correctAnswer: 'Sai, vì trừ 0 là không bớt đi gì cả nên 9 − 0 = 9',
        explanation: 'Trừ đi 0 nghĩa là không lấy bớt đi cái nào, nên số lượng giữ nguyên: 9 − 0 = 9.',
        reasoningPrompt: 'Hãy giải thích ngắn gọn vì sao bé Na nói sai và 9 − 0 bằng bao nhiêu?',
        reasoningPlaceholder: 'Ví dụ: Bé Na nói sai vì trừ 0 là không bớt gì nên 9 - 0 vẫn bằng ...',
        reasoningKeywords: ['sai', '9', '0', 'không'],
        reasoningSampleAnswer: 'Bé Na nói sai vì trừ 0 là không bớt đi cái nào nên 9 - 0 vẫn bằng 9.',
        visualModel: chartModel(
          'Kiểm tra 9 − 0 = 9',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Không bớt gì từ 9 thì vẫn còn nguyên 9.',
            interactiveRule: '9 − 0 = 9',
            groups: [g('s3-rt2-q4-a', 'Ban đầu', '🌟', 9, 1, '#0284C7')],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [9, 0],
            expectedNumericResult: 9,
            resultUnit: 'đơn vị',
            chartItems: [
              { label: 'Ban đầu', value: 9, unit: 'đơn vị', color: '#0284C7' },
              { label: 'Bớt đi (0)', value: 0, unit: 'đơn vị', color: '#94A3B8' },
              { label: 'Còn lại', value: 9, unit: 'đơn vị', color: '#10B981', masked: true },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 9 \\;?\\; 0', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['9 - 0 = 9'],
            finalAnswerLatex: '9',
            finalNumericValue: 9,
          }
        ),
      },
    ],
  },

  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1–14)
  {
    id: 'g1-s3-review-test-3',
    monthNumber: 3,
    monthLabel: 'Chặng 3',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — Gia Đình Số & Trừ Liên Tiếp',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s3-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [11, 12],
        prompt: 'Trong Gia đình số (3, 6, 9), biết 3 + 6 = 9. Hãy tính nhanh 9 − 6 = ?',
        options: ['2', '3', '4', '5'],
        correctAnswer: '3',
        explanation: 'Từ 3 + 6 = 9 suy ra ngay 9 − 6 = 3.',
        visualModel: barModel(
          'Gia đình số (3, 6, 9)',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Từ tổng 9 tách phần 6 để tìm phần còn lại.',
            interactiveRule: '3 + 6 = 9 nên 9 − 6 = 3',
            groups: [
              g('s3-rt3-q1-a', 'Phần 6', '🔵', 6, 1, '#7C3AED'),
              g('s3-rt3-q1-b', 'Phần còn lại', '❓', 3, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Phần 6', units: 6, unitValue: 1, displayValue: '6', color: '#7C3AED' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 3, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tổng = 9' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Kết quả} = 9 \\;?\\; 6', '\\text{Số cần tìm} = ?'],
            fullLatexSteps: ['9 - 6 = 3'],
            finalAnswerLatex: '3',
            finalNumericValue: 3,
          }
        ),
      },
      {
        id: 'g1s3-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [12, 13],
        prompt: 'Sau khi ăn 3 cái bánh, trên đĩa còn lại 5 cái bánh. Hỏi lúc đầu trên đĩa có bao nhiêu cái bánh?',
        options: ['7 cái bánh', '8 cái bánh', '9 cái bánh', '2 cái bánh'],
        correctAnswer: '8 cái bánh',
        explanation: 'Lúc đầu có: 3 + 5 = 8 cái bánh (kiểm tra: 8 − 3 = 5).',
        visualModel: barModel(
          'Tìm số ban đầu: ? − 3 = 5',
          {
            itemName: 'cái bánh',
            unitLabel: 'cái bánh',
            actionPrompt: 'Gộp 3 cái đã ăn và 5 cái còn lại để biết lúc đầu có bao nhiêu.',
            interactiveRule: 'Lúc đầu = Đã ăn + Còn lại',
            groups: [
              g('s3-rt3-q2-a', 'Đã ăn', '🍪', 3, 1, '#F59E0B'),
              g('s3-rt3-q2-b', 'Còn lại', '🧁', 5, 1, '#0284C7'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'cái bánh',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã ăn', units: 3, unitValue: 1, displayValue: '3 cái', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 5, unitValue: 1, displayValue: '5 cái', color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 8, displayLabel: 'Lúc đầu = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Lúc đầu} = 3 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['3 + 5 = 8\\text{ cái bánh}'],
            finalAnswerLatex: '8\\text{ cái bánh}',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g1s3-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [14],
        prompt: 'Tính phép trừ liên tiếp: 10 − 4 − 3 = ?',
        options: ['2', '3', '4', '5'],
        correctAnswer: '3',
        explanation: '10 − 4 = 6, rồi 6 − 3 = 3.',
        visualModel: barModel(
          'Trừ liên tiếp: 10 − 4 − 3',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Bớt 4 rồi bớt tiếp 3 từ 10.',
            interactiveRule: '10 − 4 − 3 = 3',
            groups: [
              g('s3-rt3-q3-a', 'Bớt 4', '🟠', 4, 1, '#F59E0B'),
              g('s3-rt3-q3-b', 'Bớt 3', '🔴', 3, 1, '#EC4899'),
              g('s3-rt3-q3-c', 'Còn lại', '❓', 3, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bớt 4', units: 4, unitValue: 1, displayValue: '4', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Bớt 3', units: 3, unitValue: 1, displayValue: '3', color: '#EC4899' }),
              makeBarSpec({ id: 'c', label: 'Còn lại', units: 3, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b', 'c'], numericValue: 10, displayLabel: 'Ban đầu = 10' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Còn lại} = 10 \\;?\\; 4 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 - 4 = 6', '6 - 3 = 3'],
            finalAnswerLatex: '3',
            finalNumericValue: 3,
          }
        ),
      },
      {
        id: 'g1s3-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'remainder',
        relatedDayNumbers: [11, 13],
        prompt: 'Để kiểm tra phép tính 9 − 4 = 5 có đúng không, bé Minh làm phép cộng 5 + 4 = 9. Cách kiểm tra của bé Minh ĐÚNG hay SAI? Vì sao?',
        options: [
          'Đúng, vì trong Gia đình số (4, 5, 9) ta có 5 + 4 = 9 nên 9 − 4 = 5 là chính xác',
          'Sai, vì không thể dùng phép cộng để kiểm tra phép trừ',
          'Sai, vì 5 + 4 bằng 8 chứ không phải 9',
          'Đúng, nhưng phải lấy 9 + 4 để kiểm tra',
        ],
        correctAnswer: 'Đúng, vì trong Gia đình số (4, 5, 9) ta có 5 + 4 = 9 nên 9 − 4 = 5 là chính xác',
        explanation: 'Phép cộng và phép trừ liên kết chặt chẽ trong Gia đình số: vì 5 + 4 = 9 nên 9 − 4 = 5 là hoàn toàn chính xác.',
        reasoningPrompt: 'Hãy giải thích vì sao cách kiểm tra của bé Minh là đúng?',
        reasoningPlaceholder: 'Ví dụ: Bé Minh làm đúng vì 5 + 4 = 9 nên 9 - 4 = 5 là chính xác.',
        reasoningKeywords: ['đúng', '9', '5', '4'],
        reasoningSampleAnswer: 'Cách kiểm tra của bé Minh đúng vì 5 + 4 = 9 nên phép trừ 9 - 4 = 5 là chính xác.',
        visualModel: barModel(
          'Kiểm tra 9 − 4 = 5 bằng phép cộng 5 + 4 = 9',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Gộp 5 và 4 được đúng 9.',
            interactiveRule: '5 + 4 = 9 ⇔ 9 − 4 = 5',
            groups: [
              g('s3-rt3-q4-a', 'Phần 5', '🔵', 5, 1, '#0284C7'),
              g('s3-rt3-q4-b', 'Phần 4', '🟢', 4, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Phần 5', units: 5, unitValue: 1, displayValue: '5', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Phần 4', units: 4, unitValue: 1, displayValue: '4', color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Kiểm tra} = 5 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['5 + 4 = 9'],
            finalAnswerLatex: '9',
            finalNumericValue: 9,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 3 (30–40 PHÚT · 10 CÂU = 100Đ)
// ============================================================================

export const GRADE1_STAGE3_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage3-final-exam',
  monthLabel: 'Chặng 3',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 3 — Phép Trừ Phạm Vi 10 & Gia Đình Số',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 3 (5 Cơ bản + 3 Vận dụng + 2 Trình bày · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // PHẦN A: 5 CÂU CƠ BẢN
    {
      id: 'g1s3-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [1, 2, 3],
      prompt: 'Trên cây có 9 quả táo. Bé hái xuống 4 quả táo. Hỏi trên cây còn lại bao nhiêu quả táo?',
      options: ['4 quả táo', '5 quả táo', '6 quả táo', '3 quả táo'],
      correctAnswer: '5 quả táo',
      explanation: '9 − 4 = 5 quả táo.',
      visualModel: barModel(
        'Hái táo trên cây: 9 − 4',
        {
          itemName: 'quả táo',
          unitLabel: 'quả táo',
          actionPrompt: 'Từ 9 quả táo, bớt đi 4 quả đã hái.',
          interactiveRule: 'Còn lại = 9 − 4',
          groups: [
            g('s3-ex-a1-a', 'Đã hái', '🍎', 4, 1, '#F59E0B'),
            g('s3-ex-a1-b', 'Còn lại', '🍏', 5, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'quả táo',
          bars: [
            makeBarSpec({ id: 'a', label: 'Đã hái', units: 4, unitValue: 1, displayValue: '4 quả', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Còn lại', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Ban đầu = 9 quả' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 9 \\;?\\; 4', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 - 4 = 5\\text{ quả táo}'],
          finalAnswerLatex: '5\\text{ quả táo}',
          finalNumericValue: 5,
        }
      ),
    },
    {
      id: 'g1s3-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [4],
      prompt: 'Tìm số còn thiếu trong phép trừ: 10 − ? = 6',
      options: ['3', '4', '5', '6'],
      correctAnswer: '4',
      explanation: 'Vì 10 − 4 = 6 nên số cần tìm là 4.',
      visualModel: barModel(
        'Tìm số bớt đi: 10 − ? = 6',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Tách 10 thành 6 và phần cần tìm.',
          interactiveRule: '10 − 6 = 4',
          groups: [
            g('s3-ex-a2-a', 'Cần tìm', '❓', 4, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            g('s3-ex-a2-b', 'Còn lại', '🔵', 6, 1, '#0284C7'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Cần tìm', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Còn lại', units: 6, unitValue: 1, displayValue: '6', color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Ban đầu = 10' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số cần tìm} = 10 \\;?\\; 6', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['10 - 6 = 4'],
          finalAnswerLatex: '4',
          finalNumericValue: 4,
        }
      ),
    },
    {
      id: 'g1s3-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [6, 7],
      prompt: 'Chú ếch đứng ở vạch số 10 và nhảy lùi 3 bước trên trục số. Chú ếch dừng ở số mấy?',
      options: ['6', '7', '8', '5'],
      correctAnswer: '7',
      explanation: 'Đếm lùi 3 bước từ 10: 9, 8, 7. Vậy 10 − 3 = 7.',
      visualModel: seqModel(
        'Đếm lùi trên trục số: 10 − 3',
        {
          itemName: 'bước',
          unitLabel: 'bước',
          actionPrompt: 'Xuất phát từ 10 và lùi 3 bước.',
          interactiveRule: 'Mỗi bước lùi giảm 1 đơn vị',
          groups: [
            g('s3-ex-a3-a', 'Xuất phát', '🐸', 10, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '10' }),
            g('s3-ex-a3-b', 'Đích đến', '🎯', 7, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [10, 9, 8, 7],
          missingIndex: 3,
          stepLabels: ['-1', '-1', '-1'],
          ruleHint: 'Đếm lùi 3 bước từ 10',
          expectedValue: 7,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Đích đến} = 10 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['10 - 3 = 7'],
          finalAnswerLatex: '7',
          finalNumericValue: 7,
        }
      ),
    },
    {
      id: 'g1s3-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [8],
      prompt: 'Tính phép trừ đặc biệt: 6 − 0 = ?',
      options: ['0', '5', '6', '7'],
      correctAnswer: '6',
      explanation: '6 trừ 0 bằng chính 6.',
      visualModel: chartModel(
        'Phép trừ với số 0: 6 − 0',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: '6 trừ 0 giữ nguyên là 6.',
          interactiveRule: 'a − 0 = a',
          groups: [g('s3-ex-a4-a', 'Ban đầu', '⭐', 6, 1, '#0284C7')],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_target_value',
          operands: [6, 0],
          expectedNumericResult: 6,
          resultUnit: 'đơn vị',
          chartItems: [
            { label: 'Ban đầu', value: 6, unit: 'đơn vị', color: '#0284C7' },
            { label: 'Bớt đi (0)', value: 0, unit: 'đơn vị', color: '#94A3B8' },
            { label: 'Còn lại', value: 6, unit: 'đơn vị', color: '#10B981', masked: true },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 6 \\;?\\; 0', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['6 - 0 = 6'],
          finalAnswerLatex: '6',
          finalNumericValue: 6,
        }
      ),
    },
    {
      id: 'g1s3-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [11, 12],
      prompt: 'Trong Gia đình số (2, 7, 9), biết 2 + 7 = 9. Vậy 9 − 7 bằng bao nhiêu?',
      options: ['1', '2', '3', '7'],
      correctAnswer: '2',
      explanation: 'Từ 2 + 7 = 9 suy ra 9 − 7 = 2.',
      visualModel: barModel(
        'Gia đình số (2, 7, 9)',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Tách 7 từ 9 để tìm số còn lại.',
          interactiveRule: '2 + 7 = 9 nên 9 − 7 = 2',
          groups: [
            g('s3-ex-a5-a', 'Phần 7', '🟣', 7, 1, '#7C3AED'),
            g('s3-ex-a5-b', 'Còn lại', '❓', 2, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Phần 7', units: 7, unitValue: 1, displayValue: '7', color: '#7C3AED' }),
            makeBarSpec({ id: 'b', label: 'Còn lại', units: 2, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tổng = 9' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Kết quả} = 9 \\;?\\; 7', '\\text{Số cần tìm} = ?'],
          fullLatexSteps: ['9 - 7 = 2'],
          finalAnswerLatex: '2',
          finalNumericValue: 2,
        }
      ),
    },

    // PHẦN B: 3 CÂU VẬN DỤNG THỰC TẾ
    {
      id: 'g1s3-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [17],
      prompt: 'Bé An có 9 viên bi, bé Bình có 5 viên bi. Hỏi bé An có nhiều hơn bé Bình bao nhiêu viên bi?',
      options: ['3 viên bi', '4 viên bi', '5 viên bi', '6 viên bi'],
      correctAnswer: '4 viên bi',
      explanation: '9 − 5 = 4 viên bi.',
      visualModel: barModel(
        'So sánh số bi của An và Bình',
        {
          itemName: 'viên bi',
          unitLabel: 'viên bi',
          actionPrompt: 'So sánh thanh của An (9) và Bình (5).',
          interactiveRule: 'Phần nhiều hơn = 9 − 5',
          groups: [
            g('s3-ex-b1-a', 'Bé An', '🔮', 9, 1, '#0284C7'),
            g('s3-ex-b1-b', 'Bé Bình', '🔵', 5, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'viên bi',
          bars: [
            makeBarSpec({ id: 'l', label: 'Bé An', units: 9, unitValue: 1, displayValue: '9 viên', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Bé Bình', units: 5, unitValue: 1, displayValue: '5 viên', color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 4, displayLabel: 'Hơn: ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{An hơn Bình} = 9 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 - 5 = 4\\text{ viên bi}'],
          finalAnswerLatex: '4\\text{ viên bi}',
          finalNumericValue: 4,
        }
      ),
    },
    {
      id: 'g1s3-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [18],
      prompt: 'Chị Hoa hái được 10 bông hoa. Em Mai hái ít hơn chị Hoa 3 bông hoa. Hỏi em Mai hái được bao nhiêu bông hoa?',
      options: ['6 bông hoa', '7 bông hoa', '8 bông hoa', '3 bông hoa'],
      correctAnswer: '7 bông hoa',
      explanation: 'Em Mai hái ít hơn chị Hoa 3 bông nên em Mai hái được: 10 − 3 = 7 bông hoa.',
      visualModel: barModel(
        'Tìm số hoa của em Mai',
        {
          itemName: 'bông hoa',
          unitLabel: 'bông hoa',
          actionPrompt: 'Lấy số hoa của chị Hoa (10) bớt đi 3 bông.',
          interactiveRule: 'Hoa của Mai = 10 − 3',
          groups: [
            g('s3-ex-b2-a', 'Chị Hoa', '🌹', 10, 1, '#0284C7'),
            g('s3-ex-b2-b', 'Em Mai', '🌼', 7, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'bông hoa',
          bars: [
            makeBarSpec({ id: 'l', label: 'Chị Hoa', units: 10, unitValue: 1, displayValue: '10 bông', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Em Mai', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 3, displayLabel: 'Ít hơn 3 bông' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Em Mai} = 10 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['10 - 3 = 7\\text{ bông hoa}'],
          finalAnswerLatex: '7\\text{ bông hoa}',
          finalNumericValue: 7,
        }
      ),
    },
    {
      id: 'g1s3-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [14, 16],
      prompt: 'Rổ có 10 quả cam. Buổi sáng bé ăn 2 quả, buổi chiều bé ăn 3 quả. Hỏi trong rổ còn lại bao nhiêu quả cam?',
      options: ['4 quả cam', '5 quả cam', '6 quả cam', '3 quả cam'],
      correctAnswer: '5 quả cam',
      explanation: '10 − 2 = 8, rồi 8 − 3 = 5 quả cam.',
      visualModel: barModel(
        'Trừ liên tiếp: 10 − 2 − 3',
        {
          itemName: 'quả cam',
          unitLabel: 'quả cam',
          actionPrompt: 'Bớt 2 quả buổi sáng và 3 quả buổi chiều từ 10 quả.',
          interactiveRule: 'Còn lại = 10 − 2 − 3',
          groups: [
            g('s3-ex-b3-a', 'Ăn sáng', '🍊', 2, 1, '#F59E0B'),
            g('s3-ex-b3-b', 'Ăn chiều', '🍊', 3, 1, '#EC4899'),
            g('s3-ex-b3-c', 'Còn lại', '❓', 5, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'quả cam',
          bars: [
            makeBarSpec({ id: 'p1', label: 'Ăn sáng', units: 2, unitValue: 1, displayValue: '2 quả', color: '#F59E0B' }),
            makeBarSpec({ id: 'p2', label: 'Ăn chiều', units: 3, unitValue: 1, displayValue: '3 quả', color: '#EC4899' }),
            makeBarSpec({ id: 'p3', label: 'Còn lại', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['p1', 'p2', 'p3'], numericValue: 10, displayLabel: 'Ban đầu = 10 quả' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 10 \\;?\\; 2 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['10 - 2 = 8', '8 - 3 = 5\\text{ quả cam}'],
          finalAnswerLatex: '5\\text{ quả cam}',
          finalNumericValue: 5,
        }
      ),
    },

    // PHẦN C: 2 CÂU TRÌNH BÀY
    {
      id: 'g1s3-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [3, 4],
      prompt: 'Hộp có 8 cái kẹo. Bé Lan ăn 2 cái rồi nói: "Trong hộp còn 5 cái kẹo". Bé Lan nói ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì 8 − 2 = 6 nên trong hộp còn 6 cái kẹo',
        'Đúng, vì 8 bớt 2 còn 5 cái kẹo',
        'Sai, vì trong hộp còn 7 cái kẹo',
        'Đúng, vì 5 + 2 = 8',
      ],
      correctAnswer: 'Sai, vì 8 − 2 = 6 nên trong hộp còn 6 cái kẹo',
      explanation: 'Lấy 8 − 2 = 6 cái kẹo (kiểm tra: 6 + 2 = 8), nên bé Lan nói sai.',
      reasoningPrompt: 'Hãy giải thích vì sao bé Lan nói sai và trong hộp còn lại đúng bao nhiêu cái kẹo?',
      reasoningPlaceholder: 'Ví dụ: Bé Lan nói sai vì 8 - 2 = ..., nên trong hộp còn ... cái kẹo.',
      reasoningKeywords: ['sai', '6', '8', '2'],
      reasoningSampleAnswer: 'Bé Lan nói sai vì 8 - 2 = 6, nên trong hộp còn 6 cái kẹo.',
      visualModel: barModel(
        'Kiểm tra 8 − 2',
        {
          itemName: 'cái kẹo',
          unitLabel: 'cái kẹo',
          actionPrompt: 'Từ 8 cái kẹo, bớt đi 2 cái đã ăn.',
          interactiveRule: '8 − 2 = 6',
          groups: [
            g('s3-ex-c1-a', 'Đã ăn', '🍬', 2, 1, '#F59E0B'),
            g('s3-ex-c1-b', 'Còn lại', '🍭', 6, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'cái kẹo',
          bars: [
            makeBarSpec({ id: 'a', label: 'Đã ăn', units: 2, unitValue: 1, displayValue: '2 cái', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Còn lại', units: 6, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 8, displayLabel: 'Ban đầu = 8 cái' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 8 \\;?\\; 2', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['8 - 2 = 6\\text{ cái kẹo}'],
          finalAnswerLatex: '6\\text{ cái kẹo}',
          finalNumericValue: 6,
        }
      ),
    },
    {
      id: 'g1s3-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [17, 18],
      prompt: 'Bé Nam có 8 quyển vở, bé Hùng có ít hơn bé Nam 3 quyển vở. Để tìm số vở của Hùng, bạn Bo làm phép cộng 8 + 3. Bạn Bo chọn phép tính ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì Hùng có ít hơn nên phải làm phép trừ 8 − 3 = 5 quyển vở',
        'Đúng, vì muốn tìm số vở của Hùng ta lấy 8 + 3 = 11 quyển vở',
        'Sai, vì phải lấy 8 − 2 = 6 quyển vở',
        'Đúng, vì ít hơn nghĩa là cộng thêm 3',
      ],
      correctAnswer: 'Sai, vì Hùng có ít hơn nên phải làm phép trừ 8 − 3 = 5 quyển vở',
      explanation: 'Vì bé Hùng có ÍT HƠN bé Nam 3 quyển nên phải dùng phép trừ: 8 − 3 = 5 quyển vở.',
      reasoningPrompt: 'Hãy giải thích vì sao bạn Bo chọn phép tính sai và bé Hùng có bao nhiêu quyển vở?',
      reasoningPlaceholder: 'Ví dụ: Bạn Bo làm sai vì ít hơn phải dùng phép trừ 8 - 3 = ... quyển vở.',
      reasoningKeywords: ['sai', 'trừ', '5', '8'],
      reasoningSampleAnswer: 'Bạn Bo làm sai vì bé Hùng có ít hơn nên phải dùng phép trừ 8 - 3 = 5 quyển vở.',
      visualModel: barModel(
        'Tìm số vở của bé Hùng',
        {
          itemName: 'quyển vở',
          unitLabel: 'quyển vở',
          actionPrompt: 'Hùng ít hơn Nam 3 quyển -> lấy 8 trừ 3.',
          interactiveRule: 'Số bé = Số lớn − Phần ít hơn',
          groups: [
            g('s3-ex-c2-a', 'Bé Nam', '📘', 8, 1, '#0284C7'),
            g('s3-ex-c2-b', 'Bé Hùng', '📓', 5, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'quyển vở',
          bars: [
            makeBarSpec({ id: 'l', label: 'Bé Nam', units: 8, unitValue: 1, displayValue: '8 quyển', color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Bé Hùng', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 3, displayLabel: 'Ít hơn 3 quyển' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Bé Hùng} = 8 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['8 - 3 = 5\\text{ quyển vở}'],
          finalAnswerLatex: '5\\text{ quyển vở}',
          finalNumericValue: 5,
        }
      ),
    },
  ],
};
