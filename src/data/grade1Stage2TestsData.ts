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
// BỘ ĐỀ KIỂM TRA CHẶNG 2 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// CHỦ ĐỀ: PHÉP CỘNG TRONG PHẠM VI 10 & CÂU CHUYỆN TOÁN HỌC
//   • 3 Ngày Kiểm tra Ôn tập:
//       - Ngày 5  (Kiểm tra Ôn tập 1 · 15 phút): Đánh giá Ngày 1–4
//       - Ngày 10 (Kiểm tra Ôn tập 2 · 15 phút): Đánh giá Ngày 1–9 (trọng tâm 6–9)
//       - Ngày 15 (Kiểm tra Ôn tập 3 · 15 phút): Đánh giá Ngày 1–14 (trọng tâm 11–14)
//     Mỗi đề gồm 3 câu Tính toán (60đ) + 1 câu Nghị luận Tư duy (40đ) = 100đ.
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 2 (Ngày 20 · 30–40 phút):
//     10 câu = 100đ (5 Cơ bản + 3 Tư duy Olympic + 2 Nghị luận Tư duy),
//     phủ đủ cả 4 trụ cột năng lực Chặng 2.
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

// ============================================================================
// 3 ĐỀ KIỂM TRA ÔN TẬP (NGÀY 5, NGÀY 10, NGÀY 15)
// ============================================================================

