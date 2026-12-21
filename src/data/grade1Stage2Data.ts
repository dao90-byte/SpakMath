import type {
  SingaporeCPASpec,
  CPAConcreteGroup,
  BarModelPictorialSpec,
  MeasurementPictorialSpec,
  SequencePatternPictorialSpec,
  PlaceValuePictorialSpec,
} from '../types/singaporeCPA';
import { makeBarSpec } from '../utils/singaporeCPABuilder';
import type {
  InMonthDayPlan,
  InMonthQuestion,
  InMonthSkillDomain,
  InMonthVisualModelConfig,
} from './inMonthNovemberData';

// ============================================================================
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 2
// CHỦ ĐỀ: PHÉP CỘNG TRONG PHẠM VI 10 & CÂU CHUYỆN TOÁN HỌC
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 2 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA (CONCRETE - PICTORIAL - ABSTRACT)
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 2 trên InMonthSkillDomain:
//   - 'bar_model'   -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Khái niệm phép cộng, Gộp nhóm & Tìm số hạng
//   - 'measurement' -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Đếm tiếp trên trục số, Cộng với 0 & Khung 10
//   - 'remainder'   -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): Giao hoán, Cộng đôi, Bảng cộng 10 & Cộng 3 số
//   - 'interval'    -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Câu chuyện toán học cộng & Tư duy Olympic
// ============================================================================

function makeOptions(correct: string, distractors: string[]): string[] {
  const set = new Set<string>([correct]);
  for (const d of distractors) {
    if (d && d.trim() !== '' && d !== correct) {
      set.add(d);
    }
    if (set.size === 4) break;
  }
  let bump = 1;
  while (set.size < 4) {
    const match = correct.match(/(\d+)/);
    if (match) {
      const n = parseInt(match[1], 10);
      const candidate = n + bump;
      set.add(correct.replace(match[1], String(candidate)));
    } else {
      set.add(`${correct} (${bump})`);
    }
    bump += 1;
  }
  const arr = Array.from(set).slice(0, 4);
  const seed = correct.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const shift = seed % arr.length;
  return [...arr.slice(shift), ...arr.slice(0, shift)];
}

function makeGroup(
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

function buildBarVisual(
  title: string,
  concrete: SingaporeCPASpec['concrete'],
  pictorial: BarModelPictorialSpec,
  abstract: SingaporeCPASpec['abstract']
): InMonthVisualModelConfig {
  return {
    type: 'bar_model',
    title,
    cpaSpec: {
      version: '1.0',
      domain: 'bar_model',
      concrete,
      pictorial,
      abstract,
    },
  };
}

function buildMeasurementVisual(
  title: string,
  concrete: SingaporeCPASpec['concrete'],
  pictorial: MeasurementPictorialSpec,
  abstract: SingaporeCPASpec['abstract']
): InMonthVisualModelConfig {
  return {
    type: 'measurement_lab',
    title,
    measurementSubtype: pictorial.subtype,
    primaryReading: pictorial.primaryReading,
    secondaryReading: pictorial.secondaryReading,
    conversionRule: pictorial.conversionRule,
    chartItems: pictorial.chartItems,
    cpaSpec: {
      version: '1.0',
      domain: 'measurement_lab',
      concrete,
      pictorial,
      abstract,
    },
  };
}

function buildSequenceVisual(
  title: string,
  concrete: SingaporeCPASpec['concrete'],
  pictorial: SequencePatternPictorialSpec,
  abstract: SingaporeCPASpec['abstract']
): InMonthVisualModelConfig {
  return {
    type: 'sequence_pattern',
    title,
    cpaSpec: {
      version: '1.0',
      domain: 'sequence_pattern',
      concrete,
      pictorial,
      abstract,
    },
  };
}

function buildPlaceValueVisual(
  title: string,
  concrete: SingaporeCPASpec['concrete'],
  pictorial: PlaceValuePictorialSpec,
  abstract: SingaporeCPASpec['abstract']
): InMonthVisualModelConfig {
  return {
    type: 'place_value_chart',
    title,
    cpaSpec: {
      version: '1.0',
      domain: 'place_value_chart',
      concrete,
      pictorial,
      abstract,
    },
  };
}

/**
 * Helper 1: Câu hỏi Phép Cộng Phần – Tổng (Part-Whole Bar Model) chuẩn Singapore Primary 1.
 * Toàn thể = partA + partB (partA >= 1, partB >= 1).
 */
function makeAdditionBondQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  partALabel: string;
  partBLabel: string;
  wholeLabel: string;
  partA: number;
  partB: number;
  unknown: 'whole' | 'partA' | 'partB';
  unit: string;
  iconA: string;
  iconB: string;
  colorA?: string;
  colorB?: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
  titleOverride?: string;
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    partALabel,
    partBLabel,
    wholeLabel,
    partA,
    partB,
    unknown,
    unit,
    iconA,
    iconB,
    colorA = '#0284C7',
    colorB = '#10B981',
    hint,
    explanation,
    titleOverride,
  } = params;

  const whole = partA + partB;
  const ans = unknown === 'whole' ? whole : unknown === 'partA' ? partA : partB;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1,
    Math.max(1, ans - 1),
    ans + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n >= 0 && n !== ans)
      .map((n) => `${n}${unitSuffix}`)
  );

  const barA = makeBarSpec({
    id: 'partA',
    label: partALabel,
    units: partA,
    unitValue: 1,
    displayValue: unknown === 'partA' ? '?' : `${partA}${unitSuffix}`,
    isUnknown: unknown === 'partA',
    color: colorA,
  });

  const barB = makeBarSpec({
    id: 'partB',
    label: partBLabel,
    units: partB,
    unitValue: 1,
    displayValue: unknown === 'partB' ? '?' : `${partB}${unitSuffix}`,
    isUnknown: unknown === 'partB',
    color: colorB,
  });

  const guidedLatexSteps =
    unknown === 'whole'
      ? [
          `\\text{${wholeLabel}} = ${partA} \\;?\\; ${partB}`,
          `\\text{Kết quả} = ?`,
        ]
      : unknown === 'partA'
      ? [
          `\\text{${partALabel}} = ${whole} \\;?\\; ${partB}`,
          `\\text{Kết quả} = ?`,
        ]
      : [
          `\\text{${partBLabel}} = ${whole} \\;?\\; ${partA}`,
          `\\text{Kết quả} = ?`,
        ];

  const fullLatexSteps =
    unknown === 'whole'
      ? [`${partA} + ${partB} = ${whole}\\text{${unitSuffix}}`]
      : unknown === 'partA'
      ? [`${partA} + ${partB} = ${whole} \\Rightarrow ${whole} - ${partB} = ${partA}\\text{${unitSuffix}}`]
      : [`${partA} + ${partB} = ${whole} \\Rightarrow ${whole} - ${partA} = ${partB}\\text{${unitSuffix}}`];

  return {
    id,
    stage,
    skillDomain,
    prompt,
    options,
    correctAnswer,
    hint,
    stepByStepExplanation: explanation,
    visualModel: buildBarVisual(
      titleOverride ?? `Sơ đồ Phép cộng: ${partALabel} & ${partBLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          unknown === 'whole'
            ? `Gộp ${partALabel} và ${partBLabel} lại để tìm ${wholeLabel}.`
            : `Dựa vào tổng ${wholeLabel} để tìm số hạng còn thiếu.`,
        interactiveRule: 'Tổng = Số hạng 1 + Số hạng 2',
        groups: [
          makeGroup('gA', partALabel, iconA, partA, 1, colorA, {
            isUnknown: unknown === 'partA',
            hideCountBeforeSolve: unknown === 'partA',
          }),
          makeGroup('gB', partBLabel, iconB, partB, 1, colorB, {
            isUnknown: unknown === 'partB',
            hideCountBeforeSolve: unknown === 'partB',
          }),
        ],
      },
      {
        kind: 'bar_model',
        family: 'part_whole',
        unitReferenceValue: 1,
        unitName: unit || 'đơn vị',
        bars: [barA, barB],
        totalBracket: {
          targetBarIds: ['partA', 'partB'],
          numericValue: whole,
          displayLabel: unknown === 'whole' ? `${wholeLabel}: ?` : `${wholeLabel}: ${whole}${unitSuffix}`,
          isUnknown: unknown === 'whole',
        },
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps,
        fullLatexSteps,
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 2: Câu hỏi Phép Cộng 3 Số (3-Part Bar Model: a + b + c = whole).
 */
function makeThreePartAdditionQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labels: [string, string, string];
  values: [number, number, number];
  icons: [string, string, string];
  wholeLabel: string;
  unknown: 'whole' | 'part3';
  unit: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    labels,
    values,
    icons,
    wholeLabel,
    unknown,
    unit,
    hint,
    explanation,
  } = params;

  const [a, b, c] = values;
  const whole = a + b + c;
  const ans = unknown === 'whole' ? whole : c;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1,
    Math.max(1, ans - 1),
    ans + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n >= 0 && n !== ans)
      .map((n) => `${n}${unitSuffix}`)
  );

  const colors: [string, string, string] = ['#0284C7', '#10B981', '#F59E0B'];
  const bars = [0, 1, 2].map((idx) => {
    const isUnk = unknown === 'part3' && idx === 2;
    return makeBarSpec({
      id: `p${idx + 1}`,
      label: labels[idx],
      units: values[idx],
      unitValue: 1,
      displayValue: isUnk ? '?' : `${values[idx]}${unitSuffix}`,
      isUnknown: isUnk,
      color: colors[idx],
    });
  });

  const guidedLatexSteps =
    unknown === 'whole'
      ? [
          `\\text{${wholeLabel}} = ${a} \\;?\\; ${b} \\;?\\; ${c}`,
          `\\text{Kết quả} = ?`,
        ]
      : [
          `\\text{${labels[2]}} = ${whole} \\;?\\; ${a} \\;?\\; ${b}`,
          `\\text{Kết quả} = ?`,
        ];

  const fullLatexSteps =
    unknown === 'whole'
      ? [`${a} + ${b} + ${c} = ${a + b} + ${c} = ${whole}\\text{${unitSuffix}}`]
      : [`${a} + ${b} = ${a + b}`, `${whole} - ${a + b} = ${c}\\text{${unitSuffix}}`];

  return {
    id,
    stage,
    skillDomain,
    prompt,
    options,
    correctAnswer,
    hint,
    stepByStepExplanation: explanation,
    visualModel: buildBarVisual(
      `Gộp 3 nhóm: ${labels[0]}, ${labels[1]} & ${labels[2]}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          unknown === 'whole'
            ? 'Gộp lần lượt 3 nhóm lại để tìm tổng.'
            : 'Tính tổng 2 nhóm đã biết rồi tìm nhóm thứ ba.',
        interactiveRule: 'Tổng = Nhóm 1 + Nhóm 2 + Nhóm 3',
        groups: [0, 1, 2].map((idx) =>
          makeGroup(`g${idx + 1}`, labels[idx], icons[idx], values[idx], 1, colors[idx], {
            isUnknown: unknown === 'part3' && idx === 2,
            hideCountBeforeSolve: unknown === 'part3' && idx === 2,
          })
        ),
      },
      {
        kind: 'bar_model',
        family: 'part_whole',
        unitReferenceValue: 1,
        unitName: unit || 'đơn vị',
        bars,
        totalBracket: {
          targetBarIds: ['p1', 'p2', 'p3'],
          numericValue: whole,
          displayLabel: unknown === 'whole' ? `${wholeLabel}: ?` : `${wholeLabel}: ${whole}${unitSuffix}`,
          isUnknown: unknown === 'whole',
        },
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps,
        fullLatexSteps,
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 3: Câu hỏi Đếm Tiếp Trên Trục Số (Count On Sequence Pattern).
 * Ví dụ: Từ 5 đếm tiếp 3 bước -> 5, 6, 7, 8 (missingIndex = 3).
 */
function makeCountOnQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  start: number;
  addSteps: number;
  stepSize?: number;
  unit?: string;
  icon?: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    start,
    addSteps,
    stepSize = 1,
    unit = '',
    icon = '🐸',
    hint,
    explanation,
  } = params;

  const ans = start + addSteps * stepSize;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  // Đảm bảo luôn có ít nhất 4 số hạng trên trục số (start là điểm đầu, hoặc lùi trước start nếu addSteps < 3)
  let terms: number[] = [];
  let missingIndex = 0;
  if (addSteps >= 3) {
    for (let i = 0; i <= addSteps; i++) {
      terms.push(start + i * stepSize);
    }
    missingIndex = terms.length - 1;
  } else {
    // Xây dãy 4 số hạng có chứa start và ans, chừa khoảng đều stepSize
    const neededBefore = 3 - addSteps;
    const firstTerm = Math.max(0, start - neededBefore * stepSize);
    for (let i = 0; i < 4; i++) {
      terms.push(firstTerm + i * stepSize);
    }
    // Nếu ans vượt quá cuối mảng, dịch sang phải
    while (terms[terms.length - 1] < ans) {
      terms.push(terms[terms.length - 1] + stepSize);
    }
    missingIndex = terms.indexOf(ans);
    if (missingIndex === -1) {
      terms = [ans - 3 * stepSize, ans - 2 * stepSize, ans - stepSize, ans];
      missingIndex = 3;
    }
  }

  const stepLabels = terms.slice(0, -1).map(() => `+${stepSize}`);
  const rawDistractors = params.distractors ?? [
    ans + 1,
    Math.max(1, ans - 1),
    ans + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n >= 0 && n !== ans)
      .map((n) => `${n}${unitSuffix}`)
  );

  return {
    id,
    stage,
    skillDomain,
    prompt,
    options,
    correctAnswer,
    hint,
    stepByStepExplanation: explanation,
    visualModel: buildSequenceVisual(
      `Đếm tiếp trên trục số từ ${start} thêm ${addSteps * stepSize}`,
      {
        itemName: unit || 'bước',
        unitLabel: unit || 'bước',
        actionPrompt: `Bắt đầu từ số ${start}, đếm tiếp thêm ${addSteps * stepSize} đơn vị.`,
        interactiveRule: `Mỗi bước nhảy tăng thêm ${stepSize} đơn vị`,
        groups: [
          makeGroup('gStart', `Điểm xuất phát`, icon, Math.max(1, start), 1, '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${start}`,
          }),
          makeGroup('gAns', 'Đích đến', '🎯', Math.max(1, ans), 1, '#0D9488', {
            isUnknown: true,
            hideCountBeforeSolve: true,
          }),
        ],
      },
      {
        kind: 'sequence_pattern',
        patternKind: 'arithmetic',
        terms,
        missingIndex,
        stepLabels,
        ruleHint: `Đếm tiếp từ ${start} thêm ${addSteps * stepSize} đơn vị`,
        expectedValue: ans,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Đếm tiếp từ } ${start} \\text{ thêm } ${addSteps * stepSize} = ${start} \\;?\\; ${addSteps * stepSize}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [`${start} + ${addSteps * stepSize} = ${ans}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 4: Câu hỏi Cộng Với 0 (a + 0 = a, 0 + a = a) bằng Measurement Lab (length_chart).
 */
function makeZeroAdditionQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  nonZeroVal: number;
  zeroFirst?: boolean;
  labelA: string;
  labelB: string;
  unit: string;
  icon: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    nonZeroVal,
    zeroFirst = false,
    labelA,
    labelB,
    unit,
    icon,
    hint,
    explanation,
  } = params;

  const ans = nonZeroVal;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    0,
    ans + 1,
    Math.max(1, ans - 1),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n >= 0 && n !== ans)
      .map((n) => `${n}${unitSuffix}`)
  );

  const leftTerm = zeroFirst ? 0 : nonZeroVal;
  const rightTerm = zeroFirst ? nonZeroVal : 0;

  return {
    id,
    stage,
    skillDomain,
    prompt,
    options,
    correctAnswer,
    hint,
    stepByStepExplanation: explanation,
    visualModel: buildMeasurementVisual(
      `Phép cộng với số 0: ${labelA} & ${labelB}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Quan sát hai nhóm: một nhóm trống không (0), tổng giữ nguyên bằng nhóm kia.',
        interactiveRule: 'Bất kỳ số nào cộng với 0 cũng bằng chính số đó',
        groups: [
          makeGroup('gNonZero', zeroFirst ? labelB : labelA, icon, nonZeroVal, 1, '#0D9488'),
        ],
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation: 'chart_target_value',
        operands: [leftTerm, rightTerm],
        expectedNumericResult: ans,
        resultUnit: unit || 'đơn vị',
        chartItems: [
          {
            label: labelA,
            value: leftTerm,
            unit: unit || 'đơn vị',
            color: '#0284C7',
          },
          {
            label: labelB,
            value: rightTerm,
            unit: unit || 'đơn vị',
            color: '#94A3B8',
          },
          {
            label: 'Tổng cộng',
            value: ans,
            unit: unit || 'đơn vị',
            color: '#0D9488',
            masked: true,
          },
        ],
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Tổng} = ${leftTerm} \\;?\\; ${rightTerm}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [`${leftTerm} + ${rightTerm} = ${ans}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 5: Câu hỏi tìm số hạng bằng 0 (a + ? = a) bằng Place Value Chart.
 */
function makeFindZeroAddendQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  baseVal: number;
  unit: string;
  icon: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, baseVal, unit, icon, hint, explanation } = params;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `0${unitSuffix}`;
  const rawDistractors = params.distractors ?? [1, 2, baseVal];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n >= 0 && n !== 0)
      .map((n) => `${n}${unitSuffix}`)
  );

  return {
    id,
    stage,
    skillDomain,
    prompt,
    options,
    correctAnswer,
    hint,
    stepByStepExplanation: explanation,
    visualModel: buildPlaceValueVisual(
      `Tìm số cần cộng thêm để giữ nguyên ${baseVal}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: `Đã có ${baseVal}, tổng vẫn là ${baseVal}. Cần thêm bao nhiêu?`,
        interactiveRule: 'Số không đổi nghĩa là cộng thêm 0',
        groups: [
          makeGroup('gBase', `Số ban đầu`, icon, baseVal, 1, '#0D9488'),
        ],
      },
      {
        kind: 'place_value_chart',
        mode: 'add_sub',
        primaryNumber: baseVal,
        secondaryNumber: baseVal,
        operation: 'subtract',
        expectedResult: 0,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Số cần thêm} = ${baseVal} \\;?\\; ${baseVal}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [`${baseVal} + 0 = ${baseVal}`, `${baseVal} - ${baseVal} = 0\\text{${unitSuffix}}`],
        finalAnswerLatex: `0\\text{${unitSuffix}}`,
        finalNumericValue: 0,
      }
    ),
  };
}

