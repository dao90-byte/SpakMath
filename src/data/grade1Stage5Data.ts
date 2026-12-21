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
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 5
// CHỦ ĐỀ: SỐ PHẠM VI 20, KHUNG MƯỜI (TEN-FRAME) & CHỤC – ĐƠN VỊ
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 5 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA PHÙ HỢP LỨA TUỔI 6–7 TUỔI
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 5 trên InMonthSkillDomain:
//   - 'measurement' -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Đếm & Tạo Nhóm 10 Đến 20 (2 Khung 10)
//   - 'bar_model'   -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Giá Trị Vị Trí: Hàng Chục & Hàng Đơn Vị
//   - 'remainder'   -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): So Sánh & Sắp Xếp Số Phạm Vi 20
//   - 'interval'    -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Chuỗi Số Đến 20 & Tổng Ôn Chặng 5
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
    cpaSpec: { version: '1.0', domain: 'bar_model', concrete, pictorial, abstract },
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
    cpaSpec: { version: '1.0', domain: 'measurement_lab', concrete, pictorial, abstract },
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
    cpaSpec: { version: '1.0', domain: 'sequence_pattern', concrete, pictorial, abstract },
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
    cpaSpec: { version: '1.0', domain: 'place_value_chart', concrete, pictorial, abstract },
  };
}

/**
 * Helper 1: Hai Khung Mười (Ten-Frame) & Tách Gộp 10 + k = N (Part-Whole Bar Model).
 * Đảm bảo partA >= 1 và partB >= 1.
 */
function makeTenFrameBondQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labelA: string;
  labelB: string;
  wholeLabel: string;
  partA: number;
  partB: number;
  unknown?: 'whole' | 'partB' | 'partA';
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
    labelA,
    labelB,
    wholeLabel,
    partA,
    partB,
    unknown = 'whole',
    unit,
    iconA,
    iconB,
    colorA = '#0284C7',
    colorB = '#F59E0B',
    hint,
    explanation,
  } = params;

  const whole = partA + partB;
  const ans = unknown === 'whole' ? whole : unknown === 'partB' ? partB : partA;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1,
    Math.max(1, ans - 1),
    ans + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const barA = makeBarSpec({
    id: 'partA',
    label: labelA,
    units: partA,
    unitValue: 1,
    displayValue: unknown === 'partA' ? '?' : `${partA}${unitSuffix}`,
    isUnknown: unknown === 'partA',
    color: colorA,
  });

  const barB = makeBarSpec({
    id: 'partB',
    label: labelB,
    units: partB,
    unitValue: 1,
    displayValue: unknown === 'partB' ? '?' : `${partB}${unitSuffix}`,
    isUnknown: unknown === 'partB',
    color: colorB,
  });

  const guidedLatexSteps =
    unknown === 'whole'
      ? [`\\text{${wholeLabel}} = ${partA} \\;?\\; ${partB}`, `\\text{Kết quả} = ?`]
      : unknown === 'partB'
      ? [`\\text{${labelB}} = ${whole} \\;?\\; ${partA}`, `\\text{Kết quả} = ?`]
      : [`\\text{${labelA}} = ${whole} \\;?\\; ${partB}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'whole'
      ? [`${partA} + ${partB} = ${whole}\\text{${unitSuffix}}`]
      : unknown === 'partB'
      ? [`${whole} - ${partA} = ${partB}\\text{${unitSuffix}}`]
      : [`${whole} - ${partB} = ${partA}\\text{${unitSuffix}}`];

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
      `Khung Mười & Sơ đồ: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: `Quan sát nhóm ${labelA} và nhóm ${labelB} để tìm ${unknown === 'whole' ? wholeLabel : unknown === 'partB' ? labelB : labelA}.`,
        interactiveRule: 'Gộp 1 nhóm 10 và các đơn vị lẻ để tạo số từ 11 đến 20',
        groups: [
          makeGroup('gA', labelA, iconA, partA, 1, colorA, {
            isUnknown: unknown === 'partA',
            hideCountBeforeSolve: unknown === 'partA',
          }),
          makeGroup('gB', labelB, iconB, partB, 1, colorB, {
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
 * Helper 2: Giá trị vị trí Hàng Chục & Hàng Đơn Vị (Place Value Chart: decompose / build / add_sub).
 */
function makePlaceValueQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  mode: 'decompose' | 'add_sub' | 'compare';
  primaryNumber: number;
  secondaryNumber?: number;
  operation?: 'add' | 'subtract';
  highlightPlace?: 'tens' | 'ones';
  expectedResult: number;
  unit?: string;
  iconTens?: string;
  iconOnes?: string;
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
    mode,
    primaryNumber,
    secondaryNumber,
    operation,
    highlightPlace,
    expectedResult,
    unit = '',
    iconTens = '📦',
    iconOnes = '🔹',
    hint,
    explanation,
    guidedLatexSteps,
    fullLatexSteps,
  } = params;

  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${expectedResult}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [
    expectedResult + 1,
    Math.max(0, expectedResult - 1),
    expectedResult + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== expectedResult).map((n) => `${n}${unitSuffix}`)
  );

  const tens = Math.floor(primaryNumber / 10);
  const ones = primaryNumber % 10;
  const groups: CPAConcreteGroup[] = [];
  if (tens > 0) {
    groups.push(
      makeGroup('gTens', 'Hàng chục (bó 10)', iconTens, tens, 10, '#0284C7', {
        displayMode: 'groups',
      })
    );
  }
  if (ones > 0) {
    groups.push(
      makeGroup('gOnes', 'Hàng đơn vị (lẻ)', iconOnes, ones, 1, '#F59E0B', {
        displayMode: 'units',
      })
    );
  }
  if (mode === 'add_sub' && secondaryNumber !== undefined && secondaryNumber > 0) {
    groups.push(
      makeGroup('gSec', operation === 'subtract' ? 'Phần tách ra' : 'Phần thêm vào', '⭐', secondaryNumber, 1, '#10B981', {
        displayMode: 'units',
      })
    );
  }
  if (mode === 'compare' && secondaryNumber !== undefined && secondaryNumber > 0) {
    groups.push(
      makeGroup('gSec', `Số ${secondaryNumber}`, '🟢', secondaryNumber, 1, '#10B981', {
        displayMode: 'units',
      })
    );
  }
  if (groups.length === 0) {
    groups.push(makeGroup('gBase', 'Đơn vị', iconOnes, Math.max(1, primaryNumber), 1, '#0284C7'));
  }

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
      `Bảng Chục – Đơn Vị: Số ${primaryNumber}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Phân tích số thành bó 1 chục (10) và các đơn vị lẻ.',
        interactiveRule: '1 chục = 10 đơn vị; 2 chục = 20 đơn vị',
        groups,
      },
      {
        kind: 'place_value_chart',
        mode,
        primaryNumber,
        secondaryNumber,
        operation,
        highlightPlace,
        expectedResult,
        hideResultBeforeSolve: true,
        chartHint: 'Quan sát cột Hàng Chục và cột Hàng Đơn Vị',
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps,
        fullLatexSteps,
        finalAnswerLatex: `${expectedResult}\\text{${unitSuffix}}`,
        finalNumericValue: expectedResult,
      }
    ),
  };
}

/**
 * Helper 3: So Sánh & Tìm Lớn Nhất / Bé Nhất / Hơn Kém trên Biểu Đồ Thanh (Measurement Lab length_chart).
 */
function makeChartCompareQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  title: string;
  items: { label: string; value: number; color: string; icon: string; masked?: boolean }[];
  operation: 'chart_target_value' | 'chart_extremes_diff';
  expectedValue: number;
  unit: string;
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
    items,
    operation,
    expectedValue,
    unit,
    hint,
    explanation,
    guidedLatexSteps,
    fullLatexSteps,
  } = params;

  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${expectedValue}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [
    expectedValue + 1,
    Math.max(1, expectedValue - 1),
    expectedValue + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== expectedValue).map((n) => `${n}${unitSuffix}`)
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
    visualModel: buildMeasurementVisual(
      title,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'So sánh chiều dài các thanh số trên biểu đồ.',
        interactiveRule: 'Thanh dài hơn biểu diễn số lớn hơn',
        groups: items.map((it, idx) =>
          makeGroup(`gC${idx}`, it.label, it.icon, Math.max(1, it.value), 1, it.color, {
            isUnknown: it.masked,
            hideCountBeforeSolve: it.masked,
          })
        ),
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation,
        operands: items.map((i) => i.value),
        expectedNumericResult: expectedValue,
        resultUnit: unit || 'đơn vị',
        chartItems: items.map((i) => ({
          label: i.label,
          value: i.value,
          unit: unit || 'đơn vị',
          color: i.color,
          masked: i.masked,
        })),
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps,
        fullLatexSteps,
        finalAnswerLatex: `${expectedValue}\\text{${unitSuffix}}`,
        finalNumericValue: expectedValue,
      }
    ),
  };
}

/**
 * Helper 4: So Sánh Hơn Kém Phạm Vi 20 (Comparison Bar Model).
 */
function makeComparisonBar20Question(params: {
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
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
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
      `So sánh ${longerLabel} và ${shorterLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'So sánh hai thanh số lượng để tìm phần hơn kém hoặc số chưa biết.',
        interactiveRule: 'Phần hơn kém = Số lớn − Số bé',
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
 * Helper 5: Chuỗi Số & Trục Số Đến 20 (Sequence Pattern: arithmetic >= 4 terms).
 */
function makeSequence20Question(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  terms: number[];
  missingIndex: number;
  ruleHint: string;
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
    terms,
    missingIndex,
    ruleHint,
    unit = '',
    icon = '🐰',
    hint,
    explanation,
  } = params;

  const ans = terms[missingIndex];
  const diff = terms[1] - terms[0];
  const stepText = diff > 0 ? `+${diff}` : `${diff}`;
  const stepLabels = terms.slice(0, -1).map(() => stepText);
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1,
    Math.max(1, ans - 1),
    ans + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const neighborIdx = missingIndex > 0 ? missingIndex - 1 : 1;
  const neighborVal = terms[neighborIdx];
  const absStep = Math.abs(diff);

  const fullOp =
    missingIndex > 0
      ? diff > 0
        ? `${neighborVal} + ${absStep} = ${ans}\\text{${unitSuffix}}`
        : `${neighborVal} - ${absStep} = ${ans}\\text{${unitSuffix}}`
      : diff > 0
      ? `${neighborVal} - ${absStep} = ${ans}\\text{${unitSuffix}}`
      : `${neighborVal} + ${absStep} = ${ans}\\text{${unitSuffix}}`;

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
      `Dãy số trên trục số: ${ruleHint}`,
      {
        itemName: unit || 'bước',
        unitLabel: unit || 'bước',
        actionPrompt: `Tìm quy luật của dãy số rồi điền số còn thiếu.`,
        interactiveRule: ruleHint,
        groups: [
          makeGroup('gStart', 'Số đầu dãy', icon, Math.max(1, terms[0]), 1, '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${terms[0]}`,
          }),
          makeGroup('gTarget', 'Số cần tìm', '🎯', Math.max(1, ans), 1, '#F59E0B', {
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
          `\\text{Từ } ${neighborVal} \\text{ theo quy luật bước } ${absStep} \\text{ ta tìm } ?`,
          `\\text{Số cần tìm} = ?`,
        ],
        fullLatexSteps: [fullOp],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1–4): ĐẾM & TẠO NHÓM 10 ĐẾN 20 TRÊN 2 KHUNG MƯỜI ('measurement')
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Khám Phá Các Số 11–15 Trên Hai Khung Mười',
    topicTag: 'Số 11–15 & Khung 10',
    goals: [
      'Nhận biết các số 11, 12, 13, 14, 15 là 1 Khung Mười đầy (10) và thêm 1 đến 5 chấm lẻ',
      'Đếm nhanh từ 10 trở đi (10 và 1 là 11, 10 và 5 là 15)',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Khám Phá Các Số 16–20 Trên Hai Khung Mười',
    topicTag: 'Số 16–20 & Hai Khung 10',
    goals: [
      'Nhận biết các số 16, 17, 18, 19, 20 là 10 và thêm 6 đến 10 chấm ở Khung Mười thứ hai',
      'Hiểu 20 chính là 2 Khung Mười đầy (10 và 10)',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Tạo Nhóm 10 Để Đếm Nhanh Trong Phạm Vi 20',
    topicTag: 'Khoanh nhóm 10 & Đếm tiếp',
    goals: [
      'Biết gom đủ 1 nhóm 10 đồ vật rồi đếm tiếp các đồ vật còn lại',
      'Rèn phản xạ gộp 10 và thêm k để tìm tổng số lượng trong phạm vi 20',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: Hoàn Thiện Khung Mười & Tìm Phần Thêm Để Đủ 20',
    topicTag: 'Hoàn thiện 2 Khung 10',
    goals: [
      'Tìm được số chấm cần vẽ thêm ở Khung Mười thứ hai để đạt số mục tiêu',
      'Tìm được số cần thêm từ 11–19 để lấp đầy trọn vẹn 2 Khung Mười (20)',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const d = `g1-s5-d${day}`;
  if (day === 1) {
    return [
      makeTenFrameBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Khung Mười thứ nhất có đủ 10 quả táo, Khung Mười thứ hai có thêm 1 quả táo. Hỏi có tất cả bao nhiêu quả táo?',
        labelA: 'Khung 10 đầu', labelB: 'Thêm lẻ', wholeLabel: 'Tổng số táo',
        partA: 10, partB: 1, unit: 'quả táo', iconA: '🍎', iconB: '🍏',
        hint: '10 và thêm 1 là số mấy?', explanation: ['10 + 1 = 11 quả táo.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Khung Mười thứ nhất có đủ 10 ngôi sao, Khung Mười thứ hai có thêm 2 ngôi sao. Hỏi có tất cả bao nhiêu ngôi sao?',
        labelA: 'Khung 10 đầu', labelB: 'Thêm lẻ', wholeLabel: 'Tổng ngôi sao',
        partA: 10, partB: 2, unit: 'ngôi sao', iconA: '⭐', iconB: '🌟',
        hint: '10 đếm thêm 2: 11, 12.', explanation: ['10 + 2 = 12 ngôi sao.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Trên bàn có 1 khay đầy 10 chiếc bánh và 3 chiếc bánh đặt bên ngoài. Hỏi có tất cả bao nhiêu chiếc bánh?',
        labelA: 'Khay 10 chiếc', labelB: 'Bánh lẻ', wholeLabel: 'Tổng số bánh',
        partA: 10, partB: 3, unit: 'chiếc bánh', iconA: '🍪', iconB: '🧁',
        hint: '10 và thêm 3 được bao nhiêu?', explanation: ['10 + 3 = 13 chiếc bánh.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé Mai có 1 bó 10 bông hoa và cầm thêm 4 bông hoa lẻ. Hỏi bé Mai có tất cả bao nhiêu bông hoa?',
        labelA: 'Bó 10 bông', labelB: 'Hoa lẻ', wholeLabel: 'Tổng số hoa',
        partA: 10, partB: 4, unit: 'bông hoa', iconA: '🌹', iconB: '🌼',
        hint: '10 và 4 tạo thành số nào?', explanation: ['10 + 4 = 14 bông hoa.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Hộp bút có 10 chiếc bút chì xanh và 5 chiếc bút chì đỏ. Hỏi có tất cả bao nhiêu chiếc bút chì?',
        labelA: 'Bút xanh (10)', labelB: 'Bút đỏ (5)', wholeLabel: 'Tổng số bút',
        partA: 10, partB: 5, unit: 'chiếc bút', iconA: '✏️', iconB: '🖍️',
        hint: 'Khung 10 đầy và nửa Khung 10 (5) là mấy?', explanation: ['10 + 5 = 15 chiếc bút.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Số gồm 10 và 2 là số nào?',
        labelA: 'Nhóm 10', labelB: 'Thêm 2', wholeLabel: 'Số cần tìm',
        partA: 10, partB: 2, unit: '', iconA: '🔵', iconB: '🟠',
        hint: '10 thêm 2 bằng 12.', explanation: ['10 + 2 = 12.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Số gồm 10 và 4 là số nào?',
        labelA: 'Nhóm 10', labelB: 'Thêm 4', wholeLabel: 'Số cần tìm',
        partA: 10, partB: 4, unit: '', iconA: '🔵', iconB: '🟠',
        hint: '10 thêm 4 bằng 14.', explanation: ['10 + 4 = 14.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Trên Khung Mười có 10 chấm tròn xanh và 5 chấm tròn vàng. Hỏi có tất cả bao nhiêu chấm tròn?',
        labelA: 'Chấm xanh', labelB: 'Chấm vàng', wholeLabel: 'Tổng chấm tròn',
        partA: 10, partB: 5, unit: 'chấm tròn', iconA: '🔵', iconB: '🟡',
        hint: '10 và 5 là 15.', explanation: ['10 + 5 = 15 chấm tròn.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bé Bi xếp 10 viên bi vào hộp và để 3 viên bi bên cạnh. Hỏi bé Bi có tất cả bao nhiêu viên bi?',
        labelA: 'Trong hộp', labelB: 'Bên cạnh', wholeLabel: 'Tổng số bi',
        partA: 10, partB: 3, unit: 'viên bi', iconA: '🔮', iconB: '🔵',
        hint: '10 thêm 3 bằng mấy?', explanation: ['10 + 3 = 13 viên bi.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Bé Na đã vẽ 10 ngôi sao vào Khung Mười đầu tiên. Bé cần vẽ thêm mấy ngôi sao vào Khung thứ hai để có đủ 14 ngôi sao?',
        labelA: 'Khung 10 đầu', labelB: 'Vẽ thêm', wholeLabel: 'Mục tiêu 14',
        partA: 10, partB: 4, unknown: 'partB', unit: 'ngôi sao', iconA: '⭐', iconB: '✨',
        hint: '14 gồm 10 và mấy?', explanation: ['14 − 10 = 4 ngôi sao.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Để xếp đủ 15 quả cam vào 2 Khung Mười, Khung thứ nhất đã đủ 10 quả. Hỏi Khung thứ hai có bao nhiêu quả cam?',
        labelA: 'Khung 10 đầu', labelB: 'Khung thứ hai', wholeLabel: 'Tổng 15 quả',
        partA: 10, partB: 5, unknown: 'partB', unit: 'quả cam', iconA: '🍊', iconB: '🍊',
        hint: '15 gồm 10 và mấy?', explanation: ['15 − 10 = 5 quả cam.'],
      }),
    ];
  }

  if (day === 2) {
    return [
      makeTenFrameBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Khung Mười thứ nhất có 10 quả dâu, Khung Mười thứ hai có 6 quả dâu. Hỏi có tất cả bao nhiêu quả dâu?',
        labelA: 'Khung 10 đầu', labelB: 'Khung thứ hai', wholeLabel: 'Tổng quả dâu',
        partA: 10, partB: 6, unit: 'quả dâu', iconA: '🍓', iconB: '🍓',
        hint: '10 và thêm 6 là số mấy?', explanation: ['10 + 6 = 16 quả dâu.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Khung Mười thứ nhất có 10 viên kẹo, Khung Mười thứ hai có 7 viên kẹo. Hỏi có tất cả bao nhiêu viên kẹo?',
        labelA: 'Khung 10 đầu', labelB: 'Khung thứ hai', wholeLabel: 'Tổng số kẹo',
        partA: 10, partB: 7, unit: 'viên kẹo', iconA: '🍬', iconB: '🍭',
        hint: '10 và thêm 7 được mấy?', explanation: ['10 + 7 = 17 viên kẹo.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé An có 10 quyển truyện trên kệ trên và 8 quyển truyện ở kệ dưới. Hỏi bé An có tất cả bao nhiêu quyển truyện?',
        labelA: 'Kệ trên (10)', labelB: 'Kệ dưới (8)', wholeLabel: 'Tổng số truyện',
        partA: 10, partB: 8, unit: 'quyển truyện', iconA: '📘', iconB: '📗',
        hint: '10 và 8 là số mấy?', explanation: ['10 + 8 = 18 quyển truyện.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Trong vườn có 10 bông hoa hồng và 9 bông hoa cúc. Hỏi trong vườn có tất cả bao nhiêu bông hoa?',
        labelA: 'Hoa hồng (10)', labelB: 'Hoa cúc (9)', wholeLabel: 'Tổng số hoa',
        partA: 10, partB: 9, unit: 'bông hoa', iconA: '🌹', iconB: '🌼',
        hint: '10 và thêm 9 được mấy?', explanation: ['10 + 9 = 19 bông hoa.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Cả hai Khung Mười đều được xếp đầy 10 quả bóng bay mỗi khung. Hỏi có tất cả bao nhiêu quả bóng bay?',
        labelA: 'Khung 1 (10)', labelB: 'Khung 2 (10)', wholeLabel: 'Tổng số bóng',
        partA: 10, partB: 10, unit: 'quả bóng', iconA: '🎈', iconB: '🎈',
        hint: '10 thêm 10 bằng bao nhiêu?', explanation: ['10 + 10 = 20 quả bóng.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Số gồm 10 và 6 là số nào?',
        labelA: 'Nhóm 10', labelB: 'Thêm 6', wholeLabel: 'Số cần tìm',
        partA: 10, partB: 6, unit: '', iconA: '🔵', iconB: '🟠',
        hint: '10 + 6 = 16.', explanation: ['10 + 6 = 16.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Số gồm 10 và 8 là số nào?',
        labelA: 'Nhóm 10', labelB: 'Thêm 8', wholeLabel: 'Số cần tìm',
        partA: 10, partB: 8, unit: '', iconA: '🔵', iconB: '🟠',
        hint: '10 + 8 = 18.', explanation: ['10 + 8 = 18.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Số gồm 10 và 9 là số nào?',
        labelA: 'Nhóm 10', labelB: 'Thêm 9', wholeLabel: 'Số cần tìm',
        partA: 10, partB: 9, unit: '', iconA: '🔵', iconB: '🟠',
        hint: '10 + 9 = 19.', explanation: ['10 + 9 = 19.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Khay trên có 10 quả trứng, khay dưới có 7 quả trứng. Hỏi cả hai khay có bao nhiêu quả trứng?',
        labelA: 'Khay trên', labelB: 'Khay dưới', wholeLabel: 'Tổng số trứng',
        partA: 10, partB: 7, unit: 'quả trứng', iconA: '🥚', iconB: '🥚',
        hint: '10 thêm 7 bằng 17.', explanation: ['10 + 7 = 17 quả trứng.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Bé Lan xếp 18 chiếc nhãn vở vào 2 Khung Mười. Khung thứ nhất đã đầy 10 chiếc. Hỏi Khung thứ hai có bao nhiêu chiếc nhãn vở?',
        labelA: 'Khung 10 đầu', labelB: 'Khung thứ hai', wholeLabel: 'Tổng 18 chiếc',
        partA: 10, partB: 8, unknown: 'partB', unit: 'chiếc nhãn', iconA: '🏷️', iconB: '🏷️',
        hint: '18 gồm 10 và mấy?', explanation: ['18 − 10 = 8 chiếc nhãn.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Hai Khung Mười có tổng cộng 20 chấm tròn. Biết Khung đầu có 10 chấm tròn. Hỏi Khung thứ hai có bao nhiêu chấm tròn?',
        labelA: 'Khung đầu', labelB: 'Khung thứ hai', wholeLabel: 'Tổng 20 chấm',
        partA: 10, partB: 10, unknown: 'partB', unit: 'chấm tròn', iconA: '🔵', iconB: '🟠',
        hint: '20 gồm 10 và mấy?', explanation: ['20 − 10 = 10 chấm tròn.'],
      }),
    ];
  }

  if (day === 3) {
    return [
      makeTenFrameBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé khoanh tròn 1 nhóm gồm 10 chú ong, bên ngoài còn 2 chú ong. Hỏi có tất cả bao nhiêu chú ong?',
        labelA: 'Nhóm 10 ong', labelB: 'Bên ngoài', wholeLabel: 'Tổng số ong',
        partA: 10, partB: 2, unit: 'chú ong', iconA: '🐝', iconB: '🐝',
        hint: 'Đếm tiếp từ 10: 11, 12.', explanation: ['10 + 2 = 12 chú ong.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé gom 10 quả lê vào giỏ, trên bàn còn 4 quả lê lẻ. Hỏi có tất cả bao nhiêu quả lê?',
        labelA: 'Trong giỏ (10)', labelB: 'Trên bàn (4)', wholeLabel: 'Tổng quả lê',
        partA: 10, partB: 4, unit: 'quả lê', iconA: '🍐', iconB: '🍐',
        hint: '10 và 4 là 14.', explanation: ['10 + 4 = 14 quả lê.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Có 1 hộp 10 chiếc bút màu và 6 chiếc bút màu nằm ngoài hộp. Hỏi có tất cả bao nhiêu chiếc bút màu?',
        labelA: 'Trong hộp (10)', labelB: 'Ngoài hộp (6)', wholeLabel: 'Tổng bút màu',
        partA: 10, partB: 6, unit: 'chiếc bút', iconA: '🖍️', iconB: '🖍️',
        hint: '10 thêm 6 bằng 16.', explanation: ['10 + 6 = 16 chiếc bút.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé gom 10 khối lập phương thành 1 tháp cao và còn dư 5 khối lẻ. Hỏi bé có tất cả bao nhiêu khối lập phương?',
        labelA: 'Tháp 10 khối', labelB: 'Khối lẻ', wholeLabel: 'Tổng số khối',
        partA: 10, partB: 5, unit: 'khối', iconA: '🧱', iconB: '🟧',
        hint: '10 và 5 là 15.', explanation: ['10 + 5 = 15 khối.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Trên ao có 1 đàn 10 chú vịt và 7 chú vịt đang bơi tới. Hỏi trên ao có tất cả bao nhiêu chú vịt?',
        labelA: 'Đàn 10 vịt', labelB: 'Bơi tới (7)', wholeLabel: 'Tổng số vịt',
        partA: 10, partB: 7, unit: 'chú vịt', iconA: '🦆', iconB: '🐥',
        hint: '10 thêm 7 bằng 17.', explanation: ['10 + 7 = 17 chú vịt.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bé xếp 10 chiếc cốc vào khay và đặt 9 chiếc cốc lên bàn. Hỏi có tất cả bao nhiêu chiếc cốc?',
        labelA: 'Trong khay', labelB: 'Trên bàn', wholeLabel: 'Tổng số cốc',
        partA: 10, partB: 9, unit: 'chiếc cốc', iconA: '🥤', iconB: '☕',
        hint: '10 và 9 là 19.', explanation: ['10 + 9 = 19 chiếc cốc.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Có 13 quả bóng bàn. Nếu bé xếp 10 quả vào hộp thì còn lại bao nhiêu quả bóng ở ngoài hộp?',
        labelA: 'Trong hộp', labelB: 'Ngoài hộp', wholeLabel: 'Tổng 13 quả',
        partA: 10, partB: 3, unknown: 'partB', unit: 'quả bóng', iconA: '🏓', iconB: '⚪',
        hint: '13 tách thành 10 và mấy?', explanation: ['13 − 10 = 3 quả bóng.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Có 16 chiếc lá. Bé ép 10 chiếc lá vào sổ, số lá còn lại để trang trí. Hỏi có bao nhiêu chiếc lá để trang trí?',
        labelA: 'Ép vào sổ', labelB: 'Trang trí', wholeLabel: 'Tổng 16 lá',
        partA: 10, partB: 6, unknown: 'partB', unit: 'chiếc lá', iconA: '🍃', iconB: '🍁',
        hint: '16 tách thành 10 và mấy?', explanation: ['16 − 10 = 6 chiếc lá.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bé có 19 hạt đậu. Bé cho 10 hạt vào lọ xanh, số hạt còn lại cho vào lọ đỏ. Hỏi lọ đỏ có bao nhiêu hạt đậu?',
        labelA: 'Lọ xanh', labelB: 'Lọ đỏ', wholeLabel: 'Tổng 19 hạt',
        partA: 10, partB: 9, unknown: 'partB', unit: 'hạt đậu', iconA: '🟢', iconB: '🔴',
        hint: '19 gồm 10 và mấy?', explanation: ['19 − 10 = 9 hạt đậu.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Mẹ mua 10 quả xoài và một số quả đào, tất cả có 17 quả. Hỏi mẹ mua bao nhiêu quả đào?',
        labelA: 'Quả xoài', labelB: 'Quả đào', wholeLabel: 'Tổng 17 quả',
        partA: 10, partB: 7, unknown: 'partB', unit: 'quả đào', iconA: '🥭', iconB: '🍑',
        hint: '17 gồm 10 và mấy?', explanation: ['17 − 10 = 7 quả đào.'],
      }),
      makeChartCompareQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Bé đếm được 1 nhóm 10 chiếc bánh và 8 chiếc bánh lẻ. Hỏi bé đếm được tất cả bao nhiêu chiếc bánh?',
        title: 'Gom nhóm 10 và đếm tiếp',
        items: [
          { label: 'Nhóm 10', value: 10, color: '#0284C7', icon: '🍪' },
          { label: 'Bánh lẻ', value: 8, color: '#F59E0B', icon: '🧁' },
          { label: 'Tất cả', value: 18, color: '#10B981', icon: '🎂', masked: true },
        ],
        operation: 'chart_target_value',
        expectedValue: 18,
        unit: 'chiếc bánh',
        hint: '10 và thêm 8 là bao nhiêu?',
        explanation: ['10 + 8 = 18 chiếc bánh.'],
        guidedLatexSteps: ['\\text{Tất cả} = 10 \\;?\\; 8', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['10 + 8 = 18\\text{ chiếc bánh}'],
      }),
    ];
  }

  // day === 4
  return [
    makeTenFrameBondQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Bé có 15 viên bi trên 2 Khung Mười. Hỏi bé cần thêm mấy viên bi nữa để đầy đủ 20 viên bi?',
      labelA: 'Đang có', labelB: 'Cần thêm', wholeLabel: 'Đủ 20 viên',
      partA: 15, partB: 5, unknown: 'partB', unit: 'viên bi', iconA: '🔵', iconB: '❓',
      hint: 'Khung thứ hai có 5 viên, cần thêm mấy viên để đủ 10?', explanation: ['20 − 15 = 5 viên bi.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Bé đã dán 18 hình dán lên bảng 20 ô. Hỏi còn mấy ô trống chưa dán?',
      labelA: 'Đã dán', labelB: 'Ô trống', wholeLabel: 'Bảng 20 ô',
      partA: 18, partB: 2, unknown: 'partB', unit: 'ô trống', iconA: '⭐', iconB: '⬜',
      hint: 'Từ 18 đếm thêm mấy bước tới 20?', explanation: ['20 − 18 = 2 ô trống.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Hộp đựng tối đa 20 chiếc bánh. Hiện trong hộp có 16 chiếc bánh. Hỏi cần xếp thêm bao nhiêu chiếc bánh để đầy hộp?',
      labelA: 'Đang có', labelB: 'Xếp thêm', wholeLabel: 'Đầy 20 chiếc',
      partA: 16, partB: 4, unknown: 'partB', unit: 'chiếc bánh', iconA: '🍪', iconB: '❓',
      hint: '6 thêm 4 bằng 10, nên 16 thêm 4 bằng 20.', explanation: ['20 − 16 = 4 chiếc bánh.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Trên 2 Khung Mười có 17 chấm tròn. Hỏi còn thiếu mấy chấm tròn nữa thì đủ 20 chấm tròn?',
      labelA: 'Đang có', labelB: 'Còn thiếu', wholeLabel: 'Đủ 20 chấm',
      partA: 17, partB: 3, unknown: 'partB', unit: 'chấm tròn', iconA: '🔵', iconB: '⚪',
      hint: '7 và 3 là cặp bạn thân của 10, nên 17 thêm 3 là 20.', explanation: ['20 − 17 = 3 chấm tròn.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Bé có 14 quả táo. Hỏi bé cần hái thêm bao nhiêu quả táo để có đủ 20 quả táo?',
      labelA: 'Đang có', labelB: 'Hái thêm', wholeLabel: 'Đủ 20 quả',
      partA: 14, partB: 6, unknown: 'partB', unit: 'quả táo', iconA: '🍎', iconB: '🍏',
      hint: '4 thêm 6 bằng 10, vậy 14 thêm 6 bằng 20.', explanation: ['20 − 14 = 6 quả táo.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Điền số thích hợp: 19 + ? = 20',
      labelA: 'Đã có 19', labelB: 'Thêm vào', wholeLabel: 'Tổng 20',
      partA: 19, partB: 1, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
      hint: 'Số liền sau 19 là 20.', explanation: ['19 + 1 = 20, vậy số cần điền là 1.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Điền số thích hợp: 12 + ? = 20',
      labelA: 'Đã có 12', labelB: 'Thêm vào', wholeLabel: 'Tổng 20',
      partA: 12, partB: 8, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
      hint: '2 và 8 là bạn thân của 10, nên 12 + 8 = 20.', explanation: ['20 − 12 = 8.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Điền số thích hợp: 13 + ? = 20',
      labelA: 'Đã có 13', labelB: 'Thêm vào', wholeLabel: 'Tổng 20',
      partA: 13, partB: 7, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
      hint: '3 và 7 là bạn thân của 10, nên 13 + 7 = 20.', explanation: ['20 − 13 = 7.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Điền số thích hợp: 11 + ? = 20',
      labelA: 'Đã có 11', labelB: 'Thêm vào', wholeLabel: 'Tổng 20',
      partA: 11, partB: 9, unknown: 'partB', unit: '', iconA: '🔵', iconB: '❓',
      hint: '1 và 9 là bạn thân của 10, nên 11 + 9 = 20.', explanation: ['20 − 11 = 9.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Khung Mười thứ nhất đã đầy 10 bông hoa, Khung thứ hai đang có 5 bông hoa. Hỏi bé cần thêm mấy bông hoa để đủ 19 bông hoa?',
      labelA: 'Đang có 15', labelB: 'Thêm vào', wholeLabel: 'Mục tiêu 19',
      partA: 15, partB: 4, unknown: 'partB', unit: 'bông hoa', iconA: '🌼', iconB: '🌹',
      hint: 'Đang có 10 + 5 = 15 bông. Từ 15 đếm thêm tới 19.', explanation: ['19 − 15 = 4 bông hoa.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Bé có 10 viên bi xanh và 3 viên bi đỏ. Hỏi bé cần mua thêm mấy viên bi nữa để có tròn 20 viên bi?',
      labelA: 'Đang có 13', labelB: 'Mua thêm', wholeLabel: 'Tròn 20 viên',
      partA: 13, partB: 7, unknown: 'partB', unit: 'viên bi', iconA: '🔮', iconB: '❓',
      hint: 'Đang có 10 + 3 = 13 viên. Lấy 20 − 13.', explanation: ['10 + 3 = 13; 20 − 13 = 7 viên bi.'],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): GIÁ TRỊ VỊ TRÍ: HÀNG CHỤC & HÀNG ĐƠN VỊ ('bar_model')
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: 1 Chục = 10 Đơn Vị — Cấu Tạo Các Số 11–15',
    topicTag: '1 chục & 1–5 đơn vị',
    goals: [
      'Hiểu 1 chục bằng 10 đơn vị qua bó 10 que tính và thanh mười',
      'Xác định đúng chữ số hàng chục và chữ số hàng đơn vị của các số 11–15',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Hàng Chục & Hàng Đơn Vị Các Số 16–20',
    topicTag: 'Số 16–20 & 2 chục',
    goals: [
      'Phân tích chính xác các số 16, 17, 18, 19 gồm 1 chục và 6–9 đơn vị',
      'Nhận biết số 20 gồm 2 chục và 0 đơn vị',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Tách Gộp Số Phạm Vi 20 Theo Chục & Đơn Vị (10 + k)',
    topicTag: 'Tách gộp 10 + k',
    goals: [
      'Viết và tính thành thạo phép cộng 10 + k và k + 10 cho các số 11–20',
      'Liên hệ trực tiếp giữa cấu tạo Chục – Đơn vị và phép cộng với 10',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Tìm Phần Còn Thiếu Trong Cấu Tạo Chục – Đơn Vị',
    topicTag: 'Trừ về 10 & Tìm đơn vị',
    goals: [
      'Tính nhẩm nhanh 1k − k = 10 và 1k − 10 = k dựa trên Hàng Chục & Hàng Đơn Vị',
      'Giải bài toán đố và tìm số ẩn trong dạng 10 + ? = N',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const d = `g1-s5-d${day}`;
  if (day === 6) {
    return [
      makePlaceValueQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: '1 chục que tính có bao nhiêu que tính?',
        mode: 'decompose', primaryNumber: 10, highlightPlace: 'tens', expectedResult: 10,
        unit: 'que tính',
        hint: '1 bó 1 chục luôn có đúng 10 que tính.',
        explanation: ['1 chục = 10 đơn vị, vậy 1 chục que tính có 10 que tính.'],
        guidedLatexSteps: ['\\text{1 chục} = ?'],
        fullLatexSteps: ['1\\text{ chục} = 10\\text{ que tính}'],
        distractors: [1, 11, 20],
      }),
      makePlaceValueQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Số 11 gồm 1 chục và mấy đơn vị?',
        mode: 'decompose', primaryNumber: 11, highlightPlace: 'ones', expectedResult: 1,
        unit: 'đơn vị',
        hint: 'Nhìn chữ số đứng sau (hàng đơn vị) của số 11.',
        explanation: ['Số 11 gồm 1 chục và 1 đơn vị.'],
        guidedLatexSteps: ['11 = \\text{1 chục và } ? \\text{ đơn vị}'],
        fullLatexSteps: ['11 = 10 + 1 \\Rightarrow 1\\text{ đơn vị}'],
        distractors: [2, 10, 11],
      }),
      makePlaceValueQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Số 12 gồm 1 chục và mấy đơn vị?',
        mode: 'decompose', primaryNumber: 12, highlightPlace: 'ones', expectedResult: 2,
        unit: 'đơn vị',
        hint: '12 gồm 1 bó 10 và mấy que lẻ?',
        explanation: ['Số 12 gồm 1 chục và 2 đơn vị.'],
        guidedLatexSteps: ['12 = \\text{1 chục và } ? \\text{ đơn vị}'],
        fullLatexSteps: ['12 = 10 + 2 \\Rightarrow 2\\text{ đơn vị}'],
        distractors: [1, 3, 10],
      }),
      makePlaceValueQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Số 13 gồm mấy chục và 3 đơn vị?',
        mode: 'decompose', primaryNumber: 13, highlightPlace: 'tens', expectedResult: 1,
        unit: 'chục',
        hint: 'Chữ số hàng chục của số 13 là số nào?',
        explanation: ['Số 13 gồm 1 chục và 3 đơn vị.'],
        guidedLatexSteps: ['13 = ? \\text{ chục và 3 đơn vị}'],
        fullLatexSteps: ['13 = 1\\text{ chục} + 3\\text{ đơn vị}'],
        distractors: [2, 3, 10],
      }),
      makePlaceValueQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Số gồm 1 chục và 4 đơn vị là số nào?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 4, operation: 'add', expectedResult: 14,
        hint: '1 chục là 10, thêm 4 đơn vị là mấy?',
        explanation: ['1 chục và 4 đơn vị viết là 14 (10 + 4 = 14).'],
        guidedLatexSteps: ['\\text{Số cần tìm} = 10 \\;?\\; 4', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['10 + 4 = 14'],
        distractors: [13, 15, 41],
      }),
      makePlaceValueQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Số gồm 1 chục và 5 đơn vị là số nào?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 5, operation: 'add', expectedResult: 15,
        hint: '1 chục là 10, gộp với 5 đơn vị.',
        explanation: ['1 chục và 5 đơn vị là 15.'],
        guidedLatexSteps: ['\\text{Số cần tìm} = 10 \\;?\\; 5', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['10 + 5 = 15'],
        distractors: [14, 16, 51],
      }),
      makePlaceValueQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trong số 14, chữ số ở hàng đơn vị là số mấy?',
        mode: 'decompose', primaryNumber: 14, highlightPlace: 'ones', expectedResult: 4,
        hint: 'Chữ số bên phải là hàng đơn vị.',
        explanation: ['Trong số 14, chữ số hàng chục là 1, chữ số hàng đơn vị là 4.'],
        guidedLatexSteps: ['\\text{Hàng đơn vị của } 14 = ?'],
        fullLatexSteps: ['14 \\Rightarrow \\text{hàng đơn vị là } 4'],
        distractors: [1, 5, 10],
      }),
      makePlaceValueQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trong số 15, chữ số ở hàng đơn vị là số mấy?',
        mode: 'decompose', primaryNumber: 15, highlightPlace: 'ones', expectedResult: 5,
        hint: 'Số 15 có 1 chục và 5 đơn vị.',
        explanation: ['Chữ số ở hàng đơn vị của số 15 là 5.'],
        guidedLatexSteps: ['\\text{Hàng đơn vị của } 15 = ?'],
        fullLatexSteps: ['15 \\Rightarrow \\text{hàng đơn vị là } 5'],
        distractors: [1, 4, 6],
      }),
      makePlaceValueQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé có 1 bó 10 chiếc đũa và 3 chiếc đũa lẻ. Hỏi bé có tất cả bao nhiêu chiếc đũa?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 3, operation: 'add', expectedResult: 13,
        unit: 'chiếc đũa',
        hint: '1 chục và 3 đơn vị là mấy?',
        explanation: ['10 + 3 = 13 chiếc đũa.'],
        guidedLatexSteps: ['\\text{Số đũa} = 10 \\;?\\; 3', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['10 + 3 = 13\\text{ chiếc đũa}'],
        distractors: [12, 14, 15],
      }),
      makePlaceValueQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Một số có chữ số hàng chục là 1 và chữ số hàng đơn vị là 2. Hỏi đó là số nào?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 2, operation: 'add', expectedResult: 12,
        hint: 'Ghép 1 ở hàng chục và 2 ở hàng đơn vị.',
        explanation: ['1 chục và 2 đơn vị tạo thành số 12.'],
        guidedLatexSteps: ['\\text{Số bí ẩn} = \\text{1 chục và 2 đơn vị} = ?'],
        fullLatexSteps: ['10 + 2 = 12'],
        distractors: [21, 11, 13],
      }),
      makePlaceValueQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé Mai có 1 chục quả cam và thêm 5 quả cam nữa. Hỏi bé Mai có tất cả bao nhiêu quả cam?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 5, operation: 'add', expectedResult: 15,
        unit: 'quả cam',
        hint: 'Đổi 1 chục = 10 quả rồi cộng thêm 5 quả.',
        explanation: ['1 chục = 10; 10 + 5 = 15 quả cam.'],
        guidedLatexSteps: ['\\text{Tổng số cam} = 10 \\;?\\; 5', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['10 + 5 = 15\\text{ quả cam}'],
        distractors: [14, 16, 6],
      }),
    ];
  }

  if (day === 7) {
    return [
      makePlaceValueQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Số 16 gồm 1 chục và mấy đơn vị?',
        mode: 'decompose', primaryNumber: 16, highlightPlace: 'ones', expectedResult: 6,
        unit: 'đơn vị',
        hint: 'Chữ số hàng đơn vị của 16 là mấy?',
        explanation: ['Số 16 gồm 1 chục và 6 đơn vị.'],
        guidedLatexSteps: ['16 = \\text{1 chục và } ? \\text{ đơn vị}'],
        fullLatexSteps: ['16 = 10 + 6 \\Rightarrow 6\\text{ đơn vị}'],
        distractors: [1, 5, 7],
      }),
      makePlaceValueQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Số 17 gồm 1 chục và mấy đơn vị?',
        mode: 'decompose', primaryNumber: 17, highlightPlace: 'ones', expectedResult: 7,
        unit: 'đơn vị',
        hint: 'Chữ số đứng sau của số 17 là mấy?',
        explanation: ['Số 17 gồm 1 chục và 7 đơn vị.'],
        guidedLatexSteps: ['17 = \\text{1 chục và } ? \\text{ đơn vị}'],
        fullLatexSteps: ['17 = 10 + 7 \\Rightarrow 7\\text{ đơn vị}'],
        distractors: [1, 6, 8],
      }),
      makePlaceValueQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Số gồm 1 chục và 8 đơn vị là số nào?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 8, operation: 'add', expectedResult: 18,
        hint: '10 gộp với 8 bằng mấy?',
        explanation: ['1 chục và 8 đơn vị là số 18.'],
        guidedLatexSteps: ['\\text{Số cần tìm} = 10 \\;?\\; 8', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['10 + 8 = 18'],
        distractors: [17, 19, 81],
      }),
      makePlaceValueQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Số gồm 1 chục và 9 đơn vị là số nào?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 9, operation: 'add', expectedResult: 19,
        hint: '10 gộp với 9 bằng mấy?',
        explanation: ['1 chục và 9 đơn vị là số 19.'],
        guidedLatexSteps: ['\\text{Số cần tìm} = 10 \\;?\\; 9', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['10 + 9 = 19'],
        distractors: [18, 20, 17],
      }),
      makePlaceValueQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Số 20 gồm mấy chục và 0 đơn vị?',
        mode: 'decompose', primaryNumber: 20, highlightPlace: 'tens', expectedResult: 2,
        unit: 'chục',
        hint: '20 bằng 2 bó 10 que tính.',
        explanation: ['Số 20 gồm 2 chục và 0 đơn vị.'],
        guidedLatexSteps: ['20 = ? \\text{ chục và 0 đơn vị}'],
        fullLatexSteps: ['20 = 2\\text{ chục} + 0\\text{ đơn vị}'],
        distractors: [1, 3, 20],
      }),
      makePlaceValueQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: '2 chục que tính có tất cả bao nhiêu que tính?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 10, operation: 'add', expectedResult: 20,
        unit: 'que tính',
        hint: '2 bó 10 là 10 thêm 10.',
        explanation: ['2 chục = 10 + 10 = 20 que tính.'],
        guidedLatexSteps: ['\\text{2 chục} = 10 \\;?\\; 10', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['10 + 10 = 20\\text{ que tính}'],
        distractors: [10, 12, 19],
      }),
      makePlaceValueQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trong số 18, chữ số ở hàng đơn vị là số mấy?',
        mode: 'decompose', primaryNumber: 18, highlightPlace: 'ones', expectedResult: 8,
        hint: '18 gồm 1 chục và 8 đơn vị.',
        explanation: ['Chữ số hàng đơn vị của số 18 là 8.'],
        guidedLatexSteps: ['\\text{Hàng đơn vị của } 18 = ?'],
        fullLatexSteps: ['18 \\Rightarrow \\text{hàng đơn vị là } 8'],
        distractors: [1, 7, 9],
      }),
      makePlaceValueQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trong số 19, chữ số ở hàng chục là số mấy?',
        mode: 'decompose', primaryNumber: 19, highlightPlace: 'tens', expectedResult: 1,
        hint: 'Chữ số đứng trước (bên trái) là hàng chục.',
        explanation: ['Chữ số hàng chục của số 19 là 1.'],
        guidedLatexSteps: ['\\text{Hàng chục của } 19 = ?'],
        fullLatexSteps: ['19 \\Rightarrow \\text{hàng chục là } 1'],
        distractors: [9, 2, 10],
      }),
      makePlaceValueQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trong số 20, chữ số ở hàng đơn vị là số mấy?',
        mode: 'decompose', primaryNumber: 20, highlightPlace: 'ones', expectedResult: 0,
        hint: '20 có 2 chục tròn, không có đơn vị lẻ.',
        explanation: ['Chữ số hàng đơn vị của số 20 là 0.'],
        guidedLatexSteps: ['\\text{Hàng đơn vị của } 20 = ?'],
        fullLatexSteps: ['20 \\Rightarrow \\text{hàng đơn vị là } 0'],
        distractors: [2, 1, 10],
      }),
      makePlaceValueQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Mẹ mua 1 chục quả trứng gà và 6 quả trứng vịt. Hỏi mẹ mua tất cả bao nhiêu quả trứng?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 6, operation: 'add', expectedResult: 16,
        unit: 'quả trứng',
        hint: '1 chục quả = 10 quả. Gộp 10 và 6.',
        explanation: ['10 + 6 = 16 quả trứng.'],
        guidedLatexSteps: ['\\text{Tổng số trứng} = 10 \\;?\\; 6', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['10 + 6 = 16\\text{ quả trứng}'],
        distractors: [15, 17, 7],
      }),
      makePlaceValueQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Một số có chữ số hàng chục là 1, chữ số hàng đơn vị lớn hơn 7 nhưng bé hơn 9. Hỏi đó là số nào?',
        mode: 'add_sub', primaryNumber: 10, secondaryNumber: 8, operation: 'add', expectedResult: 18,
        hint: 'Số đứng giữa 7 và 9 là 8. Ghép 1 chục và 8 đơn vị.',
        explanation: ['Chữ số hàng đơn vị là 8, hàng chục là 1 nên số đó là 18.'],
        guidedLatexSteps: ['\\text{Hàng đơn vị ở giữa 7 và 9} \\Rightarrow \\text{Số bí ẩn} = ?'],
        fullLatexSteps: ['10 + 8 = 18'],
        distractors: [17, 19, 16],
      }),
    ];
  }

  if (day === 8) {
    return [
      makeTenFrameBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm nhanh theo cấu tạo số: 10 + 3 = ?',
        labelA: '1 chục (10)', labelB: '3 đơn vị', wholeLabel: 'Tổng',
        partA: 10, partB: 3, unit: '', iconA: '📦', iconB: '🔹',
        hint: '1 chục và 3 đơn vị là số mấy?', explanation: ['10 + 3 = 13.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm nhanh: 10 + 6 = ?',
        labelA: '1 chục (10)', labelB: '6 đơn vị', wholeLabel: 'Tổng',
        partA: 10, partB: 6, unit: '', iconA: '📦', iconB: '🔹',
        hint: '1 chục và 6 đơn vị là 16.', explanation: ['10 + 6 = 16.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Tính phép cộng đảo vị trí: 4 + 10 = ?',
        labelA: '4 đơn vị', labelB: '1 chục (10)', wholeLabel: 'Tổng',
        partA: 4, partB: 10, unit: '', iconA: '🔹', iconB: '📦',
        hint: '4 + 10 cũng giống 10 + 4.', explanation: ['4 + 10 = 14.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Tính phép cộng đảo vị trí: 7 + 10 = ?',
        labelA: '7 đơn vị', labelB: '1 chục (10)', wholeLabel: 'Tổng',
        partA: 7, partB: 10, unit: '', iconA: '🔹', iconB: '📦',
        hint: '7 + 10 = 10 + 7 = 17.', explanation: ['7 + 10 = 17.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé An có 10 cái nhãn vở, chị cho bé thêm 8 cái nhãn vở nữa. Hỏi bé An có tất cả bao nhiêu cái nhãn vở?',
        labelA: 'Ban đầu', labelB: 'Chị cho thêm', wholeLabel: 'Tổng nhãn vở',
        partA: 10, partB: 8, unit: 'cái nhãn', iconA: '🏷️', iconB: '🏷️',
        hint: '10 cộng thêm 8 bằng mấy?', explanation: ['10 + 8 = 18 cái nhãn.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 10 + 5 = ?',
        labelA: '10', labelB: '5', wholeLabel: 'Tổng',
        partA: 10, partB: 5, unit: '', iconA: '📦', iconB: '⭐',
        hint: '1 chục và 5 đơn vị.', explanation: ['10 + 5 = 15.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 9 + 10 = ?',
        labelA: '9', labelB: '10', wholeLabel: 'Tổng',
        partA: 9, partB: 10, unit: '', iconA: '⭐', iconB: '📦',
        hint: '9 + 10 = 10 + 9.', explanation: ['9 + 10 = 19.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 10 + 10 = ?',
        labelA: '1 chục', labelB: '1 chục', wholeLabel: 'Tổng',
        partA: 10, partB: 10, unit: '', iconA: '📦', iconB: '📦',
        hint: '1 chục thêm 1 chục là 2 chục.', explanation: ['10 + 10 = 20.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trong vườn có 2 cây cam và 10 cây táo. Hỏi trong vườn có tất cả bao nhiêu cây ăn quả?',
        labelA: 'Cây cam', labelB: 'Cây táo', wholeLabel: 'Tổng số cây',
        partA: 2, partB: 10, unit: 'cây', iconA: '🍊', iconB: '🍎',
        hint: '2 + 10 = 12.', explanation: ['2 + 10 = 12 cây.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Giỏ thứ nhất có 6 quả lê, giỏ thứ hai có 1 chục quả lê. Hỏi cả hai giỏ có tất cả bao nhiêu quả lê?',
        labelA: 'Giỏ thứ nhất', labelB: 'Giỏ thứ hai (10)', wholeLabel: 'Tổng quả lê',
        partA: 6, partB: 10, unit: 'quả lê', iconA: '🍐', iconB: '🍐',
        hint: 'Đổi 1 chục = 10 quả rồi lấy 6 + 10.', explanation: ['6 + 10 = 16 quả lê.'],
      }),
      makeTenFrameBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé Bi xếp 1 chục chiếc ô tô đồ chơi màu đỏ và 9 chiếc màu xanh. Hỏi bé Bi có tất cả bao nhiêu chiếc ô tô?',
        labelA: 'Ô tô đỏ (10)', labelB: 'Ô tô xanh (9)', wholeLabel: 'Tổng ô tô',
        partA: 10, partB: 9, unit: 'chiếc ô tô', iconA: '🚗', iconB: '🚙',
        hint: '10 + 9 bằng mấy?', explanation: ['10 + 9 = 19 chiếc ô tô.'],
      }),
    ];
  }

  // day === 9
  return [
    makeTenFrameBondQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Tính nhẩm theo cấu tạo số: 14 − 4 = ?',
      labelA: '1 chục', labelB: '4 đơn vị bớt đi', wholeLabel: 'Ban đầu 14',
      partA: 10, partB: 4, unknown: 'partA', unit: '', iconA: '📦', iconB: '🔹',
      hint: '14 gồm 10 và 4. Bớt đi 4 còn lại mấy?', explanation: ['14 − 4 = 10.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Tính nhẩm theo cấu tạo số: 17 − 10 = ?',
      labelA: '1 chục bớt đi', labelB: 'Đơn vị còn lại', wholeLabel: 'Ban đầu 17',
      partA: 10, partB: 7, unknown: 'partB', unit: '', iconA: '📦', iconB: '🔹',
      hint: '17 gồm 10 và 7. Bớt đi 10 còn lại mấy?', explanation: ['17 − 10 = 7.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 10 + ? = 15',
      labelA: '1 chục (10)', labelB: 'Số cần tìm', wholeLabel: 'Tổng 15',
      partA: 10, partB: 5, unknown: 'partB', unit: '', iconA: '📦', iconB: '❓',
      hint: '15 gồm 10 và mấy?', explanation: ['15 − 10 = 5, vậy 10 + 5 = 15.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 10 + ? = 19',
      labelA: '1 chục (10)', labelB: 'Số cần tìm', wholeLabel: 'Tổng 19',
      partA: 10, partB: 9, unknown: 'partB', unit: '', iconA: '📦', iconB: '❓',
      hint: '19 gồm 10 và mấy?', explanation: ['19 − 10 = 9, vậy 10 + 9 = 19.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bé Hoa có 16 chiếc kẹo. Bé cho em 6 chiếc kẹo. Hỏi bé Hoa còn lại bao nhiêu chiếc kẹo?',
      labelA: 'Còn lại', labelB: 'Cho em', wholeLabel: 'Ban đầu 16',
      partA: 10, partB: 6, unknown: 'partA', unit: 'chiếc kẹo', iconA: '🍬', iconB: '🍭',
      hint: '16 gồm 10 và 6. Bớt 6 còn tròn 1 chục.', explanation: ['16 − 6 = 10 chiếc kẹo.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tính nhẩm: 18 − 10 = ?',
      labelA: 'Bớt 10', labelB: 'Còn lại', wholeLabel: 'Ban đầu 18',
      partA: 10, partB: 8, unknown: 'partB', unit: '', iconA: '📦', iconB: '🔹',
      hint: '18 bớt đi 1 chục còn mấy đơn vị?', explanation: ['18 − 10 = 8.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tính nhẩm: 13 − 3 = ?',
      labelA: 'Còn lại', labelB: 'Bớt 3', wholeLabel: 'Ban đầu 13',
      partA: 10, partB: 3, unknown: 'partA', unit: '', iconA: '📦', iconB: '🔹',
      hint: '13 gồm 10 và 3.', explanation: ['13 − 3 = 10.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tính nhẩm: 12 − 10 = ?',
      labelA: 'Bớt 10', labelB: 'Còn lại', wholeLabel: 'Ban đầu 12',
      partA: 10, partB: 2, unknown: 'partB', unit: '', iconA: '📦', iconB: '🔹',
      hint: '12 bớt 10 còn 2.', explanation: ['12 − 10 = 2.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: ? + 7 = 17',
      labelA: 'Số cần tìm', labelB: 'Phần 7', wholeLabel: 'Tổng 17',
      partA: 10, partB: 7, unknown: 'partA', unit: '', iconA: '❓', iconB: '🔹',
      hint: '17 gồm mấy chục và 7 đơn vị?', explanation: ['17 − 7 = 10.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Trên cây có 15 quả táo. Gió thổi rụng mất 1 chục quả táo. Hỏi trên cây còn lại bao nhiêu quả táo?',
      labelA: 'Bị rụng (10)', labelB: 'Còn lại', wholeLabel: 'Ban đầu 15',
      partA: 10, partB: 5, unknown: 'partB', unit: 'quả táo', iconA: '🍎', iconB: '🍏',
      hint: '1 chục = 10 quả. Tính 15 − 10.', explanation: ['15 − 10 = 5 quả táo.'],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Hộp có 20 chiếc bút chì. Cô giáo phát cho lớp 1 chục chiếc bút. Hỏi trong hộp còn lại bao nhiêu chiếc bút chì?',
      labelA: 'Đã phát (10)', labelB: 'Còn lại', wholeLabel: 'Ban đầu 20',
      partA: 10, partB: 10, unknown: 'partB', unit: 'chiếc bút', iconA: '✏️', iconB: '🖍️',
      hint: '2 chục bớt 1 chục còn mấy chục?', explanation: ['20 − 10 = 10 chiếc bút.'],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): SO SÁNH & SẮP XẾP SỐ PHẠM VI 20 ('remainder')
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: So Sánh Hai Số Phạm Vi 20 Theo Chục & Đơn Vị',
    topicTag: 'So sánh 2 số đến 20',
    goals: [
      'So sánh hai số trong phạm vi 20 bằng cách so sánh hàng chục trước, rồi so sánh hàng đơn vị',
      'Nhận biết mọi số có 1 chục (10–19) đều lớn hơn số có 0 chục (1–9), và 20 lớn nhất',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Bài Toán Nhiều Hơn – Ít Hơn Trong Phạm Vi 20',
    topicTag: 'Hơn kém phạm vi 20',
    goals: [
      'Dùng Sơ đồ thanh So sánh để tìm phần nhiều hơn hoặc ít hơn trong phạm vi 20',
      'Tìm số lớn hoặc số bé khi biết số còn lại và phần hơn kém (chỉ cộng/trừ không nhớ)',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Tìm Số Lớn Nhất & Số Bé Nhất Trong Nhóm Số Đến 20',
    topicTag: 'Lớn nhất & Bé nhất',
    goals: [
      'Đọc biểu đồ thanh để tìm ngay số lớn nhất và số bé nhất trong nhóm 3–4 số đến 20',
      'Tính khoảng chênh lệch giữa số lớn nhất và số bé nhất',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Sắp Xếp Thứ Tự Số Đến 20 & Tìm Số Đứng Giữa',
    topicTag: 'Sắp xếp & Số ở giữa',
    goals: [
      'Sắp xếp nhóm 3–4 số trong phạm vi 20 theo thứ tự từ bé đến lớn hoặc từ lớn đến bé',
      'Tìm đúng số đứng thứ hai, số ở giữa hoặc số liền kề trong bảng so sánh',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const d = `g1-s5-d${day}`;
  if (day === 11) {
    return [
      makePlaceValueQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Trong hai số 12 và 15, số nào LỚN HƠN?',
        mode: 'compare', primaryNumber: 12, secondaryNumber: 15, expectedResult: 15,
        hint: 'Cả hai đều có 1 chục, so sánh hàng đơn vị: 5 lớn hơn 2.',
        explanation: ['15 > 12 vì cùng có 1 chục nhưng 5 > 2.'],
        guidedLatexSteps: ['\\text{So sánh } 12 \\text{ và } 15 \\Rightarrow \\text{Số lớn hơn} = ?'],
        fullLatexSteps: ['15 > 12 \\Rightarrow 15'],
        distractors: [12, 13, 14],
      }),
      makePlaceValueQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Trong hai số 14 và 11, số nào BÉ HƠN?',
        mode: 'compare', primaryNumber: 14, secondaryNumber: 11, expectedResult: 11,
        hint: 'Cùng có 1 chục, 1 đơn vị bé hơn 4 đơn vị.',
        explanation: ['11 < 14 nên số bé hơn là 11.'],
        guidedLatexSteps: ['\\text{So sánh } 14 \\text{ và } 11 \\Rightarrow \\text{Số bé hơn} = ?'],
        fullLatexSteps: ['11 < 14 \\Rightarrow 11'],
        distractors: [14, 12, 13],
      }),
      makePlaceValueQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Trong hai số 9 và 13, số nào LỚN HƠN?',
        mode: 'compare', primaryNumber: 9, secondaryNumber: 13, expectedResult: 13,
        hint: 'Số 13 có 1 chục, còn số 9 chưa đủ 1 chục.',
        explanation: ['13 > 9 nên số lớn hơn là 13.'],
        guidedLatexSteps: ['\\text{So sánh } 9 \\text{ và } 13 \\Rightarrow \\text{Số lớn hơn} = ?'],
        fullLatexSteps: ['13 > 9 \\Rightarrow 13'],
        distractors: [9, 10, 11],
      }),
      makePlaceValueQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Trong hai số 18 và 20, số nào LỚN HƠN?',
        mode: 'compare', primaryNumber: 18, secondaryNumber: 20, expectedResult: 20,
        hint: '20 có 2 chục, 18 chỉ có 1 chục.',
        explanation: ['20 > 18 vì 2 chục lớn hơn 1 chục.'],
        guidedLatexSteps: ['\\text{So sánh } 18 \\text{ và } 20 \\Rightarrow \\text{Số lớn hơn} = ?'],
        fullLatexSteps: ['20 > 18 \\Rightarrow 20'],
        distractors: [18, 19, 17],
      }),
      makePlaceValueQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bé An có 16 viên bi, bé Bình có 19 viên bi. Hỏi bạn có NHIỀU bi hơn có bao nhiêu viên bi?',
        mode: 'compare', primaryNumber: 16, secondaryNumber: 19, expectedResult: 19,
        unit: 'viên bi',
        hint: 'So sánh 16 và 19.',
        explanation: ['19 > 16 nên bé Bình có nhiều bi hơn với 19 viên bi.'],
        guidedLatexSteps: ['\\text{Số lớn hơn giữa 16 và 19} = ?'],
        fullLatexSteps: ['19 > 16 \\Rightarrow 19\\text{ viên bi}'],
        distractors: [16, 17, 18],
      }),
      makePlaceValueQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Trong hai số 17 và 13, số nào BÉ HƠN?',
        mode: 'compare', primaryNumber: 17, secondaryNumber: 13, expectedResult: 13,
        hint: '3 đơn vị bé hơn 7 đơn vị.',
        explanation: ['13 < 17 nên số bé hơn là 13.'],
        guidedLatexSteps: ['\\text{Số bé hơn giữa 17 và 13} = ?'],
        fullLatexSteps: ['13 < 17 \\Rightarrow 13'],
        distractors: [17, 14, 15],
      }),
      makePlaceValueQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Trong hai số 15 và 8, số nào BÉ HƠN?',
        mode: 'compare', primaryNumber: 15, secondaryNumber: 8, expectedResult: 8,
        hint: 'Số có 1 chữ số luôn bé hơn số có 2 chữ số.',
        explanation: ['8 < 15 nên số bé hơn là 8.'],
        guidedLatexSteps: ['\\text{Số bé hơn giữa 15 và 8} = ?'],
        fullLatexSteps: ['8 < 15 \\Rightarrow 8'],
        distractors: [15, 10, 12],
      }),
      makePlaceValueQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Trong hai số 19 và 16, số nào LỚN HƠN?',
        mode: 'compare', primaryNumber: 19, secondaryNumber: 16, expectedResult: 19,
        hint: 'Cùng 1 chục, so sánh 9 và 6.',
        explanation: ['19 > 16 nên số lớn hơn là 19.'],
        guidedLatexSteps: ['\\text{Số lớn hơn giữa 19 và 16} = ?'],
        fullLatexSteps: ['19 > 16 \\Rightarrow 19'],
        distractors: [16, 17, 18],
      }),
      makePlaceValueQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Rổ táo có 14 quả, rổ cam có 11 quả. Hỏi rổ có ÍT quả hơn có bao nhiêu quả?',
        mode: 'compare', primaryNumber: 14, secondaryNumber: 11, expectedResult: 11,
        unit: 'quả',
        hint: 'So sánh 14 và 11.',
        explanation: ['11 < 14 nên rổ cam có ít quả hơn với 11 quả.'],
        guidedLatexSteps: ['\\text{Số bé hơn giữa 14 và 11} = ?'],
        fullLatexSteps: ['11 < 14 \\Rightarrow 11\\text{ quả}'],
        distractors: [14, 12, 13],
      }),
      makePlaceValueQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Tìm số tự nhiên lớn hơn 17 nhưng bé hơn 19.',
        mode: 'compare', primaryNumber: 17, secondaryNumber: 19, expectedResult: 18,
        hint: 'Số nào nằm ngay giữa 17 và 19?',
        explanation: ['17 < 18 < 19 nên số cần tìm là 18.'],
        guidedLatexSteps: ['17 < ? < 19'],
        fullLatexSteps: ['17 < 18 < 19 \\Rightarrow 18'],
        distractors: [17, 19, 16],
      }),
      makePlaceValueQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Số lớn nhất có 1 chục (từ 10 đến 19) là số nào?',
        mode: 'decompose', primaryNumber: 19, highlightPlace: 'ones', expectedResult: 19,
        hint: 'Chữ số hàng chục là 1, chữ số hàng đơn vị lớn nhất là 9.',
        explanation: ['Số lớn nhất có 1 chục là 19 (vì 20 có 2 chục).'],
        guidedLatexSteps: ['\\text{1 chục và 9 đơn vị} = ?'],
        fullLatexSteps: ['10 + 9 = 19'],
        distractors: [20, 18, 10],
      }),
    ];
  }

  if (day === 12) {
    return [
      makeComparisonBar20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Bé Mai có 15 bông hoa, bé Lan có 12 bông hoa. Hỏi bé Mai có nhiều hơn bé Lan bao nhiêu bông hoa?',
        longerLabel: 'Bé Mai', shorterLabel: 'Bé Lan', longerVal: 15, shorterVal: 12,
        unknown: 'diff', unit: 'bông hoa', iconLonger: '🌹', iconShorter: '🌼',
        hint: 'Lấy 15 trừ 12.', explanation: ['15 − 12 = 3 bông hoa.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Hộp trên có 16 chiếc bánh, hộp dưới có 10 chiếc bánh. Hỏi hộp trên nhiều hơn hộp dưới bao nhiêu chiếc bánh?',
        longerLabel: 'Hộp trên', shorterLabel: 'Hộp dưới', longerVal: 16, shorterVal: 10,
        unknown: 'diff', unit: 'chiếc bánh', iconLonger: '🍪', iconShorter: '🧁',
        hint: '16 bớt 10 còn mấy?', explanation: ['16 − 10 = 6 chiếc bánh.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bé Bi có 18 viên bi, bé Bo có 14 viên bi. Hỏi bé Bo có ít hơn bé Bi bao nhiêu viên bi?',
        longerLabel: 'Bé Bi', shorterLabel: 'Bé Bo', longerVal: 18, shorterVal: 14,
        unknown: 'diff', unit: 'viên bi', iconLonger: '🔮', iconShorter: '🔵',
        hint: 'So sánh 18 và 14: 18 − 14.', explanation: ['18 − 14 = 4 viên bi.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bé An có 12 quyển truyện. Chị Hoa có nhiều hơn bé An 5 quyển truyện. Hỏi chị Hoa có bao nhiêu quyển truyện?',
        longerLabel: 'Chị Hoa', shorterLabel: 'Bé An', longerVal: 17, shorterVal: 12,
        unknown: 'longer', unit: 'quyển truyện', iconLonger: '📘', iconShorter: '📗',
        hint: 'Nhiều hơn 5 quyển thì lấy 12 cộng thêm 5.', explanation: ['12 + 5 = 17 quyển truyện.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Rổ đỏ có 19 quả táo. Rổ xanh có ít hơn rổ đỏ 4 quả táo. Hỏi rổ xanh có bao nhiêu quả táo?',
        longerLabel: 'Rổ đỏ', shorterLabel: 'Rổ xanh', longerVal: 19, shorterVal: 15,
        unknown: 'shorter', unit: 'quả táo', iconLonger: '🍎', iconShorter: '🍏',
        hint: 'Ít hơn 4 quả thì lấy 19 trừ đi 4.', explanation: ['19 − 4 = 15 quả táo.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Cành trên có 17 chú chim, cành dưới có 13 chú chim. Hỏi cành trên nhiều hơn cành dưới bao nhiêu chú chim?',
        longerLabel: 'Cành trên', shorterLabel: 'Cành dưới', longerVal: 17, shorterVal: 13,
        unknown: 'diff', unit: 'chú chim', iconLonger: '🐦', iconShorter: '🐤',
        hint: 'Lấy 17 − 13.', explanation: ['17 − 13 = 4 chú chim.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bé Na có 11 cây bút chì. Bé Minh có nhiều hơn bé Na 6 cây bút chì. Hỏi bé Minh có bao nhiêu cây bút chì?',
        longerLabel: 'Bé Minh', shorterLabel: 'Bé Na', longerVal: 17, shorterVal: 11,
        unknown: 'longer', unit: 'cây bút', iconLonger: '✏️', iconShorter: '🖍️',
        hint: 'Lấy 11 + 6.', explanation: ['11 + 6 = 17 cây bút.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bể cá có 18 con cá vàng. Số cá bảy màu ít hơn cá vàng 5 con. Hỏi có bao nhiêu con cá bảy màu?',
        longerLabel: 'Cá vàng', shorterLabel: 'Cá bảy màu', longerVal: 18, shorterVal: 13,
        unknown: 'shorter', unit: 'con cá', iconLonger: '🐠', iconShorter: '🐟',
        hint: 'Lấy 18 − 5.', explanation: ['18 − 5 = 13 con cá.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Lọ A có 19 viên kẹo, lọ B có 10 viên kẹo. Hỏi lọ A nhiều hơn lọ B bao nhiêu viên kẹo?',
        longerLabel: 'Lọ A', shorterLabel: 'Lọ B', longerVal: 19, shorterVal: 10,
        unknown: 'diff', unit: 'viên kẹo', iconLonger: '🍬', iconShorter: '🍭',
        hint: '19 bớt 10 còn mấy?', explanation: ['19 − 10 = 9 viên kẹo.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Bé Hùng xếp được 13 khối gỗ. Bé Dũng xếp được nhiều hơn bé Hùng 6 khối gỗ. Hỏi bé Dũng xếp được bao nhiêu khối gỗ?',
        longerLabel: 'Bé Dũng', shorterLabel: 'Bé Hùng', longerVal: 19, shorterVal: 13,
        unknown: 'longer', unit: 'khối gỗ', iconLonger: '🧱', iconShorter: '🟧',
        hint: '13 cộng thêm 6 bằng mấy?', explanation: ['13 + 6 = 19 khối gỗ.'],
      }),
      makeComparisonBar20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Đĩa lớn có 16 quả dâu tây. Đĩa nhỏ có ít hơn đĩa lớn 6 quả dâu tây. Hỏi đĩa nhỏ có bao nhiêu quả dâu tây?',
        longerLabel: 'Đĩa lớn', shorterLabel: 'Đĩa nhỏ', longerVal: 16, shorterVal: 10,
        unknown: 'shorter', unit: 'quả dâu', iconLonger: '🍓', iconShorter: '🍓',
        hint: '16 trừ đi 6 bằng mấy?', explanation: ['16 − 6 = 10 quả dâu.'],
      }),
    ];
  }

  if (day === 13) {
    return [
      makeChartCompareQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Trong các số 12, 16, 14, số nào là số LỚN NHẤT?',
        title: 'Tìm số lớn nhất (12, 16, 14)',
        items: [
          { label: 'Số 12', value: 12, color: '#0284C7', icon: '🔵' },
          { label: 'Số 16', value: 16, color: '#10B981', icon: '🟢' },
          { label: 'Số 14', value: 14, color: '#F59E0B', icon: '🟠' },
        ],
        operation: 'chart_target_value', expectedValue: 16, unit: '',
        hint: 'Tìm thanh dài nhất trên biểu đồ.',
        explanation: ['12 < 14 < 16 nên số lớn nhất là 16.'],
        guidedLatexSteps: ['\\text{Số lớn nhất trong } (12, 16, 14) = ?'],
        fullLatexSteps: ['16 > 14 > 12 \\Rightarrow 16'],
        distractors: [12, 14, 15],
      }),
      makeChartCompareQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Trong các số 19, 13, 17, số nào là số BÉ NHẤT?',
        title: 'Tìm số bé nhất (19, 13, 17)',
        items: [
          { label: 'Số 19', value: 19, color: '#0284C7', icon: '🔵' },
          { label: 'Số 13', value: 13, color: '#10B981', icon: '🟢' },
          { label: 'Số 17', value: 17, color: '#F59E0B', icon: '🟠' },
        ],
        operation: 'chart_target_value', expectedValue: 13, unit: '',
        hint: 'Tìm thanh ngắn nhất trên biểu đồ.',
        explanation: ['13 < 17 < 19 nên số bé nhất là 13.'],
        guidedLatexSteps: ['\\text{Số bé nhất trong } (19, 13, 17) = ?'],
        fullLatexSteps: ['13 < 17 < 19 \\Rightarrow 13'],
        distractors: [17, 19, 15],
      }),
      makeChartCompareQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Ba bạn An, Bình, Chi lần lượt có 11, 18, 15 ngôi sao. Hỏi bạn có NHIỀU sao nhất có bao nhiêu ngôi sao?',
        title: 'Số ngôi sao của An, Bình, Chi',
        items: [
          { label: 'An', value: 11, color: '#0284C7', icon: '⭐' },
          { label: 'Bình', value: 18, color: '#10B981', icon: '🌟' },
          { label: 'Chi', value: 15, color: '#F59E0B', icon: '⭐' },
        ],
        operation: 'chart_target_value', expectedValue: 18, unit: 'ngôi sao',
        hint: 'So sánh 11, 18 và 15.',
        explanation: ['18 lớn nhất trong ba số nên Bình có nhiều nhất với 18 ngôi sao.'],
        guidedLatexSteps: ['\\text{Nhiều nhất trong } (11, 18, 15) = ?'],
        fullLatexSteps: ['18 > 15 > 11 \\Rightarrow 18\\text{ ngôi sao}'],
        distractors: [11, 15, 19],
      }),
      makeChartCompareQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Trong các số 20, 15, 9, 18, số nào là số BÉ NHẤT?',
        title: 'Tìm số bé nhất (20, 15, 9, 18)',
        items: [
          { label: '20', value: 20, color: '#0284C7', icon: '🔵' },
          { label: '15', value: 15, color: '#10B981', icon: '🟢' },
          { label: '9', value: 9, color: '#F59E0B', icon: '🟠' },
          { label: '18', value: 18, color: '#7C3AED', icon: '🟣' },
        ],
        operation: 'chart_target_value', expectedValue: 9, unit: '',
        hint: 'Số nào chưa đủ 1 chục?',
        explanation: ['9 < 15 < 18 < 20 nên số bé nhất là 9.'],
        guidedLatexSteps: ['\\text{Số bé nhất} = ?'],
        fullLatexSteps: ['9 < 15 < 18 < 20 \\Rightarrow 9'],
        distractors: [15, 18, 20],
      }),
      makeChartCompareQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Trong các số 14, 20, 17, 12, số nào là số LỚN NHẤT?',
        title: 'Tìm số lớn nhất (14, 20, 17, 12)',
        items: [
          { label: '14', value: 14, color: '#0284C7', icon: '🔵' },
          { label: '20', value: 20, color: '#10B981', icon: '🟢' },
          { label: '17', value: 17, color: '#F59E0B', icon: '🟠' },
          { label: '12', value: 12, color: '#7C3AED', icon: '🟣' },
        ],
        operation: 'chart_target_value', expectedValue: 20, unit: '',
        hint: 'Số nào có 2 chục?',
        explanation: ['20 có 2 chục nên lớn nhất trong cả nhóm.'],
        guidedLatexSteps: ['\\text{Số lớn nhất} = ?'],
        fullLatexSteps: ['20 > 17 > 14 > 12 \\Rightarrow 20'],
        distractors: [17, 14, 12],
      }),
      makeChartCompareQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bốn giỏ quả có số táo lần lượt là 13, 19, 16, 11 quả. Hỏi giỏ có NHIỀU táo nhất có bao nhiêu quả?',
        title: 'So sánh 4 giỏ táo',
        items: [
          { label: 'Giỏ 1', value: 13, color: '#0284C7', icon: '🍎' },
          { label: 'Giỏ 2', value: 19, color: '#10B981', icon: '🍎' },
          { label: 'Giỏ 3', value: 16, color: '#F59E0B', icon: '🍎' },
          { label: 'Giỏ 4', value: 11, color: '#7C3AED', icon: '🍎' },
        ],
        operation: 'chart_target_value', expectedValue: 19, unit: 'quả táo',
        hint: 'So sánh hàng đơn vị của 13, 19, 16, 11.',
        explanation: ['19 là số lớn nhất nên giỏ nhiều nhất có 19 quả táo.'],
        guidedLatexSteps: ['\\text{Giỏ nhiều nhất} = ?'],
        fullLatexSteps: ['19 > 16 > 13 > 11 \\Rightarrow 19\\text{ quả táo}'],
        distractors: [16, 13, 11],
      }),
      makeChartCompareQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Ba hộp bút có 14, 10, 17 cây bút. Hỏi hộp có ÍT bút nhất có bao nhiêu cây bút?',
        title: 'So sánh 3 hộp bút',
        items: [
          { label: 'Hộp A', value: 14, color: '#0284C7', icon: '✏️' },
          { label: 'Hộp B', value: 10, color: '#10B981', icon: '✏️' },
          { label: 'Hộp C', value: 17, color: '#F59E0B', icon: '✏️' },
        ],
        operation: 'chart_target_value', expectedValue: 10, unit: 'cây bút',
        hint: 'So sánh 14, 10 và 17.',
        explanation: ['10 < 14 < 17 nên hộp ít nhất có 10 cây bút.'],
        guidedLatexSteps: ['\\text{Hộp ít nhất} = ?'],
        fullLatexSteps: ['10 < 14 < 17 \\Rightarrow 10\\text{ cây bút}'],
        distractors: [14, 17, 11],
      }),
      makeChartCompareQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Cho nhóm số: 12, 18, 15. Hỏi số lớn nhất hơn số bé nhất bao nhiêu đơn vị?',
        title: 'Hiệu số lớn nhất và bé nhất',
        items: [
          { label: '12', value: 12, color: '#0284C7', icon: '🔵' },
          { label: '18', value: 18, color: '#10B981', icon: '🟢' },
          { label: '15', value: 15, color: '#F59E0B', icon: '🟠' },
        ],
        operation: 'chart_extremes_diff', expectedValue: 6, unit: 'đơn vị',
        hint: 'Số lớn nhất là 18, số bé nhất là 12. Tính 18 − 12.',
        explanation: ['18 − 12 = 6 đơn vị.'],
        guidedLatexSteps: ['\\text{Hiệu} = 18 \\;?\\; 12', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['18 - 12 = 6\\text{ đơn vị}'],
        distractors: [3, 5, 7],
      }),
      makeChartCompareQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Cho nhóm số: 19, 14, 11. Hỏi số lớn nhất hơn số bé nhất bao nhiêu đơn vị?',
        title: 'Hiệu số lớn nhất và bé nhất (19, 14, 11)',
        items: [
          { label: '19', value: 19, color: '#0284C7', icon: '🔵' },
          { label: '14', value: 14, color: '#10B981', icon: '🟢' },
          { label: '11', value: 11, color: '#F59E0B', icon: '🟠' },
        ],
        operation: 'chart_extremes_diff', expectedValue: 8, unit: 'đơn vị',
        hint: 'Số lớn nhất là 19, số bé nhất là 11.',
        explanation: ['19 − 11 = 8 đơn vị.'],
        guidedLatexSteps: ['\\text{Hiệu} = 19 \\;?\\; 11', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['19 - 11 = 8\\text{ đơn vị}'],
        distractors: [5, 7, 9],
      }),
      makeChartCompareQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Ba bạn Nam, Hà, Vy gấp được 17, 12, 15 chiếc thuyền giấy. Hỏi bạn gấp nhiều nhất hơn bạn gấp ít nhất bao nhiêu chiếc thuyền?',
        title: 'Số thuyền giấy của 3 bạn',
        items: [
          { label: 'Nam', value: 17, color: '#0284C7', icon: '⛵' },
          { label: 'Hà', value: 12, color: '#10B981', icon: '⛵' },
          { label: 'Vy', value: 15, color: '#F59E0B', icon: '⛵' },
        ],
        operation: 'chart_extremes_diff', expectedValue: 5, unit: 'chiếc thuyền',
        hint: 'Nhiều nhất là 17, ít nhất là 12.',
        explanation: ['17 − 12 = 5 chiếc thuyền.'],
        guidedLatexSteps: ['\\text{Chênh lệch} = 17 \\;?\\; 12', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['17 - 12 = 5\\text{ chiếc thuyền}'],
        distractors: [2, 3, 6],
      }),
      makeChartCompareQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Ba túi bi có 10, 14, 19 viên bi. Hỏi túi nhiều nhất hơn túi ít nhất bao nhiêu viên bi?',
        title: 'So sánh 3 túi bi',
        items: [
          { label: 'Túi 1', value: 10, color: '#0284C7', icon: '🔮' },
          { label: 'Túi 2', value: 14, color: '#10B981', icon: '🔮' },
          { label: 'Túi 3', value: 19, color: '#F59E0B', icon: '🔮' },
        ],
        operation: 'chart_extremes_diff', expectedValue: 9, unit: 'viên bi',
        hint: 'Nhiều nhất là 19, ít nhất là 10.',
        explanation: ['19 − 10 = 9 viên bi.'],
        guidedLatexSteps: ['\\text{Chênh lệch} = 19 \\;?\\; 10', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['19 - 10 = 9\\text{ viên bi}'],
        distractors: [4, 5, 8],
      }),
    ];
  }

  // day === 14
  return [
    makeChartCompareQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Xếp các số 16, 12, 14 theo thứ tự từ BÉ đến LỚN. Hỏi số đứng Ở GIỮA là số nào?',
      title: 'Xếp từ bé đến lớn: 16, 12, 14',
      items: [
        { label: '12', value: 12, color: '#0284C7', icon: '🔵' },
        { label: '14', value: 14, color: '#10B981', icon: '🟢' },
        { label: '16', value: 16, color: '#F59E0B', icon: '🟠' },
      ],
      operation: 'chart_target_value', expectedValue: 14, unit: '',
      hint: 'Thứ tự từ bé đến lớn là: 12, 14, 16.',
      explanation: ['Xếp từ bé đến lớn: 12, 14, 16. Số đứng ở giữa là 14.'],
      guidedLatexSteps: ['12 < ? < 16'],
      fullLatexSteps: ['12 < 14 < 16 \\Rightarrow 14'],
      distractors: [12, 16, 15],
    }),
    makeChartCompareQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Xếp các số 19, 15, 17 theo thứ tự từ LỚN đến BÉ. Hỏi số đứng Ở GIỮA là số nào?',
      title: 'Xếp từ lớn đến bé: 19, 15, 17',
      items: [
        { label: '19', value: 19, color: '#0284C7', icon: '🔵' },
        { label: '17', value: 17, color: '#10B981', icon: '🟢' },
        { label: '15', value: 15, color: '#F59E0B', icon: '🟠' },
      ],
      operation: 'chart_target_value', expectedValue: 17, unit: '',
      hint: 'Thứ tự từ lớn đến bé là: 19, 17, 15.',
      explanation: ['Xếp từ lớn đến bé: 19, 17, 15. Số đứng ở giữa là 17.'],
      guidedLatexSteps: ['19 > ? > 15'],
      fullLatexSteps: ['19 > 17 > 15 \\Rightarrow 17'],
      distractors: [15, 19, 16],
    }),
    makeChartCompareQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Xếp các số 18, 11, 15, 20 theo thứ tự từ BÉ đến LỚN. Hỏi số đứng THỨ HAI là số nào?',
      title: 'Xếp từ bé đến lớn: 18, 11, 15, 20',
      items: [
        { label: '11', value: 11, color: '#0284C7', icon: '🔵' },
        { label: '15', value: 15, color: '#10B981', icon: '🟢' },
        { label: '18', value: 18, color: '#F59E0B', icon: '🟠' },
        { label: '20', value: 20, color: '#7C3AED', icon: '🟣' },
      ],
      operation: 'chart_target_value', expectedValue: 15, unit: '',
      hint: 'Bé nhất là 11, tiếp theo là số nào?',
      explanation: ['Thứ tự: 11, 15, 18, 20. Số đứng thứ hai là 15.'],
      guidedLatexSteps: ['11 < ? < 18 < 20'],
      fullLatexSteps: ['11, 15, 18, 20 \\Rightarrow 15'],
      distractors: [11, 18, 20],
    }),
    makeChartCompareQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Xếp các số 13, 19, 16, 10 theo thứ tự từ LỚN đến BÉ. Hỏi số đứng THỨ HAI là số nào?',
      title: 'Xếp từ lớn đến bé: 13, 19, 16, 10',
      items: [
        { label: '19', value: 19, color: '#0284C7', icon: '🔵' },
        { label: '16', value: 16, color: '#10B981', icon: '🟢' },
        { label: '13', value: 13, color: '#F59E0B', icon: '🟠' },
        { label: '10', value: 10, color: '#7C3AED', icon: '🟣' },
      ],
      operation: 'chart_target_value', expectedValue: 16, unit: '',
      hint: 'Lớn nhất là 19, tiếp theo là số nào?',
      explanation: ['Thứ tự: 19, 16, 13, 10. Số đứng thứ hai là 16.'],
      guidedLatexSteps: ['19 > ? > 13 > 10'],
      fullLatexSteps: ['19, 16, 13, 10 \\Rightarrow 16'],
      distractors: [19, 13, 10],
    }),
    makeChartCompareQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Xếp các số 9, 14, 12, 17 theo thứ tự từ BÉ đến LỚN. Hỏi số đứng THỨ BA là số nào?',
      title: 'Xếp từ bé đến lớn: 9, 14, 12, 17',
      items: [
        { label: '9', value: 9, color: '#0284C7', icon: '🔵' },
        { label: '12', value: 12, color: '#10B981', icon: '🟢' },
        { label: '14', value: 14, color: '#F59E0B', icon: '🟠' },
        { label: '17', value: 17, color: '#7C3AED', icon: '🟣' },
      ],
      operation: 'chart_target_value', expectedValue: 14, unit: '',
      hint: 'Thứ tự: 9, 12, 14, 17.',
      explanation: ['Số đứng thứ ba là 14.'],
      guidedLatexSteps: ['9 < 12 < ? < 17'],
      fullLatexSteps: ['9, 12, 14, 17 \\Rightarrow 14'],
      distractors: [9, 12, 17],
    }),
    makeChartCompareQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Bốn thẻ số là 15, 20, 11, 17. Khi xếp từ BÉ đến LỚN, thẻ đứng ĐẦU TIÊN ghi số mấy?',
      title: 'Xếp 4 thẻ số từ bé đến lớn',
      items: [
        { label: '11', value: 11, color: '#0284C7', icon: '🃏' },
        { label: '15', value: 15, color: '#10B981', icon: '🃏' },
        { label: '17', value: 17, color: '#F59E0B', icon: '🃏' },
        { label: '20', value: 20, color: '#7C3AED', icon: '🃏' },
      ],
      operation: 'chart_target_value', expectedValue: 11, unit: '',
      hint: 'Thẻ đầu tiên từ bé đến lớn chính là số bé nhất.',
      explanation: ['Số bé nhất là 11 nên thẻ đứng đầu tiên là 11.'],
      guidedLatexSteps: ['\\text{Thẻ đầu tiên} = ?'],
      fullLatexSteps: ['11 < 15 < 17 < 20 \\Rightarrow 11'],
      distractors: [15, 17, 20],
    }),
    makeChartCompareQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Bốn thẻ số là 13, 18, 16, 12. Khi xếp từ LỚN đến BÉ, thẻ đứng ĐẦU TIÊN ghi số mấy?',
      title: 'Xếp 4 thẻ số từ lớn đến bé',
      items: [
        { label: '18', value: 18, color: '#0284C7', icon: '🃏' },
        { label: '16', value: 16, color: '#10B981', icon: '🃏' },
        { label: '13', value: 13, color: '#F59E0B', icon: '🃏' },
        { label: '12', value: 12, color: '#7C3AED', icon: '🃏' },
      ],
      operation: 'chart_target_value', expectedValue: 18, unit: '',
      hint: 'Thẻ đầu tiên từ lớn đến bé chính là số lớn nhất.',
      explanation: ['Số lớn nhất là 18 nên thẻ đứng đầu tiên là 18.'],
      guidedLatexSteps: ['\\text{Thẻ đầu tiên} = ?'],
      fullLatexSteps: ['18 > 16 > 13 > 12 \\Rightarrow 18'],
      distractors: [16, 13, 12],
    }),
    makeChartCompareQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Xếp các số 19, 14, 16 theo thứ tự từ BÉ đến LỚN. Hỏi số đứng Ở GIỮA là số nào?',
      title: 'Tìm số đứng giữa (19, 14, 16)',
      items: [
        { label: '14', value: 14, color: '#0284C7', icon: '🔵' },
        { label: '16', value: 16, color: '#10B981', icon: '🟢' },
        { label: '19', value: 19, color: '#F59E0B', icon: '🟠' },
      ],
      operation: 'chart_target_value', expectedValue: 16, unit: '',
      hint: '14 < 16 < 19.',
      explanation: ['Số đứng ở giữa là 16.'],
      guidedLatexSteps: ['14 < ? < 19'],
      fullLatexSteps: ['14 < 16 < 19 \\Rightarrow 16'],
      distractors: [14, 19, 15],
    }),
    makeChartCompareQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Xếp các số 20, 13, 18, 15 theo thứ tự từ LỚN đến BÉ. Hỏi số đứng THỨ BA là số nào?',
      title: 'Xếp từ lớn đến bé (20, 13, 18, 15)',
      items: [
        { label: '20', value: 20, color: '#0284C7', icon: '🔵' },
        { label: '18', value: 18, color: '#10B981', icon: '🟢' },
        { label: '15', value: 15, color: '#F59E0B', icon: '🟠' },
        { label: '13', value: 13, color: '#7C3AED', icon: '🟣' },
      ],
      operation: 'chart_target_value', expectedValue: 15, unit: '',
      hint: 'Thứ tự: 20, 18, 15, 13.',
      explanation: ['Số đứng thứ ba là 15.'],
      guidedLatexSteps: ['20 > 18 > ? > 13'],
      fullLatexSteps: ['20, 18, 15, 13 \\Rightarrow 15'],
      distractors: [20, 18, 13],
    }),
    makeChartCompareQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Ba bạn đạt số điểm thưởng là 14, 20 và 17. Hỏi bạn đứng thứ hai (ở giữa) đạt bao nhiêu điểm?',
      title: 'Bảng điểm thưởng 3 bạn',
      items: [
        { label: 'Hạng 1', value: 20, color: '#10B981', icon: '🥇' },
        { label: 'Hạng 2', value: 17, color: '#F59E0B', icon: '🥈' },
        { label: 'Hạng 3', value: 14, color: '#0284C7', icon: '🥉' },
      ],
      operation: 'chart_target_value', expectedValue: 17, unit: 'điểm',
      hint: 'Xếp từ cao xuống thấp: 20, 17, 14.',
      explanation: ['Bạn đứng thứ hai đạt 17 điểm.'],
      guidedLatexSteps: ['20 > ? > 14'],
      fullLatexSteps: ['20 > 17 > 14 \\Rightarrow 17\\text{ điểm}'],
      distractors: [20, 14, 18],
    }),
    makeChartCompareQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Bé viết 4 số: 11, 19, 13, 16. Hỏi hiệu giữa số lớn nhất và số bé nhất trong 4 số đó là bao nhiêu?',
      title: 'Chênh lệch lớn nhất – bé nhất',
      items: [
        { label: '11', value: 11, color: '#0284C7', icon: '🔵' },
        { label: '13', value: 13, color: '#10B981', icon: '🟢' },
        { label: '16', value: 16, color: '#F59E0B', icon: '🟠' },
        { label: '19', value: 19, color: '#7C3AED', icon: '🟣' },
      ],
      operation: 'chart_extremes_diff', expectedValue: 8, unit: '',
      hint: 'Số lớn nhất là 19, số bé nhất là 11.',
      explanation: ['19 − 11 = 8.'],
      guidedLatexSteps: ['\\text{Hiệu} = 19 \\;?\\; 11', '\\text{Kết quả} = ?'],
      fullLatexSteps: ['19 - 11 = 8'],
      distractors: [5, 6, 7],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): CHUỖI SỐ ĐẾN 20 & TỔNG ÔN CHẶNG 5 ('interval')
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Số Liền Trước & Số Liền Sau Trong Phạm Vi 11–20',
    topicTag: 'Liền trước & Liền sau',
    goals: [
      'Tìm nhanh số liền sau (thêm 1) và số liền trước (bớt 1) của mọi số từ 11 đến 20',
      'Xác định đúng số đứng giữa hai số liên tiếp trên trục số 10–20',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Đếm Tiến & Đếm Lùi Trên Trục Số Đến 20',
    topicTag: 'Đếm tiến & Đếm lùi',
    goals: [
      'Hoàn thiện dãy số tăng dần (+1) và giảm dần (−1) trong phạm vi 20',
      'Vận dụng bước nhảy trên trục số để giải bài toán tiến lên, lùi lại',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Đếm Cách 2 (Chẵn & Lẻ) Đến 20 Trên Trục Số',
    topicTag: 'Đếm cách 2 đến 20',
    goals: [
      'Nhận diện và điền tiếp dãy số đếm cách 2 tăng dần (2, 4, 6, ..., 20 và 1, 3, 5, ..., 19)',
      'Hoàn thiện dãy số đếm lùi cách 2 từ 20 trở xuống',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn Chặng 5 — Số Đến 20, Chục – Đơn Vị & Dãy Số',
    topicTag: 'Tổng ôn Chặng 5',
    goals: [
      'Ôn tập tổng hợp cả 4 trụ cột: Hai Khung Mười, Chục – Đơn Vị, So sánh đến 20, Dãy số',
      'Sẵn sàng chinh phục bài Kiểm tra Toàn Chặng 5 vào Ngày 20',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const d = `g1-s5-d${day}`;
  if (day === 16) {
    return [
      makeSequence20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Số liền sau của số 12 là số nào?',
        terms: [10, 11, 12, 13], missingIndex: 3, ruleHint: 'Số liền sau thêm 1 đơn vị',
        hint: '12 thêm 1 là mấy?', explanation: ['12 + 1 = 13.'],
      }),
      makeSequence20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Số liền trước của số 15 là số nào?',
        terms: [13, 14, 15, 16], missingIndex: 1, ruleHint: 'Số liền trước bớt 1 đơn vị',
        hint: '15 bớt 1 là mấy?', explanation: ['15 − 1 = 14.'],
      }),
      makeSequence20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Số liền sau của số 19 là số nào?',
        terms: [17, 18, 19, 20], missingIndex: 3, ruleHint: 'Đếm tiến thêm 1 từ 19',
        hint: 'Sau số 19 là số mấy?', explanation: ['19 + 1 = 20.'],
      }),
      makeSequence20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Số liền trước của số 20 là số nào?',
        terms: [17, 18, 19, 20], missingIndex: 2, ruleHint: 'Số liền trước bớt 1 đơn vị',
        hint: 'Trước số 20 là số mấy?', explanation: ['20 − 1 = 19.'],
      }),
      makeSequence20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Số liền trước của số 11 là số nào?',
        terms: [10, 11, 12, 13], missingIndex: 0, ruleHint: 'Bớt 1 từ 11',
        hint: 'Trước số 11 là số mấy?', explanation: ['11 − 1 = 10.'],
      }),
      makeSequence20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Số liền sau của số 15 là số nào?',
        terms: [13, 14, 15, 16], missingIndex: 3, ruleHint: 'Thêm 1 đơn vị',
        hint: '15 + 1 = 16.', explanation: ['Số liền sau của 15 là 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Số liền trước của số 18 là số nào?',
        terms: [16, 17, 18, 19], missingIndex: 1, ruleHint: 'Bớt 1 đơn vị',
        hint: '18 − 1 = 17.', explanation: ['Số liền trước của 18 là 17.'],
      }),
      makeSequence20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Số liền sau của số 17 là số nào?',
        terms: [15, 16, 17, 18], missingIndex: 3, ruleHint: 'Thêm 1 đơn vị',
        hint: '17 + 1 = 18.', explanation: ['Số liền sau của 17 là 18.'],
      }),
      makeSequence20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Số liền trước của số 14 là số nào?',
        terms: [12, 13, 14, 15], missingIndex: 1, ruleHint: 'Bớt 1 đơn vị',
        hint: '14 − 1 = 13.', explanation: ['Số liền trước của 14 là 13.'],
      }),
      makeSequence20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Nhà bé An ở giữa nhà số 15 và nhà số 17. Hỏi nhà bé An mang số mấy?',
        terms: [14, 15, 16, 17], missingIndex: 2, ruleHint: 'Số nhà tăng dần 1 đơn vị', icon: '🏠',
        hint: 'Số nằm ngay sau 15 và ngay trước 17 là số nào?', explanation: ['Số ở giữa 15 và 17 là 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Số liền sau của số liền sau số 16 là số nào?',
        terms: [15, 16, 17, 18], missingIndex: 3, ruleHint: 'Đếm tiến 2 bước từ 16',
        hint: 'Liền sau 16 là 17, liền sau 17 là mấy?', explanation: ['16 → 17 → 18.'],
      }),
    ];
  }

  if (day === 17) {
    return [
      makeSequence20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Điền số còn thiếu vào dãy đếm tiến: 11, 12, 13, ?',
        terms: [11, 12, 13, 14], missingIndex: 3, ruleHint: 'Đếm tiến +1 mỗi bước',
        hint: 'Sau 13 là số mấy?', explanation: ['13 + 1 = 14.'],
      }),
      makeSequence20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Điền số còn thiếu vào dãy đếm lùi: 20, 19, 18, ?',
        terms: [20, 19, 18, 17], missingIndex: 3, ruleHint: 'Đếm lùi −1 mỗi bước',
        hint: 'Đếm lùi từ 18 bớt 1 là mấy?', explanation: ['18 − 1 = 17.'],
      }),
      makeSequence20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Điền số còn thiếu: 14, 15, ?, 17, 18',
        terms: [14, 15, 16, 17, 18], missingIndex: 2, ruleHint: 'Đếm tiến +1 mỗi bước',
        hint: 'Số đứng giữa 15 và 17 là số mấy?', explanation: ['15 + 1 = 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Điền số còn thiếu: 16, 15, ?, 13, 12',
        terms: [16, 15, 14, 13, 12], missingIndex: 2, ruleHint: 'Đếm lùi −1 mỗi bước',
        hint: '15 lùi 1 bước là mấy?', explanation: ['15 − 1 = 14.'],
      }),
      makeSequence20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Chú thỏ đang ở vạch số 14, nhảy tiến thêm 3 bước. Hỏi chú thỏ dừng ở vạch số mấy?',
        terms: [14, 15, 16, 17], missingIndex: 3, ruleHint: 'Đếm tiến 3 bước từ 14', icon: '🐰',
        hint: '14 → 15 → 16 → 17.', explanation: ['14 + 3 = 17.'],
      }),
      makeSequence20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Chú ếch đang ở vạch số 19, nhảy lùi 3 bước. Hỏi chú ếch dừng ở vạch số mấy?',
        terms: [19, 18, 17, 16], missingIndex: 3, ruleHint: 'Đếm lùi 3 bước từ 19', icon: '🐸',
        hint: '19 → 18 → 17 → 16.', explanation: ['19 − 3 = 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Điền số đầu dãy: ?, 17, 18, 19, 20',
        terms: [16, 17, 18, 19, 20], missingIndex: 0, ruleHint: 'Dãy tăng dần +1',
        hint: 'Số liền trước của 17 là số nào?', explanation: ['17 − 1 = 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Điền số đầu dãy đếm lùi: ?, 14, 13, 12, 11',
        terms: [15, 14, 13, 12, 11], missingIndex: 0, ruleHint: 'Dãy giảm dần −1',
        hint: 'Số đứng ngay trước 14 khi đếm lùi là số lớn hơn 14 một đơn vị.', explanation: ['14 + 1 = 15.'],
      }),
      makeSequence20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé bước lên từ bậc thang số 12 thêm 4 bậc nữa. Hỏi bé đang đứng ở bậc thang số mấy?',
        terms: [12, 13, 14, 15, 16], missingIndex: 4, ruleHint: 'Đếm tiến 4 bước từ 12', icon: '🪜',
        hint: '12 → 13 → 14 → 15 → 16.', explanation: ['12 + 4 = 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Chú sóc ở ô số 20, nhảy lùi 4 bước về tổ. Hỏi tổ của chú sóc ở ô số mấy?',
        terms: [20, 19, 18, 17, 16], missingIndex: 4, ruleHint: 'Đếm lùi 4 bước từ 20', icon: '🐿️',
        hint: '20 → 19 → 18 → 17 → 16.', explanation: ['20 − 4 = 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Tàu hỏa có các toa đánh số liên tiếp: 15, 16, 17, ?, 19. Toa bị che mất mang số mấy?',
        terms: [15, 16, 17, 18, 19], missingIndex: 3, ruleHint: 'Đánh số liên tiếp +1', icon: '🚂',
        hint: 'Sau toa 17 và trước toa 19 là toa mấy?', explanation: ['17 + 1 = 18.'],
      }),
    ];
  }

  if (day === 18) {
    return [
      makeSequence20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Đếm cách 2 tăng dần: 2, 4, 6, 8, ?',
        terms: [2, 4, 6, 8, 10], missingIndex: 4, ruleHint: 'Đếm cách 2 (+2 mỗi bước)',
        hint: '8 thêm 2 bằng mấy?', explanation: ['8 + 2 = 10.'],
      }),
      makeSequence20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Đếm cách 2 tăng dần: 10, 12, 14, ?',
        terms: [10, 12, 14, 16], missingIndex: 3, ruleHint: 'Đếm cách 2 (+2 mỗi bước)',
        hint: '14 thêm 2 bằng mấy?', explanation: ['14 + 2 = 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Đếm cách 2 tăng dần đến 20: 12, 14, 16, 18, ?',
        terms: [12, 14, 16, 18, 20], missingIndex: 4, ruleHint: 'Đếm cách 2 (+2 mỗi bước)',
        hint: '18 thêm 2 bằng mấy?', explanation: ['18 + 2 = 20.'],
      }),
      makeSequence20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Đếm cách 2 các số lẻ: 11, 13, 15, ?',
        terms: [11, 13, 15, 17], missingIndex: 3, ruleHint: 'Đếm cách 2 (+2 mỗi bước)',
        hint: '15 thêm 2 bằng mấy?', explanation: ['15 + 2 = 17.'],
      }),
      makeSequence20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Đếm cách 2 các số lẻ: 13, 15, 17, ?',
        terms: [13, 15, 17, 19], missingIndex: 3, ruleHint: 'Đếm cách 2 (+2 mỗi bước)',
        hint: '17 thêm 2 bằng mấy?', explanation: ['17 + 2 = 19.'],
      }),
      makeSequence20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Điền số còn thiếu vào dãy đếm cách 2: 8, 10, ?, 14, 16',
        terms: [8, 10, 12, 14, 16], missingIndex: 2, ruleHint: 'Mỗi bước tăng 2',
        hint: '10 thêm 2 bằng mấy?', explanation: ['10 + 2 = 12.'],
      }),
      makeSequence20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Điền số còn thiếu vào dãy đếm cách 2: 14, 16, ?, 20',
        terms: [14, 16, 18, 20], missingIndex: 2, ruleHint: 'Mỗi bước tăng 2',
        hint: '16 thêm 2 bằng mấy?', explanation: ['16 + 2 = 18.'],
      }),
      makeSequence20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Đếm lùi cách 2: 20, 18, 16, ?',
        terms: [20, 18, 16, 14], missingIndex: 3, ruleHint: 'Mỗi bước giảm 2',
        hint: '16 bớt 2 còn mấy?', explanation: ['16 − 2 = 14.'],
      }),
      makeSequence20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Đếm lùi cách 2: 19, 17, 15, ?',
        terms: [19, 17, 15, 13], missingIndex: 3, ruleHint: 'Mỗi bước giảm 2',
        hint: '15 bớt 2 còn mấy?', explanation: ['15 − 2 = 13.'],
      }),
      makeSequence20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Chú ếch nhảy cách 2 trên các lá sen: 10, 12, 14, ?, 18. Lá sen bị thiếu ghi số mấy?',
        terms: [10, 12, 14, 16, 18], missingIndex: 3, ruleHint: 'Nhảy cách 2 (+2)', icon: '🐸',
        hint: '14 thêm 2 bằng mấy?', explanation: ['14 + 2 = 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Các số nhà cùng bên dãy phố được đánh: 11, 13, ?, 17, 19. Ngôi nhà ở giữa mang số mấy?',
        terms: [11, 13, 15, 17, 19], missingIndex: 2, ruleHint: 'Số nhà tăng dần +2', icon: '🏠',
        hint: '13 thêm 2 bằng mấy?', explanation: ['13 + 2 = 15.'],
      }),
    ];
  }

  // day === 19: Tổng ôn cả 4 trụ cột Chặng 5
  return [
    makeTenFrameBondQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Khung Mười đầu tiên có đủ 10 ngôi sao, Khung thứ hai có 6 ngôi sao. Hỏi có tất cả bao nhiêu ngôi sao?',
      labelA: 'Khung 10 đầu', labelB: 'Khung thứ hai', wholeLabel: 'Tổng ngôi sao',
      partA: 10, partB: 6, unit: 'ngôi sao', iconA: '⭐', iconB: '🌟',
      hint: '10 thêm 6 bằng mấy?', explanation: ['10 + 6 = 16 ngôi sao.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Số 17 gồm 1 chục và mấy đơn vị?',
      mode: 'decompose', primaryNumber: 17, highlightPlace: 'ones', expectedResult: 7,
      unit: 'đơn vị',
      hint: 'Chữ số hàng đơn vị của 17 là mấy?',
      explanation: ['17 gồm 1 chục và 7 đơn vị.'],
      guidedLatexSteps: ['17 = \\text{1 chục và } ? \\text{ đơn vị}'],
      fullLatexSteps: ['17 = 10 + 7 \\Rightarrow 7\\text{ đơn vị}'],
      distractors: [1, 6, 8],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Bé có 14 viên bi. Hỏi bé cần thêm mấy viên bi nữa để tròn 20 viên bi?',
      labelA: 'Đang có', labelB: 'Cần thêm', wholeLabel: 'Tròn 20 viên',
      partA: 14, partB: 6, unknown: 'partB', unit: 'viên bi', iconA: '🔮', iconB: '❓',
      hint: '4 và 6 là bạn thân của 10, nên 14 + 6 = 20.', explanation: ['20 − 14 = 6 viên bi.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Số gồm 1 chục và 9 đơn vị là số nào?',
      mode: 'add_sub', primaryNumber: 10, secondaryNumber: 9, operation: 'add', expectedResult: 19,
      hint: '10 gộp với 9 bằng 19.',
      explanation: ['1 chục và 9 đơn vị là 19.'],
      guidedLatexSteps: ['\\text{Số cần tìm} = 10 \\;?\\; 9', '\\text{Kết quả} = ?'],
      fullLatexSteps: ['10 + 9 = 19'],
      distractors: [18, 20, 17],
    }),
    makeTenFrameBondQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Tính nhẩm theo cấu tạo số: 18 − 8 = ?',
      labelA: 'Còn lại', labelB: 'Bớt 8', wholeLabel: 'Ban đầu 18',
      partA: 10, partB: 8, unknown: 'partA', unit: '', iconA: '📦', iconB: '🔹',
      hint: '18 gồm 10 và 8.', explanation: ['18 − 8 = 10.'],
    }),
    makeChartCompareQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Trong các số 13, 20, 15, 18, số nào là số LỚN NHẤT?',
      title: 'Tìm số lớn nhất (13, 20, 15, 18)',
      items: [
        { label: '13', value: 13, color: '#0284C7', icon: '🔵' },
        { label: '20', value: 20, color: '#10B981', icon: '🟢' },
        { label: '15', value: 15, color: '#F59E0B', icon: '🟠' },
        { label: '18', value: 18, color: '#7C3AED', icon: '🟣' },
      ],
      operation: 'chart_target_value', expectedValue: 20, unit: '',
      hint: '20 có 2 chục.',
      explanation: ['20 lớn nhất trong nhóm số.'],
      guidedLatexSteps: ['\\text{Số lớn nhất} = ?'],
      fullLatexSteps: ['20 > 18 > 15 > 13 \\Rightarrow 20'],
      distractors: [18, 15, 13],
    }),
    makeComparisonBar20Question({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Bé An có 17 quả dâu, bé Chi có 12 quả dâu. Hỏi bé An có nhiều hơn bé Chi bao nhiêu quả dâu?',
      longerLabel: 'Bé An', shorterLabel: 'Bé Chi', longerVal: 17, shorterVal: 12,
      unknown: 'diff', unit: 'quả dâu', iconLonger: '🍓', iconShorter: '🍓',
      hint: 'Lấy 17 − 12.', explanation: ['17 − 12 = 5 quả dâu.'],
    }),
    makeSequence20Question({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Số liền trước của số 20 là số nào?',
      terms: [17, 18, 19, 20], missingIndex: 2, ruleHint: 'Số liền trước bớt 1',
      hint: '20 bớt 1 là mấy?', explanation: ['20 − 1 = 19.'],
    }),
    makeSequence20Question({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Điền số còn thiếu vào dãy đếm cách 2: 12, 14, ?, 18, 20',
      terms: [12, 14, 16, 18, 20], missingIndex: 2, ruleHint: 'Đếm cách 2 (+2)',
      hint: '14 thêm 2 bằng mấy?', explanation: ['14 + 2 = 16.'],
    }),
    makeComparisonBar20Question({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Hộp xanh có 13 chiếc bánh. Hộp đỏ có nhiều hơn hộp xanh 5 chiếc bánh. Hỏi hộp đỏ có bao nhiêu chiếc bánh?',
      longerLabel: 'Hộp đỏ', shorterLabel: 'Hộp xanh', longerVal: 18, shorterVal: 13,
      unknown: 'longer', unit: 'chiếc bánh', iconLonger: '🧁', iconShorter: '🍪',
      hint: '13 cộng thêm 5 bằng mấy?', explanation: ['13 + 5 = 18 chiếc bánh.'],
    }),
    makeChartCompareQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Xếp các số 19, 11, 15 theo thứ tự từ BÉ đến LỚN. Hỏi số đứng Ở GIỮA là số nào?',
      title: 'Tìm số đứng giữa (19, 11, 15)',
      items: [
        { label: '11', value: 11, color: '#0284C7', icon: '🔵' },
        { label: '15', value: 15, color: '#10B981', icon: '🟢' },
        { label: '19', value: 19, color: '#F59E0B', icon: '🟠' },
      ],
      operation: 'chart_target_value', expectedValue: 15, unit: '',
      hint: '11 < 15 < 19.',
      explanation: ['Số đứng ở giữa là 15.'],
      guidedLatexSteps: ['11 < ? < 19'],
      fullLatexSteps: ['11 < 15 < 19 \\Rightarrow 15'],
      distractors: [11, 19, 14],
    }),
  ];
}

