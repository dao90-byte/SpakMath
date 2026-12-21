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
// BỘ ĐỀ KIỂM TRA CHẶNG 8 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: SỐ PHẠM VI 100, BẢNG TRĂM & ĐẾM NHẢY 2–5–10
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15 · 15 phút):
//     3 câu Tính toán (60đ) + 1 câu Trình bày (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 8 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Vận dụng thực tế + 2 Trình bày),
//     phủ đủ cả 4 trụ cột năng lực Chặng 8.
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

export const GRADE1_STAGE8_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1–4)
  {
    id: 'g1-s8-review-test-1',
    monthNumber: 8,
    monthLabel: 'Chặng 8',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Số Tròn Chục & Đếm Theo Nhóm 10',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s8-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [1, 2],
        prompt: 'Cô giáo có 7 hộp bút màu, mỗi hộp gồm 10 chiếc bút. Hỏi cô giáo có tất cả bao nhiêu chiếc bút màu?',
        options: ['60 chiếc bút', '70 chiếc bút', '80 chiếc bút', '17 chiếc bút'],
        correctAnswer: '70 chiếc bút',
        explanation: '7 hộp mỗi hộp 10 chiếc là 7 chục = 70 chiếc bút màu.',
        visualModel: pvModel(
          'Đếm 7 nhóm 10 chiếc bút',
          {
            itemName: 'chiếc bút',
            unitLabel: 'chiếc bút',
            actionPrompt: 'Đếm 7 nhóm 10: 10, 20, 30, 40, 50, 60, 70.',
            interactiveRule: '7 chục = 70 đơn vị',
            groups: [
              g('s8-rt1-q1-a', '7 hộp bút', '🖍️', 7, 10, '#0284C7', {
                displayMode: 'groups',
                showUnitValueBeforeSolve: true,
              }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'decompose',
            primaryNumber: 70,
            expectedResult: 70,
            hideResultBeforeSolve: true,
            chartHint: 'Mỗi hộp có 10 chiếc bút (1 chục)',
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{7 nhóm 10} = ?'],
            fullLatexSteps: ['7 \\times 10 = 70\\text{ chiếc bút}'],
            finalAnswerLatex: '70\\text{ chiếc bút}',
            finalNumericValue: 70,
          }
        ),
      },
      {
        id: 'g1s8-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [3],
        prompt: 'Bác nông dân có 80 quả trứng, xếp đều vào các vỉ 10 quả. Hỏi bác xếp được mấy vỉ trứng?',
        options: ['7 vỉ trứng', '8 vỉ trứng', '9 vỉ trứng', '10 vỉ trứng'],
        correctAnswer: '8 vỉ trứng',
        explanation: 'Vì 80 = 8 chục nên 80 quả trứng xếp được 8 vỉ trứng.',
        visualModel: pvModel(
          'Quy đổi 80 quả trứng ra số vỉ 10 quả',
          {
            itemName: 'quả trứng',
            unitLabel: 'quả trứng',
            actionPrompt: 'Chia 80 quả trứng thành các vỉ 10 quả để tìm số chục.',
            interactiveRule: '80 = 8 chục',
            groups: [
              g('s8-rt1-q2-a', 'Số vỉ trứng', '🥚', 8, 10, '#10B981', {
                displayMode: 'groups',
                showUnitValueBeforeSolve: true,
                isUnknown: true,
                hideCountBeforeSolve: true,
              }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'decompose',
            primaryNumber: 80,
            highlightPlace: 'tens',
            expectedResult: 8,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số chục của } 80 = ?'],
            fullLatexSteps: ['80 = 8\\text{ chục} \\Rightarrow 8\\text{ vỉ trứng}'],
            finalAnswerLatex: '8\\text{ vỉ trứng}',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g1s8-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [4],
        prompt: 'Tính nhẩm phép cộng số tròn chục: 40 + 50 = ?',
        options: ['80', '90', '100', '70'],
        correctAnswer: '90',
        explanation: '4 chục + 5 chục = 9 chục = 90.',
        visualModel: barModel(
          'Cộng số tròn chục: 40 + 50',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Gộp 4 nhóm 10 và 5 nhóm 10.',
            interactiveRule: '4 chục + 5 chục = 9 chục',
            groups: [
              g('s8-rt1-q3-a', '40 (4 chục)', '📦', 4, 10, '#0284C7', { displayMode: 'groups' }),
              g('s8-rt1-q3-b', '50 (5 chục)', '📦', 5, 10, '#10B981', { displayMode: 'groups' }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 10,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: '40', units: 4, unitValue: 10, displayValue: '40', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: '50', units: 5, unitValue: 10, displayValue: '50', color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 90, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 40 \\;?\\; 50', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['40 + 50 = 90'],
            finalAnswerLatex: '90',
            finalNumericValue: 90,
          }
        ),
      },
      {
        id: 'g1s8-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'measurement',
        relatedDayNumbers: [1, 2, 3],
        prompt: 'Bé Nam có 6 bó que tính, mỗi bó có 10 que. Bé Nam nói: "Mình có tất cả 16 que tính". Bé Nam nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 6 bó 10 là 6 chục bằng 60 que tính',
          'Đúng, vì 6 thêm 10 bằng 16 que tính',
          'Sai, vì bé Nam có 50 que tính',
          'Đúng, vì mỗi bó có 10 que nên 6 bó là 16 que',
        ],
        correctAnswer: 'Sai, vì 6 bó 10 là 6 chục bằng 60 que tính',
        explanation: 'Mỗi bó có 10 que nên 6 bó là 6 chục = 60 que tính (không phải 6 + 10 = 16).',
        reasoningPrompt: 'Hãy giải thích vì sao bé Nam nói sai và bé Nam có đúng bao nhiêu que tính?',
        reasoningPlaceholder: 'Ví dụ: Bé Nam nói sai vì 6 bó 10 là 6 chục bằng ... que tính.',
        reasoningKeywords: ['sai', '60', '6', 'chục'],
        reasoningSampleAnswer: 'Bé Nam nói sai vì 6 bó 10 là 6 chục, bằng 60 que tính.',
        visualModel: pvModel(
          'Kiểm tra 6 bó 10 que tính',
          {
            itemName: 'que tính',
            unitLabel: 'que tính',
            actionPrompt: 'Đếm 6 nhóm 10: 10, 20, 30, 40, 50, 60.',
            interactiveRule: '6 chục = 60 đơn vị',
            groups: [
              g('s8-rt1-q4-a', '6 bó 10', '🥢', 6, 10, '#F59E0B', {
                displayMode: 'groups',
                showUnitValueBeforeSolve: true,
              }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'decompose',
            primaryNumber: 60,
            expectedResult: 60,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{6 bó 10} = ?'],
            fullLatexSteps: ['6 \\times 10 = 60\\text{ que tính}'],
            finalAnswerLatex: '60\\text{ que tính}',
            finalNumericValue: 60,
          }
        ),
      },
    ],
  },

  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1–9)
  {
    id: 'g1-s8-review-test-2',
    monthNumber: 8,
    monthLabel: 'Chặng 8',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Cấu Tạo Số Đến 100 (Chục & Đơn Vị)',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s8-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [6, 7],
        prompt: 'Số gồm 4 chục và 7 đơn vị được viết là số nào?',
        options: ['47', '74', '40', '57'],
        correctAnswer: '47',
        explanation: '4 chục = 40, thêm 7 đơn vị là 47.',
        visualModel: pvModel(
          'Ghép 4 chục và 7 đơn vị',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Ghép 4 thanh chục và 7 khối đơn vị.',
            interactiveRule: '4 chục và 7 đơn vị = 47',
            groups: [
              g('s8-rt2-q1-a', '4 chục', '📦', 4, 10, '#0284C7', { displayMode: 'groups', showUnitValueBeforeSolve: true }),
              g('s8-rt2-q1-b', '7 đơn vị', '🧱', 7, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'build_number',
            primaryNumber: 47,
            digitCards: [4, 7],
            expectedResult: 47,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{4 chục và 7 đơn vị} = ?'],
            fullLatexSteps: ['40 + 7 = 47'],
            finalAnswerLatex: '47',
            finalNumericValue: 47,
          }
        ),
      },
      {
        id: 'g1s8-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [7, 9],
        prompt: 'Chữ số hàng chục của số 85 là số nào?',
        options: ['5', '8', '80', '85'],
        correctAnswer: '8',
        explanation: 'Số 85 gồm 8 chục và 5 đơn vị nên chữ số hàng chục là 8.',
        visualModel: pvModel(
          'Tìm chữ số hàng chục của 85',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Quan sát cột hàng Chục của số 85.',
            interactiveRule: 'Chữ số đứng bên trái là hàng chục',
            groups: [
              g('s8-rt2-q2-a', '8 chục', '📦', 8, 10, '#0284C7', { displayMode: 'groups' }),
              g('s8-rt2-q2-b', '5 đơn vị', '🧱', 5, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'decompose',
            primaryNumber: 85,
            highlightPlace: 'tens',
            expectedResult: 8,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Hàng chục của } 85 = ?'],
            fullLatexSteps: ['85 = 8\\text{ chục và } 5\\text{ đơn vị} \\Rightarrow 8'],
            finalAnswerLatex: '8',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g1s8-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [8],
        prompt: 'Tính nhanh theo cấu tạo số: 74 − 4 = ?',
        options: ['60', '70', '78', '40'],
        correctAnswer: '70',
        explanation: '74 gồm 70 và 4, bớt đi 4 đơn vị còn lại 70.',
        visualModel: pvModel(
          'Tách hàng đơn vị: 74 − 4',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Từ 74, tách bớt 4 đơn vị lẻ.',
            interactiveRule: '74 = 70 + 4 nên 74 − 4 = 70',
            groups: [
              g('s8-rt2-q3-a', 'Ban đầu', '📦', 74, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '74' }),
              g('s8-rt2-q3-b', 'Bớt đi', '🧱', 4, 1, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '4' }),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'add_sub',
            primaryNumber: 74,
            secondaryNumber: 4,
            operation: 'subtract',
            expectedResult: 70,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Kết quả} = 74 \\;?\\; 4', '\\text{Số cần tìm} = ?'],
            fullLatexSteps: ['74 - 4 = 70'],
            finalAnswerLatex: '70',
            finalNumericValue: 70,
          }
        ),
      },
      {
        id: 'g1s8-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'bar_model',
        relatedDayNumbers: [6, 7, 9],
        prompt: 'Cô giáo đọc: "Số gồm 3 chục và 8 đơn vị". Bé Bi viết là 83. Bé Bi viết ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 3 chục đứng trước, 8 đơn vị đứng sau nên phải viết là 38',
          'Đúng, vì số 83 có chứa cả chữ số 3 và chữ số 8',
          'Sai, vì phải viết là 308',
          'Đúng, vì 8 lớn hơn 3 nên viết 8 trước',
        ],
        correctAnswer: 'Sai, vì 3 chục đứng trước, 8 đơn vị đứng sau nên phải viết là 38',
        explanation: 'Hàng chục viết bên trái (3), hàng đơn vị viết bên phải (8) nên số đúng là 38 (83 là 8 chục và 3 đơn vị).',
        reasoningPrompt: 'Hãy giải thích vì sao bé Bi viết sai và viết lại số đúng giúp bé Bi nhé!',
        reasoningPlaceholder: 'Ví dụ: Bé Bi viết sai vì 3 chục và 8 đơn vị phải viết là ...',
        reasoningKeywords: ['sai', '38', '3', 'chục'],
        reasoningSampleAnswer: 'Bé Bi viết sai vì 3 chục đứng trước và 8 đơn vị đứng sau nên phải viết là 38.',
        visualModel: pvModel(
          'Kiểm tra số gồm 3 chục và 8 đơn vị',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Xếp 3 thanh chục ở cột Chục và 8 khối ở cột Đơn vị.',
            interactiveRule: 'Chục đứng trước, Đơn vị đứng sau',
            groups: [
              g('s8-rt2-q4-a', '3 chục', '📦', 3, 10, '#0284C7', { displayMode: 'groups', showUnitValueBeforeSolve: true }),
              g('s8-rt2-q4-b', '8 đơn vị', '🧱', 8, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'place_value_chart',
            mode: 'build_number',
            primaryNumber: 38,
            digitCards: [3, 8],
            expectedResult: 38,
            hideResultBeforeSolve: true,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{3 chục và 8 đơn vị} = ?'],
            fullLatexSteps: ['30 + 8 = 38'],
            finalAnswerLatex: '38',
            finalNumericValue: 38,
          }
        ),
      },
    ],
  },

  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1–14)
  {
    id: 'g1-s8-review-test-3',
    monthNumber: 8,
    monthLabel: 'Chặng 8',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — So Sánh & Sắp Xếp Số Trên Bảng Trăm',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Trình bày (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s8-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [11],
        prompt: 'Tìm số liền trước của số 70 trên Bảng trăm.',
        options: ['68', '69', '71', '60'],
        correctAnswer: '69',
        explanation: 'Số liền trước của 70 là 70 − 1 = 69.',
        visualModel: seqModel(
          'Số liền trước của 70',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Đếm lùi 1 bước từ 70.',
            interactiveRule: 'Số liền trước = bớt 1 (−1)',
            groups: [
              g('s8-rt3-q1-a', 'Số 70', '🗺️', 70, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '70' }),
              g('s8-rt3-q1-b', 'Liền trước', '🎯', 69, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'sequence_pattern',
            patternKind: 'arithmetic',
            terms: [72, 71, 70, 69],
            missingIndex: 3,
            stepLabels: ['-1', '-1', '-1'],
            ruleHint: 'Mỗi bước giảm 1 (−1)',
            expectedValue: 69,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số liền trước của } 70 = 70 \\;?\\; 1', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['70 - 1 = 69'],
            finalAnswerLatex: '69',
            finalNumericValue: 69,
          }
        ),
      },
      {
        id: 'g1s8-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [12],
        prompt: 'Trên Bảng trăm, ô nằm ngay dưới số 46 là số nào?',
        options: ['36', '47', '56', '66'],
        correctAnswer: '56',
        explanation: 'Đi xuống 1 ô trên Bảng trăm là tăng thêm 10: 46 + 10 = 56.',
        visualModel: seqModel(
          'Đi xuống 1 ô trên Bảng trăm từ 46',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Từ 46, đi xuống 1 hàng trên Bảng trăm (+10).',
            interactiveRule: 'Đi xuống 1 hàng = tăng thêm 10',
            groups: [
              g('s8-rt3-q2-a', 'Ô 46', '🗺️', 46, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '46' }),
              g('s8-rt3-q2-b', 'Ô ngay dưới', '🎯', 56, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'sequence_pattern',
            patternKind: 'arithmetic',
            terms: [26, 36, 46, 56],
            missingIndex: 3,
            stepLabels: ['+10', '+10', '+10'],
            ruleHint: 'Mỗi hàng xuống tăng thêm 10 (+10)',
            expectedValue: 56,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Ô ngay dưới } 46 = 46 \\;?\\; 10', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['46 + 10 = 56'],
            finalAnswerLatex: '56',
            finalNumericValue: 56,
          }
        ),
      },
      {
        id: 'g1s8-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'interval',
        relatedDayNumbers: [13, 14],
        prompt: 'Trong ba số 58, 85, 72, số nào lớn nhất?',
        options: ['58', '72', '85', '82'],
        correctAnswer: '85',
        explanation: 'So sánh hàng chục: 8 chục > 7 chục > 5 chục nên 85 là số lớn nhất.',
        visualModel: chartModel(
          'Tìm số lớn nhất trong 58, 85, 72',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'So sánh hàng chục của 58, 85 và 72.',
            interactiveRule: 'Số có hàng chục lớn hơn thì lớn hơn',
            groups: [
              g('s8-rt3-q3-a', '58', '📊', 58, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '58' }),
              g('s8-rt3-q3-b', '85', '📊', 85, 1, '#10B981', { displayMode: 'measurement', beforeSolveBadge: '85' }),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [58, 85, 72],
            expectedNumericResult: 85,
            resultUnit: 'đơn vị',
            chartItems: [
              { label: '58', value: 58, unit: 'đơn vị', color: '#0284C7' },
              { label: '85', value: 85, unit: 'đơn vị', color: '#10B981' },
              { label: '72', value: 72, unit: 'đơn vị', color: '#F59E0B' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{So sánh } 58,\\; 85,\\; 72 \\rightarrow ?', '\\text{Số lớn nhất} = ?'],
            fullLatexSteps: ['85 > 72 > 58 \\Rightarrow 85'],
            finalAnswerLatex: '85',
            finalNumericValue: 85,
          }
        ),
      },
      {
        id: 'g1s8-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'interval',
        relatedDayNumbers: [13, 14],
        prompt: 'Bé Lan so sánh hai số 49 và 51 rồi nói: "Số 49 lớn hơn số 51 vì chữ số 9 lớn hơn chữ số 1". Bé Lan nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì phải so sánh hàng chục trước: 5 chục lớn hơn 4 chục nên 51 lớn hơn 49',
          'Đúng, vì 9 lớn hơn 1 nên 49 lớn hơn 51',
          'Sai, vì 49 và 51 bằng nhau',
          'Đúng, vì số nào có chữ số 9 thì luôn lớn nhất',
        ],
        correctAnswer: 'Sai, vì phải so sánh hàng chục trước: 5 chục lớn hơn 4 chục nên 51 lớn hơn 49',
        explanation: 'Khi so sánh số có 2 chữ số, ta so sánh hàng chục trước: 5 chục > 4 chục nên 51 > 49.',
        reasoningPrompt: 'Hãy giải thích vì sao bé Lan nói sai và số nào mới là số lớn hơn giữa 49 và 51?',
        reasoningPlaceholder: 'Ví dụ: Bé Lan nói sai vì phải so sánh hàng chục trước, 51 lớn hơn 49...',
        reasoningKeywords: ['sai', '51', '49', 'chục'],
        reasoningSampleAnswer: 'Bé Lan nói sai vì phải so sánh hàng chục trước, 5 chục lớn hơn 4 chục nên 51 lớn hơn 49.',
        visualModel: chartModel(
          'So sánh 49 và 51',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'So sánh hàng chục của 49 (4 chục) và 51 (5 chục).',
            interactiveRule: 'So sánh hàng chục trước khi so sánh hàng đơn vị',
            groups: [
              g('s8-rt3-q4-a', 'Số 49', '📊', 49, 1, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '49' }),
              g('s8-rt3-q4-b', 'Số 51', '📊', 51, 1, '#10B981', { displayMode: 'measurement', beforeSolveBadge: '51' }),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [49, 51],
            expectedNumericResult: 51,
            resultUnit: 'đơn vị',
            chartItems: [
              { label: 'Số 49', value: 49, unit: 'đơn vị', color: '#F59E0B' },
              { label: 'Số 51', value: 51, unit: 'đơn vị', color: '#10B981' },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{So sánh } 49 \\;?\\; 51', '\\text{Số lớn hơn} = ?'],
            fullLatexSteps: ['51 > 49'],
            finalAnswerLatex: '51',
            finalNumericValue: 51,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 8 (30–40 PHÚT · 10 CÂU = 100Đ)
// ============================================================================

export const GRADE1_STAGE8_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage8-final-exam',
  monthLabel: 'Chặng 8',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 8 — Số Phạm Vi 100, Bảng Trăm & Đếm Nhảy 2–5–10',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 8 (5 Cơ bản + 3 Vận dụng + 2 Trình bày · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // PHẦN A: 5 CÂU CƠ BẢN
    {
      id: 'g1s8-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [2, 3],
      prompt: 'Cửa hàng hoa có 9 bó hoa, mỗi bó có 10 bông hoa. Hỏi có tất cả bao nhiêu bông hoa?',
      options: ['80 bông hoa', '90 bông hoa', '100 bông hoa', '19 bông hoa'],
      correctAnswer: '90 bông hoa',
      explanation: '9 bó 10 là 9 chục = 90 bông hoa.',
      visualModel: pvModel(
        'Đếm 9 bó 10 bông hoa',
        {
          itemName: 'bông hoa',
          unitLabel: 'bông hoa',
          actionPrompt: 'Đếm 9 nhóm 10 để tìm tổng số bông hoa.',
          interactiveRule: '9 chục = 90',
          groups: [
            g('s8-ex-a1-a', '9 bó hoa', '💐', 9, 10, '#0284C7', {
              displayMode: 'groups',
              showUnitValueBeforeSolve: true,
            }),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'decompose',
          primaryNumber: 90,
          expectedResult: 90,
          hideResultBeforeSolve: true,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{9 nhóm 10} = ?'],
          fullLatexSteps: ['9 \\times 10 = 90\\text{ bông hoa}'],
          finalAnswerLatex: '90\\text{ bông hoa}',
          finalNumericValue: 90,
        }
      ),
    },
    {
      id: 'g1s8-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [6, 7],
      prompt: 'Số gồm 5 chục và 6 đơn vị được viết là số nào?',
      options: ['56', '65', '50', '66'],
      correctAnswer: '56',
      explanation: '5 chục và 6 đơn vị viết là 56.',
      visualModel: pvModel(
        'Ghép 5 chục và 6 đơn vị',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Ghép 5 thanh chục và 6 khối đơn vị.',
          interactiveRule: '50 + 6 = 56',
          groups: [
            g('s8-ex-a2-a', '5 chục', '📦', 5, 10, '#0284C7', { displayMode: 'groups', showUnitValueBeforeSolve: true }),
            g('s8-ex-a2-b', '6 đơn vị', '🧱', 6, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'build_number',
          primaryNumber: 56,
          digitCards: [5, 6],
          expectedResult: 56,
          hideResultBeforeSolve: true,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{5 chục và 6 đơn vị} = ?'],
          fullLatexSteps: ['50 + 6 = 56'],
          finalAnswerLatex: '56',
          finalNumericValue: 56,
        }
      ),
    },
    {
      id: 'g1s8-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [11],
      prompt: 'Tìm số liền sau của số 79 trên Bảng trăm.',
      options: ['78', '80', '89', '70'],
      correctAnswer: '80',
      explanation: 'Số liền sau của 79 là 79 + 1 = 80.',
      visualModel: seqModel(
        'Số liền sau của 79',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Đếm tiến 1 bước từ 79.',
          interactiveRule: 'Số liền sau = thêm 1 (+1)',
          groups: [
            g('s8-ex-a3-a', 'Số 79', '🗺️', 79, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '79' }),
            g('s8-ex-a3-b', 'Liền sau', '🎯', 80, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [77, 78, 79, 80],
          missingIndex: 3,
          stepLabels: ['+1', '+1', '+1'],
          ruleHint: 'Mỗi bước tăng thêm 1 (+1)',
          expectedValue: 80,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Liền sau của } 79 = 79 \\;?\\; 1', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['79 + 1 = 80'],
          finalAnswerLatex: '80',
          finalNumericValue: 80,
        }
      ),
    },
    {
      id: 'g1s8-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [16],
      prompt: 'Đếm nhảy cách 2 để điền số tiếp theo: 24, 26, 28, ?',
      options: ['29', '30', '32', '27'],
      correctAnswer: '30',
      explanation: 'Mỗi số tăng thêm 2: 28 + 2 = 30.',
      visualModel: seqModel(
        'Đếm nhảy cách 2: 24, 26, 28, ?',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Nhảy thêm 2 đơn vị từ 28.',
          interactiveRule: 'Mỗi bước tăng thêm 2 (+2)',
          groups: [
            g('s8-ex-a4-a', 'Bắt đầu', '🐇', 24, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '24' }),
            g('s8-ex-a4-b', 'Số tiếp theo', '🎯', 30, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [24, 26, 28, 30],
          missingIndex: 3,
          stepLabels: ['+2', '+2', '+2'],
          ruleHint: 'Đếm nhảy cách 2 (+2)',
          expectedValue: 30,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số tiếp theo} = 28 \\;?\\; 2', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['28 + 2 = 30'],
          finalAnswerLatex: '30',
          finalNumericValue: 30,
        }
      ),
    },
    {
      id: 'g1s8-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [17],
      prompt: 'Đếm nhảy cách 5 để điền số tiếp theo: 35, 40, 45, ?',
      options: ['46', '50', '55', '48'],
      correctAnswer: '50',
      explanation: 'Mỗi số tăng thêm 5: 45 + 5 = 50.',
      visualModel: seqModel(
        'Đếm nhảy cách 5: 35, 40, 45, ?',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Nhảy thêm 5 đơn vị từ 45.',
          interactiveRule: 'Mỗi bước tăng thêm 5 (+5)',
          groups: [
            g('s8-ex-a5-a', 'Bắt đầu', '🐇', 35, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '35' }),
            g('s8-ex-a5-b', 'Số tiếp theo', '🎯', 50, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [35, 40, 45, 50],
          missingIndex: 3,
          stepLabels: ['+5', '+5', '+5'],
          ruleHint: 'Đếm nhảy cách 5 (+5)',
          expectedValue: 50,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số tiếp theo} = 45 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['45 + 5 = 50'],
          finalAnswerLatex: '50',
          finalNumericValue: 50,
        }
      ),
    },

    // PHẦN B: 3 CÂU VẬN DỤNG THỰC TẾ
    {
      id: 'g1s8-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [4],
      prompt: 'Thư viện lớp có 90 quyển truyện. Các bạn đã mượn đi 40 quyển truyện. Hỏi trên giá còn lại bao nhiêu quyển truyện?',
      options: ['40 quyển truyện', '50 quyển truyện', '60 quyển truyện', '30 quyển truyện'],
      correctAnswer: '50 quyển truyện',
      explanation: '9 chục − 4 chục = 5 chục. Vậy 90 − 40 = 50 quyển truyện.',
      visualModel: barModel(
        'Trừ số tròn chục: 90 − 40',
        {
          itemName: 'quyển truyện',
          unitLabel: 'quyển truyện',
          actionPrompt: 'Từ 9 bó 10 quyển truyện, bớt đi 4 bó đã mượn.',
          interactiveRule: 'Còn lại = 90 − 40',
          groups: [
            g('s8-ex-b1-a', 'Đã mượn', '📘', 4, 10, '#F59E0B', { displayMode: 'groups' }),
            g('s8-ex-b1-b', 'Còn lại', '📗', 5, 10, '#10B981', {
              displayMode: 'groups',
              isUnknown: true,
              hideCountBeforeSolve: true,
            }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 10,
          unitName: 'quyển truyện',
          bars: [
            makeBarSpec({ id: 'a', label: 'Đã mượn', units: 4, unitValue: 10, displayValue: '40 quyển', color: '#F59E0B' }),
            makeBarSpec({ id: 'b', label: 'Còn lại', units: 5, unitValue: 10, displayValue: '?', isUnknown: true, color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 90, displayLabel: 'Ban đầu = 90 quyển' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Còn lại} = 90 \\;?\\; 40', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['90 - 40 = 50\\text{ quyển truyện}'],
          finalAnswerLatex: '50\\text{ quyển truyện}',
          finalNumericValue: 50,
        }
      ),
    },
    {
      id: 'g1s8-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [13, 14],
      prompt: 'Rổ cam có 75 quả, rổ quýt có 35 quả. Hỏi rổ cam nhiều hơn rổ quýt bao nhiêu quả?',
      options: ['30 quả', '40 quả', '50 quả', '45 quả'],
      correctAnswer: '40 quả',
      explanation: 'Cùng có 5 đơn vị, lấy 7 chục − 3 chục = 4 chục. Vậy 75 − 35 = 40 quả.',
      visualModel: chartModel(
        'Chênh lệch giữa 75 và 35',
        {
          itemName: 'quả',
          unitLabel: 'quả',
          actionPrompt: 'So sánh rổ cam (75 quả) và rổ quýt (35 quả).',
          interactiveRule: 'Chênh lệch = 75 − 35',
          groups: [
            g('s8-ex-b2-a', 'Rổ cam', '🍊', 75, 1, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '75' }),
            g('s8-ex-b2-b', 'Rổ quýt', '🍋', 35, 1, '#10B981', { displayMode: 'measurement', beforeSolveBadge: '35' }),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_extremes_diff',
          operands: [75, 35],
          expectedNumericResult: 40,
          resultUnit: 'quả',
          chartItems: [
            { label: 'Rổ cam', value: 75, unit: 'quả', color: '#F59E0B' },
            { label: 'Rổ quýt', value: 35, unit: 'quả', color: '#10B981' },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Chênh lệch} = 75 \\;?\\; 35', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['75 - 35 = 40\\text{ quả}'],
          finalAnswerLatex: '40\\text{ quả}',
          finalNumericValue: 40,
        }
      ),
    },
    {
      id: 'g1s8-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [17],
      prompt: 'Mỗi bông hoa có 5 cánh hoa. Đếm nhảy cách 5 xem 7 bông hoa có tất cả bao nhiêu cánh hoa?',
      options: ['30 cánh hoa', '35 cánh hoa', '40 cánh hoa', '25 cánh hoa'],
      correctAnswer: '35 cánh hoa',
      explanation: 'Đếm 7 bước cách 5: 5, 10, 15, 20, 25, 30, 35 cánh hoa.',
      visualModel: seqModel(
        'Đếm nhảy cách 5 cho 7 bông hoa',
        {
          itemName: 'cánh hoa',
          unitLabel: 'cánh hoa',
          actionPrompt: 'Đếm tiến cách 5 qua 7 bông hoa.',
          interactiveRule: 'Mỗi bông hoa tăng thêm 5 cánh hoa',
          groups: [
            g('s8-ex-b3-a', 'Bông đầu tiên', '🌼', 5, 1, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: '5' }),
            g('s8-ex-b3-b', 'Tổng 7 bông', '🎯', 35, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [5, 10, 15, 20, 25, 30, 35],
          missingIndex: 6,
          stepLabels: ['+5', '+5', '+5', '+5', '+5', '+5'],
          ruleHint: 'Đếm 7 bước cách 5 (+5)',
          expectedValue: 35,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{7 bông hoa (mỗi bông 5 cánh)} = ?'],
          fullLatexSteps: ['30 + 5 = 35\\text{ cánh hoa}'],
          finalAnswerLatex: '35\\text{ cánh hoa}',
          finalNumericValue: 35,
        }
      ),
    },

    // PHẦN C: 2 CÂU TRÌNH BÀY
    {
      id: 'g1s8-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [6, 7, 9],
      prompt: 'Bé Hùng có 6 bó 10 que tính và 2 que tính lẻ rồi nói: "Mình có tất cả 26 que tính". Bé Hùng nói ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì 6 chục và 2 đơn vị phải là 62 que tính',
        'Đúng, vì ghép chữ số 2 và 6 thành 26 que tính',
        'Sai, vì bé Hùng có 60 que tính',
        'Đúng, vì 2 bó 10 và 6 que lẻ là 26 que tính',
      ],
      correctAnswer: 'Sai, vì 6 chục và 2 đơn vị phải là 62 que tính',
      explanation: '6 bó 10 là 6 chục (60) và 2 que lẻ là 2 đơn vị nên bé Hùng có 60 + 2 = 62 que tính.',
      reasoningPrompt: 'Hãy giải thích vì sao bé Hùng nói sai và bé Hùng có đúng bao nhiêu que tính?',
      reasoningPlaceholder: 'Ví dụ: Bé Hùng nói sai vì 6 chục và 2 đơn vị là ... que tính.',
      reasoningKeywords: ['sai', '62', '6', 'chục'],
      reasoningSampleAnswer: 'Bé Hùng nói sai vì 6 chục và 2 đơn vị là 62 que tính.',
      visualModel: pvModel(
        'Kiểm tra 6 chục và 2 đơn vị',
        {
          itemName: 'que tính',
          unitLabel: 'que tính',
          actionPrompt: 'Ghép 6 bó 10 (6 chục) với 2 que lẻ (2 đơn vị).',
          interactiveRule: '60 + 2 = 62',
          groups: [
            g('s8-ex-c1-a', '6 chục', '🥢', 6, 10, '#0284C7', { displayMode: 'groups', showUnitValueBeforeSolve: true }),
            g('s8-ex-c1-b', '2 đơn vị', '📍', 2, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'place_value_chart',
          mode: 'build_number',
          primaryNumber: 62,
          digitCards: [6, 2],
          expectedResult: 62,
          hideResultBeforeSolve: true,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{6 chục và 2 đơn vị} = ?'],
          fullLatexSteps: ['60 + 2 = 62\\text{ que tính}'],
          finalAnswerLatex: '62\\text{ que tính}',
          finalNumericValue: 62,
        }
      ),
    },
    {
      id: 'g1s8-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [12, 18],
      prompt: 'Trên Bảng trăm, bạn Bo đứng ở ô số 34 rồi đi thẳng xuống 1 hàng và nói: "Mình đến ô số 35". Bạn Bo nói ĐÚNG hay SAI? Vì sao?',
      options: [
        'Sai, vì đi xuống 1 hàng trên Bảng trăm phải cộng thêm 10 nên đến ô 44',
        'Đúng, vì 34 thêm 1 là 35',
        'Sai, vì đi xuống 1 hàng phải trừ 10 còn ô 24',
        'Đúng, vì mỗi ô trên Bảng trăm đều tăng 1 khi đi xuống',
      ],
      correctAnswer: 'Sai, vì đi xuống 1 hàng trên Bảng trăm phải cộng thêm 10 nên đến ô 44',
      explanation: 'Trên Bảng trăm, đi sang phải 1 ô mới cộng 1 (35), còn đi xuống 1 hàng phải cộng thêm 10: 34 + 10 = 44.',
      reasoningPrompt: 'Hãy giải thích vì sao bạn Bo nói sai và bạn Bo đến đúng ô số mấy trên Bảng trăm?',
      reasoningPlaceholder: 'Ví dụ: Bạn Bo nói sai vì đi xuống 1 hàng phải cộng thêm 10, 34 + 10 = ...',
      reasoningKeywords: ['sai', '44', '10', '34'],
      reasoningSampleAnswer: 'Bạn Bo nói sai vì đi xuống 1 hàng trên Bảng trăm phải cộng thêm 10 nên 34 + 10 = 44.',
      visualModel: seqModel(
        'Kiểm tra đi xuống 1 hàng từ 34 trên Bảng trăm',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Từ ô 34, đi xuống 1 hàng trên Bảng trăm (+10).',
          interactiveRule: 'Đi xuống 1 hàng = +10',
          groups: [
            g('s8-ex-c2-a', 'Ô 34', '🗺️', 34, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '34' }),
            g('s8-ex-c2-b', 'Ô ngay dưới', '🎯', 44, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [14, 24, 34, 44],
          missingIndex: 3,
          stepLabels: ['+10', '+10', '+10'],
          ruleHint: 'Đi xuống 1 hàng trên Bảng trăm tăng thêm 10 (+10)',
          expectedValue: 44,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Ô ngay dưới } 34 = 34 \\;?\\; 10', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['34 + 10 = 44'],
          finalAnswerLatex: '44',
          finalNumericValue: 44,
        }
      ),
    },
  ],
};