/**
 * Helper 6: Câu hỏi So Sánh Phép Cộng ("nhiều hơn ... đơn vị" -> tìm số lớn hơn)
 * hoặc so sánh hai tổng (Comparison Bar Model).
 */
function makeComparisonAdditionQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  longerLabel: string;
  shorterLabel: string;
  shorterVal: number;
  diff: number;
  unknown: 'longer' | 'diff';
  unit: string;
  iconLonger: string;
  iconShorter: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    longerLabel,
    shorterLabel,
    shorterVal,
    diff,
    unknown,
    unit,
    iconLonger,
    iconShorter,
    hint,
    explanation,
  } = params;

  const longerVal = shorterVal + diff;
  const ans = unknown === 'longer' ? longerVal : diff;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1,
    Math.max(1, ans - 1),
    ans + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n >= 0 && n !== ans)
      .map((n) => `${n}${unitSuffix}`)
  );

  const barLonger = makeBarSpec({
    id: 'longer',
    label: longerLabel,
    units: longerVal,
    unitValue: 1,
    displayValue: unknown === 'longer' ? '?' : `${longerVal}${unitSuffix}`,
    isUnknown: unknown === 'longer',
    color: '#0284C7',
  });

  const barShorter = makeBarSpec({
    id: 'shorter',
    label: shorterLabel,
    units: shorterVal,
    unitValue: 1,
    displayValue: `${shorterVal}${unitSuffix}`,
    color: '#10B981',
  });

  const guidedLatexSteps =
    unknown === 'longer'
      ? [
          `\\text{${longerLabel}} = ${shorterVal} \\;?\\; ${diff}`,
          `\\text{Kết quả} = ?`,
        ]
      : [
          `\\text{Hơn kém} = ${longerVal} \\;?\\; ${shorterVal}`,
          `\\text{Kết quả} = ?`,
        ];

  const fullLatexSteps =
    unknown === 'longer'
      ? [`${shorterVal} + ${diff} = ${longerVal}\\text{${unitSuffix}}`]
      : [`${longerVal} - ${shorterVal} = ${diff}\\text{${unitSuffix}}`];

  return {
    id,
    stage,
    skillDomain,
    prompt,
    options,
    correctAnswer,
    hint,
    stepByStepExplanation: explanation,
    visualModel: buildBarVisual(
      `Sơ đồ So sánh: ${longerLabel} và ${shorterLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Xếp thẳng hàng hai thanh để thấy phần nhiều hơn.',
        interactiveRule: 'Số lớn = Số bé + Phần nhiều hơn',
        groups: [
          makeGroup('gL', longerLabel, iconLonger, longerVal, 1, '#0284C7', {
            isUnknown: unknown === 'longer',
            hideCountBeforeSolve: unknown === 'longer',
          }),
          makeGroup('gS', shorterLabel, iconShorter, shorterVal, 1, '#10B981'),
        ],
      },
      {
        kind: 'bar_model',
        family: 'comparison',
        unitReferenceValue: 1,
        unitName: unit || 'đơn vị',
        bars: [barLonger, barShorter],
        differenceBracket: {
          longerBarId: 'longer',
          shorterBarId: 'shorter',
          numericValue: diff,
          displayLabel: unknown === 'diff' ? 'Hơn: ?' : `Nhiều hơn ${diff}${unitSuffix}`,
          isUnknown: unknown === 'diff',
        },
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps,
        fullLatexSteps,
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1–4): KHÁI NIỆM PHÉP CỘNG, GỘP NHÓM & TÌM SỐ HẠNG ('bar_model')
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Ý Nghĩa Phép Cộng — Gộp Hai Nhóm (Phạm Vi 2–6)',
    topicTag: 'Ý nghĩa phép cộng',
    goals: [
      'Hiểu dấu cộng (+) là hành động gộp hai nhóm đồ vật thành một tổng',
      'Viết và tính thành thạo các phép cộng có tổng từ 2 đến 6 bằng mô hình CPA',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Phép Cộng Từ Liên Kết Số (Number Bonds → Phép Tính +)',
    topicTag: 'Liên kết số & Cộng',
    goals: [
      'Chuyển đổi linh hoạt từ sơ đồ Liên kết số (Phần – Tổng) sang phép cộng trong phạm vi 8',
      'Nhận diện hai phần gộp lại luôn cho ra đúng Toàn thể',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Phép Cộng "Thêm Vào" (Add-To) Phạm Vi 5–9',
    topicTag: 'Cộng thêm vào',
    goals: [
      'Hiểu tình huống "có sẵn... thêm vào..." tương ứng với phép cộng',
      'Biểu diễn bài toán thêm vào trên Sơ đồ thanh Singapore và tính đúng tổng đến 9',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: Tìm Số Hạng Còn Thiếu Trong Phép Cộng (Phạm Vi 10)',
    topicTag: 'Tìm số hạng thiếu',
    goals: [
      'Giải bài toán tìm số ẩn trong phép cộng dạng a + ? = c và ? + b = c',
      'Vận dụng Liên kết số và Sơ đồ thanh để hoàn thành phép cộng có tổng đến 10',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const d = `g1-s2-d${day}`;
  if (day === 1) {
    return [
      makeAdditionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trên bàn có 1 quả táo đỏ và 2 quả táo xanh. Gộp lại có tất cả bao nhiêu quả táo?',
        partALabel: 'Táo đỏ', partBLabel: 'Táo xanh', wholeLabel: 'Tất cả',
        partA: 1, partB: 2, unknown: 'whole', unit: 'quả táo', iconA: '🍎', iconB: '🍏',
        hint: 'Gộp 1 và 2 lại bằng phép cộng.',
        explanation: ['1 + 2 = 3 quả táo.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Bé Mai có 2 bông hoa hồng và 2 bông hoa cúc. Hỏi bé Mai có tất cả bao nhiêu bông hoa?',
        partALabel: 'Hoa hồng', partBLabel: 'Hoa cúc', wholeLabel: 'Tổng hoa',
        partA: 2, partB: 2, unknown: 'whole', unit: 'bông hoa', iconA: '🌹', iconB: '🌼',
        hint: 'Gộp 2 bông hồng với 2 bông cúc.',
        explanation: ['2 + 2 = 4 bông hoa.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Quan sát sơ đồ thanh: Nhóm 1 có 3 ngôi sao, nhóm 2 có 2 ngôi sao. Tổng số ngôi sao là bao nhiêu?',
        partALabel: 'Nhóm 1', partBLabel: 'Nhóm 2', wholeLabel: 'Tổng số sao',
        partA: 3, partB: 2, unknown: 'whole', unit: 'ngôi sao', iconA: '⭐', iconB: '🌟',
        hint: 'Cộng 3 với 2 theo sơ đồ Phần – Tổng.',
        explanation: ['3 + 2 = 5 ngôi sao.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trong hồ có 4 con cá vàng và 1 con cá xanh. Hỏi trong hồ có tất cả bao nhiêu con cá?',
        partALabel: 'Cá vàng', partBLabel: 'Cá xanh', wholeLabel: 'Tổng số cá',
        partA: 4, partB: 1, unknown: 'whole', unit: 'con cá', iconA: '🐠', iconB: '🐟',
        hint: 'Gộp 4 con cá vàng và 1 con cá xanh.',
        explanation: ['4 + 1 = 5 con cá.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Rổ trái cây có 3 quả cam và 3 quả lê. Gộp cả hai loại được bao nhiêu quả?',
        partALabel: 'Quả cam', partBLabel: 'Quả lê', wholeLabel: 'Tổng số quả',
        partA: 3, partB: 3, unknown: 'whole', unit: 'quả', iconA: '🍊', iconB: '🍐',
        hint: 'Tính phép cộng 3 + 3.',
        explanation: ['3 + 3 = 6 quả.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép cộng: 4 + 2 = ?',
        partALabel: 'Số hạng 1', partBLabel: 'Số hạng 2', wholeLabel: 'Tổng',
        partA: 4, partB: 2, unknown: 'whole', unit: '', iconA: '🔵', iconB: '🟢',
        hint: 'Gộp 4 đơn vị và 2 đơn vị.',
        explanation: ['4 + 2 = 6.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép cộng: 1 + 4 = ?',
        partALabel: 'Số hạng 1', partBLabel: 'Số hạng 2', wholeLabel: 'Tổng',
        partA: 1, partB: 4, unknown: 'whole', unit: '', iconA: '🟠', iconB: '🟣',
        hint: 'Gộp 1 đơn vị và 4 đơn vị.',
        explanation: ['1 + 4 = 5.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép cộng: 5 + 1 = ?',
        partALabel: 'Số hạng 1', partBLabel: 'Số hạng 2', wholeLabel: 'Tổng',
        partA: 5, partB: 1, unknown: 'whole', unit: '', iconA: '🔴', iconB: '🟡',
        hint: '5 thêm 1 là số liền sau của 5.',
        explanation: ['5 + 1 = 6.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trên cành có 2 chú chim sẻ và 3 chú chim sâu. Hỏi trên cành có tất cả bao nhiêu chú chim?',
        partALabel: 'Chim sẻ', partBLabel: 'Chim sâu', wholeLabel: 'Tổng số chim',
        partA: 2, partB: 3, unknown: 'whole', unit: 'chú chim', iconA: '🐦', iconB: '🐤',
        hint: 'Gộp 2 chú chim sẻ và 3 chú chim sâu.',
        explanation: ['2 + 3 = 5 chú chim.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Thử thách: Bé An xếp 2 khối lập phương xanh, rồi xếp thêm số khối đỏ gấp đôi số khối xanh (4 khối đỏ). Hỏi bé An có tất cả bao nhiêu khối lập phương?',
        partALabel: 'Khối xanh', partBLabel: 'Khối đỏ', wholeLabel: 'Tổng số khối',
        partA: 2, partB: 4, unknown: 'whole', unit: 'khối', iconA: '🟦', iconB: '🟥',
        hint: 'Gộp 2 khối xanh và 4 khối đỏ.',
        explanation: ['2 + 4 = 6 khối lập phương.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Thử thách Olympic: Hộp bút có 2 bút chì, 2 bút mực và 2 bút màu. Hỏi hộp bút có tất cả bao nhiêu cây bút?',
        labels: ['Bút chì', 'Bút mực', 'Bút màu'], values: [2, 2, 2], icons: ['✏️', '🖊️', '🖍️'],
        wholeLabel: 'Tổng số bút', unknown: 'whole', unit: 'cây bút',
        hint: 'Gộp 2 + 2 trước, rồi cộng thêm 2.',
        explanation: ['2 + 2 = 4, rồi 4 + 2 = 6 cây bút.'],
      }),
    ];
  }

  if (day === 2) {
    return [
      makeAdditionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Từ Liên kết số: 4 và 3 gộp lại thành số nào?',
        partALabel: 'Phần 1', partBLabel: 'Phần 2', wholeLabel: 'Toàn thể',
        partA: 4, partB: 3, unknown: 'whole', unit: '', iconA: '🔵', iconB: '🟡',
        hint: 'Gộp 4 và 3.',
        explanation: ['4 + 3 = 7.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Từ Liên kết số: 5 và 2 gộp lại thành số nào?',
        partALabel: 'Phần 1', partBLabel: 'Phần 2', wholeLabel: 'Toàn thể',
        partA: 5, partB: 2, unknown: 'whole', unit: '', iconA: '🟢', iconB: '🟠',
        hint: 'Gộp 5 và 2.',
        explanation: ['5 + 2 = 7.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Đĩa A có 5 chiếc bánh quy, đĩa B có 3 chiếc bánh quy. Viết phép cộng để tìm tổng số bánh quy ở cả hai đĩa.',
        partALabel: 'Đĩa A', partBLabel: 'Đĩa B', wholeLabel: 'Tổng bánh',
        partA: 5, partB: 3, unknown: 'whole', unit: 'chiếc bánh', iconA: '🍪', iconB: '🧁',
        hint: 'Gộp 5 chiếc ở đĩa A và 3 chiếc ở đĩa B.',
        explanation: ['5 + 3 = 8 chiếc bánh.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Sơ đồ Liên kết số gồm 6 viên bi xanh và 2 viên bi đỏ. Hỏi toàn thể có bao nhiêu viên bi?',
        partALabel: 'Bi xanh', partBLabel: 'Bi đỏ', wholeLabel: 'Tổng số bi',
        partA: 6, partB: 2, unknown: 'whole', unit: 'viên bi', iconA: '🔵', iconB: '🔴',
        hint: 'Gộp 6 và 2 để tìm toàn thể.',
        explanation: ['6 + 2 = 8 viên bi.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Sơ đồ Liên kết số có hai phần là 4 quả dâu và 4 quả nho. Toàn thể có bao nhiêu quả?',
        partALabel: 'Quả dâu', partBLabel: 'Quả nho', wholeLabel: 'Tổng số quả',
        partA: 4, partB: 4, unknown: 'whole', unit: 'quả', iconA: '🍓', iconB: '🍇',
        hint: 'Gộp 4 và 4.',
        explanation: ['4 + 4 = 8 quả.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm nhanh: 6 + 1 = ?',
        partALabel: 'Phần 1', partBLabel: 'Phần 2', wholeLabel: 'Tổng',
        partA: 6, partB: 1, unknown: 'whole', unit: '', iconA: '⭐', iconB: '🌟',
        hint: '6 thêm 1 bằng số liền sau của 6.',
        explanation: ['6 + 1 = 7.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm nhanh: 3 + 5 = ?',
        partALabel: 'Phần 1', partBLabel: 'Phần 2', wholeLabel: 'Tổng',
        partA: 3, partB: 5, unknown: 'whole', unit: '', iconA: '🟦', iconB: '🟩',
        hint: 'Gộp 3 và 5 trên Liên kết số.',
        explanation: ['3 + 5 = 8.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm nhanh: 2 + 5 = ?',
        partALabel: 'Phần 1', partBLabel: 'Phần 2', wholeLabel: 'Tổng',
        partA: 2, partB: 5, unknown: 'whole', unit: '', iconA: '🟣', iconB: '🟠',
        hint: 'Gộp 2 và 5.',
        explanation: ['2 + 5 = 7.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Vườn nhà bà có 7 bông hướng dương và 1 bông hoa ly. Hỏi vườn nhà bà có tất cả bao nhiêu bông hoa?',
        partALabel: 'Hướng dương', partBLabel: 'Hoa ly', wholeLabel: 'Tổng số hoa',
        partA: 7, partB: 1, unknown: 'whole', unit: 'bông hoa', iconA: '🌻', iconB: '🌷',
        hint: 'Gộp 7 và 1.',
        explanation: ['7 + 1 = 8 bông hoa.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Thử thách: Tổng số kẹo là 8 cái, được chia làm hai phần bằng nhau cho hai chị em. Mỗi người được 4 cái, nhưng nếu chị nhường 1 cái cho em thì tổng số kẹo của cả hai vẫn là bao nhiêu cái?',
        partALabel: 'Kẹo của chị', partBLabel: 'Kẹo của em', wholeLabel: 'Tổng số kẹo',
        partA: 3, partB: 5, unknown: 'whole', unit: 'cái kẹo', iconA: '🍬', iconB: '🍭',
        hint: 'Chị còn 3 cái, em có 5 cái. Gộp lại 3 và 5.',
        explanation: ['Khi cho qua lại giữa hai người thì tổng không đổi: 3 + 5 = 8 cái kẹo.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Thử thách Olympic: Có 3 chú mèo trắng, 2 chú mèo vàng và 3 chú mèo đen đang chơi trong sân. Hỏi có tất cả bao nhiêu chú mèo?',
        labels: ['Mèo trắng', 'Mèo vàng', 'Mèo đen'], values: [3, 2, 3], icons: ['🐱', '🐈', '🐈‍⬛'],
        wholeLabel: 'Tổng số mèo', unknown: 'whole', unit: 'chú mèo',
        hint: 'Gộp 3 + 2 rồi cộng tiếp với 3.',
        explanation: ['3 + 2 = 5, rồi 5 + 3 = 8 chú mèo.'],
      }),
    ];
  }

  if (day === 3) {
    return [
      makeAdditionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trên xe buýt có 5 hành khách. Đến trạm, có thêm 4 hành khách bước lên. Hỏi lúc này trên xe có bao nhiêu hành khách?',
        partALabel: 'Ban đầu', partBLabel: 'Bước lên thêm', wholeLabel: 'Lúc sau',
        partA: 5, partB: 4, unknown: 'whole', unit: 'hành khách', iconA: '🧑', iconB: '👧',
        hint: 'Có 5, thêm 4 -> dùng phép cộng.',
        explanation: ['5 + 4 = 9 hành khách.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Bé Hùng có 6 chiếc ô tô đồ chơi. Sinh nhật, bố tặng thêm 3 chiếc nữa. Hỏi bé Hùng có tất cả bao nhiêu chiếc ô tô?',
        partALabel: 'Đã có', partBLabel: 'Bố tặng thêm', wholeLabel: 'Tất cả',
        partA: 6, partB: 3, unknown: 'whole', unit: 'chiếc ô tô', iconA: '🚗', iconB: '🚕',
        hint: 'Lấy số ô tô ban đầu cộng với số được tặng thêm.',
        explanation: ['6 + 3 = 9 chiếc ô tô.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trong lọ có 7 viên kẹo dâu, mẹ bỏ thêm 2 viên kẹo cam vào lọ. Hỏi trong lọ có tất cả bao nhiêu viên kẹo?',
        partALabel: 'Kẹo sẵn có', partBLabel: 'Bỏ thêm', wholeLabel: 'Tổng kẹo',
        partA: 7, partB: 2, unknown: 'whole', unit: 'viên kẹo', iconA: '🍓', iconB: '🍊',
        hint: 'Gộp 7 viên ban đầu và 2 viên bỏ thêm.',
        explanation: ['7 + 2 = 9 viên kẹo.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trên ao có 4 chú vịt đang bơi. Một lúc sau có 5 chú vịt nữa nhảy xuống ao. Hỏi trên ao có tất cả bao nhiêu chú vịt?',
        partALabel: 'Đang bơi', partBLabel: 'Nhảy xuống thêm', wholeLabel: 'Tổng số vịt',
        partA: 4, partB: 5, unknown: 'whole', unit: 'chú vịt', iconA: '🦆', iconB: '🐤',
        hint: 'Gộp 4 và 5 trên sơ đồ thanh.',
        explanation: ['4 + 5 = 9 chú vịt.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Kệ sách có 8 quyển truyện tranh. Bé Lan đặt thêm 1 quyển nữa lên kệ. Hỏi trên kệ có bao nhiêu quyển truyện?',
        partALabel: 'Trên kệ', partBLabel: 'Đặt thêm', wholeLabel: 'Tổng truyện',
        partA: 8, partB: 1, unknown: 'whole', unit: 'quyển truyện', iconA: '📚', iconB: '📖',
        hint: '8 thêm 1 bằng mấy?',
        explanation: ['8 + 1 = 9 quyển truyện.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép cộng: 3 + 6 = ?',
        partALabel: 'Số hạng 1', partBLabel: 'Số hạng 2', wholeLabel: 'Tổng',
        partA: 3, partB: 6, unknown: 'whole', unit: '', iconA: '🔵', iconB: '🟢',
        hint: 'Gộp 3 và 6.',
        explanation: ['3 + 6 = 9.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép cộng: 2 + 7 = ?',
        partALabel: 'Số hạng 1', partBLabel: 'Số hạng 2', wholeLabel: 'Tổng',
        partA: 2, partB: 7, unknown: 'whole', unit: '', iconA: '🟣', iconB: '🟡',
        hint: 'Gộp 2 và 7.',
        explanation: ['2 + 7 = 9.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép cộng: 1 + 8 = ?',
        partALabel: 'Số hạng 1', partBLabel: 'Số hạng 2', wholeLabel: 'Tổng',
        partA: 1, partB: 8, unknown: 'whole', unit: '', iconA: '🔴', iconB: '🟠',
        hint: '1 thêm 8 cũng bằng 8 thêm 1.',
        explanation: ['1 + 8 = 9.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé Na hái được 5 bông hoa, chị Hoa hái thêm 3 bông rồi gộp chung vào một bình. Bình hoa có bao nhiêu bông?',
        partALabel: 'Bé Na hái', partBLabel: 'Chị Hoa hái', wholeLabel: 'Tổng hoa',
        partA: 5, partB: 3, unknown: 'whole', unit: 'bông hoa', iconA: '🌸', iconB: '🌺',
        hint: 'Gộp 5 bông và 3 bông.',
        explanation: ['5 + 3 = 8 bông hoa.'],
      }),
      makeComparisonAdditionQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Thử thách: Giỏ cam có 5 quả. Giỏ táo có nhiều hơn giỏ cam 4 quả. Hỏi giỏ táo có bao nhiêu quả?',
        longerLabel: 'Giỏ táo', shorterLabel: 'Giỏ cam', shorterVal: 5, diff: 4,
        unknown: 'longer', unit: 'quả', iconLonger: '🍎', iconShorter: '🍊',
        hint: 'Nhiều hơn 4 quả nghĩa là lấy số quả giỏ cam cộng thêm 4.',
        explanation: ['Số quả giỏ táo = 5 + 4 = 9 quả.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Thử thách Olympic: Buổi sáng gà đẻ 3 quả trứng, buổi trưa đẻ thêm 2 quả, buổi chiều đẻ thêm 4 quả. Cả ngày gà đẻ được tất cả bao nhiêu quả trứng?',
        labels: ['Buổi sáng', 'Buổi trưa', 'Buổi chiều'], values: [3, 2, 4], icons: ['🥚', '🥚', '🥚'],
        wholeLabel: 'Tổng số trứng', unknown: 'whole', unit: 'quả trứng',
        hint: 'Gộp sáng và trưa trước (3 + 2), rồi cộng thêm chiều (4).',
        explanation: ['3 + 2 = 5, rồi 5 + 4 = 9 quả trứng.'],
      }),
    ];
  }

  // Day 4: Tìm số hạng còn thiếu trong phép cộng (a + ? = c và ? + b = c)
  return [
    makeAdditionBondQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Điền số thích hợp vào dấu hỏi chấm: 3 + ? = 7',
      partALabel: 'Số đã biết', partBLabel: 'Số cần tìm', wholeLabel: 'Tổng',
      partA: 3, partB: 4, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
      hint: '3 thêm mấy để được 7?',
      explanation: ['Vì 3 + 4 = 7 nên số cần tìm là 4.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Điền số thích hợp vào dấu hỏi chấm: 5 + ? = 8',
      partALabel: 'Số đã biết', partBLabel: 'Số cần tìm', wholeLabel: 'Tổng',
      partA: 5, partB: 3, unknown: 'partB', unit: '', iconA: '🟢', iconB: '❓',
      hint: '5 thêm mấy để được 8?',
      explanation: ['Vì 5 + 3 = 8 nên số cần tìm là 3.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Hộp bánh có tất cả 9 chiếc bánh. Bên trái có 4 chiếc bánh. Hỏi bên phải có bao nhiêu chiếc bánh? (4 + ? = 9)',
      partALabel: 'Bên trái', partBLabel: 'Bên phải', wholeLabel: 'Tổng bánh',
      partA: 4, partB: 5, unknown: 'partB', unit: 'chiếc bánh', iconA: '🍪', iconB: '❓',
      hint: 'Tách 9 thành 4 và phần còn lại.',
      explanation: ['4 + 5 = 9 nên bên phải có 5 chiếc bánh.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Điền số hạng đầu tiên còn thiếu: ? + 6 = 10',
      partALabel: 'Số cần tìm', partBLabel: 'Số đã biết', wholeLabel: 'Tổng',
      partA: 4, partB: 6, unknown: 'partA', unit: '', iconA: '❓', iconB: '⭐',
      hint: 'Nhớ cặp Bạn thân của 10 đi với 6.',
      explanation: ['Vì 4 + 6 = 10 nên số cần tìm là 4.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Cả hai bình có tất cả 10 bông hoa. Bình thứ hai có 7 bông hoa. Hỏi bình thứ nhất có bao nhiêu bông hoa?',
      partALabel: 'Bình 1', partBLabel: 'Bình 2', wholeLabel: 'Tổng hoa',
      partA: 3, partB: 7, unknown: 'partA', unit: 'bông hoa', iconA: '❓', iconB: '🌷',
      hint: 'Bạn thân của 7 để thành 10 là số mấy?',
      explanation: ['3 + 7 = 10 nên bình thứ nhất có 3 bông hoa.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 2 + ? = 9',
      partALabel: 'Số đã biết', partBLabel: 'Số cần tìm', wholeLabel: 'Tổng',
      partA: 2, partB: 7, unknown: 'partB', unit: '', iconA: '🟠', iconB: '❓',
      hint: '2 cộng thêm mấy thì bằng 9?',
      explanation: ['2 + 7 = 9 nên số cần tìm là 7.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: ? + 5 = 10',
      partALabel: 'Số cần tìm', partBLabel: 'Số đã biết', wholeLabel: 'Tổng',
      partA: 5, partB: 5, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟡',
      hint: 'Mấy cộng 5 bằng 10?',
      explanation: ['5 + 5 = 10 nên số cần tìm là 5.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 8 + ? = 10',
      partALabel: 'Số đã biết', partBLabel: 'Số cần tìm', wholeLabel: 'Tổng',
      partA: 8, partB: 2, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
      hint: '8 thêm mấy bằng 10?',
      explanation: ['8 + 2 = 10 nên số cần tìm là 2.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé Bi cần 10 ngôi sao để đổi quà. Bé đã có 1 ngôi sao. Hỏi bé Bi cần sưu tầm thêm bao nhiêu ngôi sao nữa?',
      partALabel: 'Đã có', partBLabel: 'Cần thêm', wholeLabel: 'Mục tiêu',
      partA: 1, partB: 9, unknown: 'partB', unit: 'ngôi sao', iconA: '⭐', iconB: '❓',
      hint: '1 thêm mấy để đủ 10?',
      explanation: ['1 + 9 = 10 nên bé Bi cần thêm 9 ngôi sao.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Thử thách: Tìm số điền vào dấu hỏi chấm sao cho 2 + 3 + ? = 9.',
      labels: ['Số 1', 'Số 2', 'Số cần tìm'], values: [2, 3, 4], icons: ['🔵', '🟢', '❓'],
      wholeLabel: 'Tổng', unknown: 'part3', unit: '',
      hint: 'Tính 2 + 3 trước, rồi xem cần cộng thêm mấy để được 9.',
      explanation: ['2 + 3 = 5. Vì 5 + 4 = 9 nên số cần tìm là 4.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Thử thách Olympic: Ba bạn Lan, Minh và Chi góp chung được 10 quyển vở. Lan góp 3 quyển, Minh góp 4 quyển. Hỏi Chi góp bao nhiêu quyển vở?',
      labels: ['Lan', 'Minh', 'Chi'], values: [3, 4, 3], icons: ['📘', '📗', '❓'],
      wholeLabel: 'Tổng vở', unknown: 'part3', unit: 'quyển vở',
      hint: 'Tính tổng vở của Lan và Minh (3 + 4 = 7), rồi tìm phần của Chi để đủ 10.',
      explanation: ['Lan và Minh góp: 3 + 4 = 7 quyển. Chi góp: 10 − 7 = 3 quyển vở.'],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): ĐẾM TIẾP TRÊN TRỤC SỐ, CỘNG VỚI 0 & KHUNG 10 ('measurement')
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Chiến Lược Đếm Tiếp (+1, +2, +3) Trên Trục Số',
    topicTag: 'Đếm tiếp +1, +2, +3',
    goals: [
      'Áp dụng kỹ thuật Đếm tiếp (Count On) trên trục số thay vì đếm lại từ 1',
      'Thực hiện nhanh các phép cộng thêm 1, 2, 3 trong phạm vi 10',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Đếm Tiếp Từ Số Lớn Hơn (Count On From Larger)',
    topicTag: 'Đếm tiếp từ số lớn',
    goals: [
      'Biết chọn số lớn hơn làm điểm xuất phát rồi đếm tiếp số bé hơn (ví dụ 2 + 7 -> đếm từ 7 thêm 2)',
      'Tăng tốc độ cộng nhẩm phạm vi 10 chuẩn Singapore',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Phép Cộng Đặc Biệt Với Số 0 (a + 0 = a & 0 + a = a)',
    topicTag: 'Cộng với số 0',
    goals: [
      'Hiểu bản chất số 0 là nhóm trống không; cộng với 0 không làm thay đổi số ban đầu',
      'Giải bài toán tìm số hạng bằng 0 và bài toán lời văn có yếu tố 0',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Cộng Nhanh Trên Khung 10 (5 Và Thêm Mấy) & So Sánh Tổng',
    topicTag: 'Khung 10 & So sánh tổng',
    goals: [
      'Nhìn nhanh Khung 10 (hàng trên 5 chấm, hàng dưới thêm k chấm) để cộng ngay 5 + k',
      'So sánh hai tổng khác nhau xem tổng nào lớn hơn bao nhiêu đơn vị',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const d = `g1-s2-d${day}`;
  if (day === 6) {
    return [
      makeCountOnQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Chú ếch đứng ở vạch số 4 và nhảy tiến thêm 1 bước. Chú ếch dừng ở số mấy? (4 + 1 = ?)',
        start: 4, addSteps: 1, icon: '🐸',
        hint: 'Từ 4 đếm tiếp 1 bước: 4 → 5.',
        explanation: ['4 + 1 = 5.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Từ số 5, đếm tiếp thêm 2 đơn vị trên trục số ta được số nào? (5 + 2 = ?)',
        start: 5, addSteps: 2, icon: '🐰',
        hint: 'Đếm tiếp từ 5: 6, 7.',
        explanation: ['5 + 2 = 7.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Chú thỏ đang ở vạch số 6 và nhảy tiến thêm 3 bước. Chú thỏ sẽ đến vạch số nào? (6 + 3 = ?)',
        start: 6, addSteps: 3, icon: '🐰',
        hint: 'Đếm tiếp 3 bước từ 6: 7, 8, 9.',
        explanation: ['6 + 3 = 9.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bắt đầu từ số 7 trên trục số, tiến thêm 3 bước thì dừng ở số nào? (7 + 3 = ?)',
        start: 7, addSteps: 3, icon: '🐸',
        hint: 'Đếm tiếp 3 bước từ 7: 8, 9, 10.',
        explanation: ['7 + 3 = 10.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Từ số 5, đếm tiếp 3 bước để tính 5 + 3 = ?',
        start: 5, addSteps: 3, icon: '🦊',
        hint: '5 → 6 → 7 → 8.',
        explanation: ['5 + 3 = 8.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Dùng cách đếm tiếp để tính nhanh: 8 + 2 = ?',
        start: 8, addSteps: 2, icon: '🚀',
        hint: 'Từ 8 đếm tiếp 2 bước: 9, 10.',
        explanation: ['8 + 2 = 10.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Dùng cách đếm tiếp để tính nhanh: 7 + 2 = ?',
        start: 7, addSteps: 2, icon: '🚀',
        hint: 'Từ 7 đếm tiếp 2 bước: 8, 9.',
        explanation: ['7 + 2 = 9.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Dùng cách đếm tiếp để tính nhanh: 9 + 1 = ?',
        start: 9, addSteps: 1, icon: '🚀',
        hint: 'Từ 9 đếm tiếp 1 bước là 10.',
        explanation: ['9 + 1 = 10.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bé Bo đang ở bậc thang thứ 4, bé bước lên thêm 3 bậc nữa. Hỏi bé Bo đứng ở bậc thang thứ mấy?',
        start: 4, addSteps: 3, icon: '🪜',
        hint: 'Từ bậc 4 đếm tiếp 3 bậc: 5, 6, 7.',
        explanation: ['4 + 3 = 7. Bé Bo đứng ở bậc thang thứ 7.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Thử thách: Chú sóc đứng ở vạch số 4. Chú nhảy tiến 2 bước, nghỉ một chút rồi nhảy tiến tiếp 3 bước nữa. Hỏi chú sóc dừng ở vạch số mấy?',
        start: 4, addSteps: 5, icon: '🐿️',
        hint: 'Tổng số bước nhảy là 2 + 3 = 5 bước. Đếm tiếp từ 4 thêm 5 bước.',
        explanation: ['4 + 2 = 6, rồi 6 + 3 = 9. Chú sóc dừng ở vạch số 9.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Thử thách Olympic: Nhảy cóc mỗi bước dài 2 đơn vị. Bắt đầu từ số 2, chú ếch nhảy 4 lần liên tiếp (mỗi lần +2). Chú ếch đến số nào?',
        start: 2, addSteps: 4, stepSize: 2, icon: '🐸',
        hint: 'Đếm nhảy cách 2 từ số 2: 2 → 4 → 6 → 8 → 10.',
        explanation: ['2 + 2 + 2 + 2 + 2 = 10.'],
      }),
    ];
  }

  if (day === 7) {
    return [
      makeCountOnQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tính 2 + 6 bằng cách giữ số lớn (6) trong đầu rồi đếm tiếp 2 bước:',
        start: 6, addSteps: 2, icon: '🧠',
        hint: 'Giữ 6 trong đầu, đếm tiếp: 7, 8.',
        explanation: ['2 + 6 = 6 + 2 = 8.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tính 1 + 7 bằng cách giữ số lớn (7) rồi đếm tiếp 1 bước:',
        start: 7, addSteps: 1, icon: '🧠',
        hint: 'Từ 7 đếm tiếp 1 là 8.',
        explanation: ['1 + 7 = 7 + 1 = 8.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính 2 + 8: Chọn số lớn hơn (8) trên trục số rồi đếm tiếp 2 bước để tìm kết quả.',
        start: 8, addSteps: 2, icon: '🐸',
        hint: '8 → 9 → 10.',
        explanation: ['2 + 8 = 8 + 2 = 10.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính 3 + 7: Giữ số 7 trên trục số rồi đếm tiếp 3 bước.',
        start: 7, addSteps: 3, icon: '🐰',
        hint: '7 → 8 → 9 → 10.',
        explanation: ['3 + 7 = 7 + 3 = 10.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính 3 + 6: Giữ số 6 rồi đếm tiếp 3 bước trên trục số.',
        start: 6, addSteps: 3, icon: '🦊',
        hint: '6 → 7 → 8 → 9.',
        explanation: ['3 + 6 = 6 + 3 = 9.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhanh bằng cách đếm tiếp từ số lớn: 2 + 5 = ?',
        start: 5, addSteps: 2, icon: '🚀',
        hint: 'Từ 5 đếm tiếp 2 bước: 6, 7.',
        explanation: ['2 + 5 = 5 + 2 = 7.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhanh bằng cách đếm tiếp từ số lớn: 1 + 9 = ?',
        start: 9, addSteps: 1, icon: '🚀',
        hint: 'Từ 9 đếm tiếp 1 bước là 10.',
        explanation: ['1 + 9 = 9 + 1 = 10.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhanh bằng cách đếm tiếp từ số lớn: 3 + 5 = ?',
        start: 5, addSteps: 3, icon: '🚀',
        hint: 'Từ 5 đếm tiếp 3 bước: 6, 7, 8.',
        explanation: ['3 + 5 = 5 + 3 = 8.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Túi trái có 2 viên bi, túi phải có 7 viên bi. Giữ 7 viên rồi đếm tiếp 2 viên để tìm tổng số bi.',
        start: 7, addSteps: 2, unit: 'viên bi', icon: '🔮',
        hint: '7 → 8 → 9.',
        explanation: ['2 + 7 = 7 + 2 = 9 viên bi.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Thử thách: Bé An tính 2 + 7 bằng cách đếm từ 2 thêm 7 bước, còn bé Bình đếm từ 7 thêm 2 bước. Cả hai bạn đều ra cùng một kết quả là bao nhiêu?',
        partALabel: 'Phần bé', partBLabel: 'Phần lớn', wholeLabel: 'Tổng',
        partA: 2, partB: 7, unknown: 'whole', unit: '', iconA: '🔵', iconB: '🟢',
        hint: 'Đếm từ số lớn (7) thêm 2 bước nhanh hơn rất nhiều và cùng kết quả.',
        explanation: ['2 + 7 = 7 + 2 = 9.'],
      }),
      makeCountOnQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Thử thách Olympic: Chú robot đang đứng ở vạch số 3. Nếu chú nhảy 1 bước dài 6 đơn vị (tức 3 + 6), ta có thể đổi thành giữ 6 đếm tiếp 3 bước. Chú robot đến vạch số mấy?',
        start: 6, addSteps: 3, icon: '🤖',
        hint: '3 + 6 = 6 + 3. Đếm tiếp từ 6 thêm 3 bước.',
        explanation: ['6 + 3 = 9. Chú robot đến vạch số 9.'],
      }),
    ];
  }

  if (day === 8) {
    return [
      makeZeroAdditionQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Đĩa 1 có 4 quả táo, đĩa 2 không có quả táo nào (0 quả). Hỏi cả hai đĩa có tất cả bao nhiêu quả táo?',
        nonZeroVal: 4, labelA: 'Đĩa 1', labelB: 'Đĩa 2 (trống)', unit: 'quả táo', icon: '🍎',
        hint: 'Số nào cộng với 0 cũng bằng chính số đó.',
        explanation: ['4 + 0 = 4 quả táo.'],
      }),
      makeZeroAdditionQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Giỏ A trống không (0 quả cam), giỏ B có 6 quả cam. Gộp hai giỏ có tất cả bao nhiêu quả cam?',
        nonZeroVal: 6, zeroFirst: true, labelA: 'Giỏ A (trống)', labelB: 'Giỏ B', unit: 'quả cam', icon: '🍊',
        hint: '0 cộng với 6 bằng chính 6.',
        explanation: ['0 + 6 = 6 quả cam.'],
      }),
      makeZeroAdditionQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính phép cộng với số 0: 7 + 0 = ?',
        nonZeroVal: 7, labelA: 'Nhóm 1', labelB: 'Nhóm 2 (0)', unit: '', icon: '⭐',
        hint: 'Thêm 0 nghĩa là không thêm gì cả.',
        explanation: ['7 + 0 = 7.'],
      }),
      makeZeroAdditionQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính phép cộng với số 0: 0 + 9 = ?',
        nonZeroVal: 9, zeroFirst: true, labelA: 'Nhóm 1 (0)', labelB: 'Nhóm 2', unit: '', icon: '🔵',
        hint: '0 + 9 vẫn giữ nguyên bằng 9.',
        explanation: ['0 + 9 = 9.'],
      }),
      makeFindZeroAddendQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Điền số thích hợp vào dấu hỏi chấm: 5 + ? = 5',
        baseVal: 5, unit: '', icon: '🌟',
        hint: '5 cộng với số nào thì vẫn bằng 5?',
        explanation: ['5 + 0 = 5 nên số cần điền là 0.'],
      }),
      makeZeroAdditionQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhanh: 10 + 0 = ?',
        nonZeroVal: 10, labelA: 'Nhóm 1', labelB: 'Nhóm 2 (0)', unit: '', icon: '🔟',
        hint: '10 cộng 0 bằng chính 10.',
        explanation: ['10 + 0 = 10.'],
      }),
      makeZeroAdditionQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhanh: 0 + 8 = ?',
        nonZeroVal: 8, zeroFirst: true, labelA: 'Nhóm 1 (0)', labelB: 'Nhóm 2', unit: '', icon: '🟢',
        hint: '0 cộng 8 bằng chính 8.',
        explanation: ['0 + 8 = 8.'],
      }),
      makeFindZeroAddendQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tìm số còn thiếu: ? + 7 = 7',
        baseVal: 7, unit: '', icon: '🔮',
        hint: 'Số nào cộng 7 vẫn bằng 7?',
        explanation: ['0 + 7 = 7 nên số cần tìm là 0.'],
      }),
      makeZeroAdditionQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Buổi sáng bé câu được 5 con cá. Buổi chiều bé không câu được con cá nào (0 con). Cả ngày bé câu được bao nhiêu con cá?',
        nonZeroVal: 5, labelA: 'Buổi sáng', labelB: 'Buổi chiều (0)', unit: 'con cá', icon: '🐟',
        hint: 'Gộp 5 con buổi sáng và 0 con buổi chiều.',
        explanation: ['5 + 0 = 5 con cá.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Thử thách: Tính tổng 3 số sau: 4 + 0 + 5 = ?',
        partALabel: 'Số thứ nhất', partBLabel: 'Số thứ ba', wholeLabel: 'Tổng',
        partA: 4, partB: 5, unknown: 'whole', unit: '', iconA: '🔵', iconB: '🟢',
        hint: '4 + 0 = 4, sau đó lấy 4 + 5.',
        explanation: ['4 + 0 + 5 = 4 + 5 = 9.'],
      }),
      makeFindZeroAddendQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Thử thách Olympic: Trong chiếc hộp bí mật có 8 viên bi. Sau khi bỏ thêm ? viên bi thì trong hộp vẫn có đúng 8 viên bi. Hỏi đã bỏ thêm bao nhiêu viên bi?',
        baseVal: 8, unit: 'viên bi', icon: '🔮',
        hint: 'Số bi không hề thay đổi sau khi thêm -> số bỏ thêm là 0.',
        explanation: ['8 + 0 = 8 nên đã bỏ thêm 0 viên bi.'],
      }),
    ];
  }

  // Day 9: Cộng nhanh trên Khung 10 (5 và thêm mấy) & So sánh tổng
  return [
    makeAdditionBondQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Khung 10 có hàng trên đầy 5 chấm đỏ và hàng dưới 1 chấm xanh. Tổng số chấm trên Khung 10 là bao nhiêu? (5 + 1 = ?)',
      partALabel: 'Hàng trên', partBLabel: 'Hàng dưới', wholeLabel: 'Tổng chấm',
      partA: 5, partB: 1, unknown: 'whole', unit: 'chấm', iconA: '🔴', iconB: '🔵',
      hint: '5 và thêm 1 bằng 6.',
      explanation: ['5 + 1 = 6 chấm.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Khung 10 có hàng trên đầy 5 chấm đỏ và hàng dưới 2 chấm xanh. Có tất cả bao nhiêu chấm? (5 + 2 = ?)',
      partALabel: 'Hàng trên', partBLabel: 'Hàng dưới', wholeLabel: 'Tổng chấm',
      partA: 5, partB: 2, unknown: 'whole', unit: 'chấm', iconA: '🔴', iconB: '🔵',
      hint: '5 và thêm 2 bằng 7.',
      explanation: ['5 + 2 = 7 chấm.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Khung 10 có 5 chấm hàng trên và 3 chấm hàng dưới. Nhìn nhanh và cho biết tổng là bao nhiêu? (5 + 3 = ?)',
      partALabel: 'Hàng trên', partBLabel: 'Hàng dưới', wholeLabel: 'Tổng chấm',
      partA: 5, partB: 3, unknown: 'whole', unit: 'chấm', iconA: '🔴', iconB: '🔵',
      hint: '5 và thêm 3 bằng 8.',
      explanation: ['5 + 3 = 8 chấm.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Khung 10 có 5 chấm hàng trên và 4 chấm hàng dưới (chỉ còn trống 1 ô). Tổng số chấm là bao nhiêu? (5 + 4 = ?)',
      partALabel: 'Hàng trên', partBLabel: 'Hàng dưới', wholeLabel: 'Tổng chấm',
      partA: 5, partB: 4, unknown: 'whole', unit: 'chấm', iconA: '🔴', iconB: '🔵',
      hint: 'Khung 10 trống đúng 1 ô nghĩa là có 9 chấm.',
      explanation: ['5 + 4 = 9 chấm.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Khung 10 đã lấp đầy cả hàng trên (5 chấm) và hàng dưới (5 chấm). Có tất cả bao nhiêu chấm? (5 + 5 = ?)',
      partALabel: 'Hàng trên', partBLabel: 'Hàng dưới', wholeLabel: 'Tổng chấm',
      partA: 5, partB: 5, unknown: 'whole', unit: 'chấm', iconA: '🔴', iconB: '🔵',
      hint: 'Đầy cả Khung 10 là 10 chấm.',
      explanation: ['5 + 5 = 10 chấm.'],
    }),
    makeComparisonAdditionQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'So sánh hai tổng: Tổng A = 5 + 4 = 9 và Tổng B = 5 + 2 = 7. Tổng A lớn hơn Tổng B bao nhiêu đơn vị?',
      longerLabel: 'Tổng A (5+4)', shorterLabel: 'Tổng B (5+2)', shorterVal: 7, diff: 2,
      unknown: 'diff', unit: 'đơn vị', iconLonger: '🔵', iconShorter: '🟢',
      hint: 'Lấy 9 trừ 7 để tìm phần lớn hơn.',
      explanation: ['9 − 7 = 2 đơn vị.'],
    }),
    makeComparisonAdditionQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'So sánh hai tổng: Tổng X = 6 + 4 = 10 và Tổng Y = 4 + 3 = 7. Tổng X lớn hơn Tổng Y bao nhiêu đơn vị?',
      longerLabel: 'Tổng X (6+4)', shorterLabel: 'Tổng Y (4+3)', shorterVal: 7, diff: 3,
      unknown: 'diff', unit: 'đơn vị', iconLonger: '🟣', iconShorter: '🟡',
      hint: '10 lớn hơn 7 mấy đơn vị?',
      explanation: ['10 − 7 = 3 đơn vị.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Trên Khung 10 đã có 5 chấm hàng trên. Cần đặt thêm bao nhiêu chấm ở hàng dưới để được 9 chấm?',
      partALabel: 'Hàng trên', partBLabel: 'Đặt thêm', wholeLabel: 'Mục tiêu',
      partA: 5, partB: 4, unknown: 'partB', unit: 'chấm', iconA: '🔴', iconB: '❓',
      hint: '5 cộng mấy bằng 9?',
      explanation: ['5 + 4 = 9 nên cần đặt thêm 4 chấm.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Một bàn tay có 5 ngón. Bé giơ hết 1 bàn tay (5 ngón) và thêm 3 ngón của bàn tay kia. Bé đang giơ tất cả bao nhiêu ngón tay?',
      partALabel: 'Bàn tay trái', partBLabel: 'Bàn tay phải', wholeLabel: 'Tổng ngón tay',
      partA: 5, partB: 3, unknown: 'whole', unit: 'ngón tay', iconA: '🖐️', iconB: '🤟',
      hint: 'Gộp 5 ngón và 3 ngón.',
      explanation: ['5 + 3 = 8 ngón tay.'],
    }),
    makeComparisonAdditionQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Thử thách: Khung 10 của An có 5 + 4 chấm, Khung 10 của Bình có 5 + 1 chấm. An có nhiều hơn Bình bao nhiêu chấm?',
      longerLabel: 'An (5+4)', shorterLabel: 'Bình (5+1)', shorterVal: 6, diff: 3,
      unknown: 'diff', unit: 'chấm', iconLonger: '🔴', iconShorter: '🔵',
      hint: 'Cả hai đều có 5 chấm hàng trên, nên chỉ cần so sánh 4 và 1 ở hàng dưới!',
      explanation: ['An có 9 chấm, Bình có 6 chấm. An nhiều hơn Bình: 9 − 6 = 3 chấm (hay 4 − 1 = 3).'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Thử thách Olympic: Để tính 4 + 5, bạn Tí tưởng tượng như 5 + 4 trên Khung 10. Hỏi trên Khung 10 lúc này có bao nhiêu chấm?',
      partALabel: 'Phần 4', partBLabel: 'Phần 5', wholeLabel: 'Tổng chấm',
      partA: 4, partB: 5, unknown: 'whole', unit: 'chấm', iconA: '🟢', iconB: '🔴',
      hint: '4 + 5 = 5 + 4 = 9.',
      explanation: ['4 + 5 = 9 chấm.'],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): GIAO HOÁN, CỘNG ĐÔI, BẢNG CỘNG 10 & CỘNG 3 SỐ ('remainder')
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Tính Chất Giao Hoán Của Phép Cộng (a + b = b + a)',
    topicTag: 'Giao hoán phép cộng',
    goals: [
      'Hiểu rằng khi đổi chỗ hai số hạng trong phép cộng thì tổng không thay đổi (a + b = b + a)',
      'Điền nhanh số còn thiếu trong đẳng thức giao hoán phạm vi 10',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Phép Cộng Đôi (Doubles) & Gần Đôi (Near Doubles)',
    topicTag: 'Cộng đôi & Gần đôi',
    goals: [
      'Thuộc lòng phản xạ 5 phép cộng đôi: 1+1=2, 2+2=4, 3+3=6, 4+4=8, 5+5=10',
      'Suy luận nhanh phép cộng gần đôi: ví dụ 4 + 5 = (4 + 4) + 1 = 9',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Lập Bảng Cộng Phạm Vi 10 & Cặp Tổng Bằng Nhau',
    topicTag: 'Bảng cộng 10',
    goals: [
      'Thuần thục bảng cộng có tổng 6, 7, 8, 9, 10',
      'Nhận diện nhiều phép cộng khác nhau có cùng một tổng (ví dụ 3 + 5 = 4 + 4 = 8)',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Phép Cộng 3 Số (a + b + c) & Cân Bằng Hai Vế',
    topicTag: 'Cộng 3 số & Cân bằng',
    goals: [
      'Thực hiện phép cộng 3 số trong phạm vi 10 bằng cách nhóm hai số dễ cộng trước',
      'Giải bài toán cân bằng hai vế dạng a + b = c + ?',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const d = `g1-s2-d${day}`;
  if (day === 11) {
    return [
      makeAdditionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Biết 3 + 4 = 7. Không cần đếm lại, hãy cho biết 4 + 3 bằng bao nhiêu?',
        partALabel: 'Số 4', partBLabel: 'Số 3', wholeLabel: 'Tổng',
        partA: 4, partB: 3, unknown: 'whole', unit: '', iconA: '🔵', iconB: '🟢',
        hint: 'Đổi chỗ 3 và 4 thì tổng không đổi.',
        explanation: ['Theo tính chất giao hoán: 4 + 3 = 3 + 4 = 7.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Biết 2 + 6 = 8. Vậy 6 + 2 bằng bao nhiêu?',
        partALabel: 'Số 6', partBLabel: 'Số 2', wholeLabel: 'Tổng',
        partA: 6, partB: 2, unknown: 'whole', unit: '', iconA: '🟠', iconB: '🟣',
        hint: 'Đổi chỗ hai số hạng thì tổng giữ nguyên.',
        explanation: ['6 + 2 = 2 + 6 = 8.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Điền số vào dấu hỏi chấm để hai vế bằng nhau: 3 + 6 = 6 + ?',
        partALabel: 'Số 6', partBLabel: 'Số cần tìm', wholeLabel: 'Tổng 9',
        partA: 6, partB: 3, unknown: 'partB', unit: '', iconA: '⭐', iconB: '❓',
        hint: 'Bên trái có 3 và 6, bên phải đã có 6 thì còn thiếu số mấy?',
        explanation: ['3 + 6 = 6 + 3 = 9 nên số cần điền là 3.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Điền số thích hợp vào dấu hỏi chấm: 2 + 7 = ? + 2',
        partALabel: 'Số cần tìm', partBLabel: 'Số 2', wholeLabel: 'Tổng 9',
        partA: 7, partB: 2, unknown: 'partA', unit: '', iconA: '❓', iconB: '🔴',
        hint: 'Hai vế đổi chỗ hai số hạng cho nhau.',
        explanation: ['2 + 7 = 7 + 2 = 9 nên số cần điền là 7.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Trên bàn có 4 quả táo đỏ bên trái và 6 quả táo xanh bên phải. Nếu đổi chỗ hai nhóm cho nhau thì tổng số táo là bao nhiêu quả?',
        partALabel: 'Táo xanh', partBLabel: 'Táo đỏ', wholeLabel: 'Tổng số táo',
        partA: 6, partB: 4, unknown: 'whole', unit: 'quả táo', iconA: '🍏', iconB: '🍎',
        hint: 'Đổi vị trí trái – phải không làm thay đổi tổng số táo.',
        explanation: ['4 + 6 = 6 + 4 = 10 quả táo.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số vào dấu hỏi chấm: 1 + 8 = 8 + ?',
        partALabel: 'Số 8', partBLabel: 'Số cần tìm', wholeLabel: 'Tổng 9',
        partA: 8, partB: 1, unknown: 'partB', unit: '', iconA: '🟦', iconB: '❓',
        hint: 'Áp dụng tính chất giao hoán.',
        explanation: ['1 + 8 = 8 + 1 = 9 nên số cần điền là 1.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số vào dấu hỏi chấm: 5 + 4 = ? + 5',
        partALabel: 'Số cần tìm', partBLabel: 'Số 5', wholeLabel: 'Tổng 9',
        partA: 4, partB: 5, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟩',
        hint: 'Đổi chỗ 5 và 4.',
        explanation: ['5 + 4 = 4 + 5 = 9 nên số cần điền là 4.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số vào dấu hỏi chấm: 3 + 7 = 7 + ?',
        partALabel: 'Số 7', partBLabel: 'Số cần tìm', wholeLabel: 'Tổng 10',
        partA: 7, partB: 3, unknown: 'partB', unit: '', iconA: '🟡', iconB: '❓',
        hint: 'Đổi chỗ 3 và 7.',
        explanation: ['3 + 7 = 7 + 3 = 10 nên số cần điền là 3.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bé Na viết phép tính 2 + 8 = 10. Khi đổi chỗ hai số hạng, tổng mới của phép tính 8 + 2 bằng bao nhiêu?',
        partALabel: 'Số 8', partBLabel: 'Số 2', wholeLabel: 'Tổng mới',
        partA: 8, partB: 2, unknown: 'whole', unit: '', iconA: '🟣', iconB: '🟠',
        hint: 'Tổng luôn không đổi khi đổi chỗ hai số hạng.',
        explanation: ['8 + 2 = 2 + 8 = 10.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Thử thách: Biết a + 6 = 6 + 4. Hỏi số a bằng bao nhiêu?',
        partALabel: 'Số a', partBLabel: 'Số 6', wholeLabel: 'Tổng 10',
        partA: 4, partB: 6, unknown: 'partA', unit: '', iconA: '❓', iconB: '🔵',
        hint: 'So sánh hai vế của tính chất giao hoán.',
        explanation: ['Vì 4 + 6 = 6 + 4 = 10 nên a = 4.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Thử thách Olympic: Để tính 1 + 9 thật nhanh, bé Tí đổi thành 9 + 1. Vậy kết quả của 1 + 9 bằng bao nhiêu?',
        partALabel: 'Số 9', partBLabel: 'Số 1', wholeLabel: 'Tổng',
        partA: 9, partB: 1, unknown: 'whole', unit: '', iconA: '⭐', iconB: '🌟',
        hint: '9 thêm 1 là 10.',
        explanation: ['1 + 9 = 9 + 1 = 10.'],
      }),
    ];
  }

  if (day === 12) {
    return [
      makeAdditionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Phép cộng đôi (Doubles): Hai chiếc tất mỗi chiếc có 2 ngôi sao. Tổng cộng có bao nhiêu ngôi sao? (2 + 2 = ?)',
        partALabel: 'Chiếc 1', partBLabel: 'Chiếc 2', wholeLabel: 'Tổng sao',
        partA: 2, partB: 2, unknown: 'whole', unit: 'ngôi sao', iconA: '⭐', iconB: '⭐',
        hint: 'Cộng đôi số 2: 2 + 2.',
        explanation: ['2 + 2 = 4 ngôi sao.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Phép cộng đôi (Doubles): Chú bọ rùa có 3 chấm đen ở cánh trái và 3 chấm đen ở cánh phải. Tổng cộng có bao nhiêu chấm đen?',
        partALabel: 'Cánh trái', partBLabel: 'Cánh phải', wholeLabel: 'Tổng chấm',
        partA: 3, partB: 3, unknown: 'whole', unit: 'chấm đen', iconA: '🐞', iconB: '🐞',
        hint: 'Cộng đôi số 3: 3 + 3.',
        explanation: ['3 + 3 = 6 chấm đen.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Phép cộng đôi (Doubles): Chú nhện có 4 chân bên trái và 4 chân bên phải. Chú nhện có tất cả bao nhiêu cái chân? (4 + 4 = ?)',
        partALabel: 'Bên trái', partBLabel: 'Bên phải', wholeLabel: 'Tổng chân',
        partA: 4, partB: 4, unknown: 'whole', unit: 'cái chân', iconA: '🕷️', iconB: '🕷️',
        hint: 'Cộng đôi số 4: 4 + 4.',
        explanation: ['4 + 4 = 8 cái chân.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Phép cộng đôi (Doubles): Hai bàn tay của bé có mỗi bên 5 ngón tay. Cả hai bàn tay có bao nhiêu ngón tay? (5 + 5 = ?)',
        partALabel: 'Tay trái', partBLabel: 'Tay phải', wholeLabel: 'Tổng ngón',
        partA: 5, partB: 5, unknown: 'whole', unit: 'ngón tay', iconA: '🖐️', iconB: '✋',
        hint: 'Cộng đôi số 5: 5 + 5.',
        explanation: ['5 + 5 = 10 ngón tay.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Phép cộng gần đôi (Near Doubles): Biết 3 + 3 = 6. Hãy suy ra nhanh kết quả của 3 + 4 = ?',
        partALabel: 'Phần 3', partBLabel: 'Phần 4', wholeLabel: 'Tổng',
        partA: 3, partB: 4, unknown: 'whole', unit: '', iconA: '🔵', iconB: '🟢',
        hint: '3 + 4 nhiều hơn 3 + 3 đúng 1 đơn vị.',
        explanation: ['3 + 3 = 6 nên 3 + 4 = 6 + 1 = 7.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Gần đôi: Biết 4 + 4 = 8. Tính nhanh 4 + 5 = ?',
        partALabel: 'Phần 4', partBLabel: 'Phần 5', wholeLabel: 'Tổng',
        partA: 4, partB: 5, unknown: 'whole', unit: '', iconA: '🟠', iconB: '🟣',
        hint: '4 + 5 lớn hơn 4 + 4 đúng 1 đơn vị.',
        explanation: ['4 + 4 = 8 nên 4 + 5 = 8 + 1 = 9.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Gần đôi: Biết 2 + 2 = 4. Tính nhanh 2 + 3 = ?',
        partALabel: 'Phần 2', partBLabel: 'Phần 3', wholeLabel: 'Tổng',
        partA: 2, partB: 3, unknown: 'whole', unit: '', iconA: '🔴', iconB: '🟡',
        hint: '2 + 3 lớn hơn 2 + 2 đúng 1 đơn vị.',
        explanation: ['2 + 2 = 4 nên 2 + 3 = 4 + 1 = 5.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tìm số giống nhau điền vào cả hai ô trống: ? + ? = 8',
        partALabel: 'Số thứ nhất', partBLabel: 'Số thứ hai', wholeLabel: 'Tổng 8',
        partA: 4, partB: 4, unknown: 'partA', unit: '', iconA: '❓', iconB: '🔵',
        hint: 'Số nào cộng với chính nó bằng 8?',
        explanation: ['4 + 4 = 8 nên số cần tìm là 4.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tìm số giống nhau điền vào cả hai ô trống: ? + ? = 6',
        partALabel: 'Số thứ nhất', partBLabel: 'Số thứ hai', wholeLabel: 'Tổng 6',
        partA: 3, partB: 3, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟢',
        hint: 'Số nào cộng với chính nó bằng 6?',
        explanation: ['3 + 3 = 6 nên số cần tìm là 3.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Thử thách: Bé Lan có 4 cái kẹo. Bé Mai có số kẹo bằng đúng bé Lan, cộng thêm 1 cái nữa (5 cái). Hỏi cả hai bạn có tất cả bao nhiêu cái kẹo?',
        partALabel: 'Bé Lan', partBLabel: 'Bé Mai', wholeLabel: 'Tổng kẹo',
        partA: 4, partB: 5, unknown: 'whole', unit: 'cái kẹo', iconA: '🍬', iconB: '🍭',
        hint: 'Dùng mẹo gần đôi: 4 + 4 = 8, thêm 1 bằng 9.',
        explanation: ['4 + 5 = 4 + 4 + 1 = 9 cái kẹo.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Thử thách Olympic: Tính nhanh 3 + 3 + 4 = ? bằng cách dùng phép cộng đôi trước.',
        labels: ['Số 1', 'Số 2', 'Số 3'], values: [3, 3, 4], icons: ['🔵', '🔵', '🟡'],
        wholeLabel: 'Tổng', unknown: 'whole', unit: '',
        hint: 'Tính 3 + 3 = 6 trước, rồi lấy 6 + 4.',
        explanation: ['3 + 3 = 6, rồi 6 + 4 = 10.'],
      }),
    ];
  }

  if (day === 13) {
    return [
      makeAdditionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Bảng cộng 8: Tìm số thích hợp để có tổng bằng 8: 5 + ? = 8',
        partALabel: 'Phần 5', partBLabel: 'Phần thiếu', wholeLabel: 'Tổng 8',
        partA: 5, partB: 3, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
        hint: '5 cộng mấy bằng 8?',
        explanation: ['5 + 3 = 8 nên số cần điền là 3.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Bảng cộng 9: Tìm số thích hợp để có tổng bằng 9: 6 + ? = 9',
        partALabel: 'Phần 6', partBLabel: 'Phần thiếu', wholeLabel: 'Tổng 9',
        partA: 6, partB: 3, unknown: 'partB', unit: '', iconA: '🟢', iconB: '❓',
        hint: '6 cộng mấy bằng 9?',
        explanation: ['6 + 3 = 9 nên số cần điền là 3.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bảng cộng 10: Tính nhanh 7 + 3 = ?',
        partALabel: 'Phần 7', partBLabel: 'Phần 3', wholeLabel: 'Tổng',
        partA: 7, partB: 3, unknown: 'whole', unit: '', iconA: '⭐', iconB: '🌟',
        hint: '7 và 3 là một cặp Bạn thân của 10.',
        explanation: ['7 + 3 = 10.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Cặp tổng bằng nhau: Vì 3 + 5 = 8 nên 4 + ? cũng bằng 8. Điền số vào dấu hỏi chấm:',
        partALabel: 'Phần 4', partBLabel: 'Phần thiếu', wholeLabel: 'Tổng 8',
        partA: 4, partB: 4, unknown: 'partB', unit: '', iconA: '🟠', iconB: '❓',
        hint: '4 cộng mấy để có tổng bằng 8?',
        explanation: ['4 + 4 = 8 nên số cần điền là 4.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Cặp tổng bằng nhau: Vì 6 + 3 = 9 nên 5 + ? cũng bằng 9. Số cần điền là:',
        partALabel: 'Phần 5', partBLabel: 'Phần thiếu', wholeLabel: 'Tổng 9',
        partA: 5, partB: 4, unknown: 'partB', unit: '', iconA: '🟣', iconB: '❓',
        hint: '5 cộng mấy bằng 9?',
        explanation: ['5 + 4 = 9 nên số cần điền là 4.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính nhanh theo Bảng cộng 10: 6 + 4 = ?',
        partALabel: 'Số 6', partBLabel: 'Số 4', wholeLabel: 'Tổng',
        partA: 6, partB: 4, unknown: 'whole', unit: '', iconA: '🔵', iconB: '🟡',
        hint: '6 và 4 là cặp Bạn thân của 10.',
        explanation: ['6 + 4 = 10.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính nhanh theo Bảng cộng 9: 7 + 2 = ?',
        partALabel: 'Số 7', partBLabel: 'Số 2', wholeLabel: 'Tổng',
        partA: 7, partB: 2, unknown: 'whole', unit: '', iconA: '🟢', iconB: '🔴',
        hint: '7 thêm 2 bằng 9.',
        explanation: ['7 + 2 = 9.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính nhanh theo Bảng cộng 8: 6 + 2 = ?',
        partALabel: 'Số 6', partBLabel: 'Số 2', wholeLabel: 'Tổng',
        partA: 6, partB: 2, unknown: 'whole', unit: '', iconA: '🟠', iconB: '🔵',
        hint: '6 thêm 2 bằng 8.',
        explanation: ['6 + 2 = 8.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số còn thiếu để hai tổng bằng nhau: 2 + 8 = 4 + ?',
        partALabel: 'Phần 4', partBLabel: 'Phần thiếu', wholeLabel: 'Tổng 10',
        partA: 4, partB: 6, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
        hint: '2 + 8 = 10. Vậy 4 cộng mấy bằng 10?',
        explanation: ['2 + 8 = 10 và 4 + 6 = 10 nên số cần điền là 6.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Thử thách: Điền số còn thiếu vào đẳng thức: 1 + 8 = 2 + ?',
        partALabel: 'Phần 2', partBLabel: 'Phần thiếu', wholeLabel: 'Tổng 9',
        partA: 2, partB: 7, unknown: 'partB', unit: '', iconA: '🟢', iconB: '❓',
        hint: '1 tăng thêm 1 thành 2, nên 8 phải giảm đi 1 để tổng không đổi!',
        explanation: ['1 + 8 = 9. Vậy 2 + 7 = 9, số cần điền là 7.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Thử thách Olympic: Trong dãy các phép cộng cùng tổng 10: 1+9, 2+8, 3+7, 4+6, 5+5. Nếu số đầu tăng thêm 1 từ 3 lên 4, thì số thứ hai giảm từ 7 xuống mấy?',
        partALabel: 'Số đầu mới', partBLabel: 'Số thứ hai mới', wholeLabel: 'Tổng 10',
        partA: 4, partB: 6, unknown: 'partB', unit: '', iconA: '⭐', iconB: '❓',
        hint: 'Tổng luôn bằng 10: 4 + ? = 10.',
        explanation: ['4 + 6 = 10 nên số thứ hai giảm xuống 6.'],
      }),
    ];
  }

  // Day 14: Phép cộng 3 số (a + b + c) & Cân bằng hai vế
  return [
    makeThreePartAdditionQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Tính phép cộng 3 số: 2 + 3 + 1 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'], values: [2, 3, 1], icons: ['🔵', '🟢', '🟡'],
      wholeLabel: 'Tổng', unknown: 'whole', unit: '',
      hint: 'Tính 2 + 3 = 5 trước, rồi cộng thêm 1.',
      explanation: ['2 + 3 = 5, rồi 5 + 1 = 6.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Tính phép cộng 3 số: 1 + 4 + 2 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'], values: [1, 4, 2], icons: ['🔴', '🟠', '🟡'],
      wholeLabel: 'Tổng', unknown: 'whole', unit: '',
      hint: '1 + 4 = 5, rồi 5 + 2 = 7.',
      explanation: ['1 + 4 + 2 = 5 + 2 = 7.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Tính nhanh bằng cách ghép cặp tròn 5 trước: 2 + 3 + 5 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'], values: [2, 3, 5], icons: ['⭐', '🌟', '💫'],
      wholeLabel: 'Tổng', unknown: 'whole', unit: '',
      hint: '2 + 3 = 5, rồi 5 + 5 = 10!',
      explanation: ['2 + 3 = 5, rồi 5 + 5 = 10.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 4 + 2 + 4 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'], values: [4, 2, 4], icons: ['🔵', '🟢', '🔵'],
      wholeLabel: 'Tổng', unknown: 'whole', unit: '',
      hint: 'Mẹo: Ghép đôi 4 + 4 = 8 trước, rồi cộng thêm 2!',
      explanation: ['4 + 4 = 8, rồi 8 + 2 = 10.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Rổ có 3 quả táo, 4 quả cam và 2 quả lê. Hỏi trong rổ có tất cả bao nhiêu quả?',
      labels: ['Táo', 'Cam', 'Lê'], values: [3, 4, 2], icons: ['🍎', '🍊', '🍐'],
      wholeLabel: 'Tổng số quả', unknown: 'whole', unit: 'quả',
      hint: 'Tính 3 + 4 = 7, rồi cộng thêm 2.',
      explanation: ['3 + 4 + 2 = 7 + 2 = 9 quả.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 5 + 1 + 3 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'], values: [5, 1, 3], icons: ['🔵', '🟢', '🟠'],
      wholeLabel: 'Tổng', unknown: 'whole', unit: '',
      hint: '5 + 1 = 6, rồi 6 + 3 = 9.',
      explanation: ['5 + 1 + 3 = 6 + 3 = 9.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 2 + 6 + 2 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'], values: [2, 6, 2], icons: ['🟣', '🔵', '🟣'],
      wholeLabel: 'Tổng', unknown: 'whole', unit: '',
      hint: '2 + 2 = 4, rồi 4 + 6 = 10.',
      explanation: ['2 + 6 + 2 = 8 + 2 = 10.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Cân bằng hai vế: 5 + 3 = 6 + ? Điền số vào dấu hỏi chấm:',
      partALabel: 'Phần 6', partBLabel: 'Phần thiếu', wholeLabel: 'Tổng 8',
      partA: 6, partB: 2, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
      hint: 'Vế trái 5 + 3 = 8. Vậy 6 cộng mấy bằng 8?',
      explanation: ['5 + 3 = 8 và 6 + 2 = 8 nên số cần điền là 2.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Cân bằng hai vế: 4 + 5 = 3 + ? Điền số vào dấu hỏi chấm:',
      partALabel: 'Phần 3', partBLabel: 'Phần thiếu', wholeLabel: 'Tổng 9',
      partA: 3, partB: 6, unknown: 'partB', unit: '', iconA: '🟢', iconB: '❓',
      hint: 'Vế trái 4 + 5 = 9. Vậy 3 cộng mấy bằng 9?',
      explanation: ['4 + 5 = 9 và 3 + 6 = 9 nên số cần điền là 6.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Thử thách: Tìm số còn thiếu trong phép cộng 3 số: 3 + 2 + ? = 10',
      labels: ['Số 1', 'Số 2', 'Số thiếu'], values: [3, 2, 5], icons: ['🔵', '🟢', '❓'],
      wholeLabel: 'Tổng 10', unknown: 'part3', unit: '',
      hint: '3 + 2 = 5. Vậy cần cộng thêm mấy để được 10?',
      explanation: ['3 + 2 = 5. Vì 5 + 5 = 10 nên số cần điền là 5.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Thử thách Olympic: Cân thăng bằng: Đĩa trái có 4 + 4 + 2 quả cân (tổng 10). Đĩa phải có 3 + 4 + ? quả cân. Cần đặt thêm mấy quả cân vào đĩa phải để cân thăng bằng?',
      labels: ['Nhóm 1', 'Nhóm 2', 'Cần thêm'], values: [3, 4, 3], icons: ['⚖️', '⚖️', '❓'],
      wholeLabel: 'Tổng đĩa phải (10)', unknown: 'part3', unit: 'quả cân',
      hint: 'Đĩa trái có 10 quả cân. Đĩa phải đã có 3 + 4 = 7 quả cân.',
      explanation: ['Đĩa trái = 4 + 4 + 2 = 10. Đĩa phải đã có 3 + 4 = 7. Cần thêm 10 − 7 = 3 quả cân.'],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): CÂU CHUYỆN TOÁN HỌC CỘNG & TƯ DUY OLYMPIC ('interval')
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Câu Chuyện Toán Học — Gộp Chung (Part-Part-Whole)',
    topicTag: 'Toán đố gộp chung',
    goals: [
      'Đọc hiểu bài toán có lời văn dạng gộp hai nhóm và xác định đúng từ khóa "tất cả", "cả hai"',
      'Vẽ Sơ đồ thanh Phần–Tổng và trình bày phép cộng chính xác',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Câu Chuyện Toán Học — "Nhiều Hơn ... Đơn Vị"',
    topicTag: 'Toán đố nhiều hơn',
    goals: [
      'Hiểu dạng toán so sánh phép cộng: biết số bé và phần nhiều hơn, tìm số lớn',
      'Dùng Sơ đồ thanh So sánh chuẩn Singapore để tránh nhầm lẫn cộng – trừ',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Câu Chuyện Toán Học Nhiều Bước & Ghép 3 Nhóm',
    topicTag: 'Toán đố 3 nhóm',
    goals: [
      'Giải bài toán lời văn có 3 dữ kiện gộp lại trong phạm vi 10',
      'Giải bài toán tìm nhóm thứ ba khi biết tổng và hai nhóm đầu',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn Chặng 2 — Tư Duy Olympic Phép Cộng Phạm Vi 10',
    topicTag: 'Tổng ôn Olympic C2',
    goals: [
      'Tổng hợp cả 4 trụ cột Chặng 2: Cộng gộp, Đếm tiếp & số 0, Giao hoán & Bảng cộng 10, Toán đố',
      'Sẵn sàng bước vào Ngày 20 Kiểm tra Toàn bộ Chặng 2',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const d = `g1-s2-d${day}`;
  if (day === 16) {
    return [
      makeAdditionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trong sân trường có 4 bạn nam và 5 bạn nữ đang chơi nhảy dây. Hỏi có tất cả bao nhiêu bạn đang chơi?',
        partALabel: 'Bạn nam', partBLabel: 'Bạn nữ', wholeLabel: 'Tất cả',
        partA: 4, partB: 5, unknown: 'whole', unit: 'bạn', iconA: '👦', iconB: '👧',
        hint: 'Gộp số bạn nam và số bạn nữ.',
        explanation: ['4 + 5 = 9 bạn.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Mẹ mua 3 quả táo và 6 quả cam. Hỏi mẹ đã mua tất cả bao nhiêu quả?',
        partALabel: 'Quả táo', partBLabel: 'Quả cam', wholeLabel: 'Tổng số quả',
        partA: 3, partB: 6, unknown: 'whole', unit: 'quả', iconA: '🍎', iconB: '🍊',
        hint: 'Gộp 3 quả táo và 6 quả cam.',
        explanation: ['3 + 6 = 9 quả.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trên bàn học có 6 quyển sách toán và 4 quyển sách tiếng Việt. Hỏi trên bàn có tất cả bao nhiêu quyển sách?',
        partALabel: 'Sách toán', partBLabel: 'Sách TV', wholeLabel: 'Tổng sách',
        partA: 6, partB: 4, unknown: 'whole', unit: 'quyển sách', iconA: '📘', iconB: '📕',
        hint: 'Gộp 6 và 4 (Bạn thân của 10).',
        explanation: ['6 + 4 = 10 quyển sách.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Đàn gà nhà bà có 7 con gà mái và 2 con gà trống. Hỏi đàn gà có tất cả bao nhiêu con?',
        partALabel: 'Gà mái', partBLabel: 'Gà trống', wholeLabel: 'Tổng số gà',
        partA: 7, partB: 2, unknown: 'whole', unit: 'con gà', iconA: '🐔', iconB: '🐓',
        hint: 'Gộp 7 con gà mái và 2 con gà trống.',
        explanation: ['7 + 2 = 9 con gà.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Hộp màu của bé có 5 cây bút màu ấm và 5 cây bút màu lạnh. Hỏi hộp màu có tất cả bao nhiêu cây bút?',
        partALabel: 'Màu ấm', partBLabel: 'Màu lạnh', wholeLabel: 'Tổng bút',
        partA: 5, partB: 5, unknown: 'whole', unit: 'cây bút', iconA: '🖍️', iconB: '🖌️',
        hint: '5 + 5 bằng mấy?',
        explanation: ['5 + 5 = 10 cây bút.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé Mi gấp được 3 chiếc thuyền giấy, anh Hai gấp được 5 chiếc. Cả hai anh em gấp được bao nhiêu chiếc thuyền giấy?',
        partALabel: 'Bé Mi', partBLabel: 'Anh Hai', wholeLabel: 'Tổng thuyền',
        partA: 3, partB: 5, unknown: 'whole', unit: 'chiếc thuyền', iconA: '⛵', iconB: '🚤',
        hint: 'Gộp số thuyền của Mi và anh Hai.',
        explanation: ['3 + 5 = 8 chiếc thuyền.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trên cây có 2 quả xoài chín và 8 quả xoài xanh. Hỏi trên cây có tất cả bao nhiêu quả xoài?',
        partALabel: 'Xoài chín', partBLabel: 'Xoài xanh', wholeLabel: 'Tổng xoài',
        partA: 2, partB: 8, unknown: 'whole', unit: 'quả xoài', iconA: '🥭', iconB: '🍈',
        hint: 'Gộp 2 và 8 (Bạn thân của 10).',
        explanation: ['2 + 8 = 10 quả xoài.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bãi đỗ xe có 4 chiếc xe màu đỏ và 3 chiếc xe màu trắng. Hỏi bãi đỗ xe có tất cả bao nhiêu chiếc xe?',
        partALabel: 'Xe đỏ', partBLabel: 'Xe trắng', wholeLabel: 'Tổng số xe',
        partA: 4, partB: 3, unknown: 'whole', unit: 'chiếc xe', iconA: '🚗', iconB: '🚙',
        hint: 'Gộp 4 và 3.',
        explanation: ['4 + 3 = 7 chiếc xe.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trong lọ hoa có 7 bông hoa hồng và 3 bông hoa cúc. Hỏi lọ hoa có tất cả bao nhiêu bông hoa?',
        partALabel: 'Hoa hồng', partBLabel: 'Hoa cúc', wholeLabel: 'Tổng hoa',
        partA: 7, partB: 3, unknown: 'whole', unit: 'bông hoa', iconA: '🌹', iconB: '🌼',
        hint: 'Gộp 7 và 3.',
        explanation: ['7 + 3 = 10 bông hoa.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Thử thách: Cả hai giỏ có tất cả 10 quả bóng. Giỏ xanh có 4 quả bóng. Hỏi giỏ đỏ có bao nhiêu quả bóng?',
        partALabel: 'Giỏ xanh', partBLabel: 'Giỏ đỏ', wholeLabel: 'Tổng bóng',
        partA: 4, partB: 6, unknown: 'partB', unit: 'quả bóng', iconA: '🔵', iconB: '❓',
        hint: '4 cộng mấy bằng 10?',
        explanation: ['4 + 6 = 10 nên giỏ đỏ có 6 quả bóng.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Thử thách Olympic: Tổ 1 có 9 học sinh, trong đó có 5 bạn đeo kính. Hỏi tổ 1 có bao nhiêu bạn không đeo kính?',
        partALabel: 'Đeo kính', partBLabel: 'Không đeo kính', wholeLabel: 'Cả tổ 1',
        partA: 5, partB: 4, unknown: 'partB', unit: 'bạn', iconA: '👓', iconB: '❓',
        hint: '5 + ? = 9.',
        explanation: ['5 + 4 = 9 nên có 4 bạn không đeo kính.'],
      }),
    ];
  }

  if (day === 17) {
    return [
      makeComparisonAdditionQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Bé An có 4 viên bi. Bé Bình có nhiều hơn bé An 2 viên bi. Hỏi bé Bình có bao nhiêu viên bi?',
        longerLabel: 'Bé Bình', shorterLabel: 'Bé An', shorterVal: 4, diff: 2,
        unknown: 'longer', unit: 'viên bi', iconLonger: '🔮', iconShorter: '🔵',
        hint: 'Bình nhiều hơn An 2 viên -> lấy số bi của An cộng thêm 2.',
        explanation: ['Bé Bình có: 4 + 2 = 6 viên bi.'],
      }),
      makeComparisonAdditionQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Chị Lan hái được 5 bông hoa. Em Mai hái được nhiều hơn chị Lan 3 bông hoa. Hỏi em Mai hái được bao nhiêu bông hoa?',
        longerLabel: 'Em Mai', shorterLabel: 'Chị Lan', shorterVal: 5, diff: 3,
        unknown: 'longer', unit: 'bông hoa', iconLonger: '🌸', iconShorter: '🌼',
        hint: 'Em Mai nhiều hơn chị Lan 3 bông -> 5 + 3.',
        explanation: ['Em Mai hái được: 5 + 3 = 8 bông hoa.'],
      }),
      makeComparisonAdditionQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Hộp xanh có 6 chiếc bút chì. Hộp đỏ có nhiều hơn hộp xanh 3 chiếc bút chì. Hỏi hộp đỏ có bao nhiêu chiếc bút chì?',
        longerLabel: 'Hộp đỏ', shorterLabel: 'Hộp xanh', shorterVal: 6, diff: 3,
        unknown: 'longer', unit: 'chiếc bút', iconLonger: '✏️', iconShorter: '🖊️',
        hint: 'Hộp đỏ = Hộp xanh + 3.',
        explanation: ['Hộp đỏ có: 6 + 3 = 9 chiếc bút.'],
      }),
      makeComparisonAdditionQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Cành trên có 7 chú chim. Cành dưới có nhiều hơn cành trên 3 chú chim. Hỏi cành dưới có bao nhiêu chú chim?',
        longerLabel: 'Cành dưới', shorterLabel: 'Cành trên', shorterVal: 7, diff: 3,
        unknown: 'longer', unit: 'chú chim', iconLonger: '🐦', iconShorter: '🐤',
        hint: '7 cộng thêm 3 bằng mấy?',
        explanation: ['Cành dưới có: 7 + 3 = 10 chú chim.'],
      }),
      makeComparisonAdditionQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bác nông dân nuôi 5 con vịt. Số con gà nhiều hơn số con vịt 4 con. Hỏi bác nuôi bao nhiêu con gà?',
        longerLabel: 'Con gà', shorterLabel: 'Con vịt', shorterVal: 5, diff: 4,
        unknown: 'longer', unit: 'con gà', iconLonger: '🐔', iconShorter: '🦆',
        hint: 'Số gà = Số vịt + 4.',
        explanation: ['Bác nuôi: 5 + 4 = 9 con gà.'],
      }),
      makeComparisonAdditionQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tuần trước bé đọc 3 quyển truyện. Tuần này bé đọc nhiều hơn tuần trước 4 quyển. Hỏi tuần này bé đọc bao nhiêu quyển truyện?',
        longerLabel: 'Tuần này', shorterLabel: 'Tuần trước', shorterVal: 3, diff: 4,
        unknown: 'longer', unit: 'quyển truyện', iconLonger: '📚', iconShorter: '📖',
        hint: 'Tuần này = 3 + 4.',
        explanation: ['Tuần này bé đọc: 3 + 4 = 7 quyển truyện.'],
      }),
      makeComparisonAdditionQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Khay A có 6 chiếc bánh. Khay B có nhiều hơn khay A 4 chiếc bánh. Hỏi khay B có bao nhiêu chiếc bánh?',
        longerLabel: 'Khay B', shorterLabel: 'Khay A', shorterVal: 6, diff: 4,
        unknown: 'longer', unit: 'chiếc bánh', iconLonger: '🧁', iconShorter: '🍪',
        hint: '6 + 4 = 10.',
        explanation: ['Khay B có: 6 + 4 = 10 chiếc bánh.'],
      }),
      makeComparisonAdditionQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé Nam cao hơn em Bi. Em Bi xếp được tháp cao 5 khối, tháp của Nam cao hơn tháp của Bi 5 khối. Tháp của Nam cao bao nhiêu khối?',
        longerLabel: 'Tháp Nam', shorterLabel: 'Tháp Bi', shorterVal: 5, diff: 5,
        unknown: 'longer', unit: 'khối', iconLonger: '🧱', iconShorter: '🟦',
        hint: '5 + 5 bằng mấy?',
        explanation: ['Tháp của Nam cao: 5 + 5 = 10 khối.'],
      }),
      makeComparisonAdditionQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Lọ 1 có 4 bông hoa. Lọ 2 có nhiều hơn lọ 1 đúng 5 bông hoa. Hỏi lọ 2 có bao nhiêu bông hoa?',
        longerLabel: 'Lọ 2', shorterLabel: 'Lọ 1', shorterVal: 4, diff: 5,
        unknown: 'longer', unit: 'bông hoa', iconLonger: '🌷', iconShorter: '🌸',
        hint: '4 + 5 = 9.',
        explanation: ['Lọ 2 có: 4 + 5 = 9 bông hoa.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Thử thách: Bé Na có 3 cái kẹo. Bé Mi có nhiều hơn bé Na 2 cái kẹo (tức 5 cái). Hỏi CẢ HAI bạn có tất cả bao nhiêu cái kẹo?',
        partALabel: 'Bé Na', partBLabel: 'Bé Mi (3+2)', wholeLabel: 'Cả hai bạn',
        partA: 3, partB: 5, unknown: 'whole', unit: 'cái kẹo', iconA: '🍬', iconB: '🍭',
        hint: 'Tìm số kẹo của Mi trước (3 + 2 = 5), rồi cộng số kẹo của Na và Mi.',
        explanation: ['Bé Mi có 3 + 2 = 5 cái. Cả hai bạn có 3 + 5 = 8 cái kẹo.'],
      }),
      makeAdditionBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Thử thách Olympic: Tủ dưới có 4 quyển sách. Tủ trên có nhiều hơn tủ dưới 2 quyển sách (tức 6 quyển). Hỏi cả hai tủ có tất cả bao nhiêu quyển sách?',
        partALabel: 'Tủ dưới', partBLabel: 'Tủ trên (4+2)', wholeLabel: 'Tổng sách',
        partA: 4, partB: 6, unknown: 'whole', unit: 'quyển sách', iconA: '📘', iconB: '📚',
        hint: 'Tủ trên có 4 + 2 = 6 quyển. Gộp tủ dưới và tủ trên.',
        explanation: ['Tủ trên có 4 + 2 = 6 quyển. Cả hai tủ có 4 + 6 = 10 quyển sách.'],
      }),
    ];
  }

  if (day === 18) {
    return [
      makeThreePartAdditionQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trên bàn có 2 quả táo, 3 quả cam và 4 quả chuối. Hỏi trên bàn có tất cả bao nhiêu quả?',
        labels: ['Táo', 'Cam', 'Chuối'], values: [2, 3, 4], icons: ['🍎', '🍊', '🍌'],
        wholeLabel: 'Tổng số quả', unknown: 'whole', unit: 'quả',
        hint: 'Gộp 2 + 3 = 5 rồi cộng thêm 4.',
        explanation: ['2 + 3 + 4 = 5 + 4 = 9 quả.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Bé Tí có 3 viên bi đỏ, 3 viên bi xanh và 2 viên bi vàng. Hỏi bé Tí có tất cả bao nhiêu viên bi?',
        labels: ['Bi đỏ', 'Bi xanh', 'Bi vàng'], values: [3, 3, 2], icons: ['🔴', '🔵', '🟡'],
        wholeLabel: 'Tổng số bi', unknown: 'whole', unit: 'viên bi',
        hint: 'Cộng đôi 3 + 3 = 6 trước, rồi cộng 2.',
        explanation: ['3 + 3 + 2 = 6 + 2 = 8 viên bi.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Đoàn tàu đồ chơi có 4 toa xanh, 3 toa đỏ và 3 toa vàng. Hỏi đoàn tàu có tất cả bao nhiêu toa?',
        labels: ['Toa xanh', 'Toa đỏ', 'Toa vàng'], values: [4, 3, 3], icons: ['🚃', '🚆', '🚋'],
        wholeLabel: 'Tổng số toa', unknown: 'whole', unit: 'toa',
        hint: '3 + 3 = 6, rồi 4 + 6 = 10.',
        explanation: ['4 + 3 + 3 = 4 + 6 = 10 toa.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Buổi sáng bé đọc 2 trang sách, buổi trưa đọc 5 trang, buổi tối đọc 3 trang. Cả ngày bé đọc bao nhiêu trang sách?',
        labels: ['Sáng', 'Trưa', 'Tối'], values: [2, 5, 3], icons: ['📖', '📘', '📗'],
        wholeLabel: 'Tổng số trang', unknown: 'whole', unit: 'trang',
        hint: '2 + 3 = 5, rồi 5 + 5 = 10!',
        explanation: ['2 + 5 + 3 = 7 + 3 = 10 trang.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Ba giỏ có tất cả 10 quả trứng. Giỏ 1 có 4 quả, giỏ 2 có 3 quả. Hỏi giỏ 3 có bao nhiêu quả trứng?',
        labels: ['Giỏ 1', 'Giỏ 2', 'Giỏ 3'], values: [4, 3, 3], icons: ['🥚', '🥚', '❓'],
        wholeLabel: 'Tổng 10 quả', unknown: 'part3', unit: 'quả trứng',
        hint: 'Giỏ 1 và Giỏ 2 có 4 + 3 = 7 quả. Còn thiếu mấy quả để đủ 10?',
        explanation: ['4 + 3 = 7. Giỏ 3 có: 10 − 7 = 3 quả trứng.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Công viên có 5 cây phượng, 2 cây bàng và 2 cây me. Hỏi công viên có tất cả bao nhiêu cây?',
        labels: ['Cây phượng', 'Cây bàng', 'Cây me'], values: [5, 2, 2], icons: ['🌳', '🌲', '🌴'],
        wholeLabel: 'Tổng số cây', unknown: 'whole', unit: 'cây',
        hint: '2 + 2 = 4, rồi 5 + 4 = 9.',
        explanation: ['5 + 2 + 2 = 9 cây.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé mua 1 cây thước, 4 cây bút chì và 5 quyển vở. Hỏi bé đã mua tất cả bao nhiêu món đồ dùng học tập?',
        labels: ['Thước', 'Bút chì', 'Vở'], values: [1, 4, 5], icons: ['📏', '✏️', '📓'],
        wholeLabel: 'Tổng số món', unknown: 'whole', unit: 'món',
        hint: '1 + 4 = 5, rồi 5 + 5 = 10!',
        explanation: ['1 + 4 + 5 = 5 + 5 = 10 món.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Hộp kẹo có tất cả 9 viên gồm 3 vị. Vị dâu có 3 viên, vị cam có 4 viên. Hỏi vị nho có bao nhiêu viên?',
        labels: ['Vị dâu', 'Vị cam', 'Vị nho'], values: [3, 4, 2], icons: ['🍓', '🍊', '❓'],
        wholeLabel: 'Tổng 9 viên', unknown: 'part3', unit: 'viên',
        hint: '3 + 4 = 7. Cần thêm mấy để thành 9?',
        explanation: ['3 + 4 = 7. Vị nho có: 9 − 7 = 2 viên.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trên xe có 6 bạn. Trạm 1 lên thêm 2 bạn, trạm 2 lên thêm 2 bạn nữa. Lúc này trên xe có tất cả bao nhiêu bạn?',
        labels: ['Ban đầu', 'Trạm 1', 'Trạm 2'], values: [6, 2, 2], icons: ['🧑', '👦', '👧'],
        wholeLabel: 'Tổng số bạn', unknown: 'whole', unit: 'bạn',
        hint: '6 + 2 = 8, rồi 8 + 2 = 10.',
        explanation: ['6 + 2 + 2 = 10 bạn.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Thử thách: Ba anh em có tổng cộng 10 cái nhãn vở. Anh cả có 5 cái, anh hai có 3 cái. Hỏi em út có bao nhiêu cái nhãn vở?',
        labels: ['Anh cả', 'Anh hai', 'Em út'], values: [5, 3, 2], icons: ['🏷️', '🏷️', '❓'],
        wholeLabel: 'Tổng 10 cái', unknown: 'part3', unit: 'cái',
        hint: '5 + 3 = 8. Còn lại bao nhiêu cho em út?',
        explanation: ['5 + 3 = 8. Em út có: 10 − 8 = 2 cái nhãn vở.'],
      }),
      makeThreePartAdditionQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Thử thách Olympic: Trong một trò chơi ném bóng 3 lượt, bé Bi đạt 2 điểm ở lượt 1, lượt 2 cao hơn lượt 1 đúng 1 điểm (3 điểm), lượt 3 đạt 4 điểm. Tổng điểm của bé Bi là bao nhiêu?',
        labels: ['Lượt 1', 'Lượt 2 (2+1)', 'Lượt 3'], values: [2, 3, 4], icons: ['🏀', '🏀', '🏀'],
        wholeLabel: 'Tổng điểm', unknown: 'whole', unit: 'điểm',
        hint: 'Lượt 2 là 2 + 1 = 3 điểm. Gộp cả 3 lượt: 2 + 3 + 4.',
        explanation: ['2 + 3 + 4 = 9 điểm.'],
      }),
    ];
  }

  // Day 19: Tổng ôn Chặng 2 — Tư duy Olympic Phép Cộng Phạm Vi 10
  return [
    makeAdditionBondQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Ôn tập Tuần 1: Gộp 6 ngôi sao vàng và 3 ngôi sao xanh được tất cả bao nhiêu ngôi sao?',
      partALabel: 'Sao vàng', partBLabel: 'Sao xanh', wholeLabel: 'Tổng sao',
      partA: 6, partB: 3, unknown: 'whole', unit: 'ngôi sao', iconA: '⭐', iconB: '🌟',
      hint: '6 + 3 = 9.',
      explanation: ['6 + 3 = 9 ngôi sao.'],
    }),
    makeCountOnQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Ôn tập Tuần 2: Đếm tiếp từ số 7 thêm 3 bước trên trục số ta đến số nào?',
      start: 7, addSteps: 3, icon: '🐸',
      hint: '7 → 8 → 9 → 10.',
      explanation: ['7 + 3 = 10.'],
    }),
    makeZeroAdditionQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Ôn tập Cộng với 0: Hộp A có 0 viên bi, hộp B có 8 viên bi. Cả hai hộp có bao nhiêu viên bi?',
      nonZeroVal: 8, zeroFirst: true, labelA: 'Hộp A (0)', labelB: 'Hộp B', unit: 'viên bi', icon: '🔮',
      hint: '0 + 8 = 8.',
      explanation: ['0 + 8 = 8 viên bi.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Ôn tập Giao hoán: Điền số còn thiếu vào đẳng thức 2 + 7 = 7 + ?',
      partALabel: 'Số 7', partBLabel: 'Số cần tìm', wholeLabel: 'Tổng 9',
      partA: 7, partB: 2, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
      hint: 'Đổi chỗ 2 và 7.',
      explanation: ['2 + 7 = 7 + 2 = 9 nên số cần điền là 2.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Ôn tập Cộng gần đôi: Biết 4 + 4 = 8. Tính nhanh 5 + 4 = ?',
      partALabel: 'Phần 5', partBLabel: 'Phần 4', wholeLabel: 'Tổng',
      partA: 5, partB: 4, unknown: 'whole', unit: '', iconA: '🟢', iconB: '🟡',
      hint: '4 + 4 = 8, thêm 1 bằng 9.',
      explanation: ['5 + 4 = 9.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tìm số hạng còn thiếu: ? + 4 = 10',
      partALabel: 'Số cần tìm', partBLabel: 'Số 4', wholeLabel: 'Tổng 10',
      partA: 6, partB: 4, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟠',
      hint: 'Bạn thân của 4 để thành 10 là mấy?',
      explanation: ['6 + 4 = 10 nên số cần tìm là 6.'],
    }),
    makeComparisonAdditionQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Bé Lan có 6 quyển vở. Bé Hùng có nhiều hơn bé Lan 3 quyển vở. Hỏi bé Hùng có bao nhiêu quyển vở?',
      longerLabel: 'Bé Hùng', shorterLabel: 'Bé Lan', shorterVal: 6, diff: 3,
      unknown: 'longer', unit: 'quyển vở', iconLonger: '📓', iconShorter: '📘',
      hint: 'Hùng = Lan + 3.',
      explanation: ['Bé Hùng có: 6 + 3 = 9 quyển vở.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tính nhanh tổng 3 số: 3 + 4 + 3 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'], values: [3, 4, 3], icons: ['🔵', '🟢', '🔵'],
      wholeLabel: 'Tổng', unknown: 'whole', unit: '',
      hint: 'Ghép 3 + 3 = 6 trước, rồi 6 + 4 = 10.',
      explanation: ['3 + 3 = 6, rồi 6 + 4 = 10.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Cân bằng hai vế: 6 + 3 = 4 + ? Số cần điền vào dấu hỏi chấm là:',
      partALabel: 'Phần 4', partBLabel: 'Phần thiếu', wholeLabel: 'Tổng 9',
      partA: 4, partB: 5, unknown: 'partB', unit: '', iconA: '🟣', iconB: '❓',
      hint: 'Vế trái 6 + 3 = 9. Vậy 4 cộng mấy bằng 9?',
      explanation: ['6 + 3 = 9 và 4 + 5 = 9 nên số cần điền là 5.'],
    }),
    makeAdditionBondQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Thử thách Olympic 1: Một con sâu leo được 3 cm vào buổi sáng, buổi chiều leo được nhiều hơn buổi sáng 2 cm (tức 5 cm). Cả ngày con sâu leo được tất cả bao nhiêu cm?',
      partALabel: 'Buổi sáng', partBLabel: 'Buổi chiều (3+2)', wholeLabel: 'Cả ngày',
      partA: 3, partB: 5, unknown: 'whole', unit: 'cm', iconA: '🐛', iconB: '🌿',
      hint: 'Buổi chiều leo 3 + 2 = 5 cm. Cả ngày: 3 + 5.',
      explanation: ['3 + 5 = 8 cm.'],
    }),
    makeThreePartAdditionQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Thử thách Olympic 2: Có 3 chiếc hộp chứa tổng cộng 10 viên kẹo. Hộp 1 có 2 viên, hộp 2 có số viên gấp đôi hộp 1 (4 viên). Hỏi hộp 3 có bao nhiêu viên kẹo?',
      labels: ['Hộp 1', 'Hộp 2 (2+2)', 'Hộp 3'], values: [2, 4, 4], icons: ['🍬', '🍬', '❓'],
      wholeLabel: 'Tổng 10 viên', unknown: 'part3', unit: 'viên kẹo',
      hint: 'Hộp 2 có 2 + 2 = 4 viên. Hai hộp đầu có 2 + 4 = 6 viên.',
      explanation: ['Hộp 1 + Hộp 2 = 2 + 4 = 6 viên. Hộp 3 có: 10 − 6 = 4 viên kẹo.'],
    }),
  ];
}

// ============================================================================
// XUẤT DANH SÁCH 20 NGÀY CHẶNG 2 LỚP 1
// ============================================================================

export const GRADE1_STAGE2_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s2-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Khái Niệm Phép Cộng & Gộp Nhóm',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '🌱',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s2-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Khái Niệm Phép Cộng & Gộp Nhóm',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Nghị luận Tư duy (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá hiểu biết về phép cộng gộp nhóm, Liên kết số và tình huống thêm vào',
      'Kiểm tra kỹ năng tìm số hạng còn thiếu trong phạm vi 10',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s2-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Đếm Tiếp Trên Trục Số & Cộng Với 0',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '🐸',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s2-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Đếm Tiếp Trên Trục Số & Cộng Với 0',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Nghị luận Tư duy (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra chiến lược Đếm tiếp từ số lớn trên trục số và phép cộng đặc biệt với số 0',
      'Ôn lại cộng nhanh trên Khung 10 (5 và thêm mấy) và so sánh tổng',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s2-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · Bảng Cộng Phạm Vi 10 & Giao Hoán',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'remainder' as const,
    estimatedMinutes: 25,
    planetIcon: '🚀',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s2-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · Bảng Cộng Phạm Vi 10 & Giao Hoán',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Nghị luận Tư duy (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'remainder',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra tính chất giao hoán, phép cộng đôi – gần đôi và bảng cộng phạm vi 10',
      'Vận dụng phép cộng 3 số và bài toán cân bằng hai vế',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 2
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s2-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Câu Chuyện Toán Học & Tổng Ôn Chặng 2',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'interval' as const,
    estimatedMinutes: 25,
    planetIcon: '🌌',
    accentColor: '#EA580C',
    learningGoals: t.goals,
    questions: buildWeek4Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s2-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Câu Chuyện Toán Học & Tổng Ôn Chặng 2',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 2 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Olympic + 2 Nghị luận (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 2',
    skillDomain: 'interval',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột năng lực Chặng 2: Cộng gộp, Đếm tiếp & số 0, Giao hoán & Bảng cộng 10, Toán đố cộng',
      'Cấp huy hiệu hoàn thành Chặng 2 và mở lối chinh phục Chặng 3',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