// ============================================================================
// XUẤT TOÀN BỘ 20 NGÀY HỌC CHẶNG 5 (16 NGÀY HỌC + 3 ÔN TẬP + 1 THI TOÀN CHẶNG)
// ============================================================================

export const GRADE1_STAGE5_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s5-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Đếm & Tạo Nhóm 10 Đến 20 (Hai Khung Mười)',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '🔟',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s5-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Đếm & Tạo Nhóm 10 Đến 20 (Hai Khung Mười)',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá kỹ năng đếm và tạo nhóm 10 trên Hai Khung Mười từ 11 đến 20',
      'Kiểm tra khả năng tìm phần thêm để hoàn thiện Khung Mười đến 20',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s5-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Giá Trị Vị Trí: Hàng Chục & Hàng Đơn Vị',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '📦',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s5-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Giá Trị Vị Trí: Hàng Chục & Hàng Đơn Vị',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra hiểu biết về Hàng Chục, Hàng Đơn Vị của các số 11–20',
      'Đánh giá kỹ năng tách gộp 10 + k và trừ về 10',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s5-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · So Sánh & Sắp Xếp Số Phạm Vi 20',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'remainder' as const,
    estimatedMinutes: 25,
    planetIcon: '⚖️',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s5-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · So Sánh & Sắp Xếp Số Phạm Vi 20',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'remainder',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra kỹ năng so sánh, tìm số lớn nhất – bé nhất và sắp xếp số đến 20',
      'Vận dụng sơ đồ thanh so sánh để giải toán hơn kém trong phạm vi 20',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 5
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s5-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Chuỗi Số Đến 20 & Tổng Ôn Chặng 5',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'interval' as const,
    estimatedMinutes: 25,
    planetIcon: '🐰',
    accentColor: '#EA580C',
    learningGoals: t.goals,
    questions: buildWeek4Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s5-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Chuỗi Số Đến 20 & Tổng Ôn Chặng 5',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 5 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Vận dụng + 2 Trình bày (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 5',
    skillDomain: 'interval',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột Chặng 5: Hai Khung Mười, Chục – Đơn Vị, So sánh đến 20, Chuỗi số',
      'Cấp huy hiệu hoàn thành Chặng 5 và sẵn sàng cho Chặng 6',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
