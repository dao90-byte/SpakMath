import type {
  SingaporeCPASpec,
  CPAConcreteGroup,
  BarModelPictorialSpec,
  MeasurementPictorialSpec,
  SequencePatternPictorialSpec,
  IntervalPictorialSpec,
} from '../types/singaporeCPA';
import { makeBarSpec } from '../utils/singaporeCPABuilder';
import type {
  InMonthDayPlan,
  InMonthQuestion,
  InMonthSkillDomain,
  InMonthVisualModelConfig,
} from './inMonthNovemberData';

// ============================================================================
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 1
// CHỦ ĐỀ: SỐ PHẠM VI 10, LIÊN KẾT SỐ (NUMBER BONDS) & THỨ TỰ – QUY LUẬT
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 1 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA (CONCRETE - PICTORIAL - ABSTRACT)
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 1 trên InMonthSkillDomain:
//   - 'measurement' -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Đếm 0–10, Khung 10 & So sánh Nhiều–Ít
//   - 'bar_model'   -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Liên kết số (Number Bonds) & Tách–Gộp đến 7
//   - 'remainder'   -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): Liên kết số 8–10 & Bạn thân của 10
//   - 'interval'    -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Số thứ tự, Xếp hàng & Quy luật sơ khai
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

function buildIntervalVisual(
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
    cpaSpec: {
      version: '1.0',
      domain: 'interval_model',
      concrete,
      pictorial,
      abstract,
    },
  };
}

/**
 * Helper tạo câu hỏi Sơ đồ Liên kết số (Part-Whole Number Bond) chuẩn Singapore Primary 1.
 * Toàn thể = partA + partB. Ẩn một thành phần (whole, partA, hoặc partB) trước khi giải.
 */
function makeNumberBondQuestion(params: {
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
    colorB = '#F59E0B',
    hint,
    explanation,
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
      ? [`${whole} - ${partB} = ${partA}\\text{${unitSuffix}}`]
      : [`${whole} - ${partA} = ${partB}\\text{${unitSuffix}}`];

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
      `Liên kết số (Number Bond): ${partALabel} & ${partBLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          unknown === 'whole'
            ? `Gộp ${partALabel} và ${partBLabel} lại để tìm ${wholeLabel}.`
            : `Tách từ ${wholeLabel} để tìm phần còn thiếu.`,
        interactiveRule: 'Toàn thể = Phần 1 + Phần 2',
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
 * Helper tạo câu hỏi So sánh Hơn - Kém (Comparison Bar Model) phạm vi 1..10.
 */
function makeComparisonQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  longerLabel: string;
  shorterLabel: string;
  longerVal: number;
  shorterVal: number;
  unknown: 'diff' | 'longer' | 'shorter';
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
    longerVal,
    shorterVal,
    unknown,
    unit,
    iconLonger,
    iconShorter,
    hint,
    explanation,
  } = params;

  const diff = longerVal - shorterVal;
  const ans = unknown === 'diff' ? diff : unknown === 'longer' ? longerVal : shorterVal;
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
    displayValue: unknown === 'shorter' ? '?' : `${shorterVal}${unitSuffix}`,
    isUnknown: unknown === 'shorter',
    color: '#10B981',
  });

  const guidedLatexSteps =
    unknown === 'diff'
      ? [`\\text{Hơn kém} = ${longerVal} \\;?\\; ${shorterVal}`, `\\text{Kết quả} = ?`]
      : unknown === 'longer'
      ? [`\\text{${longerLabel}} = ${shorterVal} \\;?\\; ${diff}`, `\\text{Kết quả} = ?`]
      : [`\\text{${shorterLabel}} = ${longerVal} \\;?\\; ${diff}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'diff'
      ? [`${longerVal} - ${shorterVal} = ${diff}\\text{${unitSuffix}}`]
      : unknown === 'longer'
      ? [`${shorterVal} + ${diff} = ${longerVal}\\text{${unitSuffix}}`]
      : [`${longerVal} - ${diff} = ${shorterVal}\\text{${unitSuffix}}`];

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
        actionPrompt: 'Xếp thẳng hàng hai nhóm để so sánh phần nhiều hơn – ít hơn.',
        interactiveRule: 'Phần chênh lệch = Số lớn − Số bé',
        groups: [
          makeGroup('gL', longerLabel, iconLonger, longerVal, 1, '#0284C7', {
            isUnknown: unknown === 'longer',
            hideCountBeforeSolve: unknown === 'longer',
          }),
          makeGroup('gS', shorterLabel, iconShorter, shorterVal, 1, '#10B981', {
            isUnknown: unknown === 'shorter',
            hideCountBeforeSolve: unknown === 'shorter',
          }),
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
          displayLabel: unknown === 'diff' ? 'Hơn kém: ?' : `Hơn ${diff}${unitSuffix}`,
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

/**
 * Helper tạo câu hỏi Dãy số / Liền trước – Liền sau / Quy luật (Sequence Pattern) phạm vi 0..10.
 */
function makeSequenceQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  terms: number[];
  missingIndex: number;
  stepLabel: string;
  ruleHint: string;
  hint: string;
  explanation: string[];
  unit?: string;
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    terms,
    missingIndex,
    stepLabel,
    ruleHint,
    hint,
    explanation,
    unit = '',
  } = params;

  const ans = terms[missingIndex];
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [
    ans + 1,
    Math.max(0, ans - 1),
    ans + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n >= 0 && n !== ans)
      .map((n) => `${n}${unitSuffix}`)
  );

  const stepLabels = terms.slice(0, -1).map(() => stepLabel);
  const neighborIdx = missingIndex > 0 ? missingIndex - 1 : missingIndex + 1;
  const neighborVal = terms[neighborIdx];
  const diff = terms[1] - terms[0];
  const absDiff = Math.abs(diff);

  const isForward = missingIndex > 0;
  const fullOp = isForward
    ? diff >= 0
      ? `${neighborVal} + ${absDiff} = ${ans}`
      : `${neighborVal} - ${absDiff} = ${ans}`
    : diff >= 0
    ? `${neighborVal} - ${absDiff} = ${ans}`
    : `${neighborVal} + ${absDiff} = ${ans}`;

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
      'Chuỗi Số Quy Luật Trên Trục Số',
      {
        itemName: 'số',
        unitLabel: 'bước',
        actionPrompt: 'Quan sát bước nhảy đều giữa các số liền kề để tìm số còn thiếu.',
        interactiveRule: ruleHint,
        groups: [
          makeGroup('gSeq', 'Số liền kề', '🔢', Math.max(1, neighborVal), 1, '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${neighborVal}`,
          }),
          makeGroup('gAns', 'Số cần tìm', '❓', Math.max(1, ans), 1, '#7C3AED', {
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
        ruleHint,
        expectedValue: ans,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Từ số } ${neighborVal} \\text{ nhảy theo quy luật } \\;?\\; \\text{ để tìm ô trống}`,
          `\\text{Số cần tìm} = ?`,
        ],
        fullLatexSteps: [`${fullOp}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper tạo câu hỏi Biểu đồ So sánh Trực quan (Measurement Chart) phạm vi 1..10.
 */
function makeChartQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  title: string;
  items: { label: string; value: number; unit: string; color: string; masked?: boolean }[];
  operation: 'chart_extremes_diff' | 'chart_target_value';
  expectedNumericResult: number;
  resultUnit: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    title,
    items,
    operation,
    expectedNumericResult,
    resultUnit,
    hint,
    explanation,
  } = params;

  const unitSuffix = resultUnit ? ` ${resultUnit}` : '';
  const correctAnswer = `${expectedNumericResult}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [
    expectedNumericResult + 1,
    Math.max(1, expectedNumericResult - 1),
    expectedNumericResult + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n >= 0 && n !== expectedNumericResult)
      .map((n) => `${n}${unitSuffix}`)
  );

  const vals = items.map((i) => i.value);
  const maxV = Math.max(...vals);
  const minV = Math.min(...vals);

  const guidedLatexSteps =
    operation === 'chart_extremes_diff'
      ? [`\\text{Hiệu lớn nhất và bé nhất} = ${maxV} \\;?\\; ${minV}`, `\\text{Kết quả} = ?`]
      : [`\\text{Đếm số lượng trên biểu đồ cột}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    operation === 'chart_extremes_diff'
      ? [`${maxV} - ${minV} = ${expectedNumericResult}\\text{${unitSuffix}}`]
      : [`\\text{Giá trị đúng là } ${expectedNumericResult}\\text{${unitSuffix}}`];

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
      title,
      {
        itemName: resultUnit || 'đơn vị',
        unitLabel: resultUnit || 'đơn vị',
        actionPrompt: 'Quan sát chiều cao các cột để so sánh và đếm chính xác.',
        interactiveRule:
          operation === 'chart_extremes_diff'
            ? 'Lấy cột cao nhất trừ cột thấp nhất'
            : 'Đối chiếu chiều cao cột với câu hỏi',
        groups: items.slice(0, 2).map((it, idx) =>
          makeGroup(`cg-${idx}`, it.label, idx === 0 ? '📊' : '⭐', it.value, 1, it.color, {
            isUnknown: it.masked || it.value === expectedNumericResult,
            hideCountBeforeSolve: it.masked || it.value === expectedNumericResult,
          })
        ),
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation,
        operands: operation === 'chart_extremes_diff' ? [maxV, minV] : [expectedNumericResult],
        expectedNumericResult,
        resultUnit: resultUnit || 'đơn vị',
        chartItems: items,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps,
        fullLatexSteps,
        finalAnswerLatex: `${expectedNumericResult}\\text{${unitSuffix}}`,
        finalNumericValue: expectedNumericResult,
      }
    ),
  };
}

