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
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 9
// CHỦ ĐỀ: CỘNG TRỪ SỐ CÓ 2 CHỮ SỐ TRONG PHẠM VI 100 & TOÁN SO SÁNH
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 9 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA PHÙ HỢP LỨA TUỔI 6–7 TUỔI
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 9 trên InMonthSkillDomain:
//   - 'bar_model'   -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Cộng Trừ Nhẩm Số Tròn Chục
//   - 'interval'    -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Cộng Số 2 Chữ Số Không Nhớ
//   - 'measurement' -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): Trừ Số 2 Chữ Số Không Nhớ
//   - 'remainder'   -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Toán Đố Phạm Vi 100 & Tổng Ôn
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
 * Helper 1: Cộng / Trừ Số Tròn Chục (bó chục = 10, Part-Whole Bar Model).
 * a, b là bội của 10 và > 0; total = a + b <= 100.
 */
function makeRoundTenBarQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labelA: string;
  labelB: string;
  wholeLabel: string;
  valA: number;
  valB: number;
  unknown: 'total' | 'partB' | 'partA';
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
    valA,
    valB,
    unknown,
    unit,
    iconA,
    iconB,
    colorA = '#0284C7',
    colorB = '#F59E0B',
    hint,
    explanation,
  } = params;

  const total = valA + valB;
  const ans = unknown === 'total' ? total : unknown === 'partB' ? valB : valA;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 10 <= 100 ? ans + 10 : Math.max(10, ans - 20),
    Math.max(10, ans - 10),
    ans + 20 <= 100 ? ans + 20 : Math.max(10, ans - 30),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const unitsA = Math.max(1, Math.round(valA / 10));
  const unitsB = Math.max(1, Math.round(valB / 10));

  const barA = makeBarSpec({
    id: 'partA',
    label: labelA,
    units: unitsA,
    unitValue: 10,
    displayValue: unknown === 'partA' ? '?' : `${valA}${unitSuffix}`,
    isUnknown: unknown === 'partA',
    color: colorA,
  });

  const barB = makeBarSpec({
    id: 'partB',
    label: labelB,
    units: unitsB,
    unitValue: 10,
    displayValue: unknown === 'partB' ? '?' : `${valB}${unitSuffix}`,
    isUnknown: unknown === 'partB',
    color: colorB,
  });

  const guidedLatexSteps =
    unknown === 'total'
      ? [`\\text{${wholeLabel}} = ${valA} \\;?\\; ${valB}`, `\\text{Kết quả} = ?`]
      : unknown === 'partB'
      ? [`\\text{${labelB}} = ${total} \\;?\\; ${valA}`, `\\text{Kết quả} = ?`]
      : [`\\text{${labelA}} = ${total} \\;?\\; ${valB}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'total'
      ? [`${valA} + ${valB} = ${total}\\text{${unitSuffix}}`]
      : unknown === 'partB'
      ? [`${total} - ${valA} = ${valB}\\text{${unitSuffix}}`]
      : [`${total} - ${valB} = ${valA}\\text{${unitSuffix}}`];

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
      `Sơ đồ Bó Chục: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Mỗi bó gồm 1 chục (10). Gộp hoặc tách các bó chục để tính nhẩm nhanh.',
        interactiveRule: unknown === 'total' ? 'Gộp số chục rồi viết thêm chữ số 0' : 'Bớt số chục rồi viết thêm chữ số 0',
        groups: [
          makeGroup('gA', labelA, iconA, unitsA, 10, colorA, {
            isUnknown: unknown === 'partA',
            hideCountBeforeSolve: unknown === 'partA',
            showUnitValueBeforeSolve: true,
          }),
          makeGroup('gB', labelB, iconB, unitsB, 10, colorB, {
            isUnknown: unknown === 'partB',
            hideCountBeforeSolve: unknown === 'partB',
            showUnitValueBeforeSolve: true,
          }),
        ],
      },
      {
        kind: 'bar_model',
        family: 'part_whole',
        unitReferenceValue: 10,
        unitName: unit || 'đơn vị',
        bars: [barA, barB],
        totalBracket: {
          targetBarIds: ['partA', 'partB'],
          numericValue: total,
          displayLabel: unknown === 'total' ? `${wholeLabel}: ?` : `${wholeLabel}: ${total}${unitSuffix}`,
          isUnknown: unknown === 'total',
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
 * Helper 2: Dãy số nhảy bước đều (Sequence Pattern — cộng/trừ chục hoặc đơn vị).
 */
function makeJumpSequenceQuestion(params: {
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
  const { id, stage, skillDomain, prompt, terms, missingIndex, ruleHint, unit = '', icon = '🐰', hint, explanation } = params;
  const ans = terms[missingIndex];
  const step = terms[1] - terms[0];
  const stepStr = step >= 0 ? `+${step}` : `${step}`;
  const stepLabels = terms.slice(0, -1).map(() => stepStr);
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + Math.abs(step),
    Math.max(1, ans - Math.abs(step)),
    ans + (Math.abs(step) === 10 ? 20 : 2),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const prevVal = missingIndex > 0 ? terms[missingIndex - 1] : terms[1];
  const absStep = Math.abs(step);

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
      `Quy luật dãy số (${stepStr})`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: `Quan sát bước nhảy đều giữa các số liên tiếp để tìm số ở dấu ?.`,
        interactiveRule: ruleHint,
        groups: [
          makeGroup('gStart', 'Số đầu', icon, 1, terms[0], '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${terms[0]}`,
          }),
          makeGroup('gAns', 'Số cần tìm', '🎯', 1, ans, '#F59E0B', {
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
          `\\text{Số cần tìm} = ${prevVal} \\;?\\; ${absStep}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [
          step >= 0
            ? `${prevVal} + ${absStep} = ${ans}\\text{${unitSuffix}}`
            : `${prevVal} - ${absStep} = ${ans}\\text{${unitSuffix}}`,
        ],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 3: Bảng Giá Trị Hàng (Place Value Chart — Cộng/Trừ số có 2 chữ số không nhớ).
 */
function makePlaceValueAddSubQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  a: number;
  b: number;
  operation: 'add' | 'subtract';
  unit?: string;
  labelA?: string;
  labelB?: string;
  iconA?: string;
  iconB?: string;
  highlightPlace?: 'tens' | 'ones';
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    a,
    b,
    operation,
    unit = '',
    labelA = 'Số thứ nhất',
    labelB = 'Số thứ hai',
    iconA = '🟦',
    iconB = '🟨',
    highlightPlace = 'ones',
    hint,
    explanation,
  } = params;

  const ans = operation === 'add' ? a + b : a - b;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1 <= 100 ? ans + 1 : ans - 2,
    Math.max(1, ans - 1),
    ans + 10 <= 100 ? ans + 10 : Math.max(1, ans - 10),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const opWord = operation === 'add' ? 'Cộng' : 'Trừ';
  const signLatex = operation === 'add' ? '+' : '-';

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
      `Bảng Chục – Đơn vị: ${opWord} không nhớ`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: `${opWord} hàng đơn vị với hàng đơn vị, hàng chục với hàng chục.`,
        interactiveRule: 'Đặt tính thẳng cột: Đơn vị thẳng đơn vị, Chục thẳng chục',
        groups: [
          makeGroup('gA', labelA, iconA, 1, a, '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${a}`,
          }),
          makeGroup('gB', labelB, iconB, 1, b, '#F59E0B', {
            displayMode: 'measurement',
            beforeSolveBadge: `${b}`,
          }),
        ],
      },
      {
        kind: 'place_value_chart',
        mode: 'add_sub',
        primaryNumber: a,
        secondaryNumber: b,
        operation,
        highlightPlace,
        expectedResult: ans,
        hideResultBeforeSolve: true,
        chartHint: `${opWord} thẳng cột: hàng đơn vị trước, hàng chục sau`,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Kết quả} = ${a} \\;?\\; ${b}`,
          `\\text{Đáp số} = ?`,
        ],
        fullLatexSteps: [`${a} ${signLatex} ${b} = ${ans}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 4: Sơ đồ Thanh Phần – Tổng phạm vi 100 (dùng cho toán đố cộng/trừ & tìm số chưa biết).
 * Dùng units: 1, unitValue: val để thanh luôn gọn đẹp trên màn hình.
 */
function makePartWhole100Question(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labelA: string;
  labelB: string;
  wholeLabel: string;
  valA: number;
  valB: number;
  unknown: 'total' | 'partB' | 'partA';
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
    valA,
    valB,
    unknown,
    unit,
    iconA,
    iconB,
    colorA = '#0284C7',
    colorB = '#F59E0B',
    hint,
    explanation,
  } = params;

  const total = valA + valB;
  const ans = unknown === 'total' ? total : unknown === 'partB' ? valB : valA;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1 <= 100 ? ans + 1 : ans - 2,
    Math.max(1, ans - 1),
    ans + 10 <= 100 ? ans + 10 : Math.max(1, ans - 10),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const barA = makeBarSpec({
    id: 'partA',
    label: labelA,
    units: 1,
    unitValue: valA,
    displayValue: unknown === 'partA' ? '?' : `${valA}${unitSuffix}`,
    isUnknown: unknown === 'partA',
    color: colorA,
  });

  const barB = makeBarSpec({
    id: 'partB',
    label: labelB,
    units: 1,
    unitValue: valB,
    displayValue: unknown === 'partB' ? '?' : `${valB}${unitSuffix}`,
    isUnknown: unknown === 'partB',
    color: colorB,
  });

  const guidedLatexSteps =
    unknown === 'total'
      ? [`\\text{${wholeLabel}} = ${valA} \\;?\\; ${valB}`, `\\text{Kết quả} = ?`]
      : unknown === 'partB'
      ? [`\\text{${labelB}} = ${total} \\;?\\; ${valA}`, `\\text{Kết quả} = ?`]
      : [`\\text{${labelA}} = ${total} \\;?\\; ${valB}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'total'
      ? [`${valA} + ${valB} = ${total}\\text{${unitSuffix}}`]
      : unknown === 'partB'
      ? [`${total} - ${valA} = ${valB}\\text{${unitSuffix}}`]
      : [`${total} - ${valB} = ${valA}\\text{${unitSuffix}}`];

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
      `Sơ đồ Phần – Tổng: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Quan sát phần đã biết và toàn thể để chọn phép cộng hoặc phép trừ.',
        interactiveRule: unknown === 'total' ? 'Toàn thể = Phần 1 + Phần 2' : 'Một phần = Toàn thể − Phần kia',
        groups: [
          makeGroup('gA', labelA, iconA, 1, valA, colorA, {
            displayMode: 'measurement',
            isUnknown: unknown === 'partA',
            hideCountBeforeSolve: unknown === 'partA',
            beforeSolveBadge: unknown === 'partA' ? '?' : `${valA}`,
          }),
          makeGroup('gB', labelB, iconB, 1, valB, colorB, {
            displayMode: 'measurement',
            isUnknown: unknown === 'partB',
            hideCountBeforeSolve: unknown === 'partB',
            beforeSolveBadge: unknown === 'partB' ? '?' : `${valB}`,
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
          numericValue: total,
          displayLabel: unknown === 'total' ? `${wholeLabel}: ?` : `${wholeLabel}: ${total}${unitSuffix}`,
          isUnknown: unknown === 'total',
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
 * Helper 5: Bài toán 2 bước (3 thanh Part-Whole: cộng 3 số hoặc trừ liên tiếp).
 */
function makeTwoStep100Question(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labels: [string, string, string];
  values: [number, number, number];
  unknown: 'total' | 'third';
  icons: [string, string, string];
  wholeLabel: string;
  unit: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, labels, values, unknown, icons, wholeLabel, unit, hint, explanation } = params;
  const [v1, v2, v3] = values;
  const total = v1 + v2 + v3;
  const ans = unknown === 'total' ? total : v3;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 10 <= 100 ? ans + 10 : Math.max(1, ans - 10),
    Math.max(1, ans - 2),
    ans + 2 <= 100 ? ans + 2 : Math.max(1, ans - 4),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const colors: [string, string, string] = ['#0284C7', '#F59E0B', '#10B981'];
  const bars = [0, 1, 2].map((idx) =>
    makeBarSpec({
      id: `p${idx + 1}`,
      label: labels[idx],
      units: 1,
      unitValue: values[idx],
      displayValue: unknown === 'third' && idx === 2 ? '?' : `${values[idx]}${unitSuffix}`,
      isUnknown: unknown === 'third' && idx === 2,
      color: colors[idx],
    })
  );

  const guidedLatexSteps =
    unknown === 'total'
      ? [`\\text{${wholeLabel}} = ${v1} \\;?\\; ${v2} \\;?\\; ${v3}`, `\\text{Kết quả} = ?`]
      : [`\\text{${labels[2]}} = ${total} \\;?\\; ${v1} \\;?\\; ${v2}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'total'
      ? [`${v1} + ${v2} = ${v1 + v2}`, `${v1 + v2} + ${v3} = ${total}\\text{${unitSuffix}}`]
      : [`${total} - ${v1} = ${total - v1}`, `${total - v1} - ${v2} = ${v3}\\text{${unitSuffix}}`];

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
      `Tính 2 bước: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Thực hiện lần lượt từ trái sang phải để tìm đáp số chính xác.',
        interactiveRule: unknown === 'total' ? 'Cộng lần lượt 3 phần' : 'Lấy ban đầu bớt lần 1 rồi bớt tiếp lần 2',
        groups: [0, 1, 2].map((idx) =>
          makeGroup(`g${idx + 1}`, labels[idx], icons[idx], 1, values[idx], colors[idx], {
            displayMode: 'measurement',
            isUnknown: unknown === 'third' && idx === 2,
            hideCountBeforeSolve: unknown === 'third' && idx === 2,
            beforeSolveBadge: unknown === 'third' && idx === 2 ? '?' : `${values[idx]}`,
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
          numericValue: total,
          displayLabel: unknown === 'total' ? `${wholeLabel}: ?` : `${wholeLabel}: ${total}${unitSuffix}`,
          isUnknown: unknown === 'total',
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
 * Helper 6: Sơ đồ So Sánh Hơn – Kém phạm vi 100 (Comparison Bar Model).
 */
function makeComparison100Question(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  longerLabel: string;
  shorterLabel: string;
  longerVal: number;
  shorterVal: number;
  unknown: 'diff' | 'shorter' | 'longer';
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
  const ans = unknown === 'diff' ? diff : unknown === 'shorter' ? shorterVal : longerVal;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1 <= 100 ? ans + 1 : ans - 2,
    Math.max(1, ans - 1),
    ans + 10 <= 100 ? ans + 10 : Math.max(1, ans - 10),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const barLonger = makeBarSpec({
    id: 'longer',
    label: longerLabel,
    units: 1,
    unitValue: longerVal,
    displayValue: unknown === 'longer' ? '?' : `${longerVal}${unitSuffix}`,
    isUnknown: unknown === 'longer',
    color: '#0284C7',
  });

  const barShorter = makeBarSpec({
    id: 'shorter',
    label: shorterLabel,
    units: 1,
    unitValue: shorterVal,
    displayValue: unknown === 'shorter' ? '?' : `${shorterVal}${unitSuffix}`,
    isUnknown: unknown === 'shorter',
    color: '#10B981',
  });

  const guidedLatexSteps =
    unknown === 'diff'
      ? [`\\text{Hơn kém} = ${longerVal} \\;?\\; ${shorterVal}`, `\\text{Kết quả} = ?`]
      : unknown === 'shorter'
      ? [`\\text{${shorterLabel}} = ${longerVal} \\;?\\; ${diff}`, `\\text{Kết quả} = ?`]
      : [`\\text{${longerLabel}} = ${shorterVal} \\;?\\; ${diff}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'diff'
      ? [`${longerVal} - ${shorterVal} = ${diff}\\text{${unitSuffix}}`]
      : unknown === 'shorter'
      ? [`${longerVal} - ${diff} = ${shorterVal}\\text{${unitSuffix}}`]
      : [`${shorterVal} + ${diff} = ${longerVal}\\text{${unitSuffix}}`];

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
        actionPrompt: 'So sánh hai thanh độ dài để xác định phần nhiều hơn – ít hơn.',
        interactiveRule:
          unknown === 'diff'
            ? 'Phần hơn kém = Số lớn − Số bé'
            : unknown === 'shorter'
            ? 'Số bé = Số lớn − Phần ít hơn'
            : 'Số lớn = Số bé + Phần nhiều hơn',
        groups: [
          makeGroup('gL', longerLabel, iconLonger, 1, longerVal, '#0284C7', {
            displayMode: 'measurement',
            isUnknown: unknown === 'longer',
            hideCountBeforeSolve: unknown === 'longer',
            beforeSolveBadge: unknown === 'longer' ? '?' : `${longerVal}`,
          }),
          makeGroup('gS', shorterLabel, iconShorter, 1, shorterVal, '#10B981', {
            displayMode: 'measurement',
            isUnknown: unknown === 'shorter',
            hideCountBeforeSolve: unknown === 'shorter',
            beforeSolveBadge: unknown === 'shorter' ? '?' : `${shorterVal}`,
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
          displayLabel: unknown === 'diff' ? 'Hơn kém: ?' : `Hơn kém ${diff}${unitSuffix}`,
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
 * Helper 7: Biểu đồ độ dài / số lượng (Measurement Lab `length_chart`).
 */
function makeChart100Question(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labelA: string;
  valA: number;
  labelB: string;
  valB: number;
  operation: 'add' | 'subtract';
  unit: string;
  icon?: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, labelA, valA, labelB, valB, operation, unit, icon = '📏', hint, explanation } = params;
  const ans = operation === 'add' ? valA + valB : valA - valB;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1 <= 100 ? ans + 1 : ans - 2,
    Math.max(1, ans - 1),
    ans + 10 <= 100 ? ans + 10 : Math.max(1, ans - 10),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const signLatex = operation === 'add' ? '+' : '-';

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
      `Biểu đồ đo: ${labelA} & ${labelB}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Đọc số đo trên biểu đồ rồi tính kết quả.',
        interactiveRule: operation === 'add' ? 'Tổng độ dài = Phần 1 + Phần 2' : 'Độ dài còn lại = Ban đầu − Phần bớt',
        groups: [
          makeGroup('gA', labelA, icon, 1, valA, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: `${valA}` }),
          makeGroup('gB', labelB, icon, 1, valB, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: `${valB}` }),
        ],
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation: 'chart_target_value',
        operands: [valA, valB],
        expectedNumericResult: ans,
        resultUnit: unit || 'đơn vị',
        chartItems: [
          { label: labelA, value: valA, unit: unit || 'đơn vị', color: '#0284C7' },
          { label: labelB, value: valB, unit: unit || 'đơn vị', color: '#F59E0B' },
          { label: 'Kết quả', value: ans, unit: unit || 'đơn vị', color: '#10B981', masked: true },
        ],
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [`\\text{Kết quả} = ${valA} \\;?\\; ${valB}`, `\\text{Đáp số} = ?`],
        fullLatexSteps: [`${valA} ${signLatex} ${valB} = ${ans}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1–4): CỘNG TRỪ NHẨM SỐ TRÒN CHỤC ('bar_model')
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Cộng Nhẩm Các Số Tròn Chục (20 + 30, 50 + 40)',
    topicTag: 'Cộng số tròn chục',
    goals: [
      'Hiểu bản chất cộng số tròn chục: 2 chục + 3 chục = 5 chục (50)',
      'Tính nhẩm nhanh các phép cộng số tròn chục trong phạm vi 100',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Trừ Nhẩm Các Số Tròn Chục (80 − 30, 90 − 40)',
    topicTag: 'Trừ số tròn chục',
    goals: [
      'Hiểu bản chất trừ số tròn chục: 8 chục − 3 chục = 5 chục (50)',
      'Tính nhẩm thành thạo các phép trừ số tròn chục trong phạm vi 100',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Cộng Trừ Liên Tiếp & Tìm Số Tròn Chục Còn Thiếu',
    topicTag: 'Tìm số tròn chục',
    goals: [
      'Tính được dãy phép tính cộng trừ 2 bước với các số tròn chục',
      'Tìm số tròn chục còn thiếu trong phép tính ? + 30 = 70 hoặc 80 − ? = 50',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: Toán Đố Với Số Tròn Chục Trong Phạm Vi 100',
    topicTag: 'Toán đố tròn chục',
    goals: [
      'Đọc hiểu đề toán thực tế có dữ kiện là các số tròn chục',
      'Dùng Sơ đồ Bó Chục để giải toán thêm vào, bớt đi trong phạm vi 100',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const d = `g1-s9-d${day}`;
  if (day === 1) {
    return [
      makeRoundTenBarQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 10 + 20 = ?',
        labelA: '1 chục', labelB: '2 chục', wholeLabel: 'Tổng',
        valA: 10, valB: 20, unknown: 'total', unit: '', iconA: '🟦', iconB: '🟨',
        hint: '1 chục + 2 chục = 3 chục.', explanation: ['10 + 20 = 30.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 20 + 30 = ?',
        labelA: '2 chục', labelB: '3 chục', wholeLabel: 'Tổng',
        valA: 20, valB: 30, unknown: 'total', unit: '', iconA: '🟦', iconB: '🟨',
        hint: '2 chục + 3 chục = 5 chục.', explanation: ['20 + 30 = 50.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Hộp thứ nhất có 30 bút màu, hộp thứ hai có 20 bút màu. Hỏi cả hai hộp có tất cả bao nhiêu bút màu?',
        labelA: 'Hộp 1', labelB: 'Hộp 2', wholeLabel: 'Tất cả',
        valA: 30, valB: 20, unknown: 'total', unit: 'bút màu', iconA: '🖍️', iconB: '✏️',
        hint: '3 chục + 2 chục = 5 chục.', explanation: ['30 + 20 = 50 bút màu.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Rổ đỏ có 40 quả cam, rổ xanh có 30 quả cam. Hỏi cả hai rổ có bao nhiêu quả cam?',
        labelA: 'Rổ đỏ', labelB: 'Rổ xanh', wholeLabel: 'Tất cả',
        valA: 40, valB: 30, unknown: 'total', unit: 'quả cam', iconA: '🍊', iconB: '🍋',
        hint: '4 chục + 3 chục = 7 chục.', explanation: ['40 + 30 = 70 quả cam.'],
      }),
      makeJumpSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Đếm thêm 10 mỗi bước để tìm số ở dấu ?: 20, 30, 40, ?',
        terms: [20, 30, 40, 50], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 10',
        hint: '40 thêm 10 bằng 50.', explanation: ['40 + 10 = 50.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 50 + 40 = ?',
        labelA: '5 chục', labelB: '4 chục', wholeLabel: 'Tổng',
        valA: 50, valB: 40, unknown: 'total', unit: '', iconA: '🟦', iconB: '🟨',
        hint: '5 chục + 4 chục = 9 chục.', explanation: ['50 + 40 = 90.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 40 + 40 = ?',
        labelA: '4 chục', labelB: '4 chục', wholeLabel: 'Tổng',
        valA: 40, valB: 40, unknown: 'total', unit: '', iconA: '🟦', iconB: '🟨',
        hint: '4 chục + 4 chục = 8 chục.', explanation: ['40 + 40 = 80.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 60 + 20 = ?',
        labelA: '6 chục', labelB: '2 chục', wholeLabel: 'Tổng',
        valA: 60, valB: 20, unknown: 'total', unit: '', iconA: '🟦', iconB: '🟨',
        hint: '6 chục + 2 chục = 8 chục.', explanation: ['60 + 20 = 80.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 70 + 30 = ?',
        labelA: '7 chục', labelB: '3 chục', wholeLabel: 'Tổng',
        valA: 70, valB: 30, unknown: 'total', unit: '', iconA: '🟦', iconB: '🟨',
        hint: '7 chục + 3 chục = 10 chục = 100.', explanation: ['70 + 30 = 100.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 20 + 30 + 10 = ?',
        labels: ['Số 1', 'Số 2', 'Số 3'], values: [20, 30, 10], unknown: 'total',
        icons: ['🟦', '🟨', '🟩'], wholeLabel: 'Tổng', unit: '',
        hint: '20 + 30 = 50, rồi 50 + 10 = 60.', explanation: ['20 + 30 = 50', '50 + 10 = 60.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Ba bạn An, Bình, Chi lần lượt gấp được 30, 20 và 40 ngôi sao giấy. Hỏi cả ba bạn gấp được tất cả bao nhiêu ngôi sao?',
        labels: ['An', 'Bình', 'Chi'], values: [30, 20, 40], unknown: 'total',
        icons: ['⭐', '🌟', '✨'], wholeLabel: 'Tất cả', unit: 'ngôi sao',
        hint: '30 + 20 = 50, rồi 50 + 40 = 90.', explanation: ['30 + 20 + 40 = 90 ngôi sao.'],
      }),
    ];
  }

  if (day === 2) {
    return [
      makeRoundTenBarQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 40 − 10 = ?',
        labelA: 'Bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 10, valB: 30, unknown: 'partB', unit: '', iconA: '🟨', iconB: '🟦',
        hint: '4 chục bớt 1 chục còn 3 chục.', explanation: ['40 − 10 = 30.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 50 − 20 = ?',
        labelA: 'Bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 20, valB: 30, unknown: 'partB', unit: '', iconA: '🟨', iconB: '🟦',
        hint: '5 chục bớt 2 chục còn 3 chục.', explanation: ['50 − 20 = 30.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Có 60 viên bi, bé cho bạn 20 viên bi. Hỏi bé còn lại bao nhiêu viên bi?',
        labelA: 'Cho bạn', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 20, valB: 40, unknown: 'partB', unit: 'viên bi', iconA: '🔵', iconB: '🔮',
        hint: '6 chục − 2 chục = 4 chục.', explanation: ['60 − 20 = 40 viên bi.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Cửa hàng có 80 cái bánh, đã bán 30 cái bánh. Hỏi cửa hàng còn lại bao nhiêu cái bánh?',
        labelA: 'Đã bán', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 30, valB: 50, unknown: 'partB', unit: 'cái bánh', iconA: '🍪', iconB: '🧁',
        hint: '8 chục − 3 chục = 5 chục.', explanation: ['80 − 30 = 50 cái bánh.'],
      }),
      makeJumpSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Đếm lùi 10 mỗi bước để tìm số ở dấu ?: 90, 80, 70, ?',
        terms: [90, 80, 70, 60], missingIndex: 3, ruleHint: 'Mỗi bước giảm đi 10',
        hint: '70 bớt 10 còn 60.', explanation: ['70 − 10 = 60.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 90 − 40 = ?',
        labelA: 'Bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 40, valB: 50, unknown: 'partB', unit: '', iconA: '🟨', iconB: '🟦',
        hint: '9 chục − 4 chục = 5 chục.', explanation: ['90 − 40 = 50.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 70 − 50 = ?',
        labelA: 'Bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 50, valB: 20, unknown: 'partB', unit: '', iconA: '🟨', iconB: '🟦',
        hint: '7 chục − 5 chục = 2 chục.', explanation: ['70 − 50 = 20.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 80 − 60 = ?',
        labelA: 'Bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 60, valB: 20, unknown: 'partB', unit: '', iconA: '🟨', iconB: '🟦',
        hint: '8 chục − 6 chục = 2 chục.', explanation: ['80 − 60 = 20.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 100 − 30 = ?',
        labelA: 'Bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 30, valB: 70, unknown: 'partB', unit: '', iconA: '🟨', iconB: '🟦',
        hint: '10 chục − 3 chục = 7 chục.', explanation: ['100 − 30 = 70.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 90 − 20 − 30 = ?',
        labels: ['Bớt lần 1', 'Bớt lần 2', 'Còn lại'], values: [20, 30, 40], unknown: 'third',
        icons: ['🟨', '🟧', '🟦'], wholeLabel: 'Ban đầu', unit: '',
        hint: '90 − 20 = 70, rồi 70 − 30 = 40.', explanation: ['90 − 20 = 70', '70 − 30 = 40.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Cuộn dây dài 100 cm. Chú thợ cắt lần thứ nhất 30 cm, lần thứ hai cắt 40 cm. Hỏi cuộn dây còn lại dài bao nhiêu cm?',
        labels: ['Cắt lần 1', 'Cắt lần 2', 'Còn lại'], values: [30, 40, 30], unknown: 'third',
        icons: ['✂️', '✂️', '📏'], wholeLabel: 'Ban đầu', unit: 'cm',
        hint: '100 − 30 = 70, rồi 70 − 40 = 30.', explanation: ['100 − 30 − 40 = 30 cm.'],
      }),
    ];
  }

  if (day === 3) {
    return [
      makeRoundTenBarQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tìm số tròn chục còn thiếu: 20 + ? = 50',
        labelA: 'Số đã biết', labelB: 'Cần tìm', wholeLabel: 'Tổng',
        valA: 20, valB: 30, unknown: 'partB', unit: '', iconA: '🟦', iconB: '❓',
        hint: '50 − 20 = 30.', explanation: ['Vì 20 + 30 = 50 nên số cần tìm là 30.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tìm số tròn chục còn thiếu: ? + 30 = 70',
        labelA: 'Cần tìm', labelB: 'Số đã biết', wholeLabel: 'Tổng',
        valA: 40, valB: 30, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟦',
        hint: '70 − 30 = 40.', explanation: ['Vì 40 + 30 = 70 nên số cần tìm là 40.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Tìm số tròn chục còn thiếu: 80 − ? = 50',
        labelA: 'Số bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 30, valB: 50, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟦',
        hint: '80 − 50 = 30.', explanation: ['Vì 80 − 30 = 50 nên số cần tìm là 30.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Tìm số tròn chục còn thiếu: 90 − ? = 20',
        labelA: 'Số bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 70, valB: 20, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟦',
        hint: '90 − 20 = 70.', explanation: ['Vì 90 − 70 = 20 nên số cần tìm là 70.'],
      }),
      makeJumpSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Tìm số tròn chục tiếp theo của dãy: 10, 30, 50, ?',
        terms: [10, 30, 50, 70], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 20',
        hint: '50 thêm 20 bằng 70.', explanation: ['50 + 20 = 70.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tìm số thích hợp điền vào dấu ?: ? − 20 = 40',
        labelA: 'Đã bớt', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 20, valB: 40, unknown: 'total', unit: '', iconA: '🟨', iconB: '🟦',
        hint: 'Lấy 40 + 20 = 60.', explanation: ['Vì 60 − 20 = 40 nên số cần tìm là 60.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tìm số thích hợp điền vào dấu ?: ? − 30 = 50',
        labelA: 'Đã bớt', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 30, valB: 50, unknown: 'total', unit: '', iconA: '🟨', iconB: '🟦',
        hint: 'Lấy 50 + 30 = 80.', explanation: ['Vì 80 − 30 = 50 nên số cần tìm là 80.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tìm số thích hợp điền vào dấu ?: 40 + ? = 100',
        labelA: 'Số đã biết', labelB: 'Cần tìm', wholeLabel: 'Tổng',
        valA: 40, valB: 60, unknown: 'partB', unit: '', iconA: '🟦', iconB: '❓',
        hint: '100 − 40 = 60.', explanation: ['Vì 40 + 60 = 100 nên số cần tìm là 60.'],
      }),
      makeRoundTenBarQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 30 + 60 = ?',
        labelA: '3 chục', labelB: '6 chục', wholeLabel: 'Tổng',
        valA: 30, valB: 60, unknown: 'total', unit: '', iconA: '🟦', iconB: '🟨',
        hint: '3 chục + 6 chục = 9 chục.', explanation: ['30 + 60 = 90.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 80 − 30 − 10 = ?',
        labels: ['Bớt 30', 'Bớt 10', 'Còn lại'], values: [30, 10, 40], unknown: 'third',
        icons: ['🟨', '🟧', '🟦'], wholeLabel: 'Ban đầu', unit: '',
        hint: '80 − 30 = 50, rồi 50 − 10 = 40.', explanation: ['80 − 30 − 10 = 40.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 10 + 40 + 50 = ?',
        labels: ['Số 1', 'Số 2', 'Số 3'], values: [10, 40, 50], unknown: 'total',
        icons: ['🟦', '🟨', '🟩'], wholeLabel: 'Tổng', unit: '',
        hint: '10 + 40 = 50, rồi 50 + 50 = 100.', explanation: ['10 + 40 + 50 = 100.'],
      }),
    ];
  }

  // Ngày 4: Toán đố với số tròn chục
  return [
    makeRoundTenBarQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Lớp 1A trồng được 20 cây hoa, lớp 1B trồng được 30 cây hoa. Hỏi cả hai lớp trồng được bao nhiêu cây hoa?',
      labelA: 'Lớp 1A', labelB: 'Lớp 1B', wholeLabel: 'Tất cả',
      valA: 20, valB: 30, unknown: 'total', unit: 'cây hoa', iconA: '🌷', iconB: '🌼',
      hint: 'Lấy 20 + 30.', explanation: ['20 + 30 = 50 cây hoa.'],
    }),
    makeRoundTenBarQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Mẹ mua 50 quả trứng, mẹ biếu bà 20 quả trứng. Hỏi mẹ còn lại bao nhiêu quả trứng?',
      labelA: 'Biếu bà', labelB: 'Còn lại', wholeLabel: 'Mẹ mua',
      valA: 20, valB: 30, unknown: 'partB', unit: 'quả trứng', iconA: '🥚', iconB: '🧺',
      hint: 'Lấy 50 − 20.', explanation: ['50 − 20 = 30 quả trứng.'],
    }),
    makeRoundTenBarQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Thư viện có 40 quyển truyện tranh và 50 quyển truyện cổ tích. Hỏi thư viện có tất cả bao nhiêu quyển truyện?',
      labelA: 'Truyện tranh', labelB: 'Cổ tích', wholeLabel: 'Tất cả',
      valA: 40, valB: 50, unknown: 'total', unit: 'quyển truyện', iconA: '📘', iconB: '📕',
      hint: '40 + 50 = 90.', explanation: ['40 + 50 = 90 quyển truyện.'],
    }),
    makeRoundTenBarQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Trên sân có 70 quả bóng. Cô giáo cất vào tủ 30 quả bóng. Hỏi trên sân còn lại bao nhiêu quả bóng?',
      labelA: 'Cất tủ', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 30, valB: 40, unknown: 'partB', unit: 'quả bóng', iconA: '⚽', iconB: '🏀',
      hint: '70 − 30 = 40.', explanation: ['70 − 30 = 40 quả bóng.'],
    }),
    makeChart100Question({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Băng giấy xanh dài 30 cm, băng giấy đỏ dài 40 cm. Hỏi nối hai băng giấy lại thì dài tất cả bao nhiêu cm?',
      labelA: 'Băng xanh', valA: 30, labelB: 'Băng đỏ', valB: 40,
      operation: 'add', unit: 'cm',
      hint: '30 + 40 = 70 cm.', explanation: ['30 + 40 = 70 cm.'],
    }),
    makeRoundTenBarQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bác nông dân thu hoạch được 90 kg khoai, bác đã bán 50 kg. Hỏi bác còn lại bao nhiêu kg khoai?',
      labelA: 'Đã bán', labelB: 'Còn lại', wholeLabel: 'Thu hoạch',
      valA: 50, valB: 40, unknown: 'partB', unit: 'kg', iconA: '🥔', iconB: '🧺',
      hint: '90 − 50 = 40.', explanation: ['90 − 50 = 40 kg.'],
    }),
    makeRoundTenBarQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé Lan gấp được 30 con hạc giấy. Sau khi gấp thêm một số con nữa, bé có tất cả 80 con hạc. Hỏi bé đã gấp thêm bao nhiêu con hạc?',
      labelA: 'Ban đầu', labelB: 'Gấp thêm', wholeLabel: 'Tất cả',
      valA: 30, valB: 50, unknown: 'partB', unit: 'con hạc', iconA: '🦢', iconB: '❓',
      hint: '80 − 30 = 50.', explanation: ['80 − 30 = 50 con hạc.'],
    }),
    makeRoundTenBarQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Hộp có một số viên phấn. Cô giáo lấy ra 20 viên phấn thì trong hộp còn lại 60 viên phấn. Hỏi lúc đầu hộp có bao nhiêu viên phấn?',
      labelA: 'Lấy ra', labelB: 'Còn lại', wholeLabel: 'Lúc đầu',
      valA: 20, valB: 60, unknown: 'total', unit: 'viên phấn', iconA: '🖍️', iconB: '📦',
      hint: 'Lúc đầu = 20 + 60.', explanation: ['20 + 60 = 80 viên phấn.'],
    }),
    makeChart100Question({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Sợi dây dài 80 cm, bé cắt bớt 20 cm để gói quà. Hỏi sợi dây còn lại dài bao nhiêu cm?',
      labelA: 'Ban đầu', valA: 80, labelB: 'Cắt bớt', valB: 20,
      operation: 'subtract', unit: 'cm',
      hint: '80 − 20 = 60 cm.', explanation: ['80 − 20 = 60 cm.'],
    }),
    makeTwoStep100Question({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Vườn nhà bà có 100 quả bưởi. Tuần trước bà hái 20 quả, tuần này bà hái 30 quả. Hỏi trên cây còn lại bao nhiêu quả bưởi?',
      labels: ['Tuần trước', 'Tuần này', 'Còn lại'], values: [20, 30, 50], unknown: 'third',
      icons: ['🍈', '🍈', '🌳'], wholeLabel: 'Ban đầu', unit: 'quả bưởi',
      hint: '100 − 20 = 80, rồi 80 − 30 = 50.', explanation: ['100 − 20 − 30 = 50 quả bưởi.'],
    }),
    makeTwoStep100Question({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Cửa hàng nhập về 3 đợt sách: đợt 1 có 20 quyển, đợt 2 có 30 quyển, đợt 3 có 40 quyển. Hỏi cả 3 đợt nhập về bao nhiêu quyển sách?',
      labels: ['Đợt 1', 'Đợt 2', 'Đợt 3'], values: [20, 30, 40], unknown: 'total',
      icons: ['📘', '📗', '📙'], wholeLabel: 'Cả 3 đợt', unit: 'quyển sách',
      hint: '20 + 30 + 40 = 90.', explanation: ['20 + 30 = 50', '50 + 40 = 90 quyển sách.'],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): CỘNG SỐ 2 CHỮ SỐ KHÔNG NHỚ ('interval')
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Cộng Số 2 Chữ Số Với Số 1 Chữ Số Không Nhớ (32 + 4)',
    topicTag: 'Cộng 2 chữ số + 1 chữ số',
    goals: [
      'Cộng đúng hàng đơn vị với hàng đơn vị, giữ nguyên hàng chục (32 + 4 = 36)',
      'Đặt tính thẳng cột và tính nhẩm nhanh các phép cộng không nhớ',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Cộng Số 2 Chữ Số Với Số Tròn Chục (24 + 30)',
    topicTag: 'Cộng với số tròn chục',
    goals: [
      'Cộng đúng hàng chục với hàng chục, giữ nguyên hàng đơn vị (24 + 30 = 54)',
      'Áp dụng chiến lược đếm thêm chục nhanh trong phạm vi 100',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Đặt Tính Cộng Hai Số 2 Chữ Số Không Nhớ (23 + 15, 41 + 26)',
    topicTag: 'Cộng 2 số có 2 chữ số',
    goals: [
      'Thành thạo quy tắc đặt tính thẳng cột: cộng đơn vị trước, cộng chục sau',
      'Thực hiện chính xác phép cộng hai số có 2 chữ số không nhớ trong phạm vi 100',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Tìm Số Còn Thiếu & Luyện Tập Cộng Không Nhớ Phạm Vi 100',
    topicTag: 'Luyện tập cộng phạm vi 100',
    goals: [
      'Củng cố cả 3 dạng cộng không nhớ (2cs+1cs, 2cs+tròn chục, 2cs+2cs)',
      'Giải bài toán tìm số còn thiếu và bài toán đố cộng không nhớ',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const d = `g1-s9-d${day}`;
  if (day === 6) {
    return [
      makePlaceValueAddSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tính: 32 + 4 = ?', a: 32, b: 4, operation: 'add', highlightPlace: 'ones',
        hint: '2 + 4 = 6, giữ nguyên 3 chục -> 36.', explanation: ['2 + 4 = 6', '32 + 4 = 36.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tính: 21 + 5 = ?', a: 21, b: 5, operation: 'add', highlightPlace: 'ones',
        hint: '1 + 5 = 6, giữ nguyên 2 chục -> 26.', explanation: ['1 + 5 = 6', '21 + 5 = 26.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tính: 43 + 6 = ?', a: 43, b: 6, operation: 'add', highlightPlace: 'ones',
        hint: '3 + 6 = 9, ghép với 4 chục được 49.', explanation: ['43 + 6 = 49.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Lớp 1A có 31 học sinh, có thêm 7 bạn mới chuyển tới. Hỏi lớp 1A có tất cả bao nhiêu học sinh?',
        a: 31, b: 7, operation: 'add', unit: 'học sinh', labelA: 'Ban đầu', labelB: 'Thêm mới', iconA: '🎒', iconB: '👧',
        hint: '1 + 7 = 8 -> 31 + 7 = 38.', explanation: ['31 + 7 = 38 học sinh.'],
      }),
      makeJumpSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Đếm thêm 2 mỗi bước để tìm số ở dấu ?: 41, 43, 45, ?',
        terms: [41, 43, 45, 47], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 2',
        hint: '45 + 2 = 47.', explanation: ['45 + 2 = 47.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính: 52 + 7 = ?', a: 52, b: 7, operation: 'add', highlightPlace: 'ones',
        hint: '2 + 7 = 9 -> 59.', explanation: ['52 + 7 = 59.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính: 64 + 5 = ?', a: 64, b: 5, operation: 'add', highlightPlace: 'ones',
        hint: '4 + 5 = 9 -> 69.', explanation: ['64 + 5 = 69.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính: 70 + 8 = ?', a: 70, b: 8, operation: 'add', highlightPlace: 'ones',
        hint: '0 + 8 = 8 -> 78.', explanation: ['70 + 8 = 78.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính: 83 + 5 = ?', a: 83, b: 5, operation: 'add', highlightPlace: 'ones',
        hint: '3 + 5 = 8 -> 88.', explanation: ['83 + 5 = 88.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Tính nhanh: 41 + 3 + 5 = ?',
        labels: ['Số 1', 'Số 2', 'Số 3'], values: [41, 3, 5], unknown: 'total',
        icons: ['🟦', '🟨', '🟩'], wholeLabel: 'Tổng', unit: '',
        hint: '41 + 3 = 44, rồi 44 + 5 = 49.', explanation: ['41 + 3 + 5 = 49.'],
      }),
      makePartWhole100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé có 52 viên bi, anh cho thêm 4 viên bi, bố cho thêm 3 viên bi nữa. Hỏi bé có tất cả bao nhiêu viên bi?',
        labelA: 'Ban đầu', labelB: 'Được cho thêm', wholeLabel: 'Tất cả',
        valA: 52, valB: 7, unknown: 'total', unit: 'viên bi', iconA: '🔮', iconB: '🔵',
        hint: 'Anh và bố cho thêm 4 + 3 = 7 viên; 52 + 7 = 59.', explanation: ['4 + 3 = 7', '52 + 7 = 59 viên bi.'],
      }),
    ];
  }

  if (day === 7) {
    return [
      makePlaceValueAddSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tính nhẩm: 24 + 30 = ?', a: 24, b: 30, operation: 'add', highlightPlace: 'tens',
        hint: '2 chục + 3 chục = 5 chục, giữ nguyên 4 đơn vị -> 54.', explanation: ['24 + 30 = 54.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tính nhẩm: 15 + 20 = ?', a: 15, b: 20, operation: 'add', highlightPlace: 'tens',
        hint: '1 chục + 2 chục = 3 chục, giữ nguyên 5 -> 35.', explanation: ['15 + 20 = 35.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tính nhẩm: 45 + 20 = ?', a: 45, b: 20, operation: 'add', highlightPlace: 'tens',
        hint: '4 chục + 2 chục = 6 chục -> 65.', explanation: ['45 + 20 = 65.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Kệ sách có 36 quyển sách. Cô thủ thư xếp thêm 40 quyển nữa. Hỏi kệ sách có tất cả bao nhiêu quyển sách?',
        a: 36, b: 40, operation: 'add', unit: 'quyển sách', labelA: 'Ban đầu', labelB: 'Xếp thêm', iconA: '📚', iconB: '📘', highlightPlace: 'tens',
        hint: '36 + 40 = 76.', explanation: ['36 + 40 = 76 quyển sách.'],
      }),
      makeJumpSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Đếm thêm 10 mỗi bước: 27, 37, 47, ?',
        terms: [27, 37, 47, 57], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 1 chục (10)',
        hint: '47 + 10 = 57.', explanation: ['47 + 10 = 57.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhẩm: 38 + 50 = ?', a: 38, b: 50, operation: 'add', highlightPlace: 'tens',
        hint: '3 chục + 5 chục = 8 chục -> 88.', explanation: ['38 + 50 = 88.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhẩm: 52 + 30 = ?', a: 52, b: 30, operation: 'add', highlightPlace: 'tens',
        hint: '5 chục + 3 chục = 8 chục -> 82.', explanation: ['52 + 30 = 82.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhẩm: 29 + 60 = ?', a: 29, b: 60, operation: 'add', highlightPlace: 'tens',
        hint: '2 chục + 6 chục = 8 chục -> 89.', explanation: ['29 + 60 = 89.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhẩm: 41 + 50 = ?', a: 41, b: 50, operation: 'add', highlightPlace: 'tens',
        hint: '4 chục + 5 chục = 9 chục -> 91.', explanation: ['41 + 50 = 91.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Tính nhanh: 23 + 30 + 20 = ?',
        labels: ['Số 1', 'Số 2', 'Số 3'], values: [23, 30, 20], unknown: 'total',
        icons: ['🟦', '🟨', '🟩'], wholeLabel: 'Tổng', unit: '',
        hint: '23 + 30 = 53, rồi 53 + 20 = 73.', explanation: ['23 + 30 + 20 = 73.'],
      }),
      makeChart100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Đoạn dây thứ nhất dài 34 cm, đoạn dây thứ hai dài 40 cm. Hỏi cả hai đoạn dây dài bao nhiêu cm?',
        labelA: 'Đoạn 1', valA: 34, labelB: 'Đoạn 2', valB: 40,
        operation: 'add', unit: 'cm',
        hint: '34 + 40 = 74 cm.', explanation: ['34 + 40 = 74 cm.'],
      }),
    ];
  }

  if (day === 8) {
    return [
      makePlaceValueAddSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Đặt tính rồi tính: 23 + 15 = ?', a: 23, b: 15, operation: 'add', highlightPlace: 'ones',
        hint: 'Đơn vị: 3 + 5 = 8; Chục: 2 + 1 = 3 -> 38.', explanation: ['3 + 5 = 8, 2 + 1 = 3', '23 + 15 = 38.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Đặt tính rồi tính: 41 + 26 = ?', a: 41, b: 26, operation: 'add', highlightPlace: 'ones',
        hint: 'Đơn vị: 1 + 6 = 7; Chục: 4 + 2 = 6 -> 67.', explanation: ['1 + 6 = 7, 4 + 2 = 6', '41 + 26 = 67.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Đặt tính rồi tính: 34 + 52 = ?', a: 34, b: 52, operation: 'add', highlightPlace: 'ones',
        hint: '4 + 2 = 6; 3 + 5 = 8 -> 86.', explanation: ['34 + 52 = 86.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trang trại có 32 con gà mái và 25 con gà trống. Hỏi trang trại có tất cả bao nhiêu con gà?',
        a: 32, b: 25, operation: 'add', unit: 'con gà', labelA: 'Gà mái', labelB: 'Gà trống', iconA: '🐔', iconB: '🐓',
        hint: '2 + 5 = 7; 3 + 2 = 5 -> 57.', explanation: ['32 + 25 = 57 con gà.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Đặt tính rồi tính: 53 + 24 = ?', a: 53, b: 24, operation: 'add', highlightPlace: 'ones',
        hint: '3 + 4 = 7; 5 + 2 = 7 -> 77.', explanation: ['53 + 24 = 77.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính: 61 + 37 = ?', a: 61, b: 37, operation: 'add', highlightPlace: 'ones',
        hint: '1 + 7 = 8; 6 + 3 = 9 -> 98.', explanation: ['61 + 37 = 98.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính: 42 + 45 = ?', a: 42, b: 45, operation: 'add', highlightPlace: 'ones',
        hint: '2 + 5 = 7; 4 + 4 = 8 -> 87.', explanation: ['42 + 45 = 87.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính: 27 + 51 = ?', a: 27, b: 51, operation: 'add', highlightPlace: 'ones',
        hint: '7 + 1 = 8; 2 + 5 = 7 -> 78.', explanation: ['27 + 51 = 78.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính: 35 + 64 = ?', a: 35, b: 64, operation: 'add', highlightPlace: 'ones',
        hint: '5 + 4 = 9; 3 + 6 = 9 -> 99.', explanation: ['35 + 64 = 99.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Tính: 21 + 13 + 34 = ?',
        labels: ['Số 1', 'Số 2', 'Số 3'], values: [21, 13, 34], unknown: 'total',
        icons: ['🟦', '🟨', '🟩'], wholeLabel: 'Tổng', unit: '',
        hint: '21 + 13 = 34, rồi 34 + 34 = 68.', explanation: ['21 + 13 = 34', '34 + 34 = 68.'],
      }),
      makePartWhole100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Lớp 1A thu gom được 43 vỏ hộp sữa, lớp 1B thu gom được 35 vỏ hộp sữa. Hỏi cả hai lớp thu gom được bao nhiêu vỏ hộp sữa?',
        labelA: 'Lớp 1A', labelB: 'Lớp 1B', wholeLabel: 'Cả hai lớp',
        valA: 43, valB: 35, unknown: 'total', unit: 'vỏ hộp', iconA: '🥛', iconB: '📦',
        hint: '43 + 35 = 78.', explanation: ['43 + 35 = 78 vỏ hộp.'],
      }),
    ];
  }

  // Ngày 9: Tìm số còn thiếu & luyện tập cộng không nhớ
  return [
    makePlaceValueAddSubQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Tính nhanh: 44 + 5 = ?', a: 44, b: 5, operation: 'add', highlightPlace: 'ones',
      hint: '4 + 5 = 9 -> 49.', explanation: ['44 + 5 = 49.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Tính nhanh: 37 + 40 = ?', a: 37, b: 40, operation: 'add', highlightPlace: 'tens',
      hint: '3 chục + 4 chục = 7 chục -> 77.', explanation: ['37 + 40 = 77.'],
    }),
    makePartWhole100Question({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Tìm số còn thiếu: 23 + ? = 38',
      labelA: 'Số đã biết', labelB: 'Cần tìm', wholeLabel: 'Tổng',
      valA: 23, valB: 15, unknown: 'partB', unit: '', iconA: '🟦', iconB: '❓',
      hint: '38 − 23 = 15.', explanation: ['Vì 23 + 15 = 38 nên số cần tìm là 15.'],
    }),
    makePartWhole100Question({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Tìm số còn thiếu: ? + 24 = 56',
      labelA: 'Cần tìm', labelB: 'Số đã biết', wholeLabel: 'Tổng',
      valA: 32, valB: 24, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟦',
      hint: '56 − 24 = 32.', explanation: ['Vì 32 + 24 = 56 nên số cần tìm là 32.'],
    }),
    makeJumpSequenceQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Tìm số tiếp theo của dãy số tăng đều: 12, 23, 34, ?',
      terms: [12, 23, 34, 45], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 11',
      hint: '34 + 11 = 45.', explanation: ['34 + 11 = 45.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tính: 51 + 38 = ?', a: 51, b: 38, operation: 'add', highlightPlace: 'ones',
      hint: '1 + 8 = 9; 5 + 3 = 8 -> 89.', explanation: ['51 + 38 = 89.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tính: 62 + 27 = ?', a: 62, b: 27, operation: 'add', highlightPlace: 'ones',
      hint: '2 + 7 = 9; 6 + 2 = 8 -> 89.', explanation: ['62 + 27 = 89.'],
    }),
    makePartWhole100Question({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Buổi sáng cửa hàng bán được 24 chiếc mũ, buổi chiều bán được 35 chiếc mũ. Hỏi cả ngày bán được bao nhiêu chiếc mũ?',
      labelA: 'Buổi sáng', labelB: 'Buổi chiều', wholeLabel: 'Cả ngày',
      valA: 24, valB: 35, unknown: 'total', unit: 'chiếc mũ', iconA: '🧢', iconB: '👒',
      hint: '24 + 35 = 59.', explanation: ['24 + 35 = 59 chiếc mũ.'],
    }),
    makeChart100Question({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Đoạn đường từ nhà đến công viên dài 42 m, từ công viên đến trường dài 36 m. Hỏi quãng đường từ nhà qua công viên đến trường dài bao nhiêu m?',
      labelA: 'Nhà đến công viên', valA: 42, labelB: 'Công viên đến trường', valB: 36,
      operation: 'add', unit: 'm',
      hint: '42 + 36 = 78 m.', explanation: ['42 + 36 = 78 m.'],
    }),
    makeTwoStep100Question({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Tính nhanh: 12 + 23 + 41 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'], values: [12, 23, 41], unknown: 'total',
      icons: ['🟦', '🟨', '🟩'], wholeLabel: 'Tổng', unit: '',
      hint: '12 + 23 = 35, rồi 35 + 41 = 76.', explanation: ['12 + 23 = 35', '35 + 41 = 76.'],
    }),
    makePartWhole100Question({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Sau khi mua thêm 25 quyển vở, cửa hàng có tất cả 68 quyển vở. Hỏi lúc đầu cửa hàng có bao nhiêu quyển vở?',
      labelA: 'Lúc đầu', labelB: 'Mua thêm', wholeLabel: 'Tất cả',
      valA: 43, valB: 25, unknown: 'partA', unit: 'quyển vở', iconA: '❓', iconB: '📓',
      hint: '68 − 25 = 43.', explanation: ['68 − 25 = 43 quyển vở.'],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): TRỪ SỐ 2 CHỮ SỐ KHÔNG NHỚ ('measurement')
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Trừ Số 2 Chữ Số Cho Số 1 Chữ Số Không Nhớ (48 − 5)',
    topicTag: 'Trừ 2 chữ số − 1 chữ số',
    goals: [
      'Trừ đúng hàng đơn vị cho hàng đơn vị, giữ nguyên hàng chục (48 − 5 = 43)',
      'Tính nhẩm nhanh các phép trừ không nhớ trong phạm vi 100',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Trừ Số 2 Chữ Số Cho Số Tròn Chục (65 − 20)',
    topicTag: 'Trừ cho số tròn chục',
    goals: [
      'Trừ đúng hàng chục cho hàng chục, giữ nguyên hàng đơn vị (65 − 20 = 45)',
      'Vận dụng đếm lùi chục để nhẩm nhanh phép trừ số 2 chữ số cho số tròn chục',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Đặt Tính Trừ Hai Số 2 Chữ Số Không Nhớ (57 − 24, 89 − 35)',
    topicTag: 'Trừ 2 số có 2 chữ số',
    goals: [
      'Thành thạo quy tắc đặt tính thẳng cột: trừ hàng đơn vị trước, trừ hàng chục sau',
      'Tính chính xác phép trừ hai số có 2 chữ số không nhớ trong phạm vi 100',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Gia Đình Số & Kiểm Tra Phép Trừ Bằng Phép Cộng Phạm Vi 100',
    topicTag: 'Gia đình số & Thử lại',
    goals: [
      'Dùng phép cộng để kiểm tra lại kết quả phép trừ trong phạm vi 100',
      'Tìm số bị trừ, số trừ còn thiếu bằng mối quan hệ cộng – trừ',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const d = `g1-s9-d${day}`;
  if (day === 11) {
    return [
      makePlaceValueAddSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tính: 48 − 5 = ?', a: 48, b: 5, operation: 'subtract', highlightPlace: 'ones',
        hint: '8 − 5 = 3, giữ nguyên 4 chục -> 43.', explanation: ['8 − 5 = 3', '48 − 5 = 43.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tính: 37 − 4 = ?', a: 37, b: 4, operation: 'subtract', highlightPlace: 'ones',
        hint: '7 − 4 = 3 -> 33.', explanation: ['37 − 4 = 33.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính: 69 − 6 = ?', a: 69, b: 6, operation: 'subtract', highlightPlace: 'ones',
        hint: '9 − 6 = 3 -> 63.', explanation: ['69 − 6 = 63.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bác bán hàng có 58 quả táo, bác đã bán 6 quả táo. Hỏi bác còn lại bao nhiêu quả táo?',
        a: 58, b: 6, operation: 'subtract', unit: 'quả táo', labelA: 'Ban đầu', labelB: 'Đã bán', iconA: '🍎', iconB: '🍏',
        hint: '8 − 6 = 2 -> 58 − 6 = 52.', explanation: ['58 − 6 = 52 quả táo.'],
      }),
      makeJumpSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Đếm lùi 2 mỗi bước để tìm số ở dấu ?: 68, 66, 64, ?',
        terms: [68, 66, 64, 62], missingIndex: 3, ruleHint: 'Mỗi bước giảm đi 2',
        hint: '64 − 2 = 62.', explanation: ['64 − 2 = 62.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 75 − 3 = ?', a: 75, b: 3, operation: 'subtract', highlightPlace: 'ones',
        hint: '5 − 3 = 2 -> 72.', explanation: ['75 − 3 = 72.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 89 − 7 = ?', a: 89, b: 7, operation: 'subtract', highlightPlace: 'ones',
        hint: '9 − 7 = 2 -> 82.', explanation: ['89 − 7 = 82.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 96 − 6 = ?', a: 96, b: 6, operation: 'subtract', highlightPlace: 'ones',
        hint: '6 − 6 = 0 -> 90.', explanation: ['96 − 6 = 90.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 54 − 4 = ?', a: 54, b: 4, operation: 'subtract', highlightPlace: 'ones',
        hint: '4 − 4 = 0 -> 50.', explanation: ['54 − 4 = 50.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Tính nhanh: 69 − 4 − 3 = ?',
        labels: ['Bớt 4', 'Bớt 3', 'Còn lại'], values: [4, 3, 62], unknown: 'third',
        icons: ['🟨', '🟧', '🟦'], wholeLabel: 'Ban đầu', unit: '',
        hint: '69 − 4 = 65, rồi 65 − 3 = 62.', explanation: ['69 − 4 − 3 = 62.'],
      }),
      makeChart100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Thanh gỗ dài 78 cm, chú thợ cưa bớt 5 cm. Hỏi thanh gỗ còn lại dài bao nhiêu cm?',
        labelA: 'Ban đầu', valA: 78, labelB: 'Cưa bớt', valB: 5,
        operation: 'subtract', unit: 'cm',
        hint: '78 − 5 = 73 cm.', explanation: ['78 − 5 = 73 cm.'],
      }),
    ];
  }

  if (day === 12) {
    return [
      makePlaceValueAddSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tính nhẩm: 65 − 20 = ?', a: 65, b: 20, operation: 'subtract', highlightPlace: 'tens',
        hint: '6 chục − 2 chục = 4 chục, giữ nguyên 5 -> 45.', explanation: ['65 − 20 = 45.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tính nhẩm: 48 − 10 = ?', a: 48, b: 10, operation: 'subtract', highlightPlace: 'tens',
        hint: '4 chục − 1 chục = 3 chục -> 38.', explanation: ['48 − 10 = 38.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính nhẩm: 78 − 30 = ?', a: 78, b: 30, operation: 'subtract', highlightPlace: 'tens',
        hint: '7 chục − 3 chục = 4 chục -> 48.', explanation: ['78 − 30 = 48.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Trong thùng có 86 quả bóng bàn, cô giáo lấy ra 30 quả cho các bạn chơi. Hỏi trong thùng còn bao nhiêu quả bóng bàn?',
        a: 86, b: 30, operation: 'subtract', unit: 'quả bóng', labelA: 'Ban đầu', labelB: 'Lấy ra', iconA: '🏓', iconB: '📦', highlightPlace: 'tens',
        hint: '86 − 30 = 56.', explanation: ['86 − 30 = 56 quả bóng.'],
      }),
      makeJumpSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Đếm lùi 10 mỗi bước: 83, 73, 63, ?',
        terms: [83, 73, 63, 53], missingIndex: 3, ruleHint: 'Mỗi bước giảm đi 1 chục (10)',
        hint: '63 − 10 = 53.', explanation: ['63 − 10 = 53.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhẩm: 94 − 50 = ?', a: 94, b: 50, operation: 'subtract', highlightPlace: 'tens',
        hint: '9 chục − 5 chục = 4 chục -> 44.', explanation: ['94 − 50 = 44.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhẩm: 72 − 40 = ?', a: 72, b: 40, operation: 'subtract', highlightPlace: 'tens',
        hint: '7 chục − 4 chục = 3 chục -> 32.', explanation: ['72 − 40 = 32.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhẩm: 89 − 60 = ?', a: 89, b: 60, operation: 'subtract', highlightPlace: 'tens',
        hint: '8 chục − 6 chục = 2 chục -> 29.', explanation: ['89 − 60 = 29.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhẩm: 97 − 70 = ?', a: 97, b: 70, operation: 'subtract', highlightPlace: 'tens',
        hint: '9 chục − 7 chục = 2 chục -> 27.', explanation: ['97 − 70 = 27.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Tính nhanh: 95 − 30 − 20 = ?',
        labels: ['Bớt 30', 'Bớt 20', 'Còn lại'], values: [30, 20, 45], unknown: 'third',
        icons: ['🟨', '🟧', '🟦'], wholeLabel: 'Ban đầu', unit: '',
        hint: '95 − 30 = 65, rồi 65 − 20 = 45.', explanation: ['95 − 30 − 20 = 45.'],
      }),
      makeChart100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Cuộn ruy-băng dài 85 cm. Mẹ cắt 40 cm để buộc hộp quà. Hỏi cuộn ruy-băng còn lại dài bao nhiêu cm?',
        labelA: 'Ban đầu', valA: 85, labelB: 'Cắt bớt', valB: 40,
        operation: 'subtract', unit: 'cm',
        hint: '85 − 40 = 45 cm.', explanation: ['85 − 40 = 45 cm.'],
      }),
    ];
  }

  if (day === 13) {
    return [
      makePlaceValueAddSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Đặt tính rồi tính: 57 − 24 = ?', a: 57, b: 24, operation: 'subtract', highlightPlace: 'ones',
        hint: 'Đơn vị: 7 − 4 = 3; Chục: 5 − 2 = 3 -> 33.', explanation: ['7 − 4 = 3, 5 − 2 = 3', '57 − 24 = 33.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Đặt tính rồi tính: 89 − 35 = ?', a: 89, b: 35, operation: 'subtract', highlightPlace: 'ones',
        hint: '9 − 5 = 4; 8 − 3 = 5 -> 54.', explanation: ['89 − 35 = 54.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Đặt tính rồi tính: 76 − 42 = ?', a: 76, b: 42, operation: 'subtract', highlightPlace: 'ones',
        hint: '6 − 2 = 4; 7 − 4 = 3 -> 34.', explanation: ['76 − 42 = 34.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Hộp có 68 viên kẹo, bé chia cho các bạn 25 viên kẹo. Hỏi trong hộp còn lại bao nhiêu viên kẹo?',
        a: 68, b: 25, operation: 'subtract', unit: 'viên kẹo', labelA: 'Ban đầu', labelB: 'Chia bạn', iconA: '🍬', iconB: '🍭',
        hint: '8 − 5 = 3; 6 − 2 = 4 -> 43.', explanation: ['68 − 25 = 43 viên kẹo.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Đặt tính rồi tính: 98 − 53 = ?', a: 98, b: 53, operation: 'subtract', highlightPlace: 'ones',
        hint: '8 − 3 = 5; 9 − 5 = 4 -> 45.', explanation: ['98 − 53 = 45.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 67 − 31 = ?', a: 67, b: 31, operation: 'subtract', highlightPlace: 'ones',
        hint: '7 − 1 = 6; 6 − 3 = 3 -> 36.', explanation: ['67 − 31 = 36.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 85 − 62 = ?', a: 85, b: 62, operation: 'subtract', highlightPlace: 'ones',
        hint: '5 − 2 = 3; 8 − 6 = 2 -> 23.', explanation: ['85 − 62 = 23.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 94 − 71 = ?', a: 94, b: 71, operation: 'subtract', highlightPlace: 'ones',
        hint: '4 − 1 = 3; 9 − 7 = 2 -> 23.', explanation: ['94 − 71 = 23.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 79 − 46 = ?', a: 79, b: 46, operation: 'subtract', highlightPlace: 'ones',
        hint: '9 − 6 = 3; 7 − 4 = 3 -> 33.', explanation: ['79 − 46 = 33.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Tính nhanh: 89 − 23 − 14 = ?',
        labels: ['Bớt 23', 'Bớt 14', 'Còn lại'], values: [23, 14, 52], unknown: 'third',
        icons: ['🟨', '🟧', '🟦'], wholeLabel: 'Ban đầu', unit: '',
        hint: '89 − 23 = 66, rồi 66 − 14 = 52.', explanation: ['89 − 23 = 66', '66 − 14 = 52.'],
      }),
      makePartWhole100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Quyển truyện dày 87 trang. Bé đã đọc được 35 trang. Hỏi bé còn phải đọc bao nhiêu trang nữa mới hết quyển truyện?',
        labelA: 'Đã đọc', labelB: 'Còn lại', wholeLabel: 'Cả quyển',
        valA: 35, valB: 52, unknown: 'partB', unit: 'trang', iconA: '📖', iconB: '❓',
        hint: '87 − 35 = 52 trang.', explanation: ['87 − 35 = 52 trang.'],
      }),
    ];
  }

  // Ngày 14: Gia đình số & kiểm tra phép trừ bằng phép cộng phạm vi 100
  return [
    makePartWhole100Question({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Trong Gia đình số (24, 35, 59), biết 24 + 35 = 59. Vậy 59 − 35 bằng bao nhiêu?',
      labelA: 'Phần 1', labelB: 'Phần 2', wholeLabel: 'Tổng',
      valA: 24, valB: 35, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟦',
      hint: 'Từ 24 + 35 = 59 suy ra 59 − 35 = 24.', explanation: ['59 − 35 = 24.'],
    }),
    makePartWhole100Question({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Biết 42 + 26 = 68. Không cần đặt tính, hãy cho biết 68 − 42 bằng bao nhiêu?',
      labelA: 'Phần 1', labelB: 'Phần 2', wholeLabel: 'Tổng',
      valA: 42, valB: 26, unknown: 'partB', unit: '', iconA: '🟦', iconB: '❓',
      hint: '68 − 42 = 26.', explanation: ['Vì 42 + 26 = 68 nên 68 − 42 = 26.'],
    }),
    makePartWhole100Question({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Tìm số còn thiếu: 78 − ? = 45',
      labelA: 'Số bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 33, valB: 45, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟦',
      hint: '78 − 45 = 33.', explanation: ['Vì 78 − 33 = 45 nên số cần tìm là 33.'],
    }),
    makePartWhole100Question({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Tìm số còn thiếu: ? − 23 = 54',
      labelA: 'Đã bớt', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 23, valB: 54, unknown: 'total', unit: '', iconA: '🟨', iconB: '🟦',
      hint: 'Lấy 54 + 23 = 77.', explanation: ['Vì 77 − 23 = 54 nên số cần tìm là 77.'],
    }),
    makeJumpSequenceQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Tìm số tiếp theo của dãy số giảm đều: 88, 77, 66, ?',
      terms: [88, 77, 66, 55], missingIndex: 3, ruleHint: 'Mỗi bước giảm đi 11',
      hint: '66 − 11 = 55.', explanation: ['66 − 11 = 55.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tính: 96 − 52 = ?', a: 96, b: 52, operation: 'subtract', highlightPlace: 'ones',
      hint: '6 − 2 = 4; 9 − 5 = 4 -> 44.', explanation: ['96 − 52 = 44.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tính: 87 − 45 = ?', a: 87, b: 45, operation: 'subtract', highlightPlace: 'ones',
      hint: '7 − 5 = 2; 8 − 4 = 4 -> 42.', explanation: ['87 − 45 = 42.'],
    }),
    makePartWhole100Question({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tìm số còn thiếu: 89 − ? = 36',
      labelA: 'Số bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 53, valB: 36, unknown: 'partA', unit: '', iconA: '❓', iconB: '🟦',
      hint: '89 − 36 = 53.', explanation: ['89 − 53 = 36.'],
    }),
    makePartWhole100Question({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tìm số còn thiếu: ? − 31 = 47',
      labelA: 'Đã bớt', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 31, valB: 47, unknown: 'total', unit: '', iconA: '🟨', iconB: '🟦',
      hint: '47 + 31 = 78.', explanation: ['78 − 31 = 47.'],
    }),
    makeTwoStep100Question({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Trong kho có 98 bao gạo. Buổi sáng xuất ra 32 bao, buổi chiều xuất ra 24 bao. Hỏi trong kho còn lại bao nhiêu bao gạo?',
      labels: ['Xuất sáng', 'Xuất chiều', 'Còn lại'], values: [32, 24, 42], unknown: 'third',
      icons: ['🌾', '🌾', '🏪'], wholeLabel: 'Ban đầu', unit: 'bao gạo',
      hint: '98 − 32 = 66, rồi 66 − 24 = 42.', explanation: ['98 − 32 − 24 = 42 bao gạo.'],
    }),
    makePartWhole100Question({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Sau khi bán đi 34 quả dứa, bác Lan còn lại 45 quả dứa. Hỏi lúc đầu bác Lan có bao nhiêu quả dứa?',
      labelA: 'Đã bán', labelB: 'Còn lại', wholeLabel: 'Lúc đầu',
      valA: 34, valB: 45, unknown: 'total', unit: 'quả dứa', iconA: '🍍', iconB: '🧺',
      hint: 'Lúc đầu = 34 + 45 = 79.', explanation: ['34 + 45 = 79 quả dứa.'],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): TOÁN ĐỐ PHẠM VI 100 & TỔNG ÔN CHẶNG 9 ('remainder')
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Toán Đố Thêm Vào – Bớt Đi Phạm Vi 100',
    topicTag: 'Toán đố thêm – bớt',
    goals: [
      'Phân biệt đúng tình huống dùng phép cộng và phép trừ trong đời sống',
      'Vẽ và đọc Sơ đồ Phần – Tổng để giải bài toán có lời văn phạm vi 100',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Toán Đố So Sánh Hơn – Kém Phạm Vi 100',
    topicTag: 'So sánh hơn – kém',
    goals: [
      'Tìm được phần nhiều hơn hoặc ít hơn bằng phép trừ: Số lớn − Số bé',
      'Hiểu rõ sơ đồ hai thanh đặt thẳng hàng khi so sánh hai đại lượng',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Tìm Số Lớn – Số Bé Trong Bài Toán So Sánh Phạm Vi 100',
    topicTag: 'Tìm số lớn – số bé',
    goals: [
      'Tìm số lớn khi biết số bé và phần nhiều hơn (Số lớn = Số bé + Phần hơn)',
      'Tìm số bé khi biết số lớn và phần ít hơn (Số bé = Số lớn − Phần kém)',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn Toàn Diện Chặng 9 — Sẵn Sàng Thi Toàn Chặng',
    topicTag: 'Tổng ôn Chặng 9',
    goals: [
      'Ôn tập tổng hợp cả 4 trụ cột: Tròn chục, Cộng không nhớ, Trừ không nhớ, Toán đố & So sánh',
      'Rèn tốc độ, độ chính xác và khả năng tự kiểm tra đáp án trước Ngày 20',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const d = `g1-s9-d${day}`;
  if (day === 16) {
    return [
      makePartWhole100Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Vườn nhà bà có 23 cây cam và 15 cây chanh. Hỏi vườn nhà bà có tất cả bao nhiêu cây?',
        labelA: 'Cây cam', labelB: 'Cây chanh', wholeLabel: 'Tất cả',
        valA: 23, valB: 15, unknown: 'total', unit: 'cây', iconA: '🍊', iconB: '🍋',
        hint: '23 + 15 = 38.', explanation: ['23 + 15 = 38 cây.'],
      }),
      makePartWhole100Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Hộp có 47 chiếc bút chì, lớp đã dùng hết 14 chiếc. Hỏi trong hộp còn lại bao nhiêu chiếc bút chì?',
        labelA: 'Đã dùng', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 14, valB: 33, unknown: 'partB', unit: 'chiếc bút', iconA: '✏️', iconB: '📦',
        hint: '47 − 14 = 33.', explanation: ['47 − 14 = 33 chiếc bút.'],
      }),
      makePartWhole100Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Đội văn nghệ có 32 bạn nữ và 26 bạn nam. Hỏi đội văn nghệ có tất cả bao nhiêu bạn?',
        labelA: 'Bạn nữ', labelB: 'Bạn nam', wholeLabel: 'Tất cả',
        valA: 32, valB: 26, unknown: 'total', unit: 'bạn', iconA: '👧', iconB: '👦',
        hint: '32 + 26 = 58.', explanation: ['32 + 26 = 58 bạn.'],
      }),
      makePartWhole100Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Xe buýt chở 56 hành khách. Đến trạm, có 24 hành khách xuống xe. Hỏi trên xe còn lại bao nhiêu hành khách?',
        labelA: 'Xuống xe', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 24, valB: 32, unknown: 'partB', unit: 'hành khách', iconA: '🚶', iconB: '🚌',
        hint: '56 − 24 = 32.', explanation: ['56 − 24 = 32 hành khách.'],
      }),
      makeChart100Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Cầu trượt dài 45 dm, đường hầm dài 32 dm. Hỏi cả hai đoạn đường chơi dài tất cả bao nhiêu dm?',
        labelA: 'Cầu trượt', valA: 45, labelB: 'Đường hầm', valB: 32,
        operation: 'add', unit: 'dm',
        hint: '45 + 32 = 77 dm.', explanation: ['45 + 32 = 77 dm.'],
      }),
      makePartWhole100Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Cửa hàng có 79 quả bóng bay, đã bán 35 quả. Hỏi cửa hàng còn lại bao nhiêu quả bóng bay?',
        labelA: 'Đã bán', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 35, valB: 44, unknown: 'partB', unit: 'quả bóng', iconA: '🎈', iconB: '🎉',
        hint: '79 − 35 = 44.', explanation: ['79 − 35 = 44 quả bóng.'],
      }),
      makePartWhole100Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bé Nam đọc được 41 trang sách vào thứ Bảy và 38 trang vào Chủ Nhật. Hỏi cả hai ngày bé Nam đọc được bao nhiêu trang sách?',
        labelA: 'Thứ Bảy', labelB: 'Chủ Nhật', wholeLabel: 'Cả hai ngày',
        valA: 41, valB: 38, unknown: 'total', unit: 'trang', iconA: '📖', iconB: '📚',
        hint: '41 + 38 = 79.', explanation: ['41 + 38 = 79 trang.'],
      }),
      makePartWhole100Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Trang trại có 88 con vịt. Bác bán đi 46 con vịt. Hỏi trang trại còn lại bao nhiêu con vịt?',
        labelA: 'Đã bán', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
        valA: 46, valB: 42, unknown: 'partB', unit: 'con vịt', iconA: '🦆', iconB: '🏡',
        hint: '88 − 46 = 42.', explanation: ['88 − 46 = 42 con vịt.'],
      }),
      makePartWhole100Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Lớp 1C có 35 học sinh. Sau khi có thêm một số bạn đến giao lưu, trong phòng có tất cả 68 bạn. Hỏi có bao nhiêu bạn đến giao lưu?',
        labelA: 'Lớp 1C', labelB: 'Đến giao lưu', wholeLabel: 'Tất cả',
        valA: 35, valB: 33, unknown: 'partB', unit: 'bạn', iconA: '🎒', iconB: '❓',
        hint: '68 − 35 = 33.', explanation: ['68 − 35 = 33 bạn.'],
      }),
      makeTwoStep100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Bác bán hoa có 89 bông hồng. Buổi sáng bác bán 24 bông, buổi chiều bác bán 32 bông. Hỏi bác còn lại bao nhiêu bông hồng?',
        labels: ['Bán sáng', 'Bán chiều', 'Còn lại'], values: [24, 32, 33], unknown: 'third',
        icons: ['🌹', '🌹', '💐'], wholeLabel: 'Ban đầu', unit: 'bông hồng',
        hint: '89 − 24 = 65, rồi 65 − 32 = 33.', explanation: ['89 − 24 − 32 = 33 bông hồng.'],
      }),
      makePartWhole100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Sau khi cho bạn 26 viên bi, bé Minh còn lại 43 viên bi. Hỏi lúc đầu bé Minh có bao nhiêu viên bi?',
        labelA: 'Cho bạn', labelB: 'Còn lại', wholeLabel: 'Lúc đầu',
        valA: 26, valB: 43, unknown: 'total', unit: 'viên bi', iconA: '🔵', iconB: '🔮',
        hint: 'Lúc đầu = 26 + 43 = 69.', explanation: ['26 + 43 = 69 viên bi.'],
      }),
    ];
  }

  if (day === 17) {
    return [
      makeComparison100Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Bé An có 38 viên bi, bé Bình có 25 viên bi. Hỏi bé An có nhiều hơn bé Bình bao nhiêu viên bi?',
        longerLabel: 'Bé An', shorterLabel: 'Bé Bình', longerVal: 38, shorterVal: 25,
        unknown: 'diff', unit: 'viên bi', iconLonger: '🔮', iconShorter: '🔵',
        hint: '38 − 25 = 13.', explanation: ['38 − 25 = 13 viên bi.'],
      }),
      makeComparison100Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Rổ đỏ có 49 quả táo, rổ xanh có 34 quả táo. Hỏi rổ xanh có ít hơn rổ đỏ bao nhiêu quả táo?',
        longerLabel: 'Rổ đỏ', shorterLabel: 'Rổ xanh', longerVal: 49, shorterVal: 34,
        unknown: 'diff', unit: 'quả táo', iconLonger: '🍎', iconShorter: '🍏',
        hint: '49 − 34 = 15.', explanation: ['49 − 34 = 15 quả táo.'],
      }),
      makeComparison100Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Lớp 1A gấp được 57 con thuyền giấy, lớp 1B gấp được 42 con thuyền giấy. Hỏi lớp 1A gấp nhiều hơn lớp 1B bao nhiêu con thuyền?',
        longerLabel: 'Lớp 1A', shorterLabel: 'Lớp 1B', longerVal: 57, shorterVal: 42,
        unknown: 'diff', unit: 'con thuyền', iconLonger: '⛵', iconShorter: '🚤',
        hint: '57 − 42 = 15.', explanation: ['57 − 42 = 15 con thuyền.'],
      }),
      makeComparison100Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Băng giấy vàng dài 68 cm, băng giấy tím dài 45 cm. Hỏi băng giấy vàng dài hơn băng giấy tím bao nhiêu cm?',
        longerLabel: 'Băng vàng', shorterLabel: 'Băng tím', longerVal: 68, shorterVal: 45,
        unknown: 'diff', unit: 'cm', iconLonger: '📏', iconShorter: '📐',
        hint: '68 − 45 = 23 cm.', explanation: ['68 − 45 = 23 cm.'],
      }),
      makeComparison100Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Chị Hoa đọc được 76 trang sách, em Mai đọc được 52 trang sách. Hỏi em Mai đọc ít hơn chị Hoa bao nhiêu trang sách?',
        longerLabel: 'Chị Hoa', shorterLabel: 'Em Mai', longerVal: 76, shorterVal: 52,
        unknown: 'diff', unit: 'trang', iconLonger: '📚', iconShorter: '📖',
        hint: '76 − 52 = 24.', explanation: ['76 − 52 = 24 trang.'],
      }),
      makeComparison100Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bác Hùng nuôi 89 con gà và 54 con vịt. Hỏi số gà nhiều hơn số vịt bao nhiêu con?',
        longerLabel: 'Số gà', shorterLabel: 'Số vịt', longerVal: 89, shorterVal: 54,
        unknown: 'diff', unit: 'con', iconLonger: '🐔', iconShorter: '🦆',
        hint: '89 − 54 = 35.', explanation: ['89 − 54 = 35 con.'],
      }),
      makeComparison100Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Kệ trên có 67 quyển vở, kệ dưới có 43 quyển vở. Hỏi kệ dưới có ít hơn kệ trên bao nhiêu quyển vở?',
        longerLabel: 'Kệ trên', shorterLabel: 'Kệ dưới', longerVal: 67, shorterVal: 43,
        unknown: 'diff', unit: 'quyển vở', iconLonger: '📘', iconShorter: '📓',
        hint: '67 − 43 = 24.', explanation: ['67 − 43 = 24 quyển vở.'],
      }),
      makeComparison100Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tuấn nhảy dây được 85 cái, Minh nhảy dây được 61 cái. Hỏi Tuấn nhảy nhiều hơn Minh bao nhiêu cái?',
        longerLabel: 'Tuấn', shorterLabel: 'Minh', longerVal: 85, shorterVal: 61,
        unknown: 'diff', unit: 'cái', iconLonger: '🏃', iconShorter: '🤸',
        hint: '85 − 61 = 24.', explanation: ['85 − 61 = 24 cái.'],
      }),
      makeComparison100Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Cây cam cao 98 cm, cây ổi cao 73 cm. Hỏi cây ổi thấp hơn cây cam bao nhiêu cm?',
        longerLabel: 'Cây cam', shorterLabel: 'Cây ổi', longerVal: 98, shorterVal: 73,
        unknown: 'diff', unit: 'cm', iconLonger: '🌳', iconShorter: '🌿',
        hint: '98 − 73 = 25 cm.', explanation: ['98 − 73 = 25 cm.'],
      }),
      makeComparison100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Tủ sách có 96 quyển truyện và 42 quyển báo. Hỏi số truyện nhiều hơn số báo bao nhiêu quyển?',
        longerLabel: 'Truyện', shorterLabel: 'Báo', longerVal: 96, shorterVal: 42,
        unknown: 'diff', unit: 'quyển', iconLonger: '📚', iconShorter: '📰',
        hint: '96 − 42 = 54.', explanation: ['96 − 42 = 54 quyển.'],
      }),
      makeComparison100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Sợi dây đỏ dài 79 cm, sợi dây xanh dài 36 cm. Hỏi cần nối thêm bao nhiêu cm vào sợi dây xanh để hai sợi dây dài bằng nhau?',
        longerLabel: 'Dây đỏ', shorterLabel: 'Dây xanh', longerVal: 79, shorterVal: 36,
        unknown: 'diff', unit: 'cm', iconLonger: '🔴', iconShorter: '🔵',
        hint: 'Phần cần nối thêm chính là độ dài dây đỏ hơn dây xanh: 79 − 36 = 43 cm.',
        explanation: ['79 − 36 = 43 cm.'],
      }),
    ];
  }

  if (day === 18) {
    return [
      makeComparison100Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Bé Lan có 24 nhãn vở. Bé Mai có nhiều hơn bé Lan 15 nhãn vở. Hỏi bé Mai có bao nhiêu nhãn vở?',
        longerLabel: 'Bé Mai', shorterLabel: 'Bé Lan', longerVal: 39, shorterVal: 24,
        unknown: 'longer', unit: 'nhãn vở', iconLonger: '🏷️', iconShorter: '🔖',
        hint: 'Nhiều hơn -> lấy 24 + 15 = 39.', explanation: ['24 + 15 = 39 nhãn vở.'],
      }),
      makeComparison100Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Anh Nam có 48 viên bi. Em Bi có ít hơn anh Nam 13 viên bi. Hỏi em Bi có bao nhiêu viên bi?',
        longerLabel: 'Anh Nam', shorterLabel: 'Em Bi', longerVal: 48, shorterVal: 35,
        unknown: 'shorter', unit: 'viên bi', iconLonger: '🔮', iconShorter: '🔵',
        hint: 'Ít hơn -> lấy 48 − 13 = 35.', explanation: ['48 − 13 = 35 viên bi.'],
      }),
      makeComparison100Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Đoạn dây thứ nhất dài 32 cm. Đoạn dây thứ hai dài hơn đoạn thứ nhất 25 cm. Hỏi đoạn dây thứ hai dài bao nhiêu cm?',
        longerLabel: 'Đoạn 2', shorterLabel: 'Đoạn 1', longerVal: 57, shorterVal: 32,
        unknown: 'longer', unit: 'cm', iconLonger: '📏', iconShorter: '📐',
        hint: '32 + 25 = 57 cm.', explanation: ['32 + 25 = 57 cm.'],
      }),
      makeComparison100Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Thùng lớn đựng 67 lít nước. Thùng nhỏ đựng ít hơn thùng lớn 24 lít nước. Hỏi thùng nhỏ đựng bao nhiêu lít nước?',
        longerLabel: 'Thùng lớn', shorterLabel: 'Thùng nhỏ', longerVal: 67, shorterVal: 43,
        unknown: 'shorter', unit: 'lít', iconLonger: '🪣', iconShorter: '🥛',
        hint: '67 − 24 = 43 lít.', explanation: ['67 − 24 = 43 lít.'],
      }),
      makeComparison100Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Lớp 1A trồng được 43 cây xanh. Lớp 1B trồng được nhiều hơn lớp 1A 26 cây xanh. Hỏi lớp 1B trồng được bao nhiêu cây xanh?',
        longerLabel: 'Lớp 1B', shorterLabel: 'Lớp 1A', longerVal: 69, shorterVal: 43,
        unknown: 'longer', unit: 'cây xanh', iconLonger: '🌳', iconShorter: '🌱',
        hint: '43 + 26 = 69.', explanation: ['43 + 26 = 69 cây xanh.'],
      }),
      makeComparison100Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bác Tâm thu hoạch được 89 kg xoài. Bác Bình thu hoạch được ít hơn bác Tâm 35 kg xoài. Hỏi bác Bình thu hoạch được bao nhiêu kg xoài?',
        longerLabel: 'Bác Tâm', shorterLabel: 'Bác Bình', longerVal: 89, shorterVal: 54,
        unknown: 'shorter', unit: 'kg', iconLonger: '🥭', iconShorter: '🧺',
        hint: '89 − 35 = 54 kg.', explanation: ['89 − 35 = 54 kg.'],
      }),
      makeComparison100Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Mẹ hái được 51 bông cúc. Bà hái được nhiều hơn mẹ 37 bông cúc. Hỏi bà hái được bao nhiêu bông cúc?',
        longerLabel: 'Bà', shorterLabel: 'Mẹ', longerVal: 88, shorterVal: 51,
        unknown: 'longer', unit: 'bông cúc', iconLonger: '🌼', iconShorter: '🌻',
        hint: '51 + 37 = 88.', explanation: ['51 + 37 = 88 bông cúc.'],
      }),
      makeComparison100Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Cây bút chì dài 18 cm. Cái thước kẻ dài hơn cây bút chì 31 cm. Hỏi cái thước kẻ dài bao nhiêu cm?',
        longerLabel: 'Thước kẻ', shorterLabel: 'Bút chì', longerVal: 49, shorterVal: 18,
        unknown: 'longer', unit: 'cm', iconLonger: '📏', iconShorter: '✏️',
        hint: '18 + 31 = 49 cm.', explanation: ['18 + 31 = 49 cm.'],
      }),
      makeComparison100Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Hộp lớn có 96 viên kẹo. Hộp nhỏ có ít hơn hộp lớn 44 viên kẹo. Hỏi hộp nhỏ có bao nhiêu viên kẹo?',
        longerLabel: 'Hộp lớn', shorterLabel: 'Hộp nhỏ', longerVal: 96, shorterVal: 52,
        unknown: 'shorter', unit: 'viên kẹo', iconLonger: '🍬', iconShorter: '🍭',
        hint: '96 − 44 = 52.', explanation: ['96 − 44 = 52 viên kẹo.'],
      }),
      makeComparison100Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Số lớn hơn số 45 là 34 đơn vị. Hỏi số lớn đó là số nào?',
        longerLabel: 'Số lớn', shorterLabel: 'Số 45', longerVal: 79, shorterVal: 45,
        unknown: 'longer', unit: '', iconLonger: '❓', iconShorter: '🟦',
        hint: '45 + 34 = 79.', explanation: ['45 + 34 = 79.'],
      }),
      makeComparison100Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Số bé kém số 87 là 52 đơn vị. Hỏi số bé đó là số nào?',
        longerLabel: 'Số 87', shorterLabel: 'Số bé', longerVal: 87, shorterVal: 35,
        unknown: 'shorter', unit: '', iconLonger: '🟦', iconShorter: '❓',
        hint: '87 − 52 = 35.', explanation: ['87 − 52 = 35.'],
      }),
    ];
  }

  // Ngày 19: Tổng ôn toàn diện Chặng 9
  return [
    makeRoundTenBarQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Ôn số tròn chục: 30 + 60 = ?',
      labelA: '3 chục', labelB: '6 chục', wholeLabel: 'Tổng',
      valA: 30, valB: 60, unknown: 'total', unit: '', iconA: '🟦', iconB: '🟨',
      hint: '3 chục + 6 chục = 9 chục.', explanation: ['30 + 60 = 90.'],
    }),
    makeRoundTenBarQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Ôn số tròn chục: 90 − 50 = ?',
      labelA: 'Bớt đi', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 50, valB: 40, unknown: 'partB', unit: '', iconA: '🟨', iconB: '🟦',
      hint: '9 chục − 5 chục = 4 chục.', explanation: ['90 − 50 = 40.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Ôn cộng không nhớ: 43 + 25 = ?', a: 43, b: 25, operation: 'add', highlightPlace: 'ones',
      hint: '3 + 5 = 8; 4 + 2 = 6 -> 68.', explanation: ['43 + 25 = 68.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Ôn trừ không nhớ: 78 − 34 = ?', a: 78, b: 34, operation: 'subtract', highlightPlace: 'ones',
      hint: '8 − 4 = 4; 7 − 3 = 4 -> 44.', explanation: ['78 − 34 = 44.'],
    }),
    makeJumpSequenceQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Tìm số còn thiếu trong dãy số: 25, 35, 45, ?',
      terms: [25, 35, 45, 55], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 10',
      hint: '45 + 10 = 55.', explanation: ['45 + 10 = 55.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính: 52 + 37 = ?', a: 52, b: 37, operation: 'add', highlightPlace: 'ones',
      hint: '2 + 7 = 9; 5 + 3 = 8 -> 89.', explanation: ['52 + 37 = 89.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính: 97 − 62 = ?', a: 97, b: 62, operation: 'subtract', highlightPlace: 'ones',
      hint: '7 − 2 = 5; 9 − 6 = 3 -> 35.', explanation: ['97 − 62 = 35.'],
    }),
    makeComparison100Question({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Bé An có 68 viên bi, bé Bình có 43 viên bi. Hỏi bé An có nhiều hơn bé Bình bao nhiêu viên bi?',
      longerLabel: 'Bé An', shorterLabel: 'Bé Bình', longerVal: 68, shorterVal: 43,
      unknown: 'diff', unit: 'viên bi', iconLonger: '🔮', iconShorter: '🔵',
      hint: '68 − 43 = 25.', explanation: ['68 − 43 = 25 viên bi.'],
    }),
    makeComparison100Question({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Chị Hà hái được 57 bông hoa. Em Ly hái ít hơn chị Hà 24 bông hoa. Hỏi em Ly hái được bao nhiêu bông hoa?',
      longerLabel: 'Chị Hà', shorterLabel: 'Em Ly', longerVal: 57, shorterVal: 33,
      unknown: 'shorter', unit: 'bông hoa', iconLonger: '🌹', iconShorter: '🌼',
      hint: '57 − 24 = 33.', explanation: ['57 − 24 = 33 bông hoa.'],
    }),
    makeTwoStep100Question({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Cửa hàng có 99 quả bóng. Buổi sáng bán 32 quả, buổi chiều bán 25 quả. Hỏi cửa hàng còn lại bao nhiêu quả bóng?',
      labels: ['Bán sáng', 'Bán chiều', 'Còn lại'], values: [32, 25, 42], unknown: 'third',
      icons: ['⚽', '🏀', '🏪'], wholeLabel: 'Ban đầu', unit: 'quả bóng',
      hint: '99 − 32 = 67, rồi 67 − 25 = 42.', explanation: ['99 − 32 − 25 = 42 quả bóng.'],
    }),
    makePartWhole100Question({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Tìm số còn thiếu: ? − 34 = 45',
      labelA: 'Đã bớt', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 34, valB: 45, unknown: 'total', unit: '', iconA: '🟨', iconB: '🟦',
      hint: 'Lấy 45 + 34 = 79.', explanation: ['Vì 79 − 34 = 45 nên số cần tìm là 79.'],
    }),
  ];
}

// ============================================================================
// XUẤT DANH SÁCH 20 NGÀY CHẶNG 9 LỚP 1
// ============================================================================

export const GRADE1_STAGE9_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s9-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Cộng Trừ Nhẩm Số Tròn Chục',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '🔟',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s9-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Cộng Trừ Nhẩm Số Tròn Chục',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá kỹ năng cộng trừ nhẩm các số tròn chục trong phạm vi 100',
      'Kiểm tra khả năng tìm số tròn chục còn thiếu và giải toán đố',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s9-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Cộng Số 2 Chữ Số Không Nhớ',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'interval' as const,
    estimatedMinutes: 25,
    planetIcon: '➕',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s9-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Cộng Số 2 Chữ Số Không Nhớ',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'interval',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra kỹ năng cộng số có 2 chữ số không nhớ (đặt tính thẳng cột)',
      'Đánh giá khả năng nhận diện lỗi sai khi đặt tính cộng',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s9-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · Trừ Số 2 Chữ Số Không Nhớ',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '➖',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s9-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · Trừ Số 2 Chữ Số Không Nhớ',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra kỹ năng trừ số có 2 chữ số không nhớ trong phạm vi 100',
      'Vận dụng mối quan hệ cộng – trừ để kiểm tra kết quả phép trừ',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 9
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s9-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Toán Đố Phạm Vi 100 & Tổng Ôn Chặng 9',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'remainder' as const,
    estimatedMinutes: 25,
    planetIcon: '🌟',
    accentColor: '#EA580C',
    learningGoals: t.goals,
    questions: buildWeek4Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s9-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Toán Đố Phạm Vi 100 & Tổng Ôn Chặng 9',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 9 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Vận dụng + 2 Trình bày (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 9',
    skillDomain: 'remainder',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột Chặng 9: Tròn chục, Cộng không nhớ, Trừ không nhớ, Toán đố & So sánh phạm vi 100',
      'Cấp huy hiệu hoàn thành Chặng 9 và mở lối chinh phục Chặng 10',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