export const GRADE1_STAGE2_REVIEW_TESTS: InMonthWeeklyTest[] = [
  // --------------------------------------------------------------------------
  // NGÀY 5: KIỂM TRA ÔN TẬP 1 (NGÀY 1 – NGÀY 4)
  // --------------------------------------------------------------------------
  {
    id: 'g1-s2-review-test-1',
    monthNumber: 2,
    monthLabel: 'Chặng 2',
    weekNumber: 1,
    weekTitle: 'Ngày 5 · Kiểm Tra Ôn Tập 1 (Ngày 1–4)',
    triggerAfterDayNumber: 4,
    unlocksWeekNumber: 2,
    unlocksDayNumber: 6,
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 — Khái Niệm Phép Cộng, Gộp Nhóm & Tìm Số Hạng',
    subtitle: 'Kiểm tra kiến thức Ngày 1–4 · 3 câu Tính toán (60đ) + 1 câu Nghị luận Tư duy (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s2-rt1-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [1, 2],
        prompt: 'Đĩa A có 5 quả dâu, đĩa B có 3 quả dâu. Gộp cả hai đĩa lại có tất cả bao nhiêu quả dâu?',
        options: ['7 quả dâu', '8 quả dâu', '9 quả dâu', '6 quả dâu'],
        correctAnswer: '8 quả dâu',
        explanation: 'Gộp 5 quả dâu và 3 quả dâu: 5 + 3 = 8 quả dâu.',
        visualModel: barModel(
          'Gộp hai đĩa dâu: 5 và 3',
          {
            itemName: 'quả dâu',
            unitLabel: 'quả dâu',
            actionPrompt: 'Gộp 5 quả dâu ở đĩa A và 3 quả dâu ở đĩa B.',
            interactiveRule: 'Tổng = Phần 1 + Phần 2',
            groups: [
              g('rt1-q1-a', 'Đĩa A', '🍓', 5, 1, '#EF4444'),
              g('rt1-q1-b', 'Đĩa B', '🍓', 3, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'quả dâu',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đĩa A', units: 5, unitValue: 1, displayValue: '5 quả', color: '#EF4444' }),
              makeBarSpec({ id: 'b', label: 'Đĩa B', units: 3, unitValue: 1, displayValue: '3 quả', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 8, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng số dâu} = 5 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['5 + 3 = 8\\text{ quả dâu}'],
            finalAnswerLatex: '8\\text{ quả dâu}',
            finalNumericValue: 8,
          }
        ),
      },
      {
        id: 'g1s2-rt1-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [3],
        prompt: 'Trên cành cây có 6 chú chim đang đậu. Lát sau có thêm 3 chú chim nữa bay tới đậu cùng. Hỏi trên cành có tất cả bao nhiêu chú chim?',
        options: ['8 chú chim', '9 chú chim', '10 chú chim', '7 chú chim'],
        correctAnswer: '9 chú chim',
        explanation: 'Có sẵn 6 chú chim, thêm 3 chú chim nữa: 6 + 3 = 9 chú chim.',
        visualModel: barModel(
          'Tình huống thêm vào: 6 thêm 3',
          {
            itemName: 'chú chim',
            unitLabel: 'chú chim',
            actionPrompt: 'Gộp 6 chú chim ban đầu và 3 chú chim bay tới thêm.',
            interactiveRule: 'Lúc sau = Ban đầu + Thêm vào',
            groups: [
              g('rt1-q2-a', 'Ban đầu', '🐦', 6, 1, '#0284C7'),
              g('rt1-q2-b', 'Bay tới thêm', '🐤', 3, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'chú chim',
            bars: [
              makeBarSpec({ id: 'a', label: 'Ban đầu', units: 6, unitValue: 1, displayValue: '6 chú', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Thêm vào', units: 3, unitValue: 1, displayValue: '3 chú', color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tất cả = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tất cả} = 6 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['6 + 3 = 9\\text{ chú chim}'],
            finalAnswerLatex: '9\\text{ chú chim}',
            finalNumericValue: 9,
          }
        ),
      },
      {
        id: 'g1s2-rt1-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'bar_model',
        relatedDayNumbers: [4],
        prompt: 'Tìm số hạng còn thiếu trong phép cộng sau: 4 + ? = 10',
        options: ['5', '6', '7', '4'],
        correctAnswer: '6',
        explanation: 'Vì 4 + 6 = 10 (cặp Bạn thân của 10) nên số hạng còn thiếu là 6.',
        visualModel: barModel(
          'Tìm số hạng còn thiếu: 4 + ? = 10',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Biết tổng là 10 và một phần là 4, tìm phần còn lại.',
            interactiveRule: 'Số hạng thiếu = Tổng − Số hạng đã biết',
            groups: [
              g('rt1-q3-a', 'Đã biết', '🔵', 4, 1, '#0284C7'),
              g('rt1-q3-b', 'Còn thiếu', '❓', 6, 1, '#7C3AED', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Đã biết', units: 4, unitValue: 1, displayValue: '4', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Còn thiếu', units: 6, unitValue: 1, displayValue: '?', isUnknown: true, color: '#7C3AED' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tổng = 10' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số còn thiếu} = 10 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['4 + 6 = 10 \\Rightarrow 10 - 4 = 6'],
            finalAnswerLatex: '6',
            finalNumericValue: 6,
          }
        ),
      },
      {
        id: 'g1s2-rt1-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'bar_model',
        relatedDayNumbers: [1, 2, 4],
        prompt: 'Nghị luận Tư duy: Hộp có tất cả 9 viên bi gồm bi xanh và bi đỏ. Bé Tí nói: "Nếu có 3 viên bi xanh thì có 5 viên bi đỏ". Bé Tí nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Sai, vì 3 + 5 = 8 chưa bằng 9, phải có 6 viên bi đỏ',
          'Đúng, vì 3 và 5 gộp lại bằng 9 viên bi',
          'Sai, vì phải có 7 viên bi đỏ mới đủ 9 viên',
          'Đúng, vì 9 tách thành 3 và 5',
        ],
        correctAnswer: 'Sai, vì 3 + 5 = 8 chưa bằng 9, phải có 6 viên bi đỏ',
        explanation: 'Nếu có 3 bi xanh và 5 bi đỏ thì tổng chỉ là 3 + 5 = 8 viên (chưa đủ 9). Vì 3 + 6 = 9 nên phải có 6 viên bi đỏ.',
        reasoningPrompt: 'Hãy giải thích ngắn gọn vì sao bé Tí nói chưa đúng và hộp có đúng bao nhiêu viên bi đỏ?',
        reasoningPlaceholder: 'Ví dụ: Bé Tí nói sai vì 3 cộng 5 chỉ bằng 8, nên phải có ... viên bi đỏ để đủ 9...',
        reasoningKeywords: ['sai', '6', '8', '9'],
        reasoningSampleAnswer: 'Bé Tí nói sai vì 3 + 5 = 8 chưa bằng 9, nên phải có 6 viên bi đỏ vì 3 + 6 = 9.',
        visualModel: barModel(
          'Kiểm tra Liên kết số 9: 3 và ?',
          {
            itemName: 'viên bi',
            unitLabel: 'viên bi',
            actionPrompt: 'Tách 9 viên bi thành 3 viên bi xanh và số viên bi đỏ thực tế.',
            interactiveRule: 'Tổng số bi = Bi xanh + Bi đỏ = 9',
            groups: [
              g('rt1-q4-a', 'Bi xanh', '🔵', 3, 1, '#0284C7'),
              g('rt1-q4-b', 'Bi đỏ', '🔴', 6, 1, '#EF4444', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'viên bi',
            bars: [
              makeBarSpec({ id: 'a', label: 'Bi xanh', units: 3, unitValue: 1, displayValue: '3 viên', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Bi đỏ', units: 6, unitValue: 1, displayValue: '?', isUnknown: true, color: '#EF4444' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tổng = 9 viên' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Bi đỏ} = 9 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['9 - 3 = 6\\text{ viên bi}'],
            finalAnswerLatex: '6\\text{ viên bi}',
            finalNumericValue: 6,
          }
        ),
      },
    ],
  },

  // --------------------------------------------------------------------------
  // NGÀY 10: KIỂM TRA ÔN TẬP 2 (NGÀY 1 – NGÀY 9, TRỌNG TÂM NGÀY 6–9)
  // --------------------------------------------------------------------------
  {
    id: 'g1-s2-review-test-2',
    monthNumber: 2,
    monthLabel: 'Chặng 2',
    weekNumber: 2,
    weekTitle: 'Ngày 10 · Kiểm Tra Ôn Tập 2 (Ngày 1–9)',
    triggerAfterDayNumber: 9,
    unlocksWeekNumber: 3,
    unlocksDayNumber: 11,
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 — Đếm Tiếp, Cộng Với 0 & Khung 10',
    subtitle: 'Kiểm tra kiến thức Ngày 1–9 · 3 câu Tính toán (60đ) + 1 câu Nghị luận Tư duy (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s2-rt2-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [6, 7],
        prompt: 'Áp dụng chiến lược đếm tiếp từ số lớn để tính 3 + 7: Giữ số 7 trên trục số và đếm tiếp 3 bước, ta dừng ở số mấy?',
        options: ['9', '10', '8', '7'],
        correctAnswer: '10',
        explanation: 'Giữ số lớn 7 và đếm tiếp 3 bước: 8, 9, 10. Vậy 3 + 7 = 10.',
        visualModel: seqModel(
          'Đếm tiếp từ 7 thêm 3 bước',
          {
            itemName: 'bước',
            unitLabel: 'bước',
            actionPrompt: 'Xuất phát từ 7, nhảy tiến thêm 3 bước trên trục số.',
            interactiveRule: 'Mỗi bước nhảy tăng thêm 1 đơn vị',
            groups: [
              g('rt2-q1-a', 'Xuất phát', '🐸', 7, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '7' }),
              g('rt2-q1-b', 'Đích đến', '🎯', 10, 1, '#0D9488', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'sequence_pattern',
            patternKind: 'arithmetic',
            terms: [7, 8, 9, 10],
            missingIndex: 3,
            stepLabels: ['+1', '+1', '+1'],
            ruleHint: 'Đếm tiếp 3 bước từ số 7',
            expectedValue: 10,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Đếm tiếp} = 7 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['7 + 3 = 10'],
            finalAnswerLatex: '10',
            finalNumericValue: 10,
          }
        ),
      },
      {
        id: 'g1s2-rt2-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [8],
        prompt: 'Hộp trái trống không (0 cái kẹo), hộp phải có 9 cái kẹo. Hỏi cả hai hộp có tất cả bao nhiêu cái kẹo?',
        options: ['0 cái kẹo', '8 cái kẹo', '9 cái kẹo', '10 cái kẹo'],
        correctAnswer: '9 cái kẹo',
        explanation: 'Số 0 cộng với bất kỳ số nào cũng bằng chính số đó: 0 + 9 = 9 cái kẹo.',
        visualModel: chartModel(
          'Phép cộng với số 0: 0 + 9',
          {
            itemName: 'cái kẹo',
            unitLabel: 'cái kẹo',
            actionPrompt: 'Hộp trái trống không (0), tổng giữ nguyên bằng số kẹo hộp phải.',
            interactiveRule: '0 + a = a',
            groups: [
              g('rt2-q2-a', 'Hộp phải', '🍬', 9, 1, '#0D9488'),
            ],
          },
          {
            kind: 'measurement_lab',
            subtype: 'length_chart',
            operation: 'chart_target_value',
            operands: [0, 9],
            expectedNumericResult: 9,
            resultUnit: 'cái kẹo',
            chartItems: [
              { label: 'Hộp trái (0)', value: 0, unit: 'cái kẹo', color: '#94A3B8' },
              { label: 'Hộp phải', value: 9, unit: 'cái kẹo', color: '#0284C7' },
              { label: 'Tổng cộng', value: 9, unit: 'cái kẹo', color: '#0D9488', masked: true },
            ],
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng kẹo} = 0 \\;?\\; 9', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['0 + 9 = 9\\text{ cái kẹo}'],
            finalAnswerLatex: '9\\text{ cái kẹo}',
            finalNumericValue: 9,
          }
        ),
      },
      {
        id: 'g1s2-rt2-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'measurement',
        relatedDayNumbers: [9],
        prompt: 'Trên Khung 10 có 5 chấm hàng trên và 4 chấm hàng dưới. Nhìn nhanh cho biết tổng số chấm là bao nhiêu?',
        options: ['8 chấm', '9 chấm', '10 chấm', '7 chấm'],
        correctAnswer: '9 chấm',
        explanation: '5 chấm hàng trên và 4 chấm hàng dưới: 5 + 4 = 9 chấm (trống đúng 1 ô của Khung 10).',
        visualModel: barModel(
          'Khung 10: 5 và thêm 4',
          {
            itemName: 'chấm',
            unitLabel: 'chấm',
            actionPrompt: 'Gộp 5 chấm hàng trên và 4 chấm hàng dưới.',
            interactiveRule: '5 và thêm 4 bằng 9',
            groups: [
              g('rt2-q3-a', 'Hàng trên', '🔴', 5, 1, '#EF4444'),
              g('rt2-q3-b', 'Hàng dưới', '🔵', 4, 1, '#0284C7'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'chấm',
            bars: [
              makeBarSpec({ id: 'a', label: 'Hàng trên', units: 5, unitValue: 1, displayValue: '5 chấm', color: '#EF4444' }),
              makeBarSpec({ id: 'b', label: 'Hàng dưới', units: 4, unitValue: 1, displayValue: '4 chấm', color: '#0284C7' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng chấm} = 5 \\;?\\; 4', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['5 + 4 = 9\\text{ chấm}'],
            finalAnswerLatex: '9\\text{ chấm}',
            finalNumericValue: 9,
          }
        ),
      },
      {
        id: 'g1s2-rt2-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'measurement',
        relatedDayNumbers: [7, 8],
        prompt: 'Nghị luận Tư duy: Để tính 2 + 7, bạn An nói: "Đếm tiếp từ 7 thêm 2 bước sẽ nhanh hơn và vẫn ra đúng kết quả 9". Bạn An nói ĐÚNG hay SAI? Vì sao?',
        options: [
          'Đúng, vì 2 + 7 = 7 + 2 = 9 và đếm từ số lớn 7 chỉ cần đếm thêm 2 bước',
          'Sai, vì phải đếm từ 2 thêm 7 bước mới đúng kết quả',
          'Sai, vì 7 cộng thêm 2 bằng 10 chứ không phải 9',
          'Đúng, nhưng kết quả của 2 + 7 phải là 8',
        ],
        correctAnswer: 'Đúng, vì 2 + 7 = 7 + 2 = 9 và đếm từ số lớn 7 chỉ cần đếm thêm 2 bước',
        explanation: 'Khi cộng hai số, đổi chỗ hai số hạng tổng không đổi (2 + 7 = 7 + 2 = 9). Giữ số lớn 7 và đếm tiếp 2 bước (8, 9) nhanh và ít sai sót hơn nhiều.',
        reasoningPrompt: 'Hãy giải thích vì sao bạn An nói đúng và kết quả của 2 + 7 bằng bao nhiêu?',
        reasoningPlaceholder: 'Ví dụ: Bạn An nói đúng vì 2 + 7 cũng bằng 7 + 2 = ..., đếm từ số lớn 7 chỉ cần thêm 2 bước...',
        reasoningKeywords: ['đúng', '9', '7', '2'],
        reasoningSampleAnswer: 'Bạn An nói đúng vì 2 + 7 = 7 + 2 = 9, đếm tiếp từ số lớn 7 chỉ cần thêm 2 bước nên rất nhanh.',
        visualModel: seqModel(
          'Đếm tiếp từ số lớn 7 thêm 2 bước',
          {
            itemName: 'bước',
            unitLabel: 'bước',
            actionPrompt: 'Giữ số lớn 7 trong đầu và đếm tiếp 2 bước: 8, 9.',
            interactiveRule: 'Đếm tiếp từ số lớn hơn giúp tính nhanh và chính xác',
            groups: [
              g('rt2-q4-a', 'Số lớn', '🧠', 7, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '7' }),
              g('rt2-q4-b', 'Kết quả', '🎯', 9, 1, '#0D9488', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'sequence_pattern',
            patternKind: 'arithmetic',
            terms: [6, 7, 8, 9],
            missingIndex: 3,
            stepLabels: ['+1', '+1', '+1'],
            ruleHint: 'Từ 7 đếm tiếp 2 bước: 8, 9',
            expectedValue: 9,
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 7 \\;?\\; 2', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['2 + 7 = 7 + 2 = 9'],
            finalAnswerLatex: '9',
            finalNumericValue: 9,
          }
        ),
      },
    ],
  },

  // --------------------------------------------------------------------------
  // NGÀY 15: KIỂM TRA ÔN TẬP 3 (NGÀY 1 – NGÀY 14, TRỌNG TÂM NGÀY 11–14)
  // --------------------------------------------------------------------------
  {
    id: 'g1-s2-review-test-3',
    monthNumber: 2,
    monthLabel: 'Chặng 2',
    weekNumber: 3,
    weekTitle: 'Ngày 15 · Kiểm Tra Ôn Tập 3 (Ngày 1–14)',
    triggerAfterDayNumber: 14,
    unlocksWeekNumber: 4,
    unlocksDayNumber: 16,
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 — Giao Hoán, Cộng Đôi, Bảng Cộng 10 & Cộng 3 Số',
    subtitle: 'Kiểm tra kiến thức Ngày 1–14 · 3 câu Tính toán (60đ) + 1 câu Nghị luận Tư duy (40đ)',
    durationMinutes: 15,
    passingScore: 70,
    questions: [
      {
        id: 'g1s2-rt3-q1',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [11, 13],
        prompt: 'Điền số thích hợp vào dấu hỏi chấm để cân bằng hai vế: 3 + 7 = 6 + ?',
        options: ['3', '4', '5', '2'],
        correctAnswer: '4',
        explanation: 'Vế trái 3 + 7 = 10. Để vế phải bằng 10 thì 6 + 4 = 10. Số cần điền là 4.',
        visualModel: barModel(
          'Cân bằng tổng 10: 3 + 7 = 6 + ?',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Vế trái có tổng bằng 10. Tìm số đi cùng 6 để tổng bằng 10.',
            interactiveRule: 'Hai vế bằng nhau khi có cùng một tổng',
            groups: [
              g('rt3-q1-a', 'Đã có', '🔵', 6, 1, '#7C3AED'),
              g('rt3-q1-b', 'Còn thiếu', '❓', 4, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Phần 6', units: 6, unitValue: 1, displayValue: '6', color: '#7C3AED' }),
              makeBarSpec({ id: 'b', label: 'Còn thiếu', units: 4, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tổng = 10' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số cần điền} = 10 \\;?\\; 6', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['3 + 7 = 10', '10 - 6 = 4'],
            finalAnswerLatex: '4',
            finalNumericValue: 4,
          }
        ),
      },
      {
        id: 'g1s2-rt3-q2',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [12],
        prompt: 'Dùng mẹo Phép cộng đôi (4 + 4 = 8) để tính nhanh: 4 + 5 = ?',
        options: ['8', '9', '10', '7'],
        correctAnswer: '9',
        explanation: 'Vì 4 + 4 = 8 nên 4 + 5 = 4 + 4 + 1 = 9.',
        visualModel: barModel(
          'Phép cộng gần đôi: 4 + 5',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Gộp 4 và 5 (hơn phép cộng đôi 4 + 4 đúng 1 đơn vị).',
            interactiveRule: '4 + 5 = (4 + 4) + 1',
            groups: [
              g('rt3-q2-a', 'Phần 4', '🔵', 4, 1, '#0284C7'),
              g('rt3-q2-b', 'Phần 5', '🟢', 5, 1, '#10B981'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Phần 4', units: 4, unitValue: 1, displayValue: '4', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Phần 5', units: 5, unitValue: 1, displayValue: '5', color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 4 \\;?\\; 5', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['4 + 4 = 8', '4 + 5 = 8 + 1 = 9'],
            finalAnswerLatex: '9',
            finalNumericValue: 9,
          }
        ),
      },
      {
        id: 'g1s2-rt3-q3',
        section: 'calculation',
        points: 20,
        skillDomain: 'remainder',
        relatedDayNumbers: [14],
        prompt: 'Tính nhanh phép cộng 3 số sau: 2 + 5 + 3 = ?',
        options: ['9', '10', '8', '7'],
        correctAnswer: '10',
        explanation: 'Ghép 2 + 3 = 5 trước, sau đó 5 + 5 = 10.',
        visualModel: barModel(
          'Cộng 3 số: 2 + 5 + 3',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Ghép 2 và 3 thành 5, rồi cộng với 5.',
            interactiveRule: 'Tổng = 2 + 5 + 3',
            groups: [
              g('rt3-q3-a', 'Số 1', '🔵', 2, 1, '#0284C7'),
              g('rt3-q3-b', 'Số 2', '🟢', 5, 1, '#10B981'),
              g('rt3-q3-c', 'Số 3', '🟡', 3, 1, '#F59E0B'),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Số 1', units: 2, unitValue: 1, displayValue: '2', color: '#0284C7' }),
              makeBarSpec({ id: 'b', label: 'Số 2', units: 5, unitValue: 1, displayValue: '5', color: '#10B981' }),
              makeBarSpec({ id: 'c', label: 'Số 3', units: 3, unitValue: 1, displayValue: '3', color: '#F59E0B' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b', 'c'], numericValue: 10, displayLabel: 'Tổng = ?', isUnknown: true },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Tổng} = 2 \\;?\\; 5 \\;?\\; 3', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['2 + 3 = 5', '5 + 5 = 10'],
            finalAnswerLatex: '10',
            finalNumericValue: 10,
          }
        ),
      },
      {
        id: 'g1s2-rt3-q4',
        section: 'reasoning',
        points: 40,
        skillDomain: 'remainder',
        relatedDayNumbers: [11, 13, 14],
        prompt: 'Nghị luận Tư duy: Bé Bi viết đẳng thức: 4 + 5 = 6 + 4. Bé Bi viết ĐÚNG hay SAI? Cần sửa số 4 ở vế phải thành số mấy để hai vế bằng nhau?',
        options: [
          'Sai, vì 4 + 5 = 9 còn 6 + 4 = 10; cần sửa thành 6 + 3 = 9',
          'Đúng, vì cả hai vế đều có số 4 nên bằng nhau',
          'Sai, vì 4 + 5 = 8 nên cần sửa thành 6 + 2',
          'Đúng, vì 4 + 5 và 6 + 4 đều bằng 9',
        ],
        correctAnswer: 'Sai, vì 4 + 5 = 9 còn 6 + 4 = 10; cần sửa thành 6 + 3 = 9',
        explanation: 'Vế trái 4 + 5 = 9, còn vế phải 6 + 4 = 10 (9 khác 10). Để bằng 9 thì vế phải phải là 6 + 3 = 9.',
        reasoningPrompt: 'Hãy giải thích vì sao đẳng thức của bé Bi sai và cần sửa số 4 ở vế phải thành số mấy?',
        reasoningPlaceholder: 'Ví dụ: Bé Bi viết sai vì 4 + 5 = 9 còn 6 + 4 = 10, cần sửa thành số ...',
        reasoningKeywords: ['sai', '9', '10', '3'],
        reasoningSampleAnswer: 'Bé Bi viết sai vì 4 + 5 = 9 còn 6 + 4 = 10; cần sửa số 4 ở vế phải thành 3 để 6 + 3 = 9.',
        visualModel: barModel(
          'Cân bằng tổng 9: 4 + 5 = 6 + ?',
          {
            itemName: 'đơn vị',
            unitLabel: 'đơn vị',
            actionPrompt: 'Vế trái bằng 9. Tách 9 thành 6 và phần cần sửa.',
            interactiveRule: '6 + ? = 9',
            groups: [
              g('rt3-q4-a', 'Số 6', '🟣', 6, 1, '#7C3AED'),
              g('rt3-q4-b', 'Số đúng', '❓', 3, 1, '#10B981', { isUnknown: true, hideCountBeforeSolve: true }),
            ],
          },
          {
            kind: 'bar_model',
            family: 'part_whole',
            unitReferenceValue: 1,
            unitName: 'đơn vị',
            bars: [
              makeBarSpec({ id: 'a', label: 'Phần 6', units: 6, unitValue: 1, displayValue: '6', color: '#7C3AED' }),
              makeBarSpec({ id: 'b', label: 'Số đúng', units: 3, unitValue: 1, displayValue: '?', isUnknown: true, color: '#10B981' }),
            ],
            totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tổng = 9' },
          },
          {
            unknownSymbol: '?',
            guidedLatexSteps: ['\\text{Số cần sửa} = 9 \\;?\\; 6', '\\text{Kết quả} = ?'],
            fullLatexSteps: ['4 + 5 = 9', '9 - 6 = 3'],
            finalAnswerLatex: '3',
            finalNumericValue: 3,
          }
        ),
      },
    ],
  },
];

// ============================================================================
// NGÀY 20: ĐỀ KIỂM TRA TOÀN BỘ CHẶNG 2 (30–40 PHÚT · 10 CÂU = 100Đ)
//   - Phần A (5 câu × 10đ = 50đ): Cơ bản chuẩn Singapore CPA (đủ 4 trụ cột)
//   - Phần B (3 câu × 10đ = 30đ): Tư duy Olympic & Toán lời văn nhiều bước
//   - Phần C (2 câu × 10đ = 20đ): Nghị luận Tư duy & Giải thích toán học
// ============================================================================

export const GRADE1_STAGE2_FINAL_EXAM: InMonthFinalExam = {
  id: 'g1-stage2-final-exam',
  monthLabel: 'Chặng 2',
  title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 2 — Phép Cộng Phạm Vi 10 & Câu Chuyện Toán Học',
  subtitle: 'Tổng kết toàn bộ 4 trụ cột Chặng 2 (5 Cơ bản + 3 Olympic + 2 Nghị luận · 30–40 phút)',
  durationMinutes: 35,
  durationRangeLabel: '30–40 phút',
  passingScore: 70,
  excellenceScore: 90,
  questions: [
    // --- PHẦN A: 5 CÂU CƠ BẢN ---
    {
      id: 'g1s2-exam-a1',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [1, 2, 3],
      prompt: 'Trong giỏ có 4 quả táo đỏ và 5 quả táo xanh. Hỏi trong giỏ có tất cả bao nhiêu quả táo?',
      options: ['8 quả táo', '9 quả táo', '10 quả táo', '7 quả táo'],
      correctAnswer: '9 quả táo',
      explanation: 'Gộp 4 quả táo đỏ và 5 quả táo xanh: 4 + 5 = 9 quả táo.',
      visualModel: barModel(
        'Gộp táo đỏ và táo xanh',
        {
          itemName: 'quả táo',
          unitLabel: 'quả táo',
          actionPrompt: 'Gộp 4 quả táo đỏ và 5 quả táo xanh.',
          interactiveRule: 'Tổng = 4 + 5',
          groups: [
            g('ex-a1-a', 'Táo đỏ', '🍎', 4, 1, '#EF4444'),
            g('ex-a1-b', 'Táo xanh', '🍏', 5, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'quả táo',
          bars: [
            makeBarSpec({ id: 'a', label: 'Táo đỏ', units: 4, unitValue: 1, displayValue: '4 quả', color: '#EF4444' }),
            makeBarSpec({ id: 'b', label: 'Táo xanh', units: 5, unitValue: 1, displayValue: '5 quả', color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 9, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng số táo} = 4 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['4 + 5 = 9\\text{ quả táo}'],
          finalAnswerLatex: '9\\text{ quả táo}',
          finalNumericValue: 9,
        }
      ),
    },
    {
      id: 'g1s2-exam-a2',
      part: 'A',
      points: 10,
      skillDomain: 'bar_model',
      relatedDayNumbers: [4],
      prompt: 'Tìm số hạng còn thiếu trong phép cộng: ? + 3 = 10',
      options: ['6', '7', '8', '5'],
      correctAnswer: '7',
      explanation: 'Vì 7 + 3 = 10 nên số hạng còn thiếu là 7.',
      visualModel: barModel(
        'Tìm số hạng còn thiếu: ? + 3 = 10',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'Biết tổng là 10 và một phần là 3, tìm phần còn lại.',
          interactiveRule: 'Số hạng thiếu = Tổng − Số hạng đã biết',
          groups: [
            g('ex-a2-a', 'Cần tìm', '❓', 7, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            g('ex-a2-b', 'Đã biết', '⭐', 3, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Cần tìm', units: 7, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Đã biết', units: 3, unitValue: 1, displayValue: '3', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tổng = 10' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số cần tìm} = 10 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['7 + 3 = 10 \\Rightarrow 10 - 3 = 7'],
          finalAnswerLatex: '7',
          finalNumericValue: 7,
        }
      ),
    },
    {
      id: 'g1s2-exam-a3',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [6, 7],
      prompt: 'Chú ếch đứng ở vạch số 6 trên trục số và nhảy tiến thêm 3 bước. Chú ếch dừng ở số mấy?',
      options: ['8', '9', '10', '7'],
      correctAnswer: '9',
      explanation: 'Từ 6 đếm tiếp 3 bước: 7, 8, 9. Vậy 6 + 3 = 9.',
      visualModel: seqModel(
        'Đếm tiếp trên trục số từ 6 thêm 3',
        {
          itemName: 'bước',
          unitLabel: 'bước',
          actionPrompt: 'Xuất phát từ 6 và nhảy tiến 3 bước.',
          interactiveRule: 'Mỗi bước nhảy tăng 1 đơn vị',
          groups: [
            g('ex-a3-a', 'Xuất phát', '🐸', 6, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: '6' }),
            g('ex-a3-b', 'Đích đến', '🎯', 9, 1, '#0D9488', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'sequence_pattern',
          patternKind: 'arithmetic',
          terms: [6, 7, 8, 9],
          missingIndex: 3,
          stepLabels: ['+1', '+1', '+1'],
          ruleHint: 'Đếm tiếp 3 bước từ 6',
          expectedValue: 9,
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Đích đến} = 6 \\;?\\; 3', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['6 + 3 = 9'],
          finalAnswerLatex: '9',
          finalNumericValue: 9,
        }
      ),
    },
    {
      id: 'g1s2-exam-a4',
      part: 'A',
      points: 10,
      skillDomain: 'measurement',
      relatedDayNumbers: [8],
      prompt: 'Tính phép cộng với số 0: 8 + 0 = ?',
      options: ['0', '7', '8', '9'],
      correctAnswer: '8',
      explanation: 'Bất kỳ số nào cộng với 0 cũng bằng chính số đó: 8 + 0 = 8.',
      visualModel: chartModel(
        'Phép cộng với số 0: 8 + 0',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: '8 cộng với 0 giữ nguyên bằng 8.',
          interactiveRule: 'a + 0 = a',
          groups: [
            g('ex-a4-a', 'Nhóm 1', '⭐', 8, 1, '#0D9488'),
          ],
        },
        {
          kind: 'measurement_lab',
          subtype: 'length_chart',
          operation: 'chart_target_value',
          operands: [8, 0],
          expectedNumericResult: 8,
          resultUnit: 'đơn vị',
          chartItems: [
            { label: 'Nhóm 1', value: 8, unit: 'đơn vị', color: '#0284C7' },
            { label: 'Nhóm 2 (0)', value: 0, unit: 'đơn vị', color: '#94A3B8' },
            { label: 'Tổng', value: 8, unit: 'đơn vị', color: '#0D9488', masked: true },
          ],
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 8 \\;?\\; 0', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['8 + 0 = 8'],
          finalAnswerLatex: '8',
          finalNumericValue: 8,
        }
      ),
    },
    {
      id: 'g1s2-exam-a5',
      part: 'A',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [11, 12],
      prompt: 'Điền số thích hợp vào dấu hỏi chấm theo tính chất giao hoán: 2 + 8 = 8 + ?',
      options: ['1', '2', '3', '8'],
      correctAnswer: '2',
      explanation: 'Đổi chỗ hai số hạng thì tổng không đổi: 2 + 8 = 8 + 2 = 10. Số cần điền là 2.',
      visualModel: barModel(
        'Tính chất giao hoán: 2 + 8 = 8 + ?',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'So sánh hai vế đổi chỗ hai số hạng.',
          interactiveRule: 'a + b = b + a',
          groups: [
            g('ex-a5-a', 'Số 8', '🔵', 8, 1, '#7C3AED'),
            g('ex-a5-b', 'Số cần điền', '❓', 2, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Số 8', units: 8, unitValue: 1, displayValue: '8', color: '#7C3AED' }),
            makeBarSpec({ id: 'b', label: 'Cần tìm', units: 2, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tổng = 10' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Số cần điền} = 10 \\;?\\; 8', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['2 + 8 = 8 + 2 = 10'],
          finalAnswerLatex: '2',
          finalNumericValue: 2,
        }
      ),
    },

    // --- PHẦN B: 3 CÂU TƯ DUY OLYMPIC ---
    {
      id: 'g1s2-exam-b1',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [17],
      prompt: 'Tư duy So sánh: Bé Mai có 5 quyển truyện. Bé Lan có nhiều hơn bé Mai 4 quyển truyện. Hỏi bé Lan có bao nhiêu quyển truyện?',
      options: ['8 quyển truyện', '9 quyển truyện', '10 quyển truyện', '1 quyển truyện'],
      correctAnswer: '9 quyển truyện',
      explanation: 'Bé Lan có nhiều hơn bé Mai 4 quyển nên số truyện của bé Lan là 5 + 4 = 9 quyển truyện.',
      visualModel: barModel(
        'So sánh số truyện của Lan và Mai',
        {
          itemName: 'quyển truyện',
          unitLabel: 'quyển truyện',
          actionPrompt: 'Vẽ thanh của Lan dài hơn thanh của Mai đúng 4 quyển.',
          interactiveRule: 'Số truyện của Lan = Số truyện của Mai + 4',
          groups: [
            g('ex-b1-a', 'Bé Lan', '📚', 9, 1, '#0284C7', { isUnknown: true, hideCountBeforeSolve: true }),
            g('ex-b1-b', 'Bé Mai', '📖', 5, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'comparison',
          unitReferenceValue: 1,
          unitName: 'quyển truyện',
          bars: [
            makeBarSpec({ id: 'l', label: 'Bé Lan', units: 9, unitValue: 1, displayValue: '?', isUnknown: true, color: '#0284C7' }),
            makeBarSpec({ id: 's', label: 'Bé Mai', units: 5, unitValue: 1, displayValue: '5 quyển', color: '#10B981' }),
          ],
          differenceBracket: { longerBarId: 'l', shorterBarId: 's', numericValue: 4, displayLabel: 'Nhiều hơn 4 quyển' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Bé Lan} = 5 \\;?\\; 4', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['5 + 4 = 9\\text{ quyển truyện}'],
          finalAnswerLatex: '9\\text{ quyển truyện}',
          finalNumericValue: 9,
        }
      ),
    },
    {
      id: 'g1s2-exam-b2',
      part: 'B',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [14, 18],
      prompt: 'Tư duy Olympic: Ba hộp có tổng cộng 10 chiếc bút màu. Hộp 1 có 3 chiếc, hộp 2 có 4 chiếc. Hỏi hộp 3 có bao nhiêu chiếc bút màu?',
      options: ['2 chiếc bút', '3 chiếc bút', '4 chiếc bút', '5 chiếc bút'],
      correctAnswer: '3 chiếc bút',
      explanation: 'Hộp 1 và Hộp 2 có 3 + 4 = 7 chiếc. Hộp 3 có 10 − 7 = 3 chiếc bút màu.',
      visualModel: barModel(
        'Tìm hộp 3 trong tổng 10 chiếc bút',
        {
          itemName: 'chiếc bút',
          unitLabel: 'chiếc bút',
          actionPrompt: 'Gộp Hộp 1 (3) và Hộp 2 (4), rồi tìm phần còn lại của Hộp 3 để đủ 10.',
          interactiveRule: 'Hộp 3 = Tổng − (Hộp 1 + Hộp 2)',
          groups: [
            g('ex-b2-a', 'Hộp 1', '🖍️', 3, 1, '#0284C7'),
            g('ex-b2-b', 'Hộp 2', '✏️', 4, 1, '#10B981'),
            g('ex-b2-c', 'Hộp 3', '❓', 3, 1, '#F59E0B', { isUnknown: true, hideCountBeforeSolve: true }),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'chiếc bút',
          bars: [
            makeBarSpec({ id: 'p1', label: 'Hộp 1', units: 3, unitValue: 1, displayValue: '3 chiếc', color: '#0284C7' }),
            makeBarSpec({ id: 'p2', label: 'Hộp 2', units: 4, unitValue: 1, displayValue: '4 chiếc', color: '#10B981' }),
            makeBarSpec({ id: 'p3', label: 'Hộp 3', units: 3, unitValue: 1, displayValue: '?', isUnknown: true, color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['p1', 'p2', 'p3'], numericValue: 10, displayLabel: 'Tổng = 10 chiếc' },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Hộp 3} = 10 \\;?\\; 3 \\;?\\; 4', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['3 + 4 = 7', '10 - 7 = 3\\text{ chiếc bút}'],
          finalAnswerLatex: '3\\text{ chiếc bút}',
          finalNumericValue: 3,
        }
      ),
    },
    {
      id: 'g1s2-exam-b3',
      part: 'B',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [17, 19],
      prompt: 'Tư duy Olympic 2 bước: Bé Na có 3 bông hoa. Chị Hoa có nhiều hơn bé Na 2 bông hoa (tức 5 bông). Hỏi CẢ HAI chị em có tất cả bao nhiêu bông hoa?',
      options: ['7 bông hoa', '8 bông hoa', '9 bông hoa', '6 bông hoa'],
      correctAnswer: '8 bông hoa',
      explanation: 'Chị Hoa có 3 + 2 = 5 bông hoa. Cả hai chị em có 3 + 5 = 8 bông hoa.',
      visualModel: barModel(
        'Tổng số hoa của Na và chị Hoa',
        {
          itemName: 'bông hoa',
          unitLabel: 'bông hoa',
          actionPrompt: 'Tính số hoa của chị Hoa (3 + 2 = 5) rồi gộp với số hoa của Na (3).',
          interactiveRule: 'Tổng = Hoa của Na + Hoa của chị Hoa',
          groups: [
            g('ex-b3-a', 'Bé Na', '🌸', 3, 1, '#EC4899'),
            g('ex-b3-b', 'Chị Hoa (3+2)', '🌺', 5, 1, '#F59E0B'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'bông hoa',
          bars: [
            makeBarSpec({ id: 'a', label: 'Bé Na', units: 3, unitValue: 1, displayValue: '3 bông', color: '#EC4899' }),
            makeBarSpec({ id: 'b', label: 'Chị Hoa', units: 5, unitValue: 1, displayValue: '5 bông', color: '#F59E0B' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 8, displayLabel: 'Cả hai = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Cả hai} = 3 \\;?\\; 5', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['3 + 2 = 5', '3 + 5 = 8\\text{ bông hoa}'],
          finalAnswerLatex: '8\\text{ bông hoa}',
          finalNumericValue: 8,
        }
      ),
    },

    // --- PHẦN C: 2 CÂU NGHỊ LUẬN TƯ DUY ---
    {
      id: 'g1s2-exam-c1',
      part: 'C',
      points: 10,
      skillDomain: 'remainder',
      relatedDayNumbers: [12, 13],
      prompt: 'Nghị luận Tư duy 1: Bạn Bo nói: "Vì 3 + 3 = 6 nên 3 + 4 phải bằng 8". Bạn Bo nói ĐÚNG hay SAI? Hãy giải thích bằng quy tắc Gần đôi.',
      options: [
        'Sai, vì 3 + 4 chỉ lớn hơn 3 + 3 đúng 1 đơn vị nên kết quả là 7',
        'Đúng, vì 4 lớn hơn 3 nên 3 + 4 bằng 8',
        'Sai, vì 3 + 4 bằng 6 giống như 3 + 3',
        'Đúng, vì 6 thêm 2 bằng 8',
      ],
      correctAnswer: 'Sai, vì 3 + 4 chỉ lớn hơn 3 + 3 đúng 1 đơn vị nên kết quả là 7',
      explanation: 'Vì 4 hơn 3 đúng 1 đơn vị nên tổng 3 + 4 chỉ lớn hơn tổng 3 + 3 = 6 đúng 1 đơn vị: 6 + 1 = 7 (không phải 8).',
      reasoningPrompt: 'Hãy giải thích ngắn gọn vì sao bạn Bo nói sai và kết quả đúng của 3 + 4 bằng bao nhiêu?',
      reasoningPlaceholder: 'Ví dụ: Bạn Bo nói sai vì 3 + 3 = 6, mà 4 hơn 3 đúng 1 nên 3 + 4 = ...',
      reasoningKeywords: ['sai', '7', '6', '1'],
      reasoningSampleAnswer: 'Bạn Bo nói sai vì 3 + 3 = 6, mà 4 chỉ hơn 3 đúng 1 đơn vị nên 3 + 4 = 6 + 1 = 7.',
      visualModel: barModel(
        'Kiểm chứng Gần đôi: 3 + 4',
        {
          itemName: 'đơn vị',
          unitLabel: 'đơn vị',
          actionPrompt: 'So sánh 3 + 4 với phép cộng đôi 3 + 3 = 6.',
          interactiveRule: '3 + 4 = (3 + 3) + 1 = 7',
          groups: [
            g('ex-c1-a', 'Phần 3', '🔵', 3, 1, '#0284C7'),
            g('ex-c1-b', 'Phần 4', '🟢', 4, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'đơn vị',
          bars: [
            makeBarSpec({ id: 'a', label: 'Phần 3', units: 3, unitValue: 1, displayValue: '3', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Phần 4', units: 4, unitValue: 1, displayValue: '4', color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 7, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng} = 3 \\;?\\; 4', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['3 + 3 = 6', '3 + 4 = 6 + 1 = 7'],
          finalAnswerLatex: '7',
          finalNumericValue: 7,
        }
      ),
    },
    {
      id: 'g1s2-exam-c2',
      part: 'C',
      points: 10,
      skillDomain: 'interval',
      relatedDayNumbers: [16, 18, 19],
      prompt: 'Nghị luận Tư duy 2: Có 2 hộp kẹo: Hộp A có 4 viên, Hộp B có 6 viên. Nếu chuyển 2 viên kẹo từ Hộp B sang Hộp A thì tổng số kẹo của cả hai hộp có thay đổi không? Tổng lúc sau là bao nhiêu viên?',
      options: [
        'Không thay đổi, vì chỉ chuyển qua lại giữa hai hộp nên tổng vẫn là 10 viên kẹo',
        'Có thay đổi, vì Hộp A tăng thêm nên tổng thành 12 viên kẹo',
        'Có thay đổi, vì Hộp B giảm đi nên tổng còn 8 viên kẹo',
        'Không thay đổi và tổng là 8 viên kẹo',
      ],
      correctAnswer: 'Không thay đổi, vì chỉ chuyển qua lại giữa hai hộp nên tổng vẫn là 10 viên kẹo',
      explanation: 'Ban đầu cả hai hộp có 4 + 6 = 10 viên. Sau khi chuyển 2 viên từ B sang A thì Hộp A có 6 viên, Hộp B có 4 viên; tổng vẫn là 6 + 4 = 10 viên kẹo (bảo toàn tổng).',
      reasoningPrompt: 'Hãy giải thích vì sao tổng số kẹo không thay đổi và viết phép cộng lúc sau?',
      reasoningPlaceholder: 'Ví dụ: Tổng không thay đổi vì chỉ chuyển qua lại giữa hai hộp, lúc sau 6 + 4 vẫn bằng ...',
      reasoningKeywords: ['không', '10', '6', '4'],
      reasoningSampleAnswer: 'Tổng số kẹo không thay đổi vì chỉ chuyển qua lại giữa hai hộp; lúc sau hộp A có 6 và hộp B có 4 nên 6 + 4 = 10 viên.',
      visualModel: barModel(
        'Bảo toàn tổng khi chuyển kẹo giữa 2 hộp',
        {
          itemName: 'viên kẹo',
          unitLabel: 'viên kẹo',
          actionPrompt: 'Chuyển 2 viên từ Hộp B (6) sang Hộp A (4) -> A thành 6, B thành 4, tổng vẫn là 10.',
          interactiveRule: '4 + 6 = 6 + 4 = 10 (Tổng không đổi)',
          groups: [
            g('ex-c2-a', 'Hộp A lúc sau', '🍬', 6, 1, '#0284C7'),
            g('ex-c2-b', 'Hộp B lúc sau', '🍭', 4, 1, '#10B981'),
          ],
        },
        {
          kind: 'bar_model',
          family: 'part_whole',
          unitReferenceValue: 1,
          unitName: 'viên kẹo',
          bars: [
            makeBarSpec({ id: 'a', label: 'Hộp A lúc sau', units: 6, unitValue: 1, displayValue: '6 viên', color: '#0284C7' }),
            makeBarSpec({ id: 'b', label: 'Hộp B lúc sau', units: 4, unitValue: 1, displayValue: '4 viên', color: '#10B981' }),
          ],
          totalBracket: { targetBarIds: ['a', 'b'], numericValue: 10, displayLabel: 'Tổng = ?', isUnknown: true },
        },
        {
          unknownSymbol: '?',
          guidedLatexSteps: ['\\text{Tổng lúc sau} = 6 \\;?\\; 4', '\\text{Kết quả} = ?'],
          fullLatexSteps: ['4 + 6 = 6 + 4 = 10\\text{ viên kẹo}'],
          finalAnswerLatex: '10\\text{ viên kẹo}',
          finalNumericValue: 10,
        }
      ),
    },
  ],
};