/**
 * Helper tạo câu hỏi Xếp hàng / Thứ tự / Khoảng cách (Interval Model) phạm vi 1..10.
 */
function makeQueueIntervalQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  title: string;
  objectsCount: number;
  unknownTarget: 'objects' | 'intervals';
  objectIcon: string;
  unitLabel: string;
  resultValue: number;
  resultUnit: string;
  hint: string;
  explanation: string[];
  guidedLatexSteps: string[];
  fullLatexSteps: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    title,
    objectsCount,
    unknownTarget,
    objectIcon,
    unitLabel,
    resultValue,
    resultUnit,
    hint,
    explanation,
    guidedLatexSteps,
    fullLatexSteps,
  } = params;

  const intervalsCount = Math.max(1, objectsCount - 1);
  const unitSuffix = resultUnit ? ` ${resultUnit}` : '';
  const correctAnswer = `${resultValue}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [
    resultValue + 1,
    Math.max(1, resultValue - 1),
    resultValue + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n >= 0 && n !== resultValue)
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
    visualModel: buildIntervalVisual(
      title,
      {
        itemName: resultUnit || 'vị trí',
        unitLabel,
        actionPrompt: 'Đếm cẩn thận từng vị trí trong hàng ngang và tránh đếm trùng.',
        interactiveRule: 'Hàng thẳng có N bạn thì có N − 1 khoảng giữa các bạn.',
        groups: [
          makeGroup('q-g1', 'Hàng xếp', objectIcon, objectsCount, 1, '#0284C7', {
            isUnknown: unknownTarget === 'objects',
            hideCountBeforeSolve: unknownTarget === 'objects',
          }),
          makeGroup('q-g2', 'Khoảng cách', '↔️', intervalsCount, 1, '#F59E0B', {
            isUnknown: unknownTarget === 'intervals',
            hideCountBeforeSolve: unknownTarget === 'intervals',
          }),
        ],
      },
      {
        kind: 'interval_model',
        subtype: 'both_ends',
        totalLength: intervalsCount,
        stepLength: 1,
        intervalsCount,
        objectsCount,
        unknownTarget,
        targetResultValue: resultValue,
        objectIcon,
        unitLabel,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps,
        fullLatexSteps,
        finalAnswerLatex: `${resultValue}\\text{${unitSuffix}}`,
        finalNumericValue: resultValue,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1 – 4): ĐẾM SỐ 0–10, KHUNG 10 & SO SÁNH NHIỀU HƠN – ÍT HƠN
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Đếm Số Từ 0 Đến 5 & Ghép Tương Ứng 1–1',
    topicTag: 'Đếm số 0–5',
    goals: [
      'Nhận biết và đếm chính xác số lượng đồ vật từ 0 đến 5 theo nguyên tắc tương ứng 1–1',
      'Hiểu ý nghĩa số 0 là không có đồ vật nào trong nhóm',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Đếm Số 6 Đến 10 Trên Khung 5 & Khung 10 (Ten-Frame)',
    topicTag: 'Khung 10 (6–10)',
    goals: [
      'Nhận diện nhanh các số 6, 7, 8, 9, 10 theo cấu trúc "5 và thêm mấy" trên Khung 10',
      'Biết cần thêm bao nhiêu chấm tròn nữa để lấp đầy Khung 10',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: So Sánh Nhiều Hơn – Ít Hơn – Bằng Nhau (Phạm Vi 10)',
    topicTag: 'So sánh số 0–10',
    goals: [
      'So sánh số lượng hai nhóm đồ vật bằng sơ đồ xếp thẳng hàng Singapore',
      'Tìm chính xác nhóm này nhiều hơn hoặc ít hơn nhóm kia bao nhiêu đơn vị',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: Thứ Tự Tăng – Giảm & Số Liền Trước, Số Liền Sau',
    topicTag: 'Liền trước & liền sau',
    goals: [
      'Xác định nhanh số liền sau (thêm 1) và số liền trước (bớt 1) trong phạm vi 10',
      'Sắp xếp các số theo thứ tự từ bé đến lớn và từ lớn đến bé, sẵn sàng cho Ngày 5 Kiểm tra Ôn tập 1',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  // Varied clean Grade 1 parameters within 0..10 for Days 1..4
  const c1A = day === 1 ? 2 : day === 2 ? 5 : day === 3 ? 4 : 3;
  const c1B = day === 1 ? 3 : day === 2 ? 2 : day === 3 ? 5 : 4;
  const tfAdd = day === 1 ? 1 : day === 2 ? 3 : day === 3 ? 4 : 2; // 5 + tfAdd = 6..9
  const tfTotal = 5 + tfAdd;
  const toTen = 10 - tfTotal;

  const cmpBig = 6 + (day % 4); // 7, 8, 9, 6
  const cmpSmall = 2 + (day % 3); // 3, 4, 2, 3
  const cmpBigSafe = Math.max(cmpBig, cmpSmall + 2);

  const seqStart = day; // 1, 2, 3, 4
  const seqDownStart = 10 - (day - 1); // 10, 9, 8, 7

  const chartA = 4 + day; // 5, 6, 7, 8
  const chartB = 2 + (day % 3); // 3, 4, 2, 3
  const chartC = 1 + day; // 2, 3, 4, 5

  return [
    // Q1 (warmup): Counting / Ten-frame structure (5 + k)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q1`,
      stage: 'warmup',
      skillDomain: 'measurement',
      prompt: `Trên Khung 10 của phi hành gia nhỏ có ${c1A} ngôi sao xanh và ${c1B} ngôi sao vàng. Hỏi trên khung có tất cả bao nhiêu ngôi sao?`,
      partALabel: 'Sao xanh',
      partBLabel: 'Sao vàng',
      wholeLabel: 'Tổng số sao',
      partA: c1A,
      partB: c1B,
      unknown: 'whole',
      unit: 'ngôi sao',
      iconA: '⭐',
      iconB: '🌟',
      hint: `Đếm tiếp từ ${c1A} thêm ${c1B} ngôi sao nữa.`,
      explanation: [`Gộp ${c1A} ngôi sao xanh và ${c1B} ngôi sao vàng, ta có tất cả ${c1A} + ${c1B} = ${c1A + c1B} ngôi sao.`],
    }),

    // Q2 (warmup): Next number (1 more) on sequence
    makeSequenceQuestion({
      id: `g1s1-d${day}-q2`,
      stage: 'warmup',
      skillDomain: 'measurement',
      prompt: `Đếm tiến từng 1 đơn vị trên đường băng tên lửa: ${seqStart}, ${seqStart + 1}, ${seqStart + 2}, ?, ${seqStart + 4}. Số điền vào dấu ? là số nào?`,
      terms: [seqStart, seqStart + 1, seqStart + 2, seqStart + 3, seqStart + 4],
      missingIndex: 3,
      stepLabel: '+1',
      ruleHint: 'Mỗi bước đếm tiến thêm 1 đơn vị',
      hint: `Số liền sau của ${seqStart + 2} lớn hơn ${seqStart + 2} đúng 1 đơn vị.`,
      explanation: [`Đếm tiến thêm 1 từ ${seqStart + 2}: ${seqStart + 2} + 1 = ${seqStart + 3}.`],
    }),

    // Q3 (visualModel): Ten-frame "5 and some more"
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q3`,
      stage: 'visualModel',
      skillDomain: 'measurement',
      prompt: `Hàng trên của Khung 10 đã xếp kín 5 chấm tròn đỏ. Hàng dưới xếp thêm ${tfAdd} chấm tròn xanh. Hỏi Khung 10 đang biểu diễn số mấy?`,
      partALabel: 'Hàng trên (5)',
      partBLabel: 'Hàng dưới',
      wholeLabel: 'Số trên Khung 10',
      partA: 5,
      partB: tfAdd,
      unknown: 'whole',
      unit: 'chấm tròn',
      iconA: '🔴',
      iconB: '🔵',
      colorA: '#EF4444',
      colorB: '#0284C7',
      hint: `Hàng trên luôn có sẵn 5 chấm tròn, chỉ cần đếm tiếp thêm ${tfAdd} chấm ở hàng dưới.`,
      explanation: [`5 chấm tròn hàng trên gộp với ${tfAdd} chấm tròn hàng dưới tạo thành 5 + ${tfAdd} = ${tfTotal} chấm tròn.`],
    }),

    // Q4 (visualModel): Missing dots to fill Ten-Frame (10)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q4`,
      stage: 'visualModel',
      skillDomain: 'measurement',
      prompt: `Khung 10 có tất cả 10 ô. Bé đã đặt ${tfTotal} viên kẹo vào khung. Hỏi còn trống bao nhiêu ô nữa thì đầy Khung 10?`,
      partALabel: 'Ô đã có kẹo',
      partBLabel: 'Ô còn trống',
      wholeLabel: 'Cả Khung 10',
      partA: tfTotal,
      partB: toTen,
      unknown: 'partB',
      unit: 'ô',
      iconA: '🍬',
      iconB: '⬜',
      colorA: '#8B5CF6',
      colorB: '#10B981',
      hint: `Từ ${tfTotal} đếm tiếp lên đến 10 xem thiếu mấy ô.`,
      explanation: [`Số ô còn trống để đầy Khung 10 là: 10 − ${tfTotal} = ${toTen} ô.`],
    }),

    // Q5 (visualModel): Direct comparison (how many more)
    makeComparisonQuestion({
      id: `g1s1-d${day}-q5`,
      stage: 'visualModel',
      skillDomain: 'measurement',
      prompt: `Bé Lan có ${cmpBigSafe} quả táo. Bé Nam có ${cmpSmall} quả táo. Hỏi bé Lan có nhiều hơn bé Nam bao nhiêu quả táo?`,
      longerLabel: 'Bé Lan',
      shorterLabel: 'Bé Nam',
      longerVal: cmpBigSafe,
      shorterVal: cmpSmall,
      unknown: 'diff',
      unit: 'quả táo',
      iconLonger: '🍎',
      iconShorter: '🍏',
      hint: `Ghép cặp 1–1 từng quả táo của Lan và Nam, phần thừa ra chính là số táo Lan có nhiều hơn.`,
      explanation: [`Bé Lan có nhiều hơn bé Nam: ${cmpBigSafe} − ${cmpSmall} = ${cmpBigSafe - cmpSmall} quả táo.`],
    }),

    // Q6 (practice): Counting backwards (1 less)
    makeSequenceQuestion({
      id: `g1s1-d${day}-q6`,
      stage: 'practice',
      skillDomain: 'measurement',
      prompt: `Đếm ngược phóng tên lửa (mỗi bước giảm 1): ${seqDownStart}, ${seqDownStart - 1}, ?, ${seqDownStart - 3}, ${seqDownStart - 4}. Số ở vị trí dấu ? là bao nhiêu?`,
      terms: [seqDownStart, seqDownStart - 1, seqDownStart - 2, seqDownStart - 3, seqDownStart - 4],
      missingIndex: 2,
      stepLabel: '-1',
      ruleHint: 'Mỗi bước đếm lùi bớt 1 đơn vị',
      hint: `Số liền trước của ${seqDownStart - 1} bé hơn ${seqDownStart - 1} đúng 1 đơn vị.`,
      explanation: [`Đếm lùi 1 đơn vị từ ${seqDownStart - 1}: ${seqDownStart - 1} − 1 = ${seqDownStart - 2}.`],
    }),

    // Q7 (practice): Chart comparison (difference between highest and lowest)
    makeChartQuestion({
      id: `g1s1-d${day}-q7`,
      stage: 'practice',
      skillDomain: 'measurement',
      prompt: `Biểu đồ ghi lại số sticker của 3 bạn: Bi có ${chartA}, Na có ${chartB}, Su có ${chartC} sticker. Hỏi bạn có nhiều sticker nhất hơn bạn có ít sticker nhất bao nhiêu sticker?`,
      title: 'Biểu đồ Số Sticker của 3 Bạn',
      items: [
        { label: 'Bi', value: chartA, unit: 'sticker', color: '#0284C7' },
        { label: 'Na', value: chartB, unit: 'sticker', color: '#10B981' },
        { label: 'Su', value: chartC, unit: 'sticker', color: '#F59E0B' },
      ],
      operation: 'chart_extremes_diff',
      expectedNumericResult: Math.max(chartA, chartB, chartC) - Math.min(chartA, chartB, chartC),
      resultUnit: 'sticker',
      hint: `Tìm cột cao nhất và cột thấp nhất trên biểu đồ rồi tính hiệu hai số đó.`,
      explanation: [
        `Nhiều nhất là ${Math.max(chartA, chartB, chartC)} sticker, ít nhất là ${Math.min(chartA, chartB, chartC)} sticker.`,
        `Hiệu là: ${Math.max(chartA, chartB, chartC)} − ${Math.min(chartA, chartB, chartC)} = ${Math.max(chartA, chartB, chartC) - Math.min(chartA, chartB, chartC)} sticker.`,
      ],
    }),

    // Q8 (practice): Comparison find longer ("more than")
    makeComparisonQuestion({
      id: `g1s1-d${day}-q8`,
      stage: 'practice',
      skillDomain: 'measurement',
      prompt: `Bể nhỏ có ${cmpSmall} con cá vàng. Bể lớn có nhiều hơn bể nhỏ ${day + 1} con cá vàng. Hỏi bể lớn có bao nhiêu con cá vàng?`,
      longerLabel: 'Bể lớn',
      shorterLabel: 'Bể nhỏ',
      longerVal: cmpSmall + day + 1,
      shorterVal: cmpSmall,
      unknown: 'longer',
      unit: 'con cá',
      iconLonger: '🐠',
      iconShorter: '🐟',
      hint: `Bể lớn có bằng bể nhỏ (${cmpSmall} con) rồi thêm ${day + 1} con nữa.`,
      explanation: [`Số cá ở bể lớn là: ${cmpSmall} + ${day + 1} = ${cmpSmall + day + 1} con cá.`],
    }),

    // Q9 (practice): Comparison find shorter ("less than")
    makeComparisonQuestion({
      id: `g1s1-d${day}-q9`,
      stage: 'practice',
      skillDomain: 'measurement',
      prompt: `Hộp bút đỏ có ${cmpBigSafe} cây bút chì. Hộp bút xanh có ít hơn hộp bút đỏ 2 cây. Hỏi hộp bút xanh có bao nhiêu cây bút chì?`,
      longerLabel: 'Hộp đỏ',
      shorterLabel: 'Hộp xanh',
      longerVal: cmpBigSafe,
      shorterVal: cmpBigSafe - 2,
      unknown: 'shorter',
      unit: 'cây bút',
      iconLonger: '✏️',
      iconShorter: '🖍️',
      hint: `Hộp xanh ít hơn hộp đỏ 2 cây, nên ta bớt đi 2 từ ${cmpBigSafe}.`,
      explanation: [`Số bút chì ở hộp xanh là: ${cmpBigSafe} − 2 = ${cmpBigSafe - 2} cây bút.`],
    }),

    // Q10 (challenge): Number between two numbers (1 more than A and 1 less than C)
    makeSequenceQuestion({
      id: `g1s1-d${day}-q10`,
      stage: 'challenge',
      skillDomain: 'measurement',
      prompt: `Thử thách Tư duy: Tìm số bí mật nằm ngay chính giữa số ${day + 3} và số ${day + 5} (lớn hơn ${day + 3} đúng 1 đơn vị và bé hơn ${day + 5} đúng 1 đơn vị).`,
      terms: [day + 2, day + 3, day + 4, day + 5],
      missingIndex: 2,
      stepLabel: '+1',
      ruleHint: 'Số nằm giữa là số liền sau của số bé và liền trước của số lớn',
      hint: `Đếm tiến 1 bước từ ${day + 3}, hoặc đếm lùi 1 bước từ ${day + 5}.`,
      explanation: [`Số lớn hơn ${day + 3} đúng 1 đơn vị và bé hơn ${day + 5} đúng 1 đơn vị là số ${day + 4}.`],
    }),

    // Q11 (challenge): Equalizing two groups (how many more needed to match)
    makeComparisonQuestion({
      id: `g1s1-d${day}-q11`,
      stage: 'challenge',
      skillDomain: 'measurement',
      prompt: `Thử thách Công bằng: Giỏ A có ${cmpBigSafe} quả cam, giỏ B có ${cmpSmall} quả cam. Hỏi cần bỏ thêm vào giỏ B bao nhiêu quả cam để hai giỏ có số cam BẰNG NHAU?`,
      longerLabel: 'Giỏ A',
      shorterLabel: 'Giỏ B',
      longerVal: cmpBigSafe,
      shorterVal: cmpSmall,
      unknown: 'diff',
      unit: 'quả cam',
      iconLonger: '🍊',
      iconShorter: '🍊',
      hint: `Số cam cần thêm vào giỏ B đúng bằng phần giỏ A đang nhiều hơn giỏ B.`,
      explanation: [`Để hai giỏ bằng nhau, cần thêm vào giỏ B: ${cmpBigSafe} − ${cmpSmall} = ${cmpBigSafe - cmpSmall} quả cam.`],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6 – 9): LIÊN KẾT SỐ (NUMBER BONDS) & TÁCH – GỘP ĐẾN 7
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Khám Phá Liên Kết Số (Number Bonds) Phạm Vi 2–5',
    topicTag: 'Number Bonds 2–5',
    goals: [
      'Hiểu mô hình Toàn thể – Phần (Whole – Part – Part) của Toán Singapore',
      'Tách và gộp thành thạo các số 3, 4, 5 thành hai phần khác nhau',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Tách & Gộp Số 6 và Số 7 Theo Nhiều Cách',
    topicTag: 'Tách–gộp 6 & 7',
    goals: [
      'Liệt kê đủ các cặp tách số 6 (1–5, 2–4, 3–3) và số 7 (1–6, 2–5, 3–4)',
      'Nhận ra tính chất giao hoán khi đổi chỗ hai phần thì toàn thể không đổi',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Tìm Một Phần Còn Thiếu Trong Liên Kết Số Đến 7',
    topicTag: 'Tìm phần ẩn ≤ 7',
    goals: [
      'Tìm phần còn lại khi biết Toàn thể (≤ 7) và một phần đã biết',
      'Kết nối tư duy tách số với phép trừ tìm phần còn thiếu',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Câu Chuyện Toán Học Tách – Gộp Đến 7 & Sơ Đồ Thanh',
    topicTag: 'Toán đố tách–gộp 7',
    goals: [
      'Chuyển bài toán có lời văn đơn giản thành Sơ đồ Liên kết số / Sơ đồ thanh',
      'Củng cố toàn bộ kỹ năng Tách–Gộp đến 7, sẵn sàng cho Ngày 10 Kiểm tra Ôn tập 2',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const offset = day - 6; // 0, 1, 2, 3
  const p5A = 1 + (offset % 4); // 1, 2, 3, 4
  const p5B = 5 - p5A;

  const p6A = 1 + (offset % 4); // 1, 2, 3, 4
  const p6B = 6 - p6A;

  const p7A = 2 + (offset % 4); // 2, 3, 4, 5
  const p7B = 7 - p7A;

  const wholeSmall = 4 + (offset % 2); // 4, 5, 4, 5
  const partSmallA = 1 + (offset % 3); // 1, 2, 3, 1
  const partSmallB = wholeSmall - partSmallA;

  return [
    // Q1 (warmup): Compose to 5
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q1`,
      stage: 'warmup',
      skillDomain: 'bar_model',
      prompt: `Liên kết số 5: Gộp ${p5A} bông hoa đỏ và ${p5B} bông hoa vàng thì được tất cả bao nhiêu bông hoa?`,
      partALabel: 'Hoa đỏ',
      partBLabel: 'Hoa vàng',
      wholeLabel: 'Tổng số hoa',
      partA: p5A,
      partB: p5B,
      unknown: 'whole',
      unit: 'bông hoa',
      iconA: '🌹',
      iconB: '🌻',
      hint: `Gộp hai phần ${p5A} và ${p5B} lại với nhau.`,
      explanation: [`${p5A} và ${p5B} gộp lại thành ${p5A} + ${p5B} = 5 bông hoa.`],
    }),

    // Q2 (warmup): Missing part of 5
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q2`,
      stage: 'warmup',
      skillDomain: 'bar_model',
      prompt: `Có 5 chú chim đậu trên hai cành cây. Cành trên có ${p5A} chú chim. Hỏi cành dưới có mấy chú chim?`,
      partALabel: 'Cành trên',
      partBLabel: 'Cành dưới',
      wholeLabel: 'Tất cả chim',
      partA: p5A,
      partB: p5B,
      unknown: 'partB',
      unit: 'chú chim',
      iconA: '🐦',
      iconB: '🐤',
      hint: `Tách 5 thành ${p5A} và mấy?`,
      explanation: [`5 gồm ${p5A} và ${p5B}. Vậy cành dưới có 5 − ${p5A} = ${p5B} chú chim.`],
    }),

    // Q3 (visualModel): Compose to 6
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q3`,
      stage: 'visualModel',
      skillDomain: 'bar_model',
      prompt: `Đĩa trái có ${p6A} chiếc bánh quy, đĩa phải có ${p6B} chiếc bánh quy. Hỏi cả hai đĩa có tất cả bao nhiêu chiếc bánh quy?`,
      partALabel: 'Đĩa trái',
      partBLabel: 'Đĩa phải',
      wholeLabel: 'Cả hai đĩa',
      partA: p6A,
      partB: p6B,
      unknown: 'whole',
      unit: 'chiếc bánh',
      iconA: '🍪',
      iconB: '🧁',
      hint: `Gộp số bánh ở cả hai đĩa: ${p6A} và ${p6B}.`,
      explanation: [`Cả hai đĩa có tất cả: ${p6A} + ${p6B} = 6 chiếc bánh.`],
    }),

    // Q4 (visualModel): Missing part of 6
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q4`,
      stage: 'visualModel',
      skillDomain: 'bar_model',
      prompt: `Liên kết số 6: Toàn thể là 6 quả bóng bay. Một phần có ${p6A} quả bóng. Phần còn lại có bao nhiêu quả bóng?`,
      partALabel: 'Phần 1',
      partBLabel: 'Phần còn lại',
      wholeLabel: 'Toàn thể',
      partA: p6A,
      partB: p6B,
      unknown: 'partB',
      unit: 'quả bóng',
      iconA: '🎈',
      iconB: '🎈',
      colorA: '#EC4899',
      colorB: '#06B6D4',
      hint: `Tách 6 thành ${p6A} và phần còn lại.`,
      explanation: [`6 tách thành ${p6A} và ${p6B}. Vậy phần còn lại là 6 − ${p6A} = ${p6B} quả bóng.`],
    }),

    // Q5 (visualModel): Compose to 7
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q5`,
      stage: 'visualModel',
      skillDomain: 'bar_model',
      prompt: `Trong hộp có ${p7A} khối vuông xanh và ${p7B} khối vuông cam. Hỏi trong hộp có tất cả bao nhiêu khối vuông?`,
      partALabel: 'Khối xanh',
      partBLabel: 'Khối cam',
      wholeLabel: 'Tổng khối vuông',
      partA: p7A,
      partB: p7B,
      unknown: 'whole',
      unit: 'khối',
      iconA: '🟦',
      iconB: '🟧',
      hint: `Gộp ${p7A} khối xanh với ${p7B} khối cam.`,
      explanation: [`Tổng số khối vuông là: ${p7A} + ${p7B} = 7 khối.`],
    }),

    // Q6 (practice): Missing first part of 7
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q6`,
      stage: 'practice',
      skillDomain: 'bar_model',
      prompt: `Có 7 chiếc xe đồ chơi gồm xe tải và xe con. Biết có ${p7B} xe con. Hỏi có bao nhiêu xe tải?`,
      partALabel: 'Xe tải',
      partBLabel: 'Xe con',
      wholeLabel: 'Tổng số xe',
      partA: p7A,
      partB: p7B,
      unknown: 'partA',
      unit: 'xe tải',
      iconA: '🚚',
      iconB: '🚗',
      hint: `7 gồm mấy và ${p7B}?`,
      explanation: [`Số xe tải là: 7 − ${p7B} = ${p7A} xe tải.`],
    }),

    // Q7 (practice): Small bond (4 or 5) missing part
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q7`,
      stage: 'practice',
      skillDomain: 'bar_model',
      prompt: `Mẹ mua ${wholeSmall} quả lê. Bé đã ăn ${partSmallA} quả. Hỏi còn lại mấy quả lê?`,
      partALabel: 'Đã ăn',
      partBLabel: 'Còn lại',
      wholeLabel: 'Lúc đầu',
      partA: partSmallA,
      partB: partSmallB,
      unknown: 'partB',
      unit: 'quả lê',
      iconA: '🍐',
      iconB: '🍐',
      hint: `Lấy tổng ${wholeSmall} quả tách bớt ${partSmallA} quả đã ăn.`,
      explanation: [`Số quả lê còn lại là: ${wholeSmall} − ${partSmallA} = ${partSmallB} quả lê.`],
    }),

    // Q8 (practice): Compare two parts of 7
    makeComparisonQuestion({
      id: `g1s1-d${day}-q8`,
      stage: 'practice',
      skillDomain: 'bar_model',
      prompt: `Hộp A có 7 viên bi, hộp B có ${p5A} viên bi. Hỏi hộp A nhiều hơn hộp B bao nhiêu viên bi?`,
      longerLabel: 'Hộp A',
      shorterLabel: 'Hộp B',
      longerVal: 7,
      shorterVal: p5A,
      unknown: 'diff',
      unit: 'viên bi',
      iconLonger: '🔮',
      iconShorter: '🔮',
      hint: `Dùng liên kết số 7: tách 7 thành ${p5A} và phần nhiều hơn.`,
      explanation: [`Hộp A nhiều hơn hộp B: 7 − ${p5A} = ${7 - p5A} viên bi.`],
    }),

    // Q9 (practice): Missing part of 6 (second story)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q9`,
      stage: 'practice',
      skillDomain: 'bar_model',
      prompt: `Trên sân có 6 bạn nhỏ đang chơi. Trong đó có ${p6B} bạn nữ. Hỏi có bao nhiêu bạn nam?`,
      partALabel: 'Bạn nam',
      partBLabel: 'Bạn nữ',
      wholeLabel: 'Tổng số bạn',
      partA: p6A,
      partB: p6B,
      unknown: 'partA',
      unit: 'bạn nam',
      iconA: '👦',
      iconB: '👧',
      hint: `Tách 6 bạn thành nhóm bạn nữ (${p6B} bạn) và nhóm bạn nam.`,
      explanation: [`Số bạn nam là: 6 − ${p6B} = ${p6A} bạn nam.`],
    }),

    // Q10 (challenge): Two-step bond (give away then check remaining)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q10`,
      stage: 'challenge',
      skillDomain: 'bar_model',
      prompt: `Thử thách Hai Bước: Lan có 7 quyển vở. Lan tặng An 2 quyển và tặng Bình ${offset + 1} quyển. Hỏi Lan còn lại bao nhiêu quyển vở?`,
      partALabel: 'Đã tặng',
      partBLabel: 'Còn lại',
      wholeLabel: 'Vở ban đầu',
      partA: 2 + offset + 1,
      partB: 7 - (2 + offset + 1),
      unknown: 'partB',
      unit: 'quyển vở',
      iconA: '🎁',
      iconB: '📓',
      hint: `Tính tổng số vở Lan đã tặng (2 và ${offset + 1}), rồi tách khỏi 7 quyển ban đầu.`,
      explanation: [
        `Tổng số vở đã tặng là: 2 + ${offset + 1} = ${2 + offset + 1} quyển.`,
        `Số vở Lan còn lại là: 7 − ${2 + offset + 1} = ${7 - (2 + offset + 1)} quyển vở.`,
      ],
    }),

    // Q11 (challenge): Balancing Number Bond (A + B = C + ?)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q11`,
      stage: 'challenge',
      skillDomain: 'bar_model',
      prompt: `Thử thách Cân Bằng Số: Biết 3 + 4 = 7. Vậy để ${p7A} + ? cũng bằng đúng 7, ta cần điền số mấy vào dấu ?`,
      partALabel: `Số đã biết (${p7A})`,
      partBLabel: 'Số cần tìm',
      wholeLabel: 'Tổng bằng 7',
      partA: p7A,
      partB: p7B,
      unknown: 'partB',
      unit: '',
      iconA: '⚖️',
      iconB: '❓',
      hint: `Cả hai vế đều có tổng bằng 7. Hãy tách 7 thành ${p7A} và số cần tìm.`,
      explanation: [`Vì 7 = ${p7A} + ${p7B}, nên số cần điền vào dấu ? là ${p7B}.`],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11 – 14): LIÊN KẾT SỐ 8, 9, 10 & BẠN THÂN CỦA 10 (FRIENDS OF 10)
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Liên Kết Số 8 — Khám Phá Mọi Cặp Tách Của 8',
    topicTag: 'Number Bonds 8',
    goals: [
      'Ghi nhớ tự nhiên tất cả các cặp tách của 8: (1–7), (2–6), (3–5), (4–4)',
      'Vận dụng tách–gộp số 8 vào bài toán tìm phần ẩn và so sánh',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Liên Kết Số 9 & Tìm Phần Ẩn Thông Minh',
    topicTag: 'Number Bonds 9',
    goals: [
      'Thành thạo các cặp tách của 9: (1–8), (2–7), (3–6), (4–5)',
      'Dùng sơ đồ Liên kết số giải nhanh bài toán lời văn phạm vi 9',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Cặp Số Bạn Thân Của 10 (Friends of 10)',
    topicTag: 'Bạn thân của 10',
    goals: [
      'Thuộc phản xạ 5 cặp Bạn thân tạo thành 10: (1–9), (2–8), (3–7), (4–6), (5–5)',
      'Đặt nền móng vàng cho kỹ thuật Tròn chục (Make 10) ở các chặng sau',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Ứng Dụng Liên Kết Số 8–10 & Cân Bằng Hai Vế',
    topicTag: 'Ứng dụng Bonds 8–10',
    goals: [
      'Giải bài toán cân bằng hai vế và bài toán 2 bước trong phạm vi 10',
      'Tổng hợp phản xạ Liên kết số 8–10, sẵn sàng cho Ngày 15 Kiểm tra Ôn tập 3',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const offset = day - 11; // 0, 1, 2, 3
  const p8A = 2 + (offset % 4); // 2, 3, 4, 5
  const p8B = 8 - p8A;

  const p9A = 2 + (offset % 5); // 2, 3, 4, 5
  const p9B = 9 - p9A;

  const f10A = 1 + offset * 2; // 1, 3, 5, 7
  const f10B = 10 - f10A;

  const f10C = 2 + offset * 2; // 2, 4, 6, 8
  const f10D = 10 - f10C;

  return [
    // Q1 (warmup): Compose to 8
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q1`,
      stage: 'warmup',
      skillDomain: 'remainder',
      prompt: `Liên kết số 8: Gộp ${p8A} quả dâu và ${p8B} quả nho thì được tất cả bao nhiêu quả?`,
      partALabel: 'Quả dâu',
      partBLabel: 'Quả nho',
      wholeLabel: 'Tổng số quả',
      partA: p8A,
      partB: p8B,
      unknown: 'whole',
      unit: 'quả',
      iconA: '🍓',
      iconB: '🍇',
      hint: `Gộp ${p8A} và ${p8B} lại thành toàn thể.`,
      explanation: [`${p8A} và ${p8B} gộp lại thành ${p8A} + ${p8B} = 8 quả.`],
    }),

    // Q2 (warmup): Missing part of 8
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q2`,
      stage: 'warmup',
      skillDomain: 'remainder',
      prompt: `Một tổ ong có 8 chú ong. Có ${p8A} chú ong đang bay ngoài vườn, số còn lại ở trong tổ. Hỏi trong tổ có mấy chú ong?`,
      partALabel: 'Ngoài vườn',
      partBLabel: 'Trong tổ',
      wholeLabel: 'Tổng số ong',
      partA: p8A,
      partB: p8B,
      unknown: 'partB',
      unit: 'chú ong',
      iconA: '🐝',
      iconB: '🍯',
      hint: `Tách 8 thành ${p8A} và số ong trong tổ.`,
      explanation: [`Số ong trong tổ là: 8 − ${p8A} = ${p8B} chú ong.`],
    }),

    // Q3 (visualModel): Compose to 9
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q3`,
      stage: 'visualModel',
      skillDomain: 'remainder',
      prompt: `Liên kết số 9: Trên bàn có ${p9A} chiếc cốc xanh và ${p9B} chiếc cốc trắng. Hỏi trên bàn có tất cả bao nhiêu chiếc cốc?`,
      partALabel: 'Cốc xanh',
      partBLabel: 'Cốc trắng',
      wholeLabel: 'Tổng số cốc',
      partA: p9A,
      partB: p9B,
      unknown: 'whole',
      unit: 'chiếc cốc',
      iconA: '🥤',
      iconB: '🥛',
      hint: `Gộp ${p9A} chiếc cốc xanh và ${p9B} chiếc cốc trắng.`,
      explanation: [`Tổng số cốc là: ${p9A} + ${p9B} = 9 chiếc cốc.`],
    }),

    // Q4 (visualModel): Missing part of 9
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q4`,
      stage: 'visualModel',
      skillDomain: 'remainder',
      prompt: `Giỏ trứng có 9 quả trứng. Mẹ lấy ${p9B} quả làm bánh. Hỏi trong giỏ còn lại mấy quả trứng?`,
      partALabel: 'Còn lại',
      partBLabel: 'Đã làm bánh',
      wholeLabel: 'Trứng ban đầu',
      partA: p9A,
      partB: p9B,
      unknown: 'partA',
      unit: 'quả trứng',
      iconA: '🥚',
      iconB: '🧁',
      hint: `9 gồm mấy và ${p9B}?`,
      explanation: [`Số trứng còn lại là: 9 − ${p9B} = ${p9A} quả trứng.`],
    }),

    // Q5 (visualModel): Friends of 10 (Find partner of f10A)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q5`,
      stage: 'visualModel',
      skillDomain: 'remainder',
      prompt: `Cặp Bạn Thân của 10: Số ${f10A} kết bạn với số nào để gộp lại bằng đúng 10?`,
      partALabel: `Số ${f10A}`,
      partBLabel: 'Bạn thân của 10',
      wholeLabel: 'Tròn 10',
      partA: f10A,
      partB: f10B,
      unknown: 'partB',
      unit: '',
      iconA: '🔟',
      iconB: '🤝',
      colorA: '#0284C7',
      colorB: '#EC4899',
      hint: `Tưởng tượng Khung 10 đã có ${f10A} chấm tròn, đếm số ô còn trống.`,
      explanation: [`${f10A} và ${f10B} là cặp Bạn thân của 10 vì ${f10A} + ${f10B} = 10.`],
    }),

    // Q6 (practice): Friends of 10 story (f10C + f10D = 10)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q6`,
      stage: 'practice',
      skillDomain: 'remainder',
      prompt: `Một hộp bút màu đầy có 10 cây. Trong hộp hiện chỉ có ${f10C} cây. Hỏi bé cần tìm thêm mấy cây bút màu bị rơi để đủ 10 cây?`,
      partALabel: 'Đang có',
      partBLabel: 'Cần tìm thêm',
      wholeLabel: 'Hộp đầy 10 cây',
      partA: f10C,
      partB: f10D,
      unknown: 'partB',
      unit: 'cây bút',
      iconA: '🖍️',
      iconB: '🔍',
      hint: `Tìm Bạn thân của ${f10C} để gộp thành 10.`,
      explanation: [`Vì ${f10C} + ${f10D} = 10, nên bé cần tìm thêm 10 − ${f10C} = ${f10D} cây bút.`],
    }),

    // Q7 (practice): Comparison within 10
    makeComparisonQuestion({
      id: `g1s1-d${day}-q7`,
      stage: 'practice',
      skillDomain: 'remainder',
      prompt: `Cành trên có 10 quả khế, cành dưới có ${p8A} quả khế. Hỏi cành trên nhiều hơn cành dưới bao nhiêu quả khế?`,
      longerLabel: 'Cành trên',
      shorterLabel: 'Cành dưới',
      longerVal: 10,
      shorterVal: p8A,
      unknown: 'diff',
      unit: 'quả khế',
      iconLonger: '⭐',
      iconShorter: '⭐',
      hint: `Dùng cặp Bạn thân của 10: 10 tách thành ${p8A} và mấy?`,
      explanation: [`Cành trên nhiều hơn cành dưới: 10 − ${p8A} = ${10 - p8A} quả khế.`],
    }),

    // Q8 (practice): Equal parts of 8 or 10 (Doubles concept!)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q8`,
      stage: 'practice',
      skillDomain: 'remainder',
      prompt:
        offset % 2 === 0
          ? `Tách đôi bằng nhau: Chia đều 8 chiếc kẹo cho hai anh em sao cho mỗi người có số kẹo bằng nhau. Hỏi mỗi người được mấy chiếc kẹo?`
          : `Tách đôi bằng nhau: Chia đều 10 viên bi vào hai túi sao cho hai túi có số bi bằng nhau. Hỏi mỗi túi có mấy viên bi?`,
      partALabel: offset % 2 === 0 ? 'Anh' : 'Túi 1',
      partBLabel: offset % 2 === 0 ? 'Em' : 'Túi 2',
      wholeLabel: offset % 2 === 0 ? 'Tổng 8 kẹo' : 'Tổng 10 bi',
      partA: offset % 2 === 0 ? 4 : 5,
      partB: offset % 2 === 0 ? 4 : 5,
      unknown: 'partB',
      unit: offset % 2 === 0 ? 'chiếc kẹo' : 'viên bi',
      iconA: offset % 2 === 0 ? '🍬' : '🔮',
      iconB: offset % 2 === 0 ? '🍬' : '🔮',
      hint:
        offset % 2 === 0
          ? `Số nào cộng với chính nó bằng 8?`
          : `Số nào cộng với chính nó bằng 10?`,
      explanation:
        offset % 2 === 0
          ? [`Vì 4 + 4 = 8, nên mỗi người được 4 chiếc kẹo.`]
          : [`Vì 5 + 5 = 10, nên mỗi túi có 5 viên bi.`],
    }),

    // Q9 (practice): Missing first part of 9
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q9`,
      stage: 'practice',
      skillDomain: 'remainder',
      prompt: `Một đội bóng mini cần 9 cầu thủ. Hiện đã có ${p9A} bạn ra sân. Hỏi cần gọi thêm mấy bạn nữa mới đủ đội?`,
      partALabel: 'Đã ra sân',
      partBLabel: 'Cần gọi thêm',
      wholeLabel: 'Đủ đội 9 bạn',
      partA: p9A,
      partB: p9B,
      unknown: 'partB',
      unit: 'bạn',
      iconA: '⚽',
      iconB: '🏃',
      hint: `9 gồm ${p9A} và mấy?`,
      explanation: [`Số bạn cần gọi thêm là: 9 − ${p9A} = ${p9B} bạn.`],
    }),

    // Q10 (challenge): Make 10 with 3 numbers (A + B + ? = 10)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q10`,
      stage: 'challenge',
      skillDomain: 'remainder',
      prompt: `Thử thách Ba Số Tạo Thành 10: Biết 2 + ${offset + 1} + ? = 10. Hỏi số cần điền vào dấu ? là bao nhiêu?`,
      partALabel: `Gộp (2 và ${offset + 1})`,
      partBLabel: 'Số cần tìm',
      wholeLabel: 'Tổng bằng 10',
      partA: 2 + offset + 1,
      partB: 10 - (2 + offset + 1),
      unknown: 'partB',
      unit: '',
      iconA: '🧩',
      iconB: '❓',
      hint: `Gộp hai số đã biết trước: 2 + ${offset + 1} = ${2 + offset + 1}, rồi tìm Bạn thân của ${2 + offset + 1} để đủ 10.`,
      explanation: [
        `Gộp hai số đầu: 2 + ${offset + 1} = ${2 + offset + 1}.`,
        `Tìm Bạn thân của ${2 + offset + 1} để tạo thành 10: 10 − ${2 + offset + 1} = ${10 - (2 + offset + 1)}.`,
      ],
    }),

    // Q11 (challenge): Balancing scales (Weight Balance / Sum Equality within 10)
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q11`,
      stage: 'challenge',
      skillDomain: 'remainder',
      prompt: `Thử thách Cân Thăng Bằng: Đĩa trái có 6 và 3 quả bóng. Đĩa phải có ${p9A} quả bóng và một túi bí mật. Biết hai đĩa nặng bằng nhau, hỏi túi bí mật có bao nhiêu quả bóng?`,
      partALabel: `Đã có (${p9A})`,
      partBLabel: 'Túi bí mật',
      wholeLabel: 'Tổng đĩa trái (9)',
      partA: p9A,
      partB: p9B,
      unknown: 'partB',
      unit: 'quả bóng',
      iconA: '⚖️',
      iconB: '🎒',
      hint: `Tính tổng số bóng ở đĩa trái (6 + 3 = 9), sau đó tách 9 thành ${p9A} và số bóng trong túi bí mật.`,
      explanation: [
        `Đĩa trái có tất cả: 6 + 3 = 9 quả bóng.`,
        `Để đĩa phải cũng có 9 quả, túi bí mật phải có: 9 − ${p9A} = ${p9B} quả bóng.`,
      ],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16 – 19): SỐ THỨ TỰ (ORDINAL), XẾP HÀNG & QUY LUẬT SƠ KHAI
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Số Thứ Tự (Thứ 1 → Thứ 10) & Hướng Trái – Phải',
    topicTag: 'Số thứ tự 1–10',
    goals: [
      'Phân biệt rõ "số lượng" (có mấy vật) và "số thứ tự" (đứng thứ mấy từ trái sang phải hoặc từ phải sang trái)',
      'Đổi chiều đếm từ trái sang phải sang từ phải sang trái trong phạm vi 10',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Bài Toán Xếp Hàng Cơ Bản Trong Phạm Vi 10',
    topicTag: 'Toán xếp hàng ≤ 10',
    goals: [
      'Giải bài toán tìm tổng số bạn trong hàng khi biết số bạn đứng trước và đứng sau mình',
      'Tránh lỗi quen thuộc "quên đếm chính bản thân mình" hoặc "đếm trùng 2 lần"',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Dãy Số Quy Luật Tăng – Giảm 2 Đơn Vị & Quy Luật Lặp',
    topicTag: 'Quy luật số & hình',
    goals: [
      'Nhận diện và điền tiếp dãy số đếm cách 2 (số chẵn 2, 4, 6, 8, 10 và số lẻ 1, 3, 5, 7, 9)',
      'Tìm phần tử tiếp theo trong chuỗi quy luật lặp AB, AAB, ABC',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn Toàn Diện Chặng 1 (Chuẩn Bị Kiểm Tra Toàn Chặng)',
    topicTag: 'Tổng ôn Chặng 1',
    goals: [
      'Kết nối cả 4 trụ cột Chặng 1: Đếm & So sánh 0–10, Liên kết số 2–10, Số thứ tự & Quy luật',
      'Tự tin chinh phục Ngày 20 — Kiểm Tra Toàn Bộ Chặng 1',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const offset = day - 16; // 0, 1, 2, 3
  const rowTotal = 6 + offset; // 6, 7, 8, 9
  const posFromLeft = 2 + (offset % 3); // 2, 3, 4, 2
  const posFromRight = rowTotal - posFromLeft + 1;

  const frontCount = 2 + (offset % 3); // 2, 3, 4, 2
  const backCount = 3 + (offset % 2); // 3, 4, 3, 4
  const queueTotal = frontCount + 1 + backCount; // 6..9

  const evenMissingIdx = 1 + (offset % 4); // 1, 2, 3, 4
  const oddMissingIdx = 1 + ((offset + 1) % 4); // 2, 3, 4, 1

  const treesCount = 4 + offset; // 4, 5, 6, 7
  const gapsCount = treesCount - 1;

  return [
    // Q1 (warmup): Count items before a given ordinal position
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q1`,
      stage: 'warmup',
      skillDomain: 'interval',
      prompt: `Một hàng có ${rowTotal} chiếc đèn lồng. Đèn lồng màu vàng treo ở vị trí thứ ${posFromLeft} tính từ bên trái sang. Hỏi có bao nhiêu chiếc đèn lồng ở bên PHẢI chiếc đèn màu vàng?`,
      partALabel: `Từ trái đến đèn vàng (${posFromLeft})`,
      partBLabel: 'Bên phải đèn vàng',
      wholeLabel: `Tổng ${rowTotal} đèn`,
      partA: posFromLeft,
      partB: rowTotal - posFromLeft,
      unknown: 'partB',
      unit: 'chiếc đèn',
      iconA: '🏮',
      iconB: '✨',
      hint: `Từ bên trái đến hết chiếc đèn vàng đã có ${posFromLeft} chiếc. Lấy tổng ${rowTotal} trừ đi ${posFromLeft}.`,
      explanation: [`Số chiếc đèn lồng ở bên phải đèn vàng là: ${rowTotal} − ${posFromLeft} = ${rowTotal - posFromLeft} chiếc đèn.`],
    }),

    // Q2 (warmup): Even numbers skip-counting by 2
    makeSequenceQuestion({
      id: `g1s1-d${day}-q2`,
      stage: 'warmup',
      skillDomain: 'interval',
      prompt: `Dãy số chẵn nhảy cách 2 đơn vị: ${[2, 4, 6, 8, 10]
        .map((n, i) => (i === evenMissingIdx ? '?' : n))
        .join(', ')}. Số cần điền vào dấu ? là số nào?`,
      terms: [2, 4, 6, 8, 10],
      missingIndex: evenMissingIdx,
      stepLabel: '+2',
      ruleHint: 'Mỗi số liền sau tăng thêm 2 đơn vị',
      hint: `Cộng thêm 2 vào số đứng ngay trước dấu ?.`,
      explanation: [`Quy luật tăng thêm 2 đơn vị: số cần điền là ${[2, 4, 6, 8, 10][evenMissingIdx]}.`],
    }),

    // Q3 (visualModel): Ordinal position from right (Reverse counting)
    makeQueueIntervalQuestion({
      id: `g1s1-d${day}-q3`,
      stage: 'visualModel',
      skillDomain: 'interval',
      prompt: `Có ${rowTotal} chú thỏ xếp thành một hàng ngang. Chú thỏ đeo nơ đứng thứ ${posFromLeft} tính từ TRÁI sang. Hỏi nếu đếm từ PHẢI sang thì chú thỏ đeo nơ đứng thứ mấy?`,
      title: `Hàng ${rowTotal} chú thỏ — Đếm từ Trái & Phải`,
      objectsCount: rowTotal,
      unknownTarget: 'objects',
      objectIcon: '🐰',
      unitLabel: 'vị trí',
      resultValue: posFromRight,
      resultUnit: '',
      hint: `Bên phải chú thỏ đeo nơ có ${rowTotal - posFromLeft} chú thỏ. Đếm thêm chính chú thỏ đeo nơ nữa nhé!`,
      explanation: [
        `Bên phải chú thỏ đeo nơ có: ${rowTotal} − ${posFromLeft} = ${rowTotal - posFromLeft} chú thỏ.`,
        `Tính từ phải sang, chú thỏ đeo nơ đứng thứ: ${rowTotal - posFromLeft} + 1 = ${posFromRight}.`,
      ],
      guidedLatexSteps: [
        `\\text{Số thỏ bên phải} = ${rowTotal} \\;?\\; ${posFromLeft}`,
        `\\text{Vị trí từ phải sang} = ?`,
      ],
      fullLatexSteps: [
        `${rowTotal} - ${posFromLeft} = ${rowTotal - posFromLeft}`,
        `${rowTotal - posFromLeft} + 1 = ${posFromRight}`,
      ],
    }),

    // Q4 (visualModel): Queue total = front + 1 (me) + back
    makeQueueIntervalQuestion({
      id: `g1s1-d${day}-q4`,
      stage: 'visualModel',
      skillDomain: 'interval',
      prompt: `Các bạn lớp 1A xếp hàng mua vé xem xiếc. Phía trước bé Minh có ${frontCount} bạn, phía sau bé Minh có ${backCount} bạn. Hỏi hàng đó có TẤT CẢ bao nhiêu bạn?`,
      title: 'Sơ đồ Xếp hàng — Đừng quên đếm chính mình!',
      objectsCount: queueTotal,
      unknownTarget: 'objects',
      objectIcon: '🧒',
      unitLabel: 'bạn',
      resultValue: queueTotal,
      resultUnit: 'bạn',
      hint: `Tổng số bạn = Số bạn phía trước + 1 (bé Minh) + Số bạn phía sau.`,
      explanation: [
        `Đừng quên tính cả bé Minh nhé!`,
        `Tổng số bạn trong hàng là: ${frontCount} + 1 + ${backCount} = ${queueTotal} bạn.`,
      ],
      guidedLatexSteps: [
        `\\text{Tổng số bạn} = ${frontCount} \\;?\\; 1 \\;?\\; ${backCount}`,
        `\\text{Kết quả} = ?`,
      ],
      fullLatexSteps: [`${frontCount} + 1 + ${backCount} = ${queueTotal}\\text{ bạn}`],
    }),

    // Q5 (visualModel): Odd numbers skip-counting by 2
    makeSequenceQuestion({
      id: `g1s1-d${day}-q5`,
      stage: 'visualModel',
      skillDomain: 'interval',
      prompt: `Dãy số lẻ tăng dần cách 2 đơn vị: ${[1, 3, 5, 7, 9]
        .map((n, i) => (i === oddMissingIdx ? '?' : n))
        .join(', ')}. Số nào điền vào dấu ?`,
      terms: [1, 3, 5, 7, 9],
      missingIndex: oddMissingIdx,
      stepLabel: '+2',
      ruleHint: 'Mỗi số liền sau tăng thêm 2 đơn vị',
      hint: `Nhảy cóc thêm 2 bước từ số đứng ngay trước dấu ?.`,
      explanation: [`Theo quy luật cộng thêm 2, số cần tìm là ${[1, 3, 5, 7, 9][oddMissingIdx]}.`],
    }),

    // Q6 (practice): Gaps between objects in a row (Intro to Interval!)
    makeQueueIntervalQuestion({
      id: `g1s1-d${day}-q6`,
      stage: 'practice',
      skillDomain: 'interval',
      prompt: `Dọc lối đi có trồng ${treesCount} cái cây thẳng hàng. Giữa mỗi hai cái cây liền nhau đặt 1 chậu hoa. Hỏi có tất cả bao nhiêu chậu hoa?`,
      title: `Hàng ${treesCount} cái cây và các khoảng giữa`,
      objectsCount: treesCount,
      unknownTarget: 'intervals',
      objectIcon: '🌳',
      unitLabel: 'khoảng',
      resultValue: gapsCount,
      resultUnit: 'chậu hoa',
      hint: `Đếm số khoảng trống nằm giữa ${treesCount} cái cây. Số khoảng luôn ít hơn số cây 1 đơn vị!`,
      explanation: [`Giữa ${treesCount} cái cây thẳng hàng có ${treesCount} − 1 = ${gapsCount} khoảng, nên có ${gapsCount} chậu hoa.`],
      guidedLatexSteps: [
        `\\text{Số chậu hoa (số khoảng)} = ${treesCount} \\;?\\; 1`,
        `\\text{Kết quả} = ?`,
      ],
      fullLatexSteps: [`${treesCount} - 1 = ${gapsCount}\\text{ chậu hoa}`],
    }),

    // Q7 (practice): Decreasing sequence by 2
    makeSequenceQuestion({
      id: `g1s1-d${day}-q7`,
      stage: 'practice',
      skillDomain: 'interval',
      prompt: `Thỏ con nhảy lùi mỗi bước 2 ô: 10, 8, 6, ?, 2. Hỏi ô dấu ? ghi số mấy?`,
      terms: [10, 8, 6, 4, 2],
      missingIndex: 3,
      stepLabel: '-2',
      ruleHint: 'Mỗi bước giảm đi 2 đơn vị',
      hint: `Từ số 6 bớt đi 2 đơn vị.`,
      explanation: [`6 − 2 = 4. Số cần điền là 4.`],
    }),

    // Q8 (practice): Number Bond review integrated in Week 4
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q8`,
      stage: 'practice',
      skillDomain: 'interval',
      prompt: `Ôn tập Bạn thân của 10: Trong hàng có 10 bạn, gồm ${posFromLeft + 2} bạn mặc áo xanh và số còn lại mặc áo vàng. Hỏi có mấy bạn mặc áo vàng?`,
      partALabel: 'Áo xanh',
      partBLabel: 'Áo vàng',
      wholeLabel: 'Cả hàng 10 bạn',
      partA: posFromLeft + 2,
      partB: 10 - (posFromLeft + 2),
      unknown: 'partB',
      unit: 'bạn',
      iconA: '👕',
      iconB: '💛',
      hint: `Tìm Bạn thân của ${posFromLeft + 2} để gộp thành 10.`,
      explanation: [`Số bạn mặc áo vàng là: 10 − ${posFromLeft + 2} = ${10 - (posFromLeft + 2)} bạn.`],
    }),

    // Q9 (practice): Comparison review integrated in Week 4
    makeComparisonQuestion({
      id: `g1s1-d${day}-q9`,
      stage: 'practice',
      skillDomain: 'interval',
      prompt: `Hàng 1 có ${rowTotal} quả bóng, hàng 2 có ${frontCount + 1} quả bóng. Hỏi hàng 1 nhiều hơn hàng 2 bao nhiêu quả bóng?`,
      longerLabel: 'Hàng 1',
      shorterLabel: 'Hàng 2',
      longerVal: rowTotal,
      shorterVal: frontCount + 1,
      unknown: 'diff',
      unit: 'quả bóng',
      iconLonger: '⚽',
      iconShorter: '🏀',
      hint: `So sánh số bóng ở hai hàng bằng phép trừ.`,
      explanation: [`Hàng 1 nhiều hơn hàng 2: ${rowTotal} − ${frontCount + 1} = ${rowTotal - (frontCount + 1)} quả bóng.`],
    }),

    // Q10 (challenge): Queue Overlap! (Counted from both ends -> subtract 1!)
    makeQueueIntervalQuestion({
      id: `g1s1-d${day}-q10`,
      stage: 'challenge',
      skillDomain: 'interval',
      prompt: `Thử thách Xếp Hàng Olympic: Bé Bông xếp hàng dọc. Đếm từ ĐẦU hàng xuống, Bông đứng thứ ${frontCount + 1}. Đếm từ CUỐI hàng lên, Bông đứng thứ ${backCount + 1}. Hỏi hàng đó có TẤT CẢ bao nhiêu bạn?`,
      title: 'Bài toán Xếp hàng 2 chiều (Tránh đếm trùng!)',
      objectsCount: queueTotal,
      unknownTarget: 'objects',
      objectIcon: '🌟',
      unitLabel: 'bạn',
      resultValue: queueTotal,
      resultUnit: 'bạn',
      hint: `Nếu cộng ${frontCount + 1} và ${backCount + 1}, bé Bông đã bị đếm tới 2 lần! Hãy trừ bớt 1 lần bị trùng nhé.`,
      explanation: [
        `Cộng hai thứ tự: ${frontCount + 1} + ${backCount + 1} = ${frontCount + backCount + 2} (đếm trùng bé Bông 1 lần).`,
        `Trừ đi 1 lần trùng: ${frontCount + backCount + 2} − 1 = ${queueTotal} bạn.`,
      ],
      guidedLatexSteps: [
        `\\text{Tổng số bạn} = ${frontCount + 1} \\;?\\; ${backCount + 1} \\;?\\; 1`,
        `\\text{Kết quả} = ?`,
      ],
      fullLatexSteps: [`${frontCount + 1} + ${backCount + 1} - 1 = ${queueTotal}\\text{ bạn}`],
    }),

    // Q11 (challenge): Number of people BETWEEN two ordinal positions
    makeNumberBondQuestion({
      id: `g1s1-d${day}-q11`,
      stage: 'challenge',
      skillDomain: 'interval',
      prompt: `Thử thách Tư duy Vị trí: Trong hàng có ${rowTotal + 1} bạn. Bạn An đứng thứ 2 và bạn Bình đứng thứ ${rowTotal}. Hỏi ở GIỮA bạn An và bạn Bình có bao nhiêu bạn?`,
      partALabel: 'Vị trí 1, An và Bình',
      partBLabel: 'Ở giữa An và Bình',
      wholeLabel: `Từ đầu đến Bình (${rowTotal})`,
      partA: 3,
      partB: rowTotal - 3,
      unknown: 'partB',
      unit: 'bạn',
      iconA: '📍',
      iconB: '👥',
      hint: `Liệt kê các vị trí nằm giữa thứ 2 và thứ ${rowTotal}: đó là các số lớn hơn 2 và bé hơn ${rowTotal}.`,
      explanation: [
        `Các vị trí nằm giữa thứ 2 và thứ ${rowTotal} không tính An và Bình.`,
        `Số bạn ở giữa là: ${rowTotal} − 2 − 1 = ${rowTotal - 3} bạn.`,
      ],
    }),
  ];
}

// ============================================================================
// TỔNG HỢP 20 NGÀY HỌC CỦA CHẶNG 1 (16 NGÀY BÀI HỌC + 3 NGÀY KT ÔN TẬP + 1 NGÀY KT TOÀN CHẶNG)
// ============================================================================

export const GRADE1_STAGE1_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s1-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Số 0–10 & So Sánh',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '🪐',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s1-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Số 0–10 & So Sánh',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Nghị luận Tư duy (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá khả năng đếm 0–10, nhận diện Khung 10 (Ten-Frame) và so sánh nhiều hơn – ít hơn',
      'Rèn kỹ năng trình bày suy luận ngắn gọn qua bài toán Nghị luận Tư duy Lớp 1',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s1-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Liên Kết Số 2–7',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '🌟',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s1-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Liên Kết Số 2–7',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Nghị luận Tư duy (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra tổng hợp Liên kết số (Number Bonds) phạm vi 2–7 và tìm phần còn thiếu',
      'Ôn lại so sánh số và bài toán lời văn tách – gộp từ Ngày 1 đến Ngày 9',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s1-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · Bạn Thân Của 10',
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
    id: 'g1-s1-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · Bạn Thân Của 10',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Nghị luận Tư duy (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'remainder',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra phản xạ Liên kết số 8, 9, 10 và 5 cặp Bạn thân của 10',
      'Vận dụng cân bằng hai vế và bài toán 2 bước tổng hợp từ Ngày 1 đến Ngày 14',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 1
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s1-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Thứ Tự & Quy Luật',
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
    id: 'g1-s1-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Thứ Tự & Quy Luật',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 1 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Olympic + 2 Nghị luận (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 1',
    skillDomain: 'interval',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột năng lực Chặng 1: Số 0–10, Liên kết số 2–10, Thứ tự & Quy luật',
      'Cấp huy hiệu hoàn thành Chặng 1 và mở lối chinh phục Chặng 2',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
