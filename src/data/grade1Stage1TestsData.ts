import type {
  BarModelPictorialSpec,
  CPAConcreteGroup,
  IntervalPictorialSpec,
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
// BỘ ĐỀ KIỂM TRA CHẶNG 1 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
//   • 3 Ngày Kiểm tra Ôn tập:
//       - Ngày 5  (Kiểm tra Ôn tập 1 · 15 phút): Đánh giá Ngày 1–4
//       - Ngày 10 (Kiểm tra Ôn tập 2 · 15 phút): Đánh giá Ngày 1–9 (trọng tâm 6–9)
//       - Ngày 15 (Kiểm tra Ôn tập 3 · 15 phút): Đánh giá Ngày 1–14 (trọng tâm 11–14)
//     Mỗi đề gồm 3 câu Tính toán (60đ) + 1 câu Nghị luận Tư duy (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 1 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Tư duy Olympic + 2 Nghị luận Tư duy),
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

function intervalModel(
  title: string,
  concrete: SingaporeCPASpec['concrete'],
  pictorial: IntervalPictorialSpec,
  abstract: SingaporeCPASpec['abstract']
): InMonthVisualModelConfig {
  return {
    type: 'interval_model',
    title,
    intervalSubtype: pictorial.subtype,
    totalLength: pictorial.totalLength,
    stepLength: pictorial.stepLength,
    intervalsCount: pictorial.intervalsCount,
    objectsCount: pictorial.objectsCount,
    objectIcon: pictorial.objectIcon,
    unitLabel: pictorial.unitLabel,
    cpaSpec: { version: '1.0', domain: 'interval_model', concrete, pictorial, abstract },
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

// ============================================================================
// 3 ĐỀ KIỂM TRA ÔN TẬP (NGÀY 5, NGÀY 10, NGÀY 15)
// ============================================================================

export const GRADE1_STAGE1_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // --------------------------------------------------------------------------
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1 – NGÀY 4)
  // --------------------------------------------------------------------------
  {
    id: 'g1-s1-review-test-1',
    monthNumber: 1,
    monthLabel: 'Chặng 1',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Số 0–10, Khung 10 & So Sánh',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Nghị luận Tư duy (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s1-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [1, 2],
        prompt: 'Hàng trên của Khung 10 có 5 chấm tròn đỏ, hàng dưới có 3 chấm tròn xanh. Hỏi trên Khung 10 có tất cả bao nhiêu chấm tròn?',
        options: ['7 chấm tròn', '8 chấm tròn', '9 chấm tròn', '6 chấm tròn'],
        correctAnswer: '8 chấm tròn',
        explanation: 'Hàng trên có 5 chấm tròn, thêm 3 chấm tròn ở hàng dưới: 5 + 3 = 8 chấm tròn.',
        visualModel: barModel(
          'Khung 10: 5 chấm và thêm 3 chấm',
          {
            itemName: 'chấm tròn',
            unitLabel: 'chấm tròn',
            actionPrompt: 'Gộp 5 chấm hàng trên và 3 chấm hàng dưới trên Khung 10.',
            interactiveRule: 'Đếm tiếp từ 5 thêm 3 đơn vị',
            groups: [
              g('rt1-q1-a', 'Hàng trên', '🔴', 5, 1, '#EF4444'),
              g('rt1-q1-b', 'Hàng dưới', '🔵', 3, 1, '#0284C7'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'chấm tròn',
            bars: [
              makeBarSpec({ id: 'a', label: 'Hàng trên', units: 5, unitValue: 1, displayValue: '5 chấm', color: '#EF4444' }),
              makeBarSpec({ id: 'b', label: 'Hàng dưới', units: 3, unitValue: 1, displayValue: '3 chấm', color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 8, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng chấm tròn} = 5 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['5 + 3 = 8\\text{ chấm tròn}'],
            finalAnswerLatex: '8\\text{ chấm tròn}',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g1s1-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [3],
        prompt: 'Bé Bi có 9 viên bi, bé Na có 4 viên bi. Hỏi bé Bi có nhiều hơn bé Na bao nhiêu viên bi?',
        options: ['4 viên bi', '5 viên bi', '6 viên bi', '3 viên bi'],
        correctAnswer: '5 viên bi',
        explanation: 'Bé Bi nhiều hơn bé Na: 9 − 4 = 5 viên bi.',
        visualModel: barModel(
          'So sánh số bi của Bi và Na',
          {
            itemName: 'viên bi',
            unitLabel: 'viên bi',
            actionPrompt: 'Xếp thẳng hàng số bi của Bi và Na để thấy phần nhiều hơn.',
            interactiveRule: 'Phần nhiều hơn = Số lớn − Số bé',
            groups: [
              g('rt1-q2-a', 'Bé Bi', '🔮', 9, 1, '#0284C7'),
              g('rt1-q2-b', 'Bé Na', '🔮', 4, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'comparison',
            unitReferenceValue: 1,
            unitName: 'viên bi',
            bars: [
              makeBarSpec({ id: 'l', label: 'Bé Bi', units: 9, unitValue: 1, displayValue: '9 viên bi', color: '#0284C7' }),
              makeBarSpec({ id: 's', label: 'Bé Na', units: 4, unitValue: 1, displayValue: '4 viên bi', color: '#10B981' }),
            ],
            differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 5, displayLabel: 'Hơn: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Bi hơn Na} = 9 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['9 - 4 = 5\\text{ viên bi}'],
            finalAnswerLatex: '5\\text{ viên bi}',
            finalNumericValue: 5,
          }
        ),
      },
      {
        id: 'g1s1-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [4],
        prompt: 'Đếm ngược từng 1 đơn vị: 10, 9, 8, ?, 6. Số cần điền vào dấu ? là số nào?',
        options: ['5', '7', '8', '4'],
        correctAnswer: '7',
        explanation: 'Số liền trước của 8 là 8 − 1 = 7.',
        visualModel: seqModel(
          'Đếm ngược trên trục số 6–10',
          {
            itemName: 'số',
            unitLabel: 'bước',
            actionPrompt: 'Đếm lùi 1 đơn vị từ số 8.',
            interactiveRule: 'Mỗi bước giảm đi 1 đơn vị',
            groups: [
              g('rt1-q3-a', 'Số đứng trước', '🔢', 8, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '8' }),
              g('rt1-q3-b', 'Số cần tìm', '❓', 7, 1, '#7C3AED', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'sequence_pattern',
            patternKind: 'arithmetic',
            terms: [10, 9, 8, 7, 6],
            missingIndex: 3,
            stepLabels: ['-1', '-1', '-1', '-1'],
            ruleHint: 'Mỗi bước đếm lùi bớt 1 đơn vị',
            expectedValue: 7,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số liền trước của } 8 = 8 \\;?\\; 1', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 - 1 = 7'],
            finalAnswerLatex: '7',
            finalNumericValue: 7,
          }
        ),
      },
      {
        id: 'g1s1-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'measurement',
        relatedDayNumbers: [2, 3, 4],
        prompt: 'Nghị luận Tư duy: Giỏ A có 8 quả táo, giỏ B có 5 quả táo. Bé Nam nói: "Chỉ cần thêm 2 quả táo vào giỏ B là hai giỏ bằng nhau". Bé Nam nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì giỏ A hơn giỏ B 3 quả nên cần thêm 3 quả táo vào giỏ B',
          'Đúng, vì 5 thêm 2 là bằng 8 quả táo',
          'Sai, vì cần thêm 4 quả táo vào giỏ B mới bằng nhau',
          'Đúng, vì hai giỏ chỉ lệch nhau 2 quả táo',
        ],
        correctAnswer: 'Sai, vì giỏ A hơn giỏ B 3 quả nên cần thêm 3 quả táo vào giỏ B',
        explanation: 'Giỏ A có 8 quả, giỏ B có 5 quả. Nếu thêm 2 quả vào giỏ B thì giỏ B chỉ có 5 + 2 = 7 quả (chưa bằng 8). Phải thêm 8 − 5 = 3 quả mới bằng nhau.',
        reasoningPrompt: 'Hãy giải thích ngắn gọn vì sao bé Nam nói chưa đúng và cần thêm bao nhiêu quả táo vào giỏ B để hai giỏ bằng nhau?',
        reasoningPlaceholder: 'Ví dụ: Bé Nam nói sai vì lấy 8 trừ 5 bằng ..., nên cần thêm ... quả táo...',
        reasoningKeywords: ['sai', '3', '8', '5'],
        reasoningSampleAnswer: 'Bé Nam nói sai vì 8 - 5 = 3, nên cần thêm 3 quả táo vào giỏ B để hai giỏ bằng nhau.',
        visualModel: barModel(
          'So sánh hai giỏ táo để làm bằng nhau',
          {
            itemName: 'quả táo',
            unitLabel: 'quả táo',
            actionPrompt: 'So sánh số táo của Giỏ A (8) và Giỏ B (5) để tìm số quả cần thêm.',
            interactiveRule: 'Số quả cần thêm = Giỏ lớn − Giỏ bé',
            groups: [
              g('rt1-q4-a', 'Giỏ A', '🍎', 8, 1, '#0284C7'),
              g('rt1-q4-b', 'Giỏ B', '🍏', 5, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'comparison',
            unitReferenceValue: 1,
            unitName: 'quả táo',
            bars: [
              makeBarSpec({ id: 'a', label: 'Giỏ A', units: 8, unitValue: 1, displayValue: '8 quả', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Giỏ B', units: 5, unitValue: 1, displayValue: '5 quả', color: '#10B981' }),
            ],
            differenceBracket: { longerBarId: 'a', shorterBarId: 'b', numericValue: 3, displayLabel: 'Cần thêm: ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số táo cần thêm} = 8 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['8 - 5 = 3\\text{ quả táo}'],
            finalAnswerLatex: '3\\text{ quả táo}',
            finalNumericValue: 3,
          }
        ),
      },
    ],
  },

  // --------------------------------------------------------------------------
  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1 – NGÀY 9, TRỌNG TÂM NGÀY 6–9)
  // --------------------------------------------------------------------------
  {
    id: 'g1-s1-review-test-2',
    monthNumber: 1,
    monthLabel: 'Chặng 1',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Liên Kết Số (Number Bonds) Đến 7',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Nghị luận Tư duy (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s1-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [6, 7],
        prompt: 'Liên kết số 7: Toàn thể là 7 ngôi sao. Một phần có 3 ngôi sao. Hỏi phần còn lại có bao nhiêu ngôi sao?',
        options: ['3 ngôi sao', '4 ngôi sao', '5 ngôi sao', '2 ngôi sao'],
        correctAnswer: '4 ngôi sao',
        explanation: '7 gồm 3 và 4. Vậy phần còn lại có 7 − 3 = 4 ngôi sao.',
        visualModel: barModel(
          'Liên kết số 7: Tách thành 3 và ?',
          {
            itemName: 'ngôi sao',
            unitLabel: 'ngôi sao',
            actionPrompt: 'Tách 7 ngôi sao thành phần 3 sao và phần còn lại.',
            interactiveRule: 'Phần còn lại = Toàn thể − Phần đã biết',
            groups: [
              g('rt2-q1-a', 'Phần 1', '⭐', 3, 1, '#0284C7'),
              g('rt2-q1-b', 'Phần còn lại', '🌟', 4, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'ngôi sao',
            bars: [
              makeBarSpec({ id: 'a', label: 'Phần 1', units: 3, unitValue: 1, displayValue: '3 sao', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Phần còn lại', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 7, displayLabel: 'Toàn thể = 7 sao' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Phần còn lại} = 7 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['7 - 3 = 4\\text{ ngôi sao}'],
            finalAnswerLatex: '4\\text{ ngôi sao}',
            finalNumericValue: 4,
          }
        ),
      },
      {
        id: 'g1s1-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [7, 8],
        prompt: 'Trong đĩa có 6 chiếc bánh gồm bánh sô-cô-la và bánh dâu. Biết có 2 chiếc bánh dâu. Hỏi có bao nhiêu chiếc bánh sô-cô-la?',
        options: ['3 chiếc bánh', '4 chiếc bánh', '5 chiếc bánh', '2 chiếc bánh'],
        correctAnswer: '4 chiếc bánh',
        explanation: '6 gồm 2 và 4. Số bánh sô-cô-la là: 6 − 2 = 4 chiếc bánh.',
        visualModel: barModel(
          'Liên kết số 6: Bánh sô-cô-la & Bánh dâu',
          {
            itemName: 'chiếc bánh',
            unitLabel: 'chiếc bánh',
            actionPrompt: 'Tách 6 chiếc bánh thành 2 bánh dâu và phần bánh sô-cô-la.',
            interactiveRule: 'Toàn thể = Phần 1 + Phần 2',
            groups: [
              g('rt2-q2-a', 'Bánh sô-cô-la', '🍫', 4, 1, '#7C3AED', { isUnknown: true, hideCountBeforeSolve: true }),
              g('rt2-q2-b', 'Bánh dâu', '🍓', 2, 1, '#EC4899'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'chiếc bánh',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bánh sô-cô-la', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#7C3AED' }),
              makeBarSpec({ id: 'b', label: 'Bánh dâu', units: 2, unitValue: 1, displayValue: '2 chiếc', color: '#EC4899' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 6, displayLabel: 'Tổng = 6 chiếc bánh' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Bánh sô-cô-la} = 6 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['6 - 2 = 4\\text{ chiếc bánh}'],
            finalAnswerLatex: '4\\text{ chiếc bánh}',
            finalNumericValue: 4,
          }
        ),
      },
      {
        id: 'g1s1-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [3, 9],
        prompt: 'Lan có 7 quyển truyện. Lan cho em 2 quyển và cho bạn 2 quyển. Hỏi Lan còn lại bao nhiêu quyển truyện?',
        options: ['2 quyển truyện', '3 quyển truyện', '4 quyển truyện', '5 quyển truyện'],
        correctAnswer: '3 quyển truyện',
        explanation: 'Lan đã cho tất cả 2 + 2 = 4 quyển. Lan còn lại: 7 − 4 = 3 quyển truyện.',
        visualModel: barModel(
          'Bài toán 2 bước: Tách số 7',
          {
            itemName: 'quyển truyện',
            unitLabel: 'quyển truyện',
            actionPrompt: 'Gộp số truyện đã cho (2 và 2) rồi tách khỏi 7 quyển ban đầu.',
            interactiveRule: 'Còn lại = Ban đầu − Tổng đã cho',
            groups: [
              g('rt2-q3-a', 'Đã cho (2 và 2)', '🎁', 4, 1, '#0284C7', { beforeSolveBadge: '2 và 2' }),
              g('rt2-q3-b', 'Còn lại', '📘', 3, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quyển truyện',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã cho', units: 4, unitValue: 1, displayValue: '2 và 2', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Còn lại', units: 3, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 7, displayLabel: 'Ban đầu = 7 quyển' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Đã cho} = 2 \\;?\\; 2', '\\text{Còn lại} = ?'],
            fullLatexSteps: ['2 + 2 = 4\\text{ quyển}', '7 - 4 = 3\\text{ quyển truyện}'],
            finalAnswerLatex: '3\\text{ quyển truyện}',
            finalNumericValue: 3,
          }
        ),
      },
      {
        id: 'g1s1-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'bar_model',
        relatedDayNumbers: [6, 7, 8, 9],
        prompt: 'Nghị luận Tư duy: Bé An muốn tách 6 quả bóng vào 2 rổ sao cho hai rổ có số bóng BẰNG NHAU. Bé An đặt 4 quả vào rổ 1 và 2 quả vào rổ 2. Cách chia của An đúng chưa? An cần chuyển mấy quả từ rổ 1 sang rổ 2 để hai rổ bằng nhau?',
        options: [
          'Chưa đúng, cần chuyển 1 quả từ rổ 1 sang rổ 2 để mỗi rổ có 3 quả',
          'Đúng rồi, vì 4 + 2 = 6 quả bóng',
          'Chưa đúng, cần chuyển 2 quả từ rổ 1 sang rổ 2',
          'Chưa đúng, vì 6 không thể chia đều thành 2 phần bằng nhau',
        ],
        correctAnswer: 'Chưa đúng, cần chuyển 1 quả từ rổ 1 sang rổ 2 để mỗi rổ có 3 quả',
        explanation: '6 tách thành 2 phần bằng nhau là 3 và 3. Vì rổ 1 có 4 quả (dư 1) và rổ 2 có 2 quả (thiếu 1), nên chuyển 1 quả từ rổ 1 sang rổ 2 thì cả hai rổ đều có 3 quả.',
        reasoningPrompt: 'Hãy giải thích vì sao cách chia 4 và 2 chưa bằng nhau, và cần chuyển mấy quả để mỗi rổ có bao nhiêu quả?',
        reasoningPlaceholder: 'Ví dụ: Chưa bằng nhau, cần chuyển ... quả từ rổ 1 sang rổ 2 để mỗi rổ có ... quả...',
        reasoningKeywords: ['1', '3', 'bằng', 'chuyển'],
        reasoningSampleAnswer: 'Chưa đúng, cần chuyển 1 quả từ rổ 1 sang rổ 2 để mỗi rổ có 3 quả bằng nhau.',
        visualModel: barModel(
          'Tách 6 thành hai phần bằng nhau (3 và 3)',
          {
            itemName: 'quả bóng',
            unitLabel: 'quả bóng',
            actionPrompt: 'So sánh rổ 1 (4 quả) và rổ 2 (2 quả) để tìm số quả cần chuyển cho đều.',
            interactiveRule: 'Tách đôi 6 = 3 + 3',
            groups: [
              g('rt2-q4-a', 'Rổ 1 lúc đầu', '⚽', 4, 1, '#0284C7'),
              g('rt2-q4-b', 'Rổ 2 lúc đầu', '⚽', 2, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'before_after',
            unitReferenceValue: 1,
            unitName: 'quả bóng',
            bars: [
              makeBarSpec({ id: 'r1', label: 'Rổ 1', units: 4, unitValue: 1, displayValue: '4 quả', color: '#0284C7' }),
              makeBarSpec({ id: 'r2', label: 'Rổ 2', units: 2, unitValue: 1, displayValue: '2 quả', color: '#F59E0B' }),
            ],
            beforeBars: [
              makeBarSpec({ id: 'r1', label: 'Rổ 1 (trước)', units: 4, unitValue: 1, displayValue: '4 quả', color: '#0284C7' }),
              makeBarSpec({ id: 'r2', label: 'Rổ 2 (trước)', units: 2, unitValue: 1, displayValue: '2 quả', color: '#F59E0B' }),
            ],
            afterBars: [
              makeBarSpec({ id: 'r1', label: 'Rổ 1 (sau)', units: 3, unitValue: 1, displayValue: '3 quả', color: '#10B981' }),
              makeBarSpec({ id: 'r2', label: 'Rổ 2 (sau)', units: 3, unitValue: 1, displayValue: '3 quả', color: '#10B981' }),
            ],
            transferSpec: {
              fromBarId: 'r1',
              toBarId: 'r2',
              deltaValue: 1,
              conservationRule: 'constant_total',
              description: 'Chuyển bóng từ rổ 1 sang rổ 2 để hai rổ bằng nhau (tổng vẫn là 6)',
            },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng không đổi} = 6', '\\text{Số quả cần chuyển} = ?'],
            fullLatexSteps: ['6 = 3 + 3', '4 - 3 = 1\\text{ quả bóng}'],
            finalAnswerLatex: '1\\text{ quả bóng}',
            finalNumericValue: 1,
          }
        ),
      },
    ],
  },

  // --------------------------------------------------------------------------
  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1 – NGÀY 14, TRỌNG TÂM NGÀY 11–14)
  // --------------------------------------------------------------------------
  {
    id: 'g1-s1-review-test-3',
    monthNumber: 1,
    monthLabel: 'Chặng 1',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — Liên Kết Số 8–10 & Bạn Thân Của 10',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Nghị luận Tư duy (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s1-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [13],
        prompt: 'Bạn thân của 10: Trong hộp có 10 ô đựng bánh. Đã xếp vào 4 chiếc bánh. Hỏi cần thêm bao nhiêu chiếc bánh nữa để đầy hộp 10 ô?',
        options: ['5 chiếc bánh', '6 chiếc bánh', '7 chiếc bánh', '4 chiếc bánh'],
        correctAnswer: '6 chiếc bánh',
        explanation: '4 và 6 là cặp Bạn thân của 10 vì 4 + 6 = 10. Vậy cần thêm 10 − 4 = 6 chiếc bánh.',
        visualModel: barModel(
          'Bạn thân của 10: 4 và ?',
          {
            itemName: 'chiếc bánh',
            unitLabel: 'chiếc bánh',
            actionPrompt: 'Tìm Bạn thân của 4 để lấp đầy 10 ô.',
            interactiveRule: '4 + ? = 10',
            groups: [
              g('rt3-q1-a', 'Đã có', '🧁', 4, 1, '#0284C7'),
              g('rt3-q1-b', 'Cần thêm', '⬜', 6, 1, '#EC4899', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'chiếc bánh',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã có', units: 4, unitValue: 1, displayValue: '4 chiếc', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Cần thêm', units: 6, unitValue: 1, displayValue: '?', isUnknown: true, color: '#EC4899' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Hộp đầy = 10 chiếc' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Cần thêm} = 10 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['10 - 4 = 6\\text{ chiếc bánh}'],
            finalAnswerLatex: '6\\text{ chiếc bánh}',
            finalNumericValue: 6,
          }
        ),
      },
      {
        id: 'g1s1-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [11, 12],
        prompt: 'Liên kết số 9: Trên cành có 9 bông hoa. Gió thổi rụng mất 2 bông. Hỏi trên cành còn lại bao nhiêu bông hoa?',
        options: ['6 bông hoa', '7 bông hoa', '8 bông hoa', '5 bông hoa'],
        correctAnswer: '7 bông hoa',
        explanation: '9 gồm 2 và 7. Số bông hoa còn lại là: 9 − 2 = 7 bông hoa.',
        visualModel: barModel(
          'Liên kết số 9: Còn lại và Đã rụng',
          {
            itemName: 'bông hoa',
            unitLabel: 'bông hoa',
            actionPrompt: 'Tách 9 bông hoa thành 2 bông đã rụng và phần còn lại.',
            interactiveRule: 'Còn lại = Toàn thể − Đã rụng',
            groups: [
              g('rt3-q2-a', 'Còn lại', '🌸', 7, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
              g('rt3-q2-b', 'Đã rụng', '🍂', 2, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'bông hoa',
            bars: [
              makeBarSpec({ id: 'a', label: 'Còn lại', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
              makeBarSpec({ id: 'b', label: 'Đã rụng', units: 2, unitValue: 1, displayValue: '2 bông', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Ban đầu = 9 bông' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hoa còn lại} = 9 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['9 - 2 = 7\\text{ bông hoa}'],
            finalAnswerLatex: '7\\text{ bông hoa}',
            finalNumericValue: 7,
          }
        ),
      },
      {
        id: 'g1s1-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [13, 14],
        prompt: 'Tìm số bí mật trong phép cân bằng ba số: 3 + 2 + ? = 10. Số điền vào dấu ? là bao nhiêu?',
        options: ['4', '5', '6', '3'],
        correctAnswer: '5',
        explanation: 'Gộp hai số đầu: 3 + 2 = 5. Bạn thân của 5 để tạo thành 10 là 10 − 5 = 5.',
        visualModel: barModel(
          'Ba số tạo thành 10: (3 và 2) cùng với ?',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Gộp 3 và 2 trước rồi tìm Bạn thân để tròn 10.',
            interactiveRule: 'Gộp hai phần đã biết → Tìm phần còn thiếu',
            groups: [
              g('rt3-q3-a', 'Gộp (3 và 2)', '🧩', 5, 1, '#0284C7', { beforeSolveBadge: '3 và 2' }),
              g('rt3-q3-b', 'Số cần tìm', '❓', 5, 1, '#7C3AED', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: '3 và 2', units: 5, unitValue: 1, displayValue: '3 và 2', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Số ?', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#7C3AED' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tổng = 10' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Gộp hai số đầu} = 3 \\;?\\; 2', '\\text{Số cần tìm} = ?'],
            fullLatexSteps: ['3 + 2 = 5', '10 - 5 = 5'],
            finalAnswerLatex: '5',
            finalNumericValue: 5,
          }
        ),
      },
      {
        id: 'g1s1-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'remainder',
        relatedDayNumbers: [11, 13, 14],
        prompt: 'Nghị luận Tư duy: Cân thăng bằng có đĩa trái đặt 5 quả cam và 3 quả cam. Đĩa phải đặt 2 quả cam và một túi kín. Hỏi trong túi kín có bao nhiêu quả cam để hai đĩa cân thăng bằng?',
        options: [
          '6 quả cam, vì đĩa trái có 8 quả nên đĩa phải cần thêm 8 − 2 = 6 quả',
          '5 quả cam, vì đĩa trái có 5 quả cam',
          '7 quả cam, vì 10 − 3 = 7 quả cam',
          '8 quả cam, vì tổng đĩa trái bằng 8 quả',
        ],
        correctAnswer: '6 quả cam, vì đĩa trái có 8 quả nên đĩa phải cần thêm 8 − 2 = 6 quả',
        explanation: 'Đĩa trái có tất cả 5 + 3 = 8 quả cam. Để hai đĩa thăng bằng, đĩa phải cũng phải có 8 quả cam. Vì đã có 2 quả nên túi kín có 8 − 2 = 6 quả cam.',
        reasoningPrompt: 'Hãy viết 2 bước ngắn gọn để tìm số quả cam trong túi kín giúp hai đĩa cân thăng bằng:',
        reasoningPlaceholder: 'Ví dụ: Đĩa trái có 5 + 3 = ... quả. Túi kín có ... - 2 = ... quả cam.',
        reasoningKeywords: ['8', '6', '2'],
        reasoningSampleAnswer: 'Đĩa trái có 5 + 3 = 8 quả cam. Vậy túi kín có 8 - 2 = 6 quả cam để hai đĩa bằng nhau.',
        visualModel: barModel(
          'Cân thăng bằng hai vế bằng 8',
          {
            itemName: 'quả cam',
            unitLabel: 'quả cam',
            actionPrompt: 'Tìm tổng số cam ở đĩa trái (5 và 3), rồi tách ra 2 quả ở đĩa phải để tìm túi kín.',
            interactiveRule: 'Đĩa trái = Đĩa phải',
            groups: [
              g('rt3-q4-a', 'Đĩa phải đã có', '🍊', 2, 1, '#F59E0B'),
              g('rt3-q4-b', 'Túi kín', '🎒', 6, 1, '#7C3AED', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quả cam',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đĩa phải có', units: 2, unitValue: 1, displayValue: '2 quả', color: '#F59E0B' }),
              makeBarSpec({ id: 'b', label: 'Túi kín', units: 6, unitValue: 1, displayValue: '?', isUnknown: true, color: '#7C3AED' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 8, displayLabel: 'Tổng đĩa trái (5 và 3) = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng đĩa trái} = 5 \\;?\\; 3', '\\text{Túi kín} = ?'],
            fullLatexSteps: ['5 + 3 = 8\\text{ quả}', '8 - 2 = 6\\text{ quả cam}'],
            finalAnswerLatex: '6\\text{ quả cam}',
            finalNumericValue: 6,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: KIỂM TRA TOÀN BỘ CHẶNG 1 (30–40 PHÚT · 10 CÂU = 100 ĐIỂM)
// Phần A: 5 Cơ bản (50đ) · Phần B: 3 Tư duy Olympic (30đ) · Phần C: 2 Nghị luận (20đ)
// Phủ đủ cả 4 trụ cột năng lực Chặng 1:
//   - 'measurement': Số 0–10, Khung 10 & So sánh
//   - 'bar_model':   Liên kết số (Number Bonds) 2–7
//   - 'remainder':   Liên kết số 8–10 & Bạn thân của 10
//   - 'interval':    Số thứ tự, Xếp hàng & Quy luật sơ khai
// ============================================================================

export const GRADE1_STAGE1_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage1-final-exam',
  monthLabel: 'Chặng 1',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 1 — Số 0–10, Liên Kết Số & Thứ Tự',
  subtitle: 'Đánh giá toàn diện 4 trụ cột Chặng 1 · 5 Cơ bản + 3 Tư duy Olympic + 2 Nghị luận Tư duy',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // ================= PHẦN A: 5 CÂU CƠ BẢN (50 ĐIỂM) =================
    {
      id: 'g1s1-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [1, 2],
      prompt: 'Khung 10 có 5 chấm tròn ở hàng trên và 4 chấm tròn ở hàng dưới. Hỏi Khung 10 biểu diễn số mấy?',
      options: ['8', '9', '10', '7'],
      correctAnswer: '9',
      explanation: '5 chấm tròn hàng trên gộp với 4 chấm tròn hàng dưới bằng 5 + 4 = 9.',
      visualModel: barModel(
        'Khung 10: 5 và 4',
        {
          itemName: 'chấm tròn',
          unitLabel: 'chấm tròn',
          actionPrompt: 'Gộp hàng trên (5) và hàng dưới (4) của Khung 10.',
          interactiveRule: '5 và 4 tạo thành 9',
          groups: [
            g('ex-a1-a', 'Hàng trên', '🔴', 5, 1, '#EF4444'),
            g('ex-a1-b', 'Hàng dưới', '🔵', 4, 1, '#0284C7'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'chấm tròn',
          bars: [
            makeBarSpec({ id: 'a', label: 'Hàng trên', units: 5, unitValue: 1, displayValue: '5', color: '#EF4444' }),
            makeBarSpec({ id: 'b', label: 'Hàng dưới', units: 4, unitValue: 1, displayValue: '4', color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số trên Khung 10} = 5 \\;?\\; 4', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['5 + 4 = 9'],
          finalAnswerLatex: '9',
          finalNumericValue: 9,
        }
      ),
    },
    {
      id: 'g1s1-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [3, 4],
      prompt: 'Biểu đồ ghi số ngôi sao thưởng: An có 9 sao, Bình có 5 sao, Chi có 3 sao. Hỏi bạn nhiều sao nhất hơn bạn ít sao nhất bao nhiêu ngôi sao?',
      options: ['4 ngôi sao', '5 ngôi sao', '6 ngôi sao', '7 ngôi sao'],
      correctAnswer: '6 ngôi sao',
      explanation: 'Nhiều nhất là An (9 sao), ít nhất là Chi (3 sao). Hiệu là: 9 − 3 = 6 ngôi sao.',
      visualModel: chartModel(
        'Biểu đồ Sao Thưởng của 3 Bạn',
        {
          itemName: 'ngôi sao',
          unitLabel: 'ngôi sao',
          actionPrompt: 'Tìm cột cao nhất và cột thấp nhất rồi tính hiệu.',
          interactiveRule: 'Hiệu = Nhiều nhất − Ít nhất',
          groups: [
            g('ex-a2-a', 'An (nhiều nhất)', '⭐', 9, 1, '#0284C7'),
            g('ex-a2-b', 'Chi (ít nhất)', '⭐', 3, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_extremes_diff',
          operands: [9, 3],
          expectedNumericResult: 6,
          resultUnit: 'ngôi sao',
          chartItems: [
            { label: 'An', value: 9, unit: 'sao', color: '#0284C7' },
            { label: 'Bình', value: 5, unit: 'sao', color: '#10B981' },
            { label: 'Chi', value: 3, unit: 'sao', color: '#F59E0B' },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Hiệu} = 9 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['9 - 3 = 6\\text{ ngôi sao}'],
          finalAnswerLatex: '6\\text{ ngôi sao}',
          finalNumericValue: 6,
        }
      ),
    },
    {
      id: 'g1s1-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [6, 7, 8],
      prompt: 'Liên kết số 7: Mẹ có 7 quả cam, mẹ xếp 2 quả vào đĩa nhỏ, số còn lại xếp vào đĩa lớn. Hỏi đĩa lớn có bao nhiêu quả cam?',
      options: ['4 quả cam', '5 quả cam', '6 quả cam', '3 quả cam'],
      correctAnswer: '5 quả cam',
      explanation: '7 gồm 2 và 5. Đĩa lớn có 7 − 2 = 5 quả cam.',
      visualModel: barModel(
        'Liên kết số 7: Đĩa nhỏ & Đĩa lớn',
        {
          itemName: 'quả cam',
          unitLabel: 'quả cam',
          actionPrompt: 'Tách 7 quả cam thành 2 quả đĩa nhỏ và phần đĩa lớn.',
          interactiveRule: '7 = 2 + ?',
          groups: [
            g('ex-a3-a', 'Đĩa nhỏ', '🍊', 2, 1, '#F59E0B'),
            g('ex-a3-b', 'Đĩa lớn', '🍊', 5, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'quả cam',
          bars: [
            makeBarSpec({ id: 'a', label: 'Đĩa nhỏ', units: 2, unitValue: 1, displayValue: '2 quả', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Đĩa lớn', units: 5, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 7, displayLabel: 'Tổng = 7 quả cam' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Đĩa lớn} = 7 \\;?\\; 2', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['7 - 2 = 5\\text{ quả cam}'],
          finalAnswerLatex: '5\\text{ quả cam}',
          finalNumericValue: 5,
        }
      ),
    },
    {
      id: 'g1s1-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [13, 14],
      prompt: 'Cặp Bạn thân của 10: Số 3 cần kết bạn với số nào để tạo thành 10?',
      options: ['6', '7', '8', '5'],
      correctAnswer: '7',
      explanation: '3 và 7 là cặp Bạn thân của 10 vì 3 + 7 = 10.',
      visualModel: barModel(
        'Cặp Bạn thân của 10: 3 và ?',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Tìm số gộp với 3 để tròn đúng 10.',
          interactiveRule: '3 + ? = 10',
          groups: [
            g('ex-a4-a', 'Số 3', '3️⃣', 3, 1, '#0284C7'),
            g('ex-a4-b', 'Bạn thân', '❓', 7, 1, '#EC4899', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Số 3', units: 3, unitValue: 1, displayValue: '3', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Bạn thân', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#EC4899' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tròn 10' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Bạn thân của } 3 = 10 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['10 - 3 = 7'],
          finalAnswerLatex: '7',
          finalNumericValue: 7,
        }
      ),
    },
    {
      id: 'g1s1-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [18],
      prompt: 'Điền số còn thiếu vào dãy số lẻ tăng dần cách 2 đơn vị: 1, 3, 5, ?, 9.',
      options: ['6', '7', '8', '4'],
      correctAnswer: '7',
      explanation: 'Mỗi bước tăng thêm 2 đơn vị: 5 + 2 = 7.',
      visualModel: seqModel(
        'Dãy số lẻ nhảy cách 2',
        {
          itemName: 'số',
          unitLabel: 'bước',
          actionPrompt: 'Nhảy tiến 2 đơn vị từ số 5.',
          interactiveRule: 'Mỗi bước tăng thêm 2 đơn vị',
          groups: [
            g('ex-a5-a', 'Số đứng trước', '🔢', 5, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '5' }),
            g('ex-a5-b', 'Số cần tìm', '❓', 7, 1, '#7C3AED', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [1, 3, 5, 7, 9],
          missingIndex: 3,
          stepLabels: ['+2', '+2', '+2', '+2'],
          ruleHint: 'Mỗi số liền sau tăng thêm 2 đơn vị',
          expectedValue: 7,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số cần tìm} = 5 \\;?\\; 2', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['5 + 2 = 7'],
          finalAnswerLatex: '7',
          finalNumericValue: 7,
        }
      ),
    },

    // ================= PHẦN B: 3 CÂU TƯ DUY OLYMPIC (30 ĐIỂM) =================
    {
      id: 'g1s1-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [16, 17],
      prompt: 'Tư duy Xếp hàng: Bé Mi xếp hàng mua kem. Đếm từ ĐẦU hàng xuống, Mi đứng thứ 4. Đếm từ CUỐI hàng lên, Mi đứng thứ 5. Hỏi hàng đó có TẤT CẢ bao nhiêu bạn?',
      options: ['9 bạn', '8 bạn', '7 bạn', '10 bạn'],
      correctAnswer: '8 bạn',
      explanation: 'Nếu cộng 4 + 5 = 9 thì bé Mi bị đếm trùng 2 lần. Trừ đi 1 lần trùng: 4 + 5 − 1 = 8 bạn.',
      visualModel: intervalModel(
        'Xếp hàng 2 chiều — Không đếm trùng bé Mi!',
        {
          itemName: 'bạn',
          unitLabel: 'bạn',
          actionPrompt: 'Cộng vị trí từ đầu hàng (4) và từ cuối hàng (5), nhớ trừ đi 1 lần đếm trùng bé Mi.',
          interactiveRule: 'Tổng = Thứ tự từ đầu + Thứ tự từ cuối − 1',
          groups: [
            g('ex-b1-a', 'Tổng số bạn', '🧒', 8, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            g('ex-b1-b', 'Khoảng giữa', '↔️', 7, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'interval_model',
          subtype: 'both_ends',
          totalLength: 7,
          stepLength: 1,
          intervalsCount: 7,
          objectsCount: 8,
          unknownTarget: 'objects',
          targetResultValue: 8,
          objectIcon: '🧒',
          unitLabel: 'bạn',
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng số bạn} = 4 \\;?\\; 5 \\;?\\; 1', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['4 + 5 - 1 = 8\\text{ bạn}'],
          finalAnswerLatex: '8\\text{ bạn}',
          finalNumericValue: 8,
        }
      ),
    },
    {
      id: 'g1s1-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [13, 14],
      prompt: 'Tư duy Cân bằng 3 số: Biết 4 + 2 + ? = 10. Hỏi số cần điền vào dấu ? là bao nhiêu?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '4',
      explanation: 'Gộp 4 + 2 = 6. Bạn thân của 6 để đủ 10 là 10 − 6 = 4.',
      visualModel: barModel(
        'Ba số gộp thành 10',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Gộp hai số đầu (4 và 2) rồi tìm phần còn thiếu để tròn 10.',
          interactiveRule: '(4 + 2) + ? = 10',
          groups: [
            g('ex-b2-a', 'Gộp (4 và 2)', '🧩', 6, 1, '#0284C7', { beforeSolveBadge: '4 và 2' }),
            g('ex-b2-b', 'Số ?', '❓', 4, 1, '#7C3AED', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: '4 và 2', units: 6, unitValue: 1, displayValue: '4 và 2', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Số ?', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#7C3AED' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tổng = 10' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Gộp hai số đầu} = 4 \\;?\\; 2', '\\text{Số cần tìm} = ?'],
          fullLatexSteps: ['4 + 2 = 6', '10 - 6 = 4'],
          finalAnswerLatex: '4',
          finalNumericValue: 4,
        }
      ),
    },
    {
      id: 'g1s1-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [16, 17, 19],
      prompt: 'Tư duy Khoảng cách: Dọc sân trường trồng 6 cái cây thẳng hàng. Giữa mỗi hai cây liền nhau đặt 1 chiếc ghế đá. Hỏi có tất cả bao nhiêu chiếc ghế đá?',
      options: ['6 chiếc ghế', '5 chiếc ghế', '4 chiếc ghế', '7 chiếc ghế'],
      correctAnswer: '5 chiếc ghế',
      explanation: 'Giữa 6 cái cây thẳng hàng có 6 − 1 = 5 khoảng trống, nên đặt được 5 chiếc ghế đá.',
      visualModel: intervalModel(
        '6 cái cây và các khoảng đặt ghế đá',
        {
          itemName: 'chiếc ghế',
          unitLabel: 'khoảng',
          actionPrompt: 'Đếm số khoảng nằm giữa 6 cái cây thẳng hàng.',
          interactiveRule: 'Số khoảng = Số cây − 1',
          groups: [
            g('ex-b3-a', 'Hàng cây', '🌳', 6, 1, '#10B981'),
            g('ex-b3-b', 'Ghế đá (khoảng)', '🪑', 5, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'interval_model',
          subtype: 'both_ends',
          totalLength: 5,
          stepLength: 1,
          intervalsCount: 5,
          objectsCount: 6,
          unknownTarget: 'intervals',
          targetResultValue: 5,
          objectIcon: '🌳',
          unitLabel: 'khoảng',
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số ghế đá} = 6 \\;?\\; 1', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['6 - 1 = 5\\text{ chiếc ghế}'],
          finalAnswerLatex: '5\\text{ chiếc ghế}',
          finalNumericValue: 5,
        }
      ),
    },

    // ================= PHẦN C: 2 CÂU NGHỊ LUẬN TƯ DUY (20 ĐIỂM) =================
    {
      id: 'g1s1-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [7, 9, 14],
      prompt: 'Nghị luận Tư duy 1: Rổ cam có 10 quả, chia vào 2 túi: Túi A có 7 quả và Túi B có 3 quả. Muốn hai túi có số cam BẰNG NHAU thì phải chuyển mấy quả từ Túi A sang Túi B?',
      options: [
        'Chuyển 2 quả từ Túi A sang Túi B để mỗi túi có 5 quả cam',
        'Chuyển 4 quả từ Túi A sang Túi B để mỗi túi có 5 quả cam',
        'Chuyển 1 quả từ Túi A sang Túi B để mỗi túi có 6 quả cam',
        'Chuyển 3 quả từ Túi A sang Túi B để hai túi bằng nhau',
      ],
      correctAnswer: 'Chuyển 2 quả từ Túi A sang Túi B để mỗi túi có 5 quả cam',
      explanation: '10 chia thành hai phần bằng nhau là 5 và 5. Túi A đang có 7 quả, cần chuyển 7 − 5 = 2 quả sang Túi B (khi đó Túi B có 3 + 2 = 5 quả).',
      reasoningPrompt: 'Hãy giải thích ngắn gọn vì sao phải chuyển số cam đó để hai túi bằng nhau:',
      reasoningPlaceholder: 'Ví dụ: 10 chia đều mỗi túi ... quả, nên chuyển ... quả từ Túi A sang Túi B.',
      reasoningKeywords: ['2', '5', 'chuyển', '10'],
      reasoningSampleAnswer: '10 chia đều mỗi túi có 5 quả, nên chuyển 2 quả từ Túi A sang Túi B.',
      visualModel: barModel(
        'San đều 10 quả cam vào 2 túi (5 và 5)',
        {
          itemName: 'quả cam',
          unitLabel: 'quả cam',
          actionPrompt: 'Tách đều 10 thành 5 và 5, rồi tìm số quả cần chuyển từ Túi A (7) sang Túi B (3).',
          interactiveRule: 'Tổng không đổi = 10 (mỗi túi 5 quả)',
          groups: [
            g('ex-c1-a', 'Túi A lúc đầu', '🍊', 7, 1, '#0284C7'),
            g('ex-c1-b', 'Túi B lúc đầu', '🍊', 3, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'before_after',
          unitReferenceValue: 1,
          unitName: 'quả cam',
          bars: [
            makeBarSpec({ id: 'tA', label: 'Túi A', units: 7, unitValue: 1, displayValue: '7 quả', color: '#0284C7' }),
            makeBarSpec({ id: 'tB', label: 'Túi B', units: 3, unitValue: 1, displayValue: '3 quả', color: '#F59E0B' }),
          ],
          beforeBars: [
            makeBarSpec({ id: 'tA', label: 'Túi A (trước)', units: 7, unitValue: 1, displayValue: '7 quả', color: '#0284C7' }),
            makeBarSpec({ id: 'tB', label: 'Túi B (trước)', units: 3, unitValue: 1, displayValue: '3 quả', color: '#F59E0B' }),
          ],
          afterBars: [
            makeBarSpec({ id: 'tA', label: 'Túi A (sau)', units: 5, unitValue: 1, displayValue: '5 quả', color: '#10B981' }),
            makeBarSpec({ id: 'tB', label: 'Túi B (sau)', units: 5, unitValue: 1, displayValue: '5 quả', color: '#10B981' }),
          ],
          transferSpec: {
            fromBarId: 'tA',
            toBarId: 'tB',
            deltaValue: 2,
            conservationRule: 'constant_total',
            description: 'Chuyển cam từ Túi A sang Túi B để cả hai túi đều có 5 quả',
          },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Mỗi túi lúc sau} = 5', '\\text{Số quả cần chuyển} = ?'],
          fullLatexSteps: ['10 = 5 + 5', '7 - 5 = 2\\text{ quả cam}'],
          finalAnswerLatex: '2\\text{ quả cam}',
          finalNumericValue: 2,
        }
      ),
    },
    {
      id: 'g1s1-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [16, 17],
      prompt: 'Nghị luận Tư duy 2: Có 9 chú gấu bông xếp hàng ngang. Chú gấu đỏ đứng thứ 3 tính từ TRÁI sang. Bé Bo nói: "Đếm từ PHẢI sang, gấu đỏ đứng thứ 6". Bé Bo nói ĐÚNG hay SAI?',
      options: [
        'Sai, vì bên phải gấu đỏ có 6 chú gấu nên tính cả gấu đỏ là đứng thứ 7',
        'Đúng, vì lấy 9 − 3 = 6 nên gấu đỏ đứng thứ 6',
        'Sai, vì gấu đỏ đứng thứ 5 tính từ phải sang',
        'Đúng, vì hai chiều cộng lại bằng 9',
      ],
      correctAnswer: 'Sai, vì bên phải gấu đỏ có 6 chú gấu nên tính cả gấu đỏ là đứng thứ 7',
      explanation: 'Bên phải chú gấu đỏ có 9 − 3 = 6 chú gấu. Khi đếm từ phải sang, ta phải đếm thêm chính chú gấu đỏ nữa: 6 + 1 = 7 (đứng thứ 7).',
      reasoningPrompt: 'Hãy giải thích vì sao bé Bo nói chưa đúng và tìm vị trí đúng của chú gấu đỏ khi đếm từ phải sang:',
      reasoningPlaceholder: 'Ví dụ: Bé Bo sai vì bên phải có 9 - 3 = ... chú gấu, thêm gấu đỏ là thứ ...',
      reasoningKeywords: ['sai', '6', '7'],
      reasoningSampleAnswer: 'Bé Bo nói sai vì bên phải có 9 - 3 = 6 chú gấu, tính thêm gấu đỏ thì đứng thứ 7.',
      visualModel: intervalModel(
        'Hàng 9 chú gấu — Đếm từ Trái và từ Phải',
        {
          itemName: 'vị trí',
          unitLabel: 'vị trí',
          actionPrompt: 'Tìm số gấu bên phải gấu đỏ (9 trừ 3), rồi cộng thêm chính gấu đỏ.',
          interactiveRule: 'Vị trí từ phải = (Tổng − Vị trí từ trái) + 1',
          groups: [
            g('ex-c2-a', 'Cả hàng 9 gấu', '🧸', 9, 1, '#0284C7'),
            g('ex-c2-b', 'Vị trí từ phải', '❓', 7, 1, '#EC4899', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'interval_model',
          subtype: 'both_ends',
          totalLength: 8,
          stepLength: 1,
          intervalsCount: 8,
          objectsCount: 9,
          unknownTarget: 'objects',
          targetResultValue: 7,
          objectIcon: '🧸',
          unitLabel: 'vị trí',
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Gấu bên phải} = 9 \\;?\\; 3', '\\text{Thứ tự từ phải} = ?'],
          fullLatexSteps: ['9 - 3 = 6', '6 + 1 = 7'],
          finalAnswerLatex: '7',
          finalNumericValue: 7,
        }
      ),
    },
  ],
};
