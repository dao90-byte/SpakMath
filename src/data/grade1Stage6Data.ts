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
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 6
// CHỦ ĐỀ: CỘNG TRỪ TRONG PHẠM VI 20 & KỸ THUẬT TRÒN CHỤC (MAKE 10)
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 6 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA PHÙ HỢP LỨA TUỔI 6–7 TUỔI
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 6 trên InMonthSkillDomain:
//   - 'bar_model'   -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Cộng Qua 10 Bằng Kỹ Thuật Tròn Chục (Make 10)
//   - 'remainder'   -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Phép Cộng Đôi (6+6 đến 10+10) & Cộng Không Nhớ
//   - 'measurement' -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): Trừ Qua 10 Bằng Cách Tách Số 10 & Trừ Không Nhớ
//   - 'interval'    -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Giải Toán Lời Văn Phạm Vi 20 & Tổng Ôn Chặng 6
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
 * Helper 1: Cộng Qua 10 (Make 10) hoặc Cộng Part-Whole trong phạm vi 20 (Bar Model).
 * Hỗ trợ tìm tổng (unknown='whole') hoặc tìm phần còn thiếu (unknown='part2').
 */
function makeAdd20Question(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labelA: string;
  labelB: string;
  wholeLabel: string;
  a: number;
  b: number;
  unknown?: 'whole' | 'part2';
  unit: string;
  iconA: string;
  iconB: string;
  colorA?: string;
  colorB?: string;
  strategy?: 'make10' | 'double' | 'near_double' | 'standard';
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
    a,
    b,
    unknown = 'whole',
    unit,
    iconA,
    iconB,
    colorA = '#0284C7',
    colorB = '#F59E0B',
    strategy = 'make10',
    hint,
    explanation,
  } = params;

  const total = a + b;
  const ans = unknown === 'whole' ? total : b;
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
    id: 'p1',
    label: labelA,
    units: a,
    unitValue: 1,
    displayValue: `${a}${unitSuffix}`,
    color: colorA,
  });

  const barB = makeBarSpec({
    id: 'p2',
    label: labelB,
    units: b,
    unitValue: 1,
    displayValue: unknown === 'part2' ? '?' : `${b}${unitSuffix}`,
    isUnknown: unknown === 'part2',
    color: colorB,
  });

  const guidedLatexSteps =
    unknown === 'whole'
      ? [`\\text{${wholeLabel}} = ${a} \\;?\\; ${b}`, `\\text{Kết quả} = ?`]
      : [`\\text{${labelB}} = ${total} \\;?\\; ${a}`, `\\text{Kết quả} = ?`];

  let fullLatexSteps: string[];
  if (unknown === 'part2') {
    fullLatexSteps = [`${total} - ${a} = ${b}\\text{${unitSuffix}}`];
  } else if (strategy === 'make10' && a < 10 && total > 10) {
    const need = 10 - a;
    const rem = b - need;
    fullLatexSteps = [
      `${a} + ${need} = 10`,
      `10 + ${rem} = ${total}\\text{${unitSuffix}}`,
    ];
  } else if (strategy === 'near_double' && Math.abs(a - b) === 1) {
    const small = Math.min(a, b);
    fullLatexSteps = [
      `${small} + ${small} = ${small * 2}`,
      `${small * 2} + 1 = ${total}\\text{${unitSuffix}}`,
    ];
  } else {
    fullLatexSteps = [`${a} + ${b} = ${total}\\text{${unitSuffix}}`];
  }

  const ruleText =
    unknown === 'part2'
      ? 'Phần còn thiếu = Tổng − Phần đã biết'
      : strategy === 'make10' && a < 10 && total > 10
      ? `Tách ${b} thành ${10 - a} và ${b - (10 - a)} để gộp tròn 10`
      : strategy === 'double'
      ? `Cộng đôi: ${a} + ${b} = ${total}`
      : strategy === 'near_double'
      ? 'Dùng phép cộng đôi rồi thêm 1'
      : 'Gộp hai phần lại để tìm tổng';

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
      `Sơ đồ Cộng: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          unknown === 'whole'
            ? `Gộp ${labelA} (${a}) và ${labelB} (${b}) để tìm ${wholeLabel}.`
            : `Biết tổng là ${total} và ${labelA} là ${a}, tìm ${labelB}.`,
        interactiveRule: ruleText,
        groups: [
          makeGroup('gA', labelA, iconA, a, 1, colorA),
          makeGroup('gB', labelB, iconB, b, 1, colorB, {
            isUnknown: unknown === 'part2',
            hideCountBeforeSolve: unknown === 'part2',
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
          targetBarIds: ['p1', 'p2'],
          numericValue: total,
          displayLabel: unknown === 'whole' ? `${wholeLabel}: ?` : `${wholeLabel}: ${total}${unitSuffix}`,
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
 * Helper 2: Cộng 3 số trong phạm vi 20 (3-Part Bar Model: a + b + c = total).
 */
function makeThreePartAddQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labels: [string, string, string];
  values: [number, number, number];
  icons: [string, string, string];
  wholeLabel: string;
  unit: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, labels, values, icons, wholeLabel, unit, hint, explanation } = params;
  const [v1, v2, v3] = values;
  const total = v1 + v2 + v3;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${total}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [total + 1, Math.max(1, total - 1), total + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== total).map((n) => `${n}${unitSuffix}`)
  );

  const colors: [string, string, string] = ['#0284C7', '#10B981', '#F59E0B'];
  const bars = [0, 1, 2].map((idx) =>
    makeBarSpec({
      id: `p${idx + 1}`,
      label: labels[idx],
      units: values[idx],
      unitValue: 1,
      displayValue: `${values[idx]}${unitSuffix}`,
      color: colors[idx],
    })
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
    visualModel: buildBarVisual(
      `Gộp 3 phần: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Nhóm hai số cộng lại tròn 10 trước rồi cộng tiếp số còn lại.',
        interactiveRule: 'Gộp tròn 10 trước để tính thật nhanh',
        groups: [0, 1, 2].map((idx) =>
          makeGroup(`g${idx + 1}`, labels[idx], icons[idx], values[idx], 1, colors[idx])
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
          displayLabel: `${wholeLabel}: ?`,
          isUnknown: true,
        },
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{${wholeLabel}} = ${v1} \\;?\\; ${v2} \\;?\\; ${v3}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [`${v1} + ${v2} = ${v1 + v2}`, `${v1 + v2} + ${v3} = ${total}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${total}\\text{${unitSuffix}}`,
        finalNumericValue: total,
      }
    ),
  };
}

/**
 * Helper 3: Cộng / Trừ không nhớ phạm vi 20 (Place Value Chart: 10+k, 12+3, 15-3, 17-5...).
 */
function makePlaceValue20Question(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  primaryNumber: number;
  secondaryNumber: number;
  operation: 'add' | 'subtract';
  labelPrimary: string;
  labelSecondary: string;
  unit: string;
  iconPrimary: string;
  iconSecondary: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    primaryNumber,
    secondaryNumber,
    operation,
    labelPrimary,
    labelSecondary,
    unit,
    iconPrimary,
    iconSecondary,
    hint,
    explanation,
  } = params;

  const ans = operation === 'add' ? primaryNumber + secondaryNumber : primaryNumber - secondaryNumber;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(1, ans - 1), ans + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const opSymbol = operation === 'add' ? '+' : '-';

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
      operation === 'add'
        ? `Cộng hàng chục & đơn vị: ${primaryNumber} + ${secondaryNumber}`
        : `Trừ hàng chục & đơn vị: ${primaryNumber} − ${secondaryNumber}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          operation === 'add'
            ? `Giữ nguyên 1 chục, cộng phần đơn vị rồi gộp lại.`
            : `Giữ nguyên hàng chục hoặc trừ phần đơn vị để tìm kết quả.`,
        interactiveRule:
          operation === 'add'
            ? 'Cộng các đơn vị trước, giữ nguyên 1 chục'
            : 'Trừ các đơn vị trước, giữ nguyên phần chục',
        groups: [
          makeGroup('g1', labelPrimary, iconPrimary, primaryNumber, 1, '#0284C7'),
          makeGroup('g2', labelSecondary, iconSecondary, secondaryNumber, 1, '#F59E0B'),
        ],
      },
      {
        kind: 'place_value_chart',
        mode: 'add_sub',
        primaryNumber,
        secondaryNumber,
        operation,
        expectedResult: ans,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Kết quả} = ${primaryNumber} \\;?\\; ${secondaryNumber}`,
          `\\text{Đáp số} = ?`,
        ],
        fullLatexSteps: [`${primaryNumber} ${opSymbol} ${secondaryNumber} = ${ans}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 4: Trừ Qua 10 (Tách số 10: 11-k..18-9) hoặc Trừ Part-Whole phạm vi 20 (Bar Model).
 */
function makeSub20Question(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  takenLabel: string;
  remainLabel: string;
  wholeLabel: string;
  whole: number;
  taken: number;
  unknown?: 'remain' | 'taken';
  unit: string;
  iconTaken: string;
  iconRemain: string;
  colorTaken?: string;
  colorRemain?: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    takenLabel,
    remainLabel,
    wholeLabel,
    whole,
    taken,
    unknown = 'remain',
    unit,
    iconTaken,
    iconRemain,
    colorTaken = '#F59E0B',
    colorRemain = '#0284C7',
    hint,
    explanation,
  } = params;

  const remain = whole - taken;
  const ans = unknown === 'remain' ? remain : taken;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(1, ans - 1), ans + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const barTaken = makeBarSpec({
    id: 'taken',
    label: takenLabel,
    units: taken,
    unitValue: 1,
    displayValue: unknown === 'taken' ? '?' : `${taken}${unitSuffix}`,
    isUnknown: unknown === 'taken',
    color: colorTaken,
  });

  const barRemain = makeBarSpec({
    id: 'remain',
    label: remainLabel,
    units: remain,
    unitValue: 1,
    displayValue: unknown === 'remain' ? '?' : `${remain}${unitSuffix}`,
    isUnknown: unknown === 'remain',
    color: colorRemain,
  });

  const guidedLatexSteps =
    unknown === 'remain'
      ? [`\\text{${remainLabel}} = ${whole} \\;?\\; ${taken}`, `\\text{Kết quả} = ?`]
      : [`\\text{${takenLabel}} = ${whole} \\;?\\; ${remain}`, `\\text{Kết quả} = ?`];

  let fullLatexSteps: string[];
  if (unknown === 'remain' && whole > 10 && whole < 20 && taken > whole - 10 && taken < 10) {
    const ones = whole - 10;
    const fromTen = 10 - taken;
    fullLatexSteps = [
      `${whole} = 10 + ${ones}`,
      `10 - ${taken} = ${fromTen}`,
      `${fromTen} + ${ones} = ${remain}\\text{${unitSuffix}}`,
    ];
  } else if (unknown === 'remain') {
    fullLatexSteps = [`${whole} - ${taken} = ${remain}\\text{${unitSuffix}}`];
  } else {
    fullLatexSteps = [`${whole} - ${remain} = ${taken}\\text{${unitSuffix}}`];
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
    visualModel: buildBarVisual(
      `Sơ đồ Phép trừ: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          whole > 10 && taken > whole - 10
            ? `Tách ${whole} thành 10 và ${whole - 10}, lấy 10 trừ ${taken} rồi cộng lại.`
            : `Từ ${wholeLabel}, bớt đi ${takenLabel} để tìm ${remainLabel}.`,
        interactiveRule:
          whole > 10 && taken > whole - 10
            ? 'Tách 10 để trừ trước, rồi cộng phần đơn vị lẻ'
            : 'Phần còn lại = Toàn thể − Phần bớt đi',
        groups: [
          makeGroup('gTaken', takenLabel, iconTaken, taken, 1, colorTaken, {
            isUnknown: unknown === 'taken',
            hideCountBeforeSolve: unknown === 'taken',
          }),
          makeGroup('gRemain', remainLabel, iconRemain, remain, 1, colorRemain, {
            isUnknown: unknown === 'remain',
            hideCountBeforeSolve: unknown === 'remain',
          }),
        ],
      },
      {
        kind: 'bar_model',
        family: 'part_whole',
        unitReferenceValue: 1,
        unitName: unit || 'đơn vị',
        bars: [barTaken, barRemain],
        totalBracket: {
          targetBarIds: ['taken', 'remain'],
          numericValue: whole,
          displayLabel: `${wholeLabel}: ${whole}${unitSuffix}`,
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
 * Helper 5: So sánh Nhiều hơn – Ít hơn phạm vi 20 (Comparison Bar Model).
 */
function makeComparison20Question(params: {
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

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(1, ans - 1), ans + 2];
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
        actionPrompt: 'Xếp thẳng hàng hai nhóm để so sánh phần nhiều hơn – ít hơn.',
        interactiveRule:
          unknown === 'diff'
            ? 'Phần hơn kém = Số lớn − Số bé'
            : unknown === 'shorter'
            ? 'Số bé = Số lớn − Phần ít hơn'
            : 'Số lớn = Số bé + Phần nhiều hơn',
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
          displayLabel:
            unknown === 'diff'
              ? 'Hơn kém: ?'
              : unknown === 'shorter'
              ? `Ít hơn ${diff}${unitSuffix}`
              : `Nhiều hơn ${diff}${unitSuffix}`,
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
 * Helper 6: Dãy số quy luật cộng/trừ đều trong phạm vi 20 (Sequence Pattern).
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
  const { id, stage, skillDomain, prompt, terms, missingIndex, ruleHint, unit = '', icon = '🐰', hint, explanation } = params;
  const ans = terms[missingIndex];
  const diff = terms[1] - terms[0];
  const stepLabel = diff > 0 ? `+${diff}` : `${diff}`;
  const stepLabels = terms.slice(0, -1).map(() => stepLabel);
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(1, ans - 1), ans + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const prev = missingIndex > 0 ? terms[missingIndex - 1] : terms[missingIndex + 1];
  const absDiff = Math.abs(diff);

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
      `Dãy số quy luật: ${ruleHint}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: `Tìm quy luật giữa hai số liên tiếp rồi điền số còn thiếu.`,
        interactiveRule: ruleHint,
        groups: [
          makeGroup('gStart', 'Số liền kề', icon, Math.max(1, prev), 1, '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${prev}`,
          }),
          makeGroup('gAns', 'Số cần tìm', '🎯', Math.max(1, ans), 1, '#F59E0B', {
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
          `\\text{Số cần tìm} = ${prev} \\;?\\; ${absDiff}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [
          missingIndex > 0
            ? `${prev} ${diff >= 0 ? '+' : '-'} ${absDiff} = ${ans}\\text{${unitSuffix}}`
            : `${prev} ${diff >= 0 ? '-' : '+'} ${absDiff} = ${ans}\\text{${unitSuffix}}`,
        ],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 7: Biểu đồ so sánh / đọc số liệu Measurement Lab (length_chart).
 */
function makeChart20Question(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  items: Array<{ label: string; value: number; color: string; masked?: boolean }>;
  operation: 'chart_target_value' | 'chart_extremes_diff';
  operands: number[];
  expectedNumericResult: number;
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
    items,
    operation,
    operands,
    expectedNumericResult,
    unit,
    icon,
    hint,
    explanation,
  } = params;

  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${expectedNumericResult}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [
    expectedNumericResult + 1,
    Math.max(1, expectedNumericResult - 1),
    expectedNumericResult + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== expectedNumericResult).map((n) => `${n}${unitSuffix}`)
  );

  const opA = operands[0] ?? expectedNumericResult;
  const opB = operands[1] ?? 1;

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
      `Biểu đồ số liệu phạm vi 20`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Quan sát các cột số liệu để tìm giá trị cần tính.',
        interactiveRule:
          operation === 'chart_extremes_diff'
            ? 'Hiệu lớn nhất − nhỏ nhất'
            : 'Tính giá trị còn thiếu trên biểu đồ',
        groups: items.map((it, i) =>
          makeGroup(`g${i + 1}`, it.label, icon, Math.max(1, it.value), 1, it.color, {
            isUnknown: it.masked,
            hideCountBeforeSolve: it.masked,
          })
        ),
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation,
        operands,
        expectedNumericResult,
        resultUnit: unit || 'đơn vị',
        chartItems: items.map((it) => ({
          label: it.label,
          value: it.value,
          unit: unit || 'đơn vị',
          color: it.color,
          masked: it.masked,
        })),
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Tính} = ${opA} \\;?\\; ${opB}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [
          operation === 'chart_extremes_diff'
            ? `${opA} - ${opB} = ${expectedNumericResult}\\text{${unitSuffix}}`
            : opA + opB === expectedNumericResult
            ? `${opA} + ${opB} = ${expectedNumericResult}\\text{${unitSuffix}}`
            : `${opA} - ${opB} = ${expectedNumericResult}\\text{${unitSuffix}}`,
        ],
        finalAnswerLatex: `${expectedNumericResult}\\text{${unitSuffix}}`,
        finalNumericValue: expectedNumericResult,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1–4): CỘNG QUA 10 BẰNG KỸ THUẬT TRÒN CHỤC (MAKE 10) ('bar_model')
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Cộng 9 Với Một Số Bằng Kỹ Thuật Tròn Chục (9 + k)',
    topicTag: 'Make 10: 9 + k',
    goals: [
      'Biết tách 1 từ số thứ hai để gộp với 9 thành tròn chục (9 + 1 = 10)',
      'Tính nhẩm nhanh các phép cộng 9 + 2 đến 9 + 9 trong phạm vi 20',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Cộng 8 Với Một Số Bằng Kỹ Thuật Tròn Chục (8 + k)',
    topicTag: 'Make 10: 8 + k',
    goals: [
      'Biết tách 2 từ số thứ hai để gộp với 8 thành tròn chục (8 + 2 = 10)',
      'Tính thành thạo các phép cộng 8 + 3 đến 8 + 9 qua Sơ đồ thanh',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Cộng 7 Và 6 Với Một Số Bằng Kỹ Thuật Tròn Chục (7 + k, 6 + k)',
    topicTag: 'Make 10: 7 + k, 6 + k',
    goals: [
      'Biết tách 3 để gộp với 7 tròn 10 và tách 4 để gộp với 6 tròn 10',
      'Vận dụng linh hoạt kỹ thuật Make 10 giải các bài toán thực tế',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: Tổng Hợp Make 10 & Tìm Số Hạng Còn Thiếu Qua 10',
    topicTag: 'Make 10 nâng cao',
    goals: [
      'Biết đổi chỗ để lấy số lớn hơn làm tròn 10 trước (ví dụ 4 + 9 = 9 + 4)',
      'Tìm được số còn thiếu trong phép cộng qua 10 dạng 9 + ? = 14',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const d = `g1-s6-d${day}`;
  if (day === 1) {
    return [
      makeAdd20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trong khay có 9 quả trứng, mẹ đặt thêm 2 quả trứng nữa. Hỏi trong khay có tất cả bao nhiêu quả trứng?',
        labelA: 'Ban đầu', labelB: 'Đặt thêm', wholeLabel: 'Tất cả',
        a: 9, b: 2, unit: 'quả trứng', iconA: '🥚', iconB: '🥚',
        hint: 'Tách 2 thành 1 và 1. Gộp 9 + 1 = 10, rồi 10 + 1.',
        explanation: ['9 + 1 = 10, 10 + 1 = 11 quả trứng.'],
      }),
      makeAdd20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trên cành có 9 chú chim, có thêm 3 chú chim bay tới. Hỏi có tất cả bao nhiêu chú chim?',
        labelA: 'Trên cành', labelB: 'Bay tới', wholeLabel: 'Tất cả',
        a: 9, b: 3, unit: 'chú chim', iconA: '🐦', iconB: '🐤',
        hint: '9 thêm 1 bằng 10, còn thừa 2 nên 10 + 2 = 12.',
        explanation: ['9 + 1 = 10, 10 + 2 = 12 chú chim.'],
      }),
      makeAdd20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Dùng kỹ thuật Tròn chục (Make 10) tính: 9 + 4 = ?',
        labelA: 'Số 9', labelB: 'Số 4', wholeLabel: 'Tổng',
        a: 9, b: 4, unit: '', iconA: '🔵', iconB: '🟠',
        hint: 'Tách 4 = 1 + 3. Lấy 9 + 1 = 10, rồi 10 + 3.',
        explanation: ['9 + 4 = 9 + 1 + 3 = 10 + 3 = 13.'],
      }),
      makeAdd20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé An có 9 viên bi xanh và 5 viên bi đỏ. Hỏi bé An có tất cả bao nhiêu viên bi?',
        labelA: 'Bi xanh', labelB: 'Bi đỏ', wholeLabel: 'Tổng số bi',
        a: 9, b: 5, unit: 'viên bi', iconA: '🔵', iconB: '🔴',
        hint: 'Tách 5 = 1 + 4 để gộp 9 + 1 = 10.',
        explanation: ['9 + 5 = 9 + 1 + 4 = 14 viên bi.'],
      }),
      makeAdd20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trong giỏ có 9 quả táo đỏ và 6 quả táo xanh. Hỏi trong giỏ có tất cả bao nhiêu quả táo?',
        labelA: 'Táo đỏ', labelB: 'Táo xanh', wholeLabel: 'Tổng số táo',
        a: 9, b: 6, unit: 'quả táo', iconA: '🍎', iconB: '🍏',
        hint: 'Tách 6 = 1 + 5. Gộp 9 + 1 = 10, rồi 10 + 5.',
        explanation: ['9 + 6 = 10 + 5 = 15 quả táo.'],
      }),
      makeAdd20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm bằng cách tròn chục: 9 + 7 = ?',
        labelA: 'Số 9', labelB: 'Số 7', wholeLabel: 'Tổng',
        a: 9, b: 7, unit: '', iconA: '⭐', iconB: '🌟',
        hint: 'Tách 7 = 1 + 6 rồi gộp 9 + 1 = 10.',
        explanation: ['9 + 7 = 10 + 6 = 16.'],
      }),
      makeAdd20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé Lan gấp được 9 chiếc thuyền giấy, bé Hùng gấp thêm 8 chiếc nữa. Hai bạn gấp được tất cả bao nhiêu chiếc thuyền?',
        labelA: 'Bé Lan', labelB: 'Bé Hùng', wholeLabel: 'Tổng số thuyền',
        a: 9, b: 8, unit: 'chiếc thuyền', iconA: '⛵', iconB: '🚤',
        hint: 'Tách 8 = 1 + 7 để gộp 9 + 1 = 10.',
        explanation: ['9 + 8 = 10 + 7 = 17 chiếc thuyền.'],
      }),
      makeAdd20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 9 + 9 = ?',
        labelA: 'Số 9 thứ nhất', labelB: 'Số 9 thứ hai', wholeLabel: 'Tổng',
        a: 9, b: 9, unit: '', iconA: '🟣', iconB: '🟡',
        hint: 'Tách 9 = 1 + 8. Lấy 9 + 1 = 10, rồi 10 + 8.',
        explanation: ['9 + 9 = 10 + 8 = 18.'],
      }),
      makeAdd20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Vườn hoa có 9 bông hồng và 5 bông cúc. Hỏi vườn hoa có tất cả bao nhiêu bông hoa?',
        labelA: 'Hoa hồng', labelB: 'Hoa cúc', wholeLabel: 'Tổng số hoa',
        a: 9, b: 5, unit: 'bông hoa', iconA: '🌹', iconB: '🌼',
        hint: '9 thêm 1 bằng 10, còn 4 bông nữa.',
        explanation: ['9 + 5 = 14 bông hoa.'],
      }),
      makeAdd20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tìm số còn thiếu: 9 + ? = 15',
        labelA: 'Số 9', labelB: 'Số cần tìm', wholeLabel: 'Tổng',
        a: 9, b: 6, unknown: 'part2', unit: '', iconA: '🔵', iconB: '❓',
        hint: 'Để từ 9 lên 10 cần thêm 1, từ 10 lên 15 cần thêm 5. Vậy cần thêm 1 + 5.',
        explanation: ['9 + 1 = 10, 10 + 5 = 15 nên số cần tìm là 1 + 5 = 6.'],
      }),
      makeAdd20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Hộp bút có 9 chiếc bút chì. Cô giáo tặng thêm một số bút nữa thì cả hộp có 17 chiếc. Hỏi cô giáo đã tặng thêm bao nhiêu chiếc bút?',
        labelA: 'Ban đầu', labelB: 'Cô tặng thêm', wholeLabel: 'Cả hộp',
        a: 9, b: 8, unknown: 'part2', unit: 'chiếc bút', iconA: '✏️', iconB: '🎁',
        hint: 'Từ 9 đến 10 là 1, từ 10 đến 17 là 7.',
        explanation: ['17 − 9 = 8 chiếc bút (vì 9 + 8 = 17).'],
      }),
    ];
  }

  if (day === 2) {
    return [
      makeAdd20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trên đĩa có 8 chiếc bánh quy, mẹ đặt thêm 3 chiếc nữa. Hỏi trên đĩa có tất cả bao nhiêu chiếc bánh?',
        labelA: 'Ban đầu', labelB: 'Đặt thêm', wholeLabel: 'Tổng số bánh',
        a: 8, b: 3, unit: 'chiếc bánh', iconA: '🍪', iconB: '🍪',
        hint: '8 cần thêm 2 để tròn 10. Tách 3 = 2 + 1.',
        explanation: ['8 + 2 = 10, 10 + 1 = 11 chiếc bánh.'],
      }),
      makeAdd20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Hồ nước có 8 chú vịt, có thêm 4 chú vịt xuống bơi. Hỏi có tất cả bao nhiêu chú vịt?',
        labelA: 'Dưới hồ', labelB: 'Xuống thêm', wholeLabel: 'Tất cả',
        a: 8, b: 4, unit: 'chú vịt', iconA: '🦆', iconB: '🐥',
        hint: 'Tách 4 = 2 + 2. Gộp 8 + 2 = 10, rồi 10 + 2.',
        explanation: ['8 + 4 = 10 + 2 = 12 chú vịt.'],
      }),
      makeAdd20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Dùng kỹ thuật Tròn chục (Make 10) tính: 8 + 5 = ?',
        labelA: 'Số 8', labelB: 'Số 5', wholeLabel: 'Tổng',
        a: 8, b: 5, unit: '', iconA: '🔵', iconB: '🟠',
        hint: '8 cần thêm 2 để tròn 10. Tách 5 = 2 + 3.',
        explanation: ['8 + 5 = 8 + 2 + 3 = 10 + 3 = 13.'],
      }),
      makeAdd20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé Mai có 8 quyển truyện và 6 quyển vở. Hỏi bé Mai có tất cả bao nhiêu quyển sách vở?',
        labelA: 'Truyện', labelB: 'Vở', wholeLabel: 'Tất cả',
        a: 8, b: 6, unit: 'quyển', iconA: '📘', iconB: '📙',
        hint: 'Tách 6 = 2 + 4 để gộp 8 + 2 = 10.',
        explanation: ['8 + 6 = 10 + 4 = 14 quyển.'],
      }),
      makeAdd20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm tròn chục: 8 + 7 = ?',
        labelA: 'Số 8', labelB: 'Số 7', wholeLabel: 'Tổng',
        a: 8, b: 7, unit: '', iconA: '⭐', iconB: '🌟',
        hint: 'Tách 7 = 2 + 5. Gộp 8 + 2 = 10, rồi 10 + 5.',
        explanation: ['8 + 7 = 10 + 5 = 15.'],
      }),
      makeAdd20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trên bàn có 8 quả cam và 8 quả quýt. Hỏi trên bàn có tất cả bao nhiêu quả?',
        labelA: 'Cam', labelB: 'Quýt', wholeLabel: 'Tổng số quả',
        a: 8, b: 8, unit: 'quả', iconA: '🍊', iconB: '🍋',
        hint: 'Tách 8 = 2 + 6 rồi gộp 8 + 2 = 10.',
        explanation: ['8 + 8 = 10 + 6 = 16 quả.'],
      }),
      makeAdd20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 8 + 9 = ?',
        labelA: 'Số 8', labelB: 'Số 9', wholeLabel: 'Tổng',
        a: 8, b: 9, unit: '', iconA: '🟢', iconB: '🟣',
        hint: 'Tách 9 = 2 + 7 để gộp 8 + 2 = 10.',
        explanation: ['8 + 9 = 10 + 7 = 17.'],
      }),
      makeAdd20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tổ 1 trồng được 8 cây xanh, tổ 2 trồng được 5 cây xanh. Cả hai tổ trồng được bao nhiêu cây xanh?',
        labelA: 'Tổ 1', labelB: 'Tổ 2', wholeLabel: 'Cả hai tổ',
        a: 8, b: 5, unit: 'cây xanh', iconA: '🌱', iconB: '🌿',
        hint: '8 + 2 = 10, còn 3 cây nữa.',
        explanation: ['8 + 5 = 13 cây xanh.'],
      }),
      makeAdd20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé Bo có 8 chiếc ô tô đồ chơi, sinh nhật bé được tặng thêm 7 chiếc nữa. Bé Bo có tất cả bao nhiêu chiếc ô tô?',
        labelA: 'Ban đầu', labelB: 'Được tặng', wholeLabel: 'Tất cả',
        a: 8, b: 7, unit: 'chiếc ô tô', iconA: '🚗', iconB: '🚕',
        hint: '8 + 2 = 10, 10 + 5 = 15.',
        explanation: ['8 + 7 = 15 chiếc ô tô.'],
      }),
      makeAdd20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tìm số còn thiếu: 8 + ? = 14',
        labelA: 'Số 8', labelB: 'Số cần tìm', wholeLabel: 'Tổng',
        a: 8, b: 6, unknown: 'part2', unit: '', iconA: '🔵', iconB: '❓',
        hint: 'Từ 8 lên 10 cần 2, từ 10 lên 14 cần 4. Gộp 2 + 4.',
        explanation: ['8 + 6 = 14 nên số cần tìm là 6.'],
      }),
      makeAdd20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Giỏ có 8 quả bóng đỏ, mẹ bỏ thêm một số quả bóng vàng thì cả giỏ có 15 quả bóng. Hỏi có bao nhiêu quả bóng vàng?',
        labelA: 'Bóng đỏ', labelB: 'Bóng vàng', wholeLabel: 'Cả giỏ',
        a: 8, b: 7, unknown: 'part2', unit: 'quả bóng', iconA: '🔴', iconB: '🟡',
        hint: '8 thêm 2 thành 10, thêm 5 nữa thành 15.',
        explanation: ['2 + 5 = 7 quả bóng vàng (8 + 7 = 15).'],
      }),
    ];
  }

  if (day === 3) {
    return [
      makeAdd20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trong lọ có 7 bông hoa hồng và 4 bông hoa hướng dương. Hỏi trong lọ có tất cả bao nhiêu bông hoa?',
        labelA: 'Hoa hồng', labelB: 'Hướng dương', wholeLabel: 'Tổng số hoa',
        a: 7, b: 4, unit: 'bông hoa', iconA: '🌹', iconB: '🌻',
        hint: '7 cần thêm 3 để tròn 10. Tách 4 = 3 + 1.',
        explanation: ['7 + 3 = 10, 10 + 1 = 11 bông hoa.'],
      }),
      makeAdd20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Bé Na có 7 cái kẹo dâu và 5 cái kẹo cam. Bé Na có tất cả bao nhiêu cái kẹo?',
        labelA: 'Kẹo dâu', labelB: 'Kẹo cam', wholeLabel: 'Tổng số kẹo',
        a: 7, b: 5, unit: 'cái kẹo', iconA: '🍬', iconB: '🍭',
        hint: 'Tách 5 = 3 + 2. Lấy 7 + 3 = 10, rồi 10 + 2.',
        explanation: ['7 + 5 = 10 + 2 = 12 cái kẹo.'],
      }),
      makeAdd20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Dùng kỹ thuật Tròn chục tính: 7 + 6 = ?',
        labelA: 'Số 7', labelB: 'Số 6', wholeLabel: 'Tổng',
        a: 7, b: 6, unit: '', iconA: '🔵', iconB: '🟠',
        hint: '7 cần 3 để tròn 10. Tách 6 = 3 + 3.',
        explanation: ['7 + 6 = 7 + 3 + 3 = 10 + 3 = 13.'],
      }),
      makeAdd20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trên sân có 7 bạn nam và 7 bạn nữ đang chơi nhảy dây. Hỏi có tất cả bao nhiêu bạn?',
        labelA: 'Bạn nam', labelB: 'Bạn nữ', wholeLabel: 'Tất cả',
        a: 7, b: 7, unit: 'bạn', iconA: '👦', iconB: '👧',
        hint: 'Tách 7 = 3 + 4 để gộp 7 + 3 = 10.',
        explanation: ['7 + 7 = 10 + 4 = 14 bạn.'],
      }),
      makeAdd20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Dùng kỹ thuật Tròn chục tính: 6 + 5 = ?',
        labelA: 'Số 6', labelB: 'Số 5', wholeLabel: 'Tổng',
        a: 6, b: 5, unit: '', iconA: '🟢', iconB: '🟡',
        hint: '6 cần thêm 4 để tròn 10. Tách 5 = 4 + 1.',
        explanation: ['6 + 5 = 6 + 4 + 1 = 10 + 1 = 11.'],
      }),
      makeAdd20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé Bi có 6 quả bóng bay xanh và 6 quả bóng bay đỏ. Hỏi bé Bi có tất cả bao nhiêu quả bóng bay?',
        labelA: 'Bóng xanh', labelB: 'Bóng đỏ', wholeLabel: 'Tổng số bóng',
        a: 6, b: 6, unit: 'quả bóng bay', iconA: '🎈', iconB: '🎈',
        hint: 'Tách 6 = 4 + 2. Gộp 6 + 4 = 10, rồi 10 + 2.',
        explanation: ['6 + 6 = 10 + 2 = 12 quả bóng bay.'],
      }),
      makeAdd20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 7 + 8 = ?',
        labelA: 'Số 7', labelB: 'Số 8', wholeLabel: 'Tổng',
        a: 7, b: 8, unit: '', iconA: '⭐', iconB: '🌟',
        hint: 'Tách 8 = 3 + 5 để gộp 7 + 3 = 10.',
        explanation: ['7 + 8 = 10 + 5 = 15.'],
      }),
      makeAdd20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 6 + 7 = ?',
        labelA: 'Số 6', labelB: 'Số 7', wholeLabel: 'Tổng',
        a: 6, b: 7, unit: '', iconA: '🟣', iconB: '🟠',
        hint: 'Tách 7 = 4 + 3. Lấy 6 + 4 = 10, rồi 10 + 3.',
        explanation: ['6 + 7 = 10 + 3 = 13.'],
      }),
      makeAdd20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Hộp có 6 chiếc bánh kem dâu và 8 chiếc bánh kem sô-cô-la. Hỏi hộp có tất cả bao nhiêu chiếc bánh?',
        labelA: 'Bánh dâu', labelB: 'Bánh sô-cô-la', wholeLabel: 'Tổng số bánh',
        a: 6, b: 8, unit: 'chiếc bánh', iconA: '🍰', iconB: '🧁',
        hint: '6 + 4 = 10, còn 4 chiếc nữa nên 10 + 4 = 14.',
        explanation: ['6 + 8 = 10 + 4 = 14 chiếc bánh.'],
      }),
      makeAdd20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tính: 7 + 9 = ?',
        labelA: 'Số 7', labelB: 'Số 9', wholeLabel: 'Tổng',
        a: 7, b: 9, unit: '', iconA: '🔵', iconB: '🔴',
        hint: 'Tách 9 = 3 + 6 (hoặc lấy 9 + 1 = 10, 10 + 6 = 16).',
        explanation: ['7 + 9 = 16.'],
      }),
      makeAdd20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tìm số còn thiếu: 6 + ? = 15',
        labelA: 'Số 6', labelB: 'Số cần tìm', wholeLabel: 'Tổng',
        a: 6, b: 9, unknown: 'part2', unit: '', iconA: '🟢', iconB: '❓',
        hint: 'Từ 6 lên 10 cần 4, từ 10 lên 15 cần 5. Gộp 4 + 5.',
        explanation: ['6 + 9 = 15 nên số cần tìm là 9.'],
      }),
    ];
  }

  // Day 4
  return [
    makeAdd20Question({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Tính nhanh bằng cách đổi chỗ để làm tròn 10: 3 + 9 = ?',
      labelA: 'Số 9', labelB: 'Số 3', wholeLabel: 'Tổng',
      a: 9, b: 3, unit: '', iconA: '🔵', iconB: '🟠',
      hint: 'Đổi thành 9 + 3: tách 3 = 1 + 2, gộp 9 + 1 = 10.',
      explanation: ['3 + 9 = 9 + 3 = 10 + 2 = 12.'],
    }),
    makeAdd20Question({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Tính nhanh: 4 + 8 = ?',
      labelA: 'Số 8', labelB: 'Số 4', wholeLabel: 'Tổng',
      a: 8, b: 4, unit: '', iconA: '⭐', iconB: '🌟',
      hint: 'Đổi thành 8 + 4: tách 4 = 2 + 2, gộp 8 + 2 = 10.',
      explanation: ['4 + 8 = 8 + 4 = 12.'],
    }),
    makeAdd20Question({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bé Hà có 5 bông hoa vàng và 6 bông hoa đỏ. Hỏi bé Hà có tất cả bao nhiêu bông hoa?',
      labelA: 'Hoa đỏ', labelB: 'Hoa vàng', wholeLabel: 'Tổng số hoa',
      a: 6, b: 5, unit: 'bông hoa', iconA: '🌹', iconB: '🌼',
      hint: 'Lấy 6 + 5 = 6 + 4 + 1 = 11.',
      explanation: ['5 + 6 = 11 bông hoa.'],
    }),
    makeAdd20Question({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bãi cỏ có 5 chú cừu trắng và 7 chú cừu nâu. Hỏi có tất cả bao nhiêu chú cừu?',
      labelA: 'Cừu nâu', labelB: 'Cừu trắng', wholeLabel: 'Tổng số cừu',
      a: 7, b: 5, unit: 'chú cừu', iconA: '🐑', iconB: '🐑',
      hint: 'Lấy 7 + 5 = 7 + 3 + 2 = 12.',
      explanation: ['5 + 7 = 12 chú cừu.'],
    }),
    makeAdd20Question({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Tính nhanh: 4 + 9 = ?',
      labelA: 'Số 9', labelB: 'Số 4', wholeLabel: 'Tổng',
      a: 9, b: 4, unit: '', iconA: '🟣', iconB: '🟡',
      hint: 'Đổi thành 9 + 4 = 9 + 1 + 3 = 13.',
      explanation: ['4 + 9 = 13.'],
    }),
    makeAdd20Question({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Trên xe buýt có 5 hành khách, đến trạm có thêm 8 hành khách lên xe. Hỏi trên xe có tất cả bao nhiêu hành khách?',
      labelA: 'Lên thêm', labelB: 'Ban đầu', wholeLabel: 'Tất cả',
      a: 8, b: 5, unit: 'hành khách', iconA: '🚌', iconB: '🧑',
      hint: '8 + 5 = 8 + 2 + 3 = 13.',
      explanation: ['5 + 8 = 13 hành khách.'],
    }),
    makeAdd20Question({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tính: 5 + 9 = ?',
      labelA: 'Số 9', labelB: 'Số 5', wholeLabel: 'Tổng',
      a: 9, b: 5, unit: '', iconA: '🔵', iconB: '🟢',
      hint: '9 + 5 = 10 + 4 = 14.',
      explanation: ['5 + 9 = 14.'],
    }),
    makeAdd20Question({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 7 + ? = 13',
      labelA: 'Số 7', labelB: 'Số cần tìm', wholeLabel: 'Tổng',
      a: 7, b: 6, unknown: 'part2', unit: '', iconA: '🔵', iconB: '❓',
      hint: '7 thêm 3 bằng 10, thêm 3 nữa bằng 13.',
      explanation: ['3 + 3 = 6 nên 7 + 6 = 13.'],
    }),
    makeAdd20Question({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 8 + ? = 16',
      labelA: 'Số 8', labelB: 'Số cần tìm', wholeLabel: 'Tổng',
      a: 8, b: 8, unknown: 'part2', unit: '', iconA: '🟠', iconB: '❓',
      hint: '8 thêm 2 bằng 10, thêm 6 nữa bằng 16.',
      explanation: ['2 + 6 = 8 nên 8 + 8 = 16.'],
    }),
    makeAdd20Question({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Trong bể có 6 chú cá vàng. Bố mua thêm một số chú cá bảy màu thì cả bể có 14 chú cá. Hỏi bố đã mua thêm bao nhiêu chú cá?',
      labelA: 'Cá vàng', labelB: 'Mua thêm', wholeLabel: 'Cả bể',
      a: 6, b: 8, unknown: 'part2', unit: 'chú cá', iconA: '🐠', iconB: '🐟',
      hint: '6 thêm 4 thành 10, thêm 4 nữa thành 14.',
      explanation: ['4 + 4 = 8 chú cá (6 + 8 = 14).'],
    }),
    makeAdd20Question({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 9 + ? = 18',
      labelA: 'Số 9', labelB: 'Số cần tìm', wholeLabel: 'Tổng',
      a: 9, b: 9, unknown: 'part2', unit: '', iconA: '⭐', iconB: '❓',
      hint: '9 thêm 1 thành 10, thêm 8 nữa thành 18.',
      explanation: ['1 + 8 = 9 nên 9 + 9 = 18.'],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): PHÉP CỘNG ĐÔI (6+6 ĐẾN 10+10) & CỘNG KHÔNG NHỚ ('remainder')
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Phép Cộng Đôi (Doubles) Từ 6 + 6 Đến 10 + 10',
    topicTag: 'Cộng đôi 6+6..10+10',
    goals: [
      'Thuộc phản xạ nhanh 5 phép cộng đôi: 6+6=12, 7+7=14, 8+8=16, 9+9=18, 10+10=20',
      'Vận dụng phép cộng đôi giải bài toán có hai nhóm bằng nhau',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Phép Cộng Gần Đôi (Near Doubles) Trong Phạm Vi 20',
    topicTag: 'Cộng gần đôi',
    goals: [
      'Dùng phép cộng đôi để tính nhanh phép cộng gần đôi (6+7, 7+8, 8+9)',
      'Hiểu mối liên hệ: nếu a + a = s thì a + (a + 1) = s + 1',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Cộng Với 10 (10 + k) & Cộng Không Nhớ Phạm Vi 20',
    topicTag: 'Cộng không nhớ ≤ 20',
    goals: [
      'Tính nhẩm tức thì 10 + k = 1k (ví dụ 10 + 7 = 17)',
      'Thực hiện cộng không nhớ dạng 12 + 3, 14 + 5 bằng cách giữ nguyên 1 chục và cộng đơn vị',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Cộng 3 Số Nhóm Tròn 10 & Cân Bằng Phép Cộng ≤ 20',
    topicTag: 'Cộng 3 số tròn 10',
    goals: [
      'Biết tìm cặp số cộng lại bằng 10 trong phép cộng 3 số để tính nhanh',
      'Vận dụng giải bài toán gộp 3 nhóm trong phạm vi 20',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const d = `g1-s6-d${day}`;
  if (day === 6) {
    return [
      makeAdd20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Mỗi hộp có 6 chiếc bút màu. Hỏi 2 hộp như thế có tất cả bao nhiêu chiếc bút màu?',
        labelA: 'Hộp 1', labelB: 'Hộp 2', wholeLabel: 'Tổng số bút',
        a: 6, b: 6, unit: 'chiếc bút', iconA: '🖍️', iconB: '🖍️', strategy: 'double',
        hint: 'Phép cộng đôi: 6 + 6.',
        explanation: ['6 + 6 = 12 chiếc bút.'],
      }),
      makeAdd20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Một tuần lễ có 7 ngày. Hỏi 2 tuần lễ có tất cả bao nhiêu ngày?',
        labelA: 'Tuần 1', labelB: 'Tuần 2', wholeLabel: '2 tuần lễ',
        a: 7, b: 7, unit: 'ngày', iconA: '📅', iconB: '📅', strategy: 'double',
        hint: 'Phép cộng đôi: 7 + 7.',
        explanation: ['7 + 7 = 14 ngày.'],
      }),
      makeAdd20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Một con nhện có 8 cái chân. Hỏi 2 con nhện có tất cả bao nhiêu cái chân?',
        labelA: 'Nhện 1', labelB: 'Nhện 2', wholeLabel: 'Tổng số chân',
        a: 8, b: 8, unit: 'cái chân', iconA: '🕷️', iconB: '🕷️', strategy: 'double',
        hint: 'Phép cộng đôi: 8 + 8.',
        explanation: ['8 + 8 = 16 cái chân.'],
      }),
      makeAdd20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Tính phép cộng đôi: 9 + 9 = ?',
        labelA: 'Nhóm 1', labelB: 'Nhóm 2', wholeLabel: 'Tổng',
        a: 9, b: 9, unit: '', iconA: '⭐', iconB: '⭐', strategy: 'double',
        hint: '9 + 9 bằng 18.',
        explanation: ['9 + 9 = 18.'],
      }),
      makeAdd20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bé có 10 ngón tay và 10 ngón chân. Hỏi bé có tất cả bao nhiêu ngón tay và ngón chân?',
        labelA: 'Ngón tay', labelB: 'Ngón chân', wholeLabel: 'Tất cả',
        a: 10, b: 10, unit: 'ngón', iconA: '🖐️', iconB: '🦶', strategy: 'double',
        hint: '1 chục cộng 1 chục bằng 2 chục (20).',
        explanation: ['10 + 10 = 20 ngón.'],
      }),
      makeAdd20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Hai đĩa đựng số quả táo bằng nhau, mỗi đĩa có 7 quả táo. Hỏi cả hai đĩa có bao nhiêu quả táo?',
        labelA: 'Đĩa 1', labelB: 'Đĩa 2', wholeLabel: 'Cả hai đĩa',
        a: 7, b: 7, unit: 'quả táo', iconA: '🍎', iconB: '🍎', strategy: 'double',
        hint: 'Tính 7 + 7.',
        explanation: ['7 + 7 = 14 quả táo.'],
      }),
      makeAdd20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Mỗi hàng có 8 chậu hoa. Hỏi 2 hàng có tất cả bao nhiêu chậu hoa?',
        labelA: 'Hàng 1', labelB: 'Hàng 2', wholeLabel: 'Tổng số chậu',
        a: 8, b: 8, unit: 'chậu hoa', iconA: '🪴', iconB: '🪴', strategy: 'double',
        hint: 'Tính 8 + 8.',
        explanation: ['8 + 8 = 16 chậu hoa.'],
      }),
      makeAdd20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bé Minh và bé Nam mỗi bạn đều có 9 viên bi. Hỏi cả hai bạn có tất cả bao nhiêu viên bi?',
        labelA: 'Bé Minh', labelB: 'Bé Nam', wholeLabel: 'Cả hai bạn',
        a: 9, b: 9, unit: 'viên bi', iconA: '🔮', iconB: '🔮', strategy: 'double',
        hint: 'Tính 9 + 9.',
        explanation: ['9 + 9 = 18 viên bi.'],
      }),
      makeAdd20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Mỗi rổ có 6 quả trứng gà. Hỏi 2 rổ có bao nhiêu quả trứng gà?',
        labelA: 'Rổ 1', labelB: 'Rổ 2', wholeLabel: 'Tổng số trứng',
        a: 6, b: 6, unit: 'quả trứng', iconA: '🥚', iconB: '🥚', strategy: 'double',
        hint: '6 + 6 = 12.',
        explanation: ['6 + 6 = 12 quả trứng.'],
      }),
      makeAdd20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Số nào cộng với chính nó thì bằng 16?',
        labelA: 'Số thứ nhất', labelB: 'Số thứ hai', wholeLabel: 'Tổng',
        a: 8, b: 8, unknown: 'part2', unit: '', iconA: '🔵', iconB: '❓', strategy: 'double',
        hint: 'Nhớ lại bảng cộng đôi: ? + ? = 16.',
        explanation: ['Vì 8 + 8 = 16 nên số cần tìm là 8.'],
      }),
      makeAdd20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Hai túi kẹo có số kẹo bằng nhau và tất cả là 18 cái kẹo. Hỏi mỗi túi có bao nhiêu cái kẹo?',
        labelA: 'Túi 1', labelB: 'Túi 2', wholeLabel: 'Cả hai túi',
        a: 9, b: 9, unknown: 'part2', unit: 'cái kẹo', iconA: '🍬', iconB: '🍬', strategy: 'double',
        hint: 'Nhớ lại phép cộng đôi cho kết quả 18.',
        explanation: ['Vì 9 + 9 = 18 nên mỗi túi có 9 cái kẹo.'],
      }),
    ];
  }

  if (day === 7) {
    return [
      makeAdd20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Biết 5 + 5 = 10. Dùng phép cộng gần đôi tính: 5 + 6 = ?',
        labelA: 'Số 5', labelB: 'Số 6', wholeLabel: 'Tổng',
        a: 5, b: 6, unit: '', iconA: '🔵', iconB: '🟠', strategy: 'near_double',
        hint: '5 + 6 nhiều hơn 5 + 5 đúng 1 đơn vị.',
        explanation: ['5 + 5 = 10, 10 + 1 = 11.'],
      }),
      makeAdd20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Biết 6 + 6 = 12. Tính nhanh: 6 + 7 = ?',
        labelA: 'Số 6', labelB: 'Số 7', wholeLabel: 'Tổng',
        a: 6, b: 7, unit: '', iconA: '🟢', iconB: '🟡', strategy: 'near_double',
        hint: '6 + 7 = 6 + 6 + 1.',
        explanation: ['6 + 6 = 12, thêm 1 bằng 13.'],
      }),
      makeAdd20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Giỏ A có 7 quả cam, giỏ B có 8 quả cam. Hỏi cả hai giỏ có bao nhiêu quả cam?',
        labelA: 'Giỏ A', labelB: 'Giỏ B', wholeLabel: 'Cả hai giỏ',
        a: 7, b: 8, unit: 'quả cam', iconA: '🍊', iconB: '🍊', strategy: 'near_double',
        hint: 'Dùng cộng đôi 7 + 7 = 14 rồi thêm 1.',
        explanation: ['7 + 8 = 7 + 7 + 1 = 15 quả cam.'],
      }),
      makeAdd20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Biết 8 + 8 = 16. Tính nhanh phép cộng gần đôi: 8 + 9 = ?',
        labelA: 'Số 8', labelB: 'Số 9', wholeLabel: 'Tổng',
        a: 8, b: 9, unit: '', iconA: '⭐', iconB: '🌟', strategy: 'near_double',
        hint: '8 + 9 = 8 + 8 + 1.',
        explanation: ['8 + 8 = 16, 16 + 1 = 17.'],
      }),
      makeAdd20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Biết 9 + 9 = 18. Tính nhanh: 9 + 10 = ?',
        labelA: 'Số 9', labelB: 'Số 10', wholeLabel: 'Tổng',
        a: 9, b: 10, unit: '', iconA: '🟣', iconB: '🔵', strategy: 'near_double',
        hint: '9 + 10 = 9 + 9 + 1.',
        explanation: ['9 + 9 = 18, thêm 1 bằng 19.'],
      }),
      makeAdd20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bé An hái được 7 quả dâu, bé Bình hái được 6 quả dâu. Hai bạn hái được tất cả bao nhiêu quả dâu?',
        labelA: 'Bé An', labelB: 'Bé Bình', wholeLabel: 'Cả hai bạn',
        a: 7, b: 6, unit: 'quả dâu', iconA: '🍓', iconB: '🍓', strategy: 'near_double',
        hint: '6 + 6 = 12, thêm 1 bằng 13.',
        explanation: ['7 + 6 = 13 quả dâu.'],
      }),
      makeAdd20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Hàng trên có 8 chiếc cốc, hàng dưới có 7 chiếc cốc. Hỏi có tất cả bao nhiêu chiếc cốc?',
        labelA: 'Hàng trên', labelB: 'Hàng dưới', wholeLabel: 'Tổng số cốc',
        a: 8, b: 7, unit: 'chiếc cốc', iconA: '🥤', iconB: '🥤', strategy: 'near_double',
        hint: '7 + 7 = 14, thêm 1 bằng 15.',
        explanation: ['8 + 7 = 15 chiếc cốc.'],
      }),
      makeAdd20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính nhanh: 9 + 8 = ?',
        labelA: 'Số 9', labelB: 'Số 8', wholeLabel: 'Tổng',
        a: 9, b: 8, unit: '', iconA: '🔴', iconB: '🟠', strategy: 'near_double',
        hint: '8 + 8 = 16, thêm 1 bằng 17.',
        explanation: ['9 + 8 = 17.'],
      }),
      makeAdd20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Lớp 1A có 6 bạn vẽ tranh và 7 bạn nặn đất sét. Hỏi có tất cả bao nhiêu bạn?',
        labelA: 'Vẽ tranh', labelB: 'Nặn đất sét', wholeLabel: 'Tất cả',
        a: 6, b: 7, unit: 'bạn', iconA: '🎨', iconB: '🧩', strategy: 'near_double',
        hint: '6 + 6 = 12, thêm 1 bằng 13.',
        explanation: ['6 + 7 = 13 bạn.'],
      }),
      makeAdd20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Tìm số còn thiếu: 7 + ? = 15',
        labelA: 'Số 7', labelB: 'Số cần tìm', wholeLabel: 'Tổng',
        a: 7, b: 8, unknown: 'part2', unit: '', iconA: '🔵', iconB: '❓', strategy: 'near_double',
        hint: 'Vì 7 + 7 = 14 nên để được 15 cần cộng với số lớn hơn 7 một đơn vị.',
        explanation: ['7 + 8 = 15 nên số cần tìm là 8.'],
      }),
      makeAdd20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Bé Chi có 8 quyển sách. Bé Chi và anh Minh có tất cả 17 quyển sách. Hỏi anh Minh có bao nhiêu quyển sách?',
        labelA: 'Bé Chi', labelB: 'Anh Minh', wholeLabel: 'Cả hai anh em',
        a: 8, b: 9, unknown: 'part2', unit: 'quyển sách', iconA: '📘', iconB: '📗', strategy: 'near_double',
        hint: '8 + 8 = 16, thêm 1 nữa là 17 nên anh Minh có 8 + 1 = 9 quyển.',
        explanation: ['Vì 8 + 9 = 17 nên anh Minh có 9 quyển sách.'],
      }),
    ];
  }

  if (day === 8) {
    return [
      makePlaceValue20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Tính nhẩm: 10 + 4 = ?',
        primaryNumber: 10, secondaryNumber: 4, operation: 'add',
        labelPrimary: '1 chục (10)', labelSecondary: '4 đơn vị', unit: '', iconPrimary: '🔟', iconSecondary: '🟡',
        hint: '1 chục và 4 đơn vị là số mấy?',
        explanation: ['10 + 4 = 14.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Hộp có 10 chiếc bút chì, mẹ mua thêm 7 chiếc nữa. Hỏi có tất cả bao nhiêu chiếc bút chì?',
        primaryNumber: 10, secondaryNumber: 7, operation: 'add',
        labelPrimary: 'Trong hộp', labelSecondary: 'Mua thêm', unit: 'chiếc bút', iconPrimary: '✏️', iconSecondary: '✏️',
        hint: '10 thêm 7 bằng 17.',
        explanation: ['10 + 7 = 17 chiếc bút.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Tính phép cộng không nhớ: 12 + 3 = ?',
        primaryNumber: 12, secondaryNumber: 3, operation: 'add',
        labelPrimary: 'Số 12', labelSecondary: 'Thêm 3', unit: '', iconPrimary: '🔵', iconSecondary: '🟠',
        hint: 'Giữ nguyên 1 chục, lấy 2 + 3 = 5 rồi gộp 10 + 5.',
        explanation: ['2 + 3 = 5, 10 + 5 = 15. Vậy 12 + 3 = 15.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Trên bàn có 11 quả táo, bà đặt thêm 5 quả táo nữa. Hỏi trên bàn có tất cả bao nhiêu quả táo?',
        primaryNumber: 11, secondaryNumber: 5, operation: 'add',
        labelPrimary: 'Trên bàn', labelSecondary: 'Đặt thêm', unit: 'quả táo', iconPrimary: '🍎', iconSecondary: '🍏',
        hint: 'Cộng đơn vị: 1 + 5 = 6, giữ nguyên 1 chục.',
        explanation: ['11 + 5 = 16 quả táo.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Tính: 13 + 4 = ?',
        primaryNumber: 13, secondaryNumber: 4, operation: 'add',
        labelPrimary: 'Số 13', labelSecondary: 'Thêm 4', unit: '', iconPrimary: '⭐', iconSecondary: '🌟',
        hint: '3 + 4 = 7, giữ nguyên 1 chục thành 17.',
        explanation: ['13 + 4 = 17.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bé Nam có 14 viên bi, bé mua thêm 5 viên bi nữa. Hỏi bé Nam có tất cả bao nhiêu viên bi?',
        primaryNumber: 14, secondaryNumber: 5, operation: 'add',
        labelPrimary: 'Ban đầu', labelSecondary: 'Mua thêm', unit: 'viên bi', iconPrimary: '🔮', iconSecondary: '🔵',
        hint: '4 + 5 = 9, ghép với 1 chục là 19.',
        explanation: ['14 + 5 = 19 viên bi.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính nhanh: 15 + 3 = ?',
        primaryNumber: 15, secondaryNumber: 3, operation: 'add',
        labelPrimary: 'Số 15', labelSecondary: 'Thêm 3', unit: '', iconPrimary: '🟢', iconSecondary: '🟡',
        hint: '5 + 3 = 8, ghép với 1 chục thành 18.',
        explanation: ['15 + 3 = 18.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Trong vườn có 12 bông hoa cúc và 6 bông hoa hồng. Hỏi có tất cả bao nhiêu bông hoa?',
        primaryNumber: 12, secondaryNumber: 6, operation: 'add',
        labelPrimary: 'Hoa cúc', labelSecondary: 'Hoa hồng', unit: 'bông hoa', iconPrimary: '🌼', iconSecondary: '🌹',
        hint: '2 + 6 = 8, ghép với 1 chục là 18.',
        explanation: ['12 + 6 = 18 bông hoa.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính: 10 + 9 = ?',
        primaryNumber: 10, secondaryNumber: 9, operation: 'add',
        labelPrimary: 'Số 10', labelSecondary: 'Thêm 9', unit: '', iconPrimary: '🔟', iconSecondary: '🟣',
        hint: '1 chục và 9 đơn vị là 19.',
        explanation: ['10 + 9 = 19.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Tính: 16 + 4 = ?',
        primaryNumber: 16, secondaryNumber: 4, operation: 'add',
        labelPrimary: 'Số 16', labelSecondary: 'Thêm 4', unit: '', iconPrimary: '🔵', iconSecondary: '🟠',
        hint: '6 + 4 = 10, gộp với 10 nữa thành 20!',
        explanation: ['16 + 4 = 10 + (6 + 4) = 10 + 10 = 20.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Cửa hàng có 13 chiếc bánh ngọt, cô làm thêm 7 chiếc nữa. Hỏi cửa hàng có tất cả bao nhiêu chiếc bánh?',
        primaryNumber: 13, secondaryNumber: 7, operation: 'add',
        labelPrimary: 'Ban đầu', labelSecondary: 'Làm thêm', unit: 'chiếc bánh', iconPrimary: '🧁', iconSecondary: '🍰',
        hint: '3 + 7 = 10, gộp với 10 nữa thành 20.',
        explanation: ['13 + 7 = 20 chiếc bánh.'],
      }),
    ];
  }

  // Day 9: Cộng 3 số nhóm tròn 10
  return [
    makeThreePartAddQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Tính nhanh bằng cách nhóm tròn 10: 6 + 4 + 3 = ?',
      labels: ['Số 6', 'Số 4', 'Số 3'], values: [6, 4, 3], icons: ['🔵', '🟢', '🟠'],
      wholeLabel: 'Tổng', unit: '',
      hint: 'Nhóm 6 + 4 = 10 trước, rồi cộng thêm 3.',
      explanation: ['6 + 4 = 10, 10 + 3 = 13.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 7 + 3 + 5 = ?',
      labels: ['Số 7', 'Số 3', 'Số 5'], values: [7, 3, 5], icons: ['⭐', '🌟', '🟡'],
      wholeLabel: 'Tổng', unit: '',
      hint: '7 + 3 = 10, rồi lấy 10 + 5.',
      explanation: ['7 + 3 = 10, 10 + 5 = 15.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Trong đĩa có 8 quả dâu, 2 quả nho và 4 quả mận. Hỏi trên đĩa có tất cả bao nhiêu quả?',
      labels: ['Dâu', 'Nho', 'Mận'], values: [8, 2, 4], icons: ['🍓', '🍇', '🍑'],
      wholeLabel: 'Tổng số quả', unit: 'quả',
      hint: 'Gộp 8 + 2 = 10 quả trước, rồi cộng 4 quả.',
      explanation: ['8 + 2 = 10, 10 + 4 = 14 quả.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 9 + 1 + 6 = ?',
      labels: ['Số 9', 'Số 1', 'Số 6'], values: [9, 1, 6], icons: ['🔵', '🟢', '🟣'],
      wholeLabel: 'Tổng', unit: '',
      hint: '9 + 1 = 10, rồi cộng 6.',
      explanation: ['9 + 1 = 10, 10 + 6 = 16.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Bé xếp 5 khối đỏ, 5 khối xanh và 7 khối vàng. Hỏi bé đã xếp tất cả bao nhiêu khối?',
      labels: ['Khối đỏ', 'Khối xanh', 'Khối vàng'], values: [5, 5, 7], icons: ['🟥', '🟦', '🟨'],
      wholeLabel: 'Tổng số khối', unit: 'khối',
      hint: '5 + 5 = 10, rồi 10 + 7.',
      explanation: ['5 + 5 = 10, 10 + 7 = 17 khối.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 4 + 6 + 8 = ?',
      labels: ['Số 4', 'Số 6', 'Số 8'], values: [4, 6, 8], icons: ['🟠', '🟢', '🔵'],
      wholeLabel: 'Tổng', unit: '',
      hint: '4 + 6 = 10, 10 + 8 = 18.',
      explanation: ['4 + 6 = 10, 10 + 8 = 18.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 2 + 8 + 9 = ?',
      labels: ['Số 2', 'Số 8', 'Số 9'], values: [2, 8, 9], icons: ['🟡', '🔵', '🟣'],
      wholeLabel: 'Tổng', unit: '',
      hint: '2 + 8 = 10, 10 + 9 = 19.',
      explanation: ['2 + 8 = 10, 10 + 9 = 19.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Sân trường có 3 cây bàng, 7 cây phượng và 6 cây xoài. Hỏi sân trường có tất cả bao nhiêu cây?',
      labels: ['Cây bàng', 'Cây phượng', 'Cây xoài'], values: [3, 7, 6], icons: ['🌳', '🌺', '🥭'],
      wholeLabel: 'Tổng số cây', unit: 'cây',
      hint: '3 + 7 = 10 cây, thêm 6 cây nữa.',
      explanation: ['3 + 7 = 10, 10 + 6 = 16 cây.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính: 8 + 2 + 5 = ?',
      labels: ['Số 8', 'Số 2', 'Số 5'], values: [8, 2, 5], icons: ['⭐', '🌟', '✨'],
      wholeLabel: 'Tổng', unit: '',
      hint: '8 + 2 = 10, rồi cộng 5.',
      explanation: ['8 + 2 = 10, 10 + 5 = 15.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Bé Bi gấp được 6 ngôi sao vào sáng nay, 4 ngôi sao buổi trưa và 9 ngôi sao buổi tối. Hỏi bé Bi gấp được tất cả bao nhiêu ngôi sao?',
      labels: ['Sáng', 'Trưa', 'Tối'], values: [6, 4, 9], icons: ['⭐', '🌟', '✨'],
      wholeLabel: 'Tổng số sao', unit: 'ngôi sao',
      hint: '6 + 4 = 10, 10 + 9 = 19.',
      explanation: ['6 + 4 + 9 = 19 ngôi sao.'],
    }),
    makeThreePartAddQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 5 + 5 + 10 = ?',
      labels: ['Số 5', 'Số 5', 'Số 10'], values: [5, 5, 10], icons: ['🔵', '🟢', '🔟'],
      wholeLabel: 'Tổng', unit: '',
      hint: '5 + 5 = 10, rồi 10 + 10 = 20.',
      explanation: ['5 + 5 + 10 = 20.'],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): TRỪ QUA 10 BẰNG CÁCH TÁCH SỐ 10 & TRỪ KHÔNG NHỚ ('measurement')
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Trừ Không Nhớ Trong Phạm Vi 20 (15 − 3, 17 − 4, 16 − 10)',
    topicTag: 'Trừ không nhớ ≤ 20',
    goals: [
      'Thực hiện thành thạo phép trừ không nhớ dạng 1a − b bằng cách trừ phần đơn vị trước',
      'Tính nhẩm nhanh 1a − 10 = a và 1a − a = 10 trong phạm vi 20',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Trừ Qua 10 Từ 11 Và 12 Bằng Cách Tách Số 10',
    topicTag: 'Trừ qua 10: 11−k, 12−k',
    goals: [
      'Biết tách 11 = 10 + 1 và 12 = 10 + 2 để lấy 10 trừ trước rồi cộng phần đơn vị lẻ',
      'Thực hiện chính xác các phép trừ 11 − k và 12 − k qua Sơ đồ thanh',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Trừ Qua 10 Từ 13, 14 Và 15 Bằng Cách Tách Số 10',
    topicTag: 'Trừ qua 10: 13..15−k',
    goals: [
      'Thành thạo kỹ thuật Tách số 10 (Subtract from 10) với 13, 14, 15',
      'Vận dụng giải các bài toán tách bớt trong phạm vi 15',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Trừ Qua 10 Từ 16, 17, 18 & Tìm Số Bớt Đi Phạm Vi 20',
    topicTag: 'Trừ qua 10: 16..18−k',
    goals: [
      'Tính nhanh các phép trừ 16 − 7, 16 − 8, 16 − 9, 17 − 8, 17 − 9, 18 − 9',
      'Tìm được số bớt đi trong phép trừ qua 10 và đọc biểu đồ trừ số liệu',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const d = `g1-s6-d${day}`;
  if (day === 11) {
    return [
      makePlaceValue20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tính nhẩm: 15 − 3 = ?',
        primaryNumber: 15, secondaryNumber: 3, operation: 'subtract',
        labelPrimary: 'Số 15', labelSecondary: 'Bớt 3', unit: '', iconPrimary: '🔵', iconSecondary: '🟠',
        hint: 'Giữ nguyên 1 chục, lấy 5 − 3 = 2 rồi ghép lại thành 12.',
        explanation: ['5 − 3 = 2, 10 + 2 = 12. Vậy 15 − 3 = 12.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Trên đĩa có 16 chiếc bánh, bé ăn mất 4 chiếc. Hỏi trên đĩa còn lại bao nhiêu chiếc bánh?',
        primaryNumber: 16, secondaryNumber: 4, operation: 'subtract',
        labelPrimary: 'Ban đầu', labelSecondary: 'Đã ăn', unit: 'chiếc bánh', iconPrimary: '🍪', iconSecondary: '🍪',
        hint: 'Lấy 6 − 4 = 2, giữ nguyên 1 chục thành 12.',
        explanation: ['16 − 4 = 12 chiếc bánh.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính phép trừ: 17 − 5 = ?',
        primaryNumber: 17, secondaryNumber: 5, operation: 'subtract',
        labelPrimary: 'Số 17', labelSecondary: 'Bớt 5', unit: '', iconPrimary: '⭐', iconSecondary: '🌟',
        hint: '7 − 5 = 2, ghép với 1 chục là 12.',
        explanation: ['17 − 5 = 12.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Giỏ có 18 quả cam, mẹ lấy ra 6 quả để ép nước. Hỏi trong giỏ còn lại bao nhiêu quả cam?',
        primaryNumber: 18, secondaryNumber: 6, operation: 'subtract',
        labelPrimary: 'Ban đầu', labelSecondary: 'Lấy ra', unit: 'quả cam', iconPrimary: '🍊', iconSecondary: '🍊',
        hint: '8 − 6 = 2, ghép với 1 chục là 12.',
        explanation: ['18 − 6 = 12 quả cam.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính nhẩm nhanh: 16 − 10 = ?',
        primaryNumber: 16, secondaryNumber: 10, operation: 'subtract',
        labelPrimary: 'Số 16', labelSecondary: 'Bớt 1 chục', unit: '', iconPrimary: '🔟', iconSecondary: '🟡',
        hint: '16 gồm 1 chục và 6 đơn vị. Bớt 1 chục thì còn 6 đơn vị.',
        explanation: ['16 − 10 = 6.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 19 − 7 = ?',
        primaryNumber: 19, secondaryNumber: 7, operation: 'subtract',
        labelPrimary: 'Số 19', labelSecondary: 'Bớt 7', unit: '', iconPrimary: '🔵', iconSecondary: '🔴',
        hint: '9 − 7 = 2, giữ nguyên 1 chục thành 12.',
        explanation: ['19 − 7 = 12.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bé Mai có 14 bông hoa, bé tặng bạn 4 bông hoa. Hỏi bé Mai còn lại bao nhiêu bông hoa?',
        primaryNumber: 14, secondaryNumber: 4, operation: 'subtract',
        labelPrimary: 'Ban đầu', labelSecondary: 'Tặng bạn', unit: 'bông hoa', iconPrimary: '🌹', iconSecondary: '🌼',
        hint: '14 bớt 4 đơn vị lẻ thì còn tròn 1 chục (10).',
        explanation: ['14 − 4 = 10 bông hoa.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 18 − 3 = ?',
        primaryNumber: 18, secondaryNumber: 3, operation: 'subtract',
        labelPrimary: 'Số 18', labelSecondary: 'Bớt 3', unit: '', iconPrimary: '🟢', iconSecondary: '🟠',
        hint: '8 − 3 = 5, giữ nguyên 1 chục thành 15.',
        explanation: ['18 − 3 = 15.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính nhanh: 19 − 10 = ?',
        primaryNumber: 19, secondaryNumber: 10, operation: 'subtract',
        labelPrimary: 'Số 19', labelSecondary: 'Bớt 10', unit: '', iconPrimary: '🔟', iconSecondary: '🟣',
        hint: '19 bớt 1 chục còn 9 đơn vị.',
        explanation: ['19 − 10 = 9.'],
      }),
      makeChart20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Biểu đồ ghi lại số quyển sách trên kệ: ban đầu có 19 quyển, các bạn mượn 5 quyển. Hỏi trên kệ còn lại bao nhiêu quyển sách?',
        items: [
          { label: 'Ban đầu', value: 19, color: '#0284C7' },
          { label: 'Đã mượn', value: 5, color: '#F59E0B' },
          { label: 'Còn lại', value: 14, color: '#10B981', masked: true },
        ],
        operation: 'chart_target_value', operands: [19, 5], expectedNumericResult: 14,
        unit: 'quyển sách', icon: '📘',
        hint: 'Lấy 19 − 5: 9 − 5 = 4, ghép với 1 chục là 14.',
        explanation: ['19 − 5 = 14 quyển sách.'],
      }),
      makePlaceValue20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Sợi dây dài 17 cm, bố cắt bớt đi 6 cm. Hỏi sợi dây còn lại dài bao nhiêu cm?',
        primaryNumber: 17, secondaryNumber: 6, operation: 'subtract',
        labelPrimary: 'Ban đầu', labelSecondary: 'Cắt bớt', unit: 'cm', iconPrimary: '📏', iconSecondary: '✂️',
        hint: '7 − 6 = 1, giữ nguyên 1 chục là 11.',
        explanation: ['17 − 6 = 11 cm.'],
      }),
    ];
  }

  if (day === 12) {
    return [
      makeSub20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Dùng cách tách số 10 tính: 11 − 2 = ?',
        takenLabel: 'Bớt 2', remainLabel: 'Còn lại', wholeLabel: 'Số 11',
        whole: 11, taken: 2, unit: '', iconTaken: '🟠', iconRemain: '🔵',
        hint: 'Tách 11 = 10 + 1. Lấy 10 − 2 = 8, rồi 8 + 1 = 9.',
        explanation: ['11 = 10 + 1; 10 − 2 = 8; 8 + 1 = 9.'],
      }),
      makeSub20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Trên cành có 11 quả táo, gió thổi rụng 3 quả. Hỏi trên cành còn lại bao nhiêu quả táo?',
        takenLabel: 'Bị rụng', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 11, taken: 3, unit: 'quả táo', iconTaken: '🍎', iconRemain: '🍏',
        hint: 'Tách 11 = 10 + 1. Lấy 10 − 3 = 7, rồi 7 + 1.',
        explanation: ['10 − 3 = 7, 7 + 1 = 8 quả táo.'],
      }),
      makeSub20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Dùng cách tách số 10 tính: 11 − 4 = ?',
        takenLabel: 'Bớt 4', remainLabel: 'Còn lại', wholeLabel: 'Số 11',
        whole: 11, taken: 4, unit: '', iconTaken: '🟡', iconRemain: '🔵',
        hint: '10 − 4 = 6, rồi 6 + 1 = 7.',
        explanation: ['11 − 4 = (10 − 4) + 1 = 6 + 1 = 7.'],
      }),
      makeSub20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé Bi có 11 viên bi, bé cho bạn 5 viên bi. Hỏi bé Bi còn lại bao nhiêu viên bi?',
        takenLabel: 'Cho bạn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 11, taken: 5, unit: 'viên bi', iconTaken: '🔵', iconRemain: '🔮',
        hint: '10 − 5 = 5, rồi 5 + 1 = 6.',
        explanation: ['11 − 5 = 6 viên bi.'],
      }),
      makeSub20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính bằng cách tách số 10: 12 − 5 = ?',
        takenLabel: 'Bớt 5', remainLabel: 'Còn lại', wholeLabel: 'Số 12',
        whole: 12, taken: 5, unit: '', iconTaken: '🟠', iconRemain: '🟢',
        hint: 'Tách 12 = 10 + 2. Lấy 10 − 5 = 5, rồi 5 + 2.',
        explanation: ['12 − 5 = (10 − 5) + 2 = 5 + 2 = 7.'],
      }),
      makeSub20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Hộp có 12 quả trứng, mẹ dùng 4 quả để làm bánh. Hỏi trong hộp còn lại bao nhiêu quả trứng?',
        takenLabel: 'Làm bánh', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 12, taken: 4, unit: 'quả trứng', iconTaken: '🥚', iconRemain: '🥚',
        hint: '10 − 4 = 6, rồi 6 + 2 = 8.',
        explanation: ['12 − 4 = 8 quả trứng.'],
      }),
      makeSub20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 11 − 7 = ?',
        takenLabel: 'Bớt 7', remainLabel: 'Còn lại', wholeLabel: 'Số 11',
        whole: 11, taken: 7, unit: '', iconTaken: '🔴', iconRemain: '🔵',
        hint: '10 − 7 = 3, rồi 3 + 1 = 4.',
        explanation: ['11 − 7 = 4.'],
      }),
      makeSub20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 12 − 7 = ?',
        takenLabel: 'Bớt 7', remainLabel: 'Còn lại', wholeLabel: 'Số 12',
        whole: 12, taken: 7, unit: '', iconTaken: '🟣', iconRemain: '🟢',
        hint: '10 − 7 = 3, rồi 3 + 2 = 5.',
        explanation: ['12 − 7 = 5.'],
      }),
      makeSub20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Trên sân có 12 chú chim bồ câu, có 8 chú bay lên trời. Hỏi trên sân còn lại bao nhiêu chú chim?',
        takenLabel: 'Bay đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 12, taken: 8, unit: 'chú chim', iconTaken: '🐦', iconRemain: '🐤',
        hint: '10 − 8 = 2, rồi 2 + 2 = 4.',
        explanation: ['12 − 8 = 4 chú chim.'],
      }),
      makeSub20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Tính nhanh: 11 − 9 = ?',
        takenLabel: 'Bớt 9', remainLabel: 'Còn lại', wholeLabel: 'Số 11',
        whole: 11, taken: 9, unit: '', iconTaken: '🟠', iconRemain: '⭐',
        hint: '10 − 9 = 1, rồi 1 + 1 = 2.',
        explanation: ['11 − 9 = 2.'],
      }),
      makeSub20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Tính nhanh: 12 − 9 = ?',
        takenLabel: 'Bớt 9', remainLabel: 'Còn lại', wholeLabel: 'Số 12',
        whole: 12, taken: 9, unit: '', iconTaken: '🔴', iconRemain: '🌟',
        hint: '10 − 9 = 1, rồi 1 + 2 = 3.',
        explanation: ['12 − 9 = 3.'],
      }),
    ];
  }

  if (day === 13) {
    return [
      makeSub20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tách số 10 để tính: 13 − 4 = ?',
        takenLabel: 'Bớt 4', remainLabel: 'Còn lại', wholeLabel: 'Số 13',
        whole: 13, taken: 4, unit: '', iconTaken: '🟠', iconRemain: '🔵',
        hint: 'Tách 13 = 10 + 3. Lấy 10 − 4 = 6, rồi 6 + 3 = 9.',
        explanation: ['13 − 4 = (10 − 4) + 3 = 6 + 3 = 9.'],
      }),
      makeSub20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Trong bình có 13 bông hoa, có 5 bông bị héo nên mẹ bỏ ra. Hỏi trong bình còn lại bao nhiêu bông hoa?',
        takenLabel: 'Bỏ ra', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 13, taken: 5, unit: 'bông hoa', iconTaken: '🥀', iconRemain: '🌹',
        hint: '10 − 5 = 5, rồi 5 + 3 = 8.',
        explanation: ['13 − 5 = 8 bông hoa.'],
      }),
      makeSub20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính bằng cách tách số 10: 13 − 6 = ?',
        takenLabel: 'Bớt 6', remainLabel: 'Còn lại', wholeLabel: 'Số 13',
        whole: 13, taken: 6, unit: '', iconTaken: '🟡', iconRemain: '🔵',
        hint: '10 − 6 = 4, rồi 4 + 3 = 7.',
        explanation: ['13 − 6 = 7.'],
      }),
      makeSub20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé Lan có 14 cái kẹo, bé chia cho các bạn 6 cái. Hỏi bé Lan còn lại bao nhiêu cái kẹo?',
        takenLabel: 'Chia bạn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 14, taken: 6, unit: 'cái kẹo', iconTaken: '🍬', iconRemain: '🍭',
        hint: 'Tách 14 = 10 + 4. Lấy 10 − 6 = 4, rồi 4 + 4 = 8.',
        explanation: ['14 − 6 = 8 cái kẹo.'],
      }),
      makeSub20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tính: 14 − 7 = ?',
        takenLabel: 'Bớt 7', remainLabel: 'Còn lại', wholeLabel: 'Số 14',
        whole: 14, taken: 7, unit: '', iconTaken: '🔴', iconRemain: '🟢',
        hint: '10 − 7 = 3, rồi 3 + 4 = 7 (hoặc nhớ 7 + 7 = 14).',
        explanation: ['14 − 7 = 7.'],
      }),
      makeSub20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 14 − 9 = ?',
        takenLabel: 'Bớt 9', remainLabel: 'Còn lại', wholeLabel: 'Số 14',
        whole: 14, taken: 9, unit: '', iconTaken: '🟣', iconRemain: '🔵',
        hint: '10 − 9 = 1, rồi 1 + 4 = 5.',
        explanation: ['14 − 9 = 5.'],
      }),
      makeSub20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Rổ có 15 quả dâu tây, bé ăn hết 6 quả. Hỏi trong rổ còn lại bao nhiêu quả dâu tây?',
        takenLabel: 'Đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 15, taken: 6, unit: 'quả dâu', iconTaken: '🍓', iconRemain: '🍓',
        hint: 'Tách 15 = 10 + 5. Lấy 10 − 6 = 4, rồi 4 + 5 = 9.',
        explanation: ['15 − 6 = 9 quả dâu.'],
      }),
      makeSub20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 15 − 7 = ?',
        takenLabel: 'Bớt 7', remainLabel: 'Còn lại', wholeLabel: 'Số 15',
        whole: 15, taken: 7, unit: '', iconTaken: '🟠', iconRemain: '🟢',
        hint: '10 − 7 = 3, rồi 3 + 5 = 8.',
        explanation: ['15 − 7 = 8.'],
      }),
      makeSub20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính: 15 − 8 = ?',
        takenLabel: 'Bớt 8', remainLabel: 'Còn lại', wholeLabel: 'Số 15',
        whole: 15, taken: 8, unit: '', iconTaken: '🟡', iconRemain: '🔵',
        hint: '10 − 8 = 2, rồi 2 + 5 = 7.',
        explanation: ['15 − 8 = 7.'],
      }),
      makeSub20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Tính: 13 − 8 = ?',
        takenLabel: 'Bớt 8', remainLabel: 'Còn lại', wholeLabel: 'Số 13',
        whole: 13, taken: 8, unit: '', iconTaken: '🔴', iconRemain: '⭐',
        hint: '10 − 8 = 2, rồi 2 + 3 = 5.',
        explanation: ['13 − 8 = 5.'],
      }),
      makeSub20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Xe buýt chở 15 hành khách, đến bến có 9 hành khách xuống xe. Hỏi trên xe còn lại bao nhiêu hành khách?',
        takenLabel: 'Xuống xe', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 15, taken: 9, unit: 'hành khách', iconTaken: '🧑', iconRemain: '🚌',
        hint: '10 − 9 = 1, rồi 1 + 5 = 6.',
        explanation: ['15 − 9 = 6 hành khách.'],
      }),
    ];
  }

  // Day 14: 16-k, 17-k, 18-k & tìm số bớt đi
  return [
    makeSub20Question({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Tách số 10 để tính: 16 − 7 = ?',
      takenLabel: 'Bớt 7', remainLabel: 'Còn lại', wholeLabel: 'Số 16',
      whole: 16, taken: 7, unit: '', iconTaken: '🟠', iconRemain: '🔵',
      hint: 'Tách 16 = 10 + 6. Lấy 10 − 7 = 3, rồi 3 + 6 = 9.',
      explanation: ['16 − 7 = (10 − 7) + 6 = 3 + 6 = 9.'],
    }),
    makeSub20Question({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Tính nhanh: 16 − 8 = ?',
      takenLabel: 'Bớt 8', remainLabel: 'Còn lại', wholeLabel: 'Số 16',
      whole: 16, taken: 8, unit: '', iconTaken: '🟡', iconRemain: '🟢',
      hint: '10 − 8 = 2, rồi 2 + 6 = 8 (hoặc nhớ 8 + 8 = 16).',
      explanation: ['16 − 8 = 8.'],
    }),
    makeSub20Question({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Cửa hàng có 16 quả bóng bay, đã bán đi 9 quả. Hỏi cửa hàng còn lại bao nhiêu quả bóng bay?',
      takenLabel: 'Đã bán', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 16, taken: 9, unit: 'quả bóng bay', iconTaken: '🎈', iconRemain: '🎈',
      hint: '10 − 9 = 1, rồi 1 + 6 = 7.',
      explanation: ['16 − 9 = 7 quả bóng bay.'],
    }),
    makeSub20Question({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Tính bằng cách tách số 10: 17 − 8 = ?',
      takenLabel: 'Bớt 8', remainLabel: 'Còn lại', wholeLabel: 'Số 17',
      whole: 17, taken: 8, unit: '', iconTaken: '🔴', iconRemain: '🔵',
      hint: '10 − 8 = 2, rồi 2 + 7 = 9.',
      explanation: ['17 − 8 = 9.'],
    }),
    makeSub20Question({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Trên cây có 17 quả xoài chín, bác nông dân hái xuống 9 quả. Hỏi trên cây còn lại bao nhiêu quả xoài?',
      takenLabel: 'Đã hái', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 17, taken: 9, unit: 'quả xoài', iconTaken: '🥭', iconRemain: '🥭',
      hint: '10 − 9 = 1, rồi 1 + 7 = 8.',
      explanation: ['17 − 9 = 8 quả xoài.'],
    }),
    makeSub20Question({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tính nhanh: 18 − 9 = ?',
      takenLabel: 'Bớt 9', remainLabel: 'Còn lại', wholeLabel: 'Số 18',
      whole: 18, taken: 9, unit: '', iconTaken: '🟣', iconRemain: '⭐',
      hint: '10 − 9 = 1, rồi 1 + 8 = 9 (hoặc nhớ 9 + 9 = 18).',
      explanation: ['18 − 9 = 9.'],
    }),
    makeSub20Question({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tìm số còn thiếu: 14 − ? = 6',
      takenLabel: 'Số bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Số 14',
      whole: 14, taken: 8, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🔵',
      hint: 'Lấy 14 − 6 = 8.',
      explanation: ['Vì 14 − 8 = 6 nên số cần tìm là 8.'],
    }),
    makeSub20Question({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tìm số còn thiếu: 15 − ? = 9',
      takenLabel: 'Số bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Số 15',
      whole: 15, taken: 6, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🟢',
      hint: 'Lấy 15 − 9 = 6.',
      explanation: ['Vì 15 − 6 = 9 nên số cần tìm là 6.'],
    }),
    makeChart20Question({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Biểu đồ cho thấy tổ 1 có 16 ngôi sao, tổ 2 có 9 ngôi sao. Hỏi tổ 1 có nhiều hơn tổ 2 bao nhiêu ngôi sao?',
      items: [
        { label: 'Tổ 1', value: 16, color: '#0284C7' },
        { label: 'Tổ 2', value: 9, color: '#F59E0B' },
      ],
      operation: 'chart_extremes_diff', operands: [16, 9], expectedNumericResult: 7,
      unit: 'ngôi sao', icon: '⭐',
      hint: 'Lấy 16 − 9 = 7.',
      explanation: ['16 − 9 = 7 ngôi sao.'],
    }),
    makeSub20Question({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Hộp có 17 cái bút màu. Bé lấy ra một số cái thì trong hộp còn lại 8 cái. Hỏi bé đã lấy ra bao nhiêu cái bút màu?',
      takenLabel: 'Lấy ra', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 17, taken: 9, unknown: 'taken', unit: 'cái bút', iconTaken: '🖍️', iconRemain: '🖍️',
      hint: 'Lấy 17 − 8 = 9.',
      explanation: ['17 − 8 = 9 cái bút.'],
    }),
    makeChart20Question({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Biểu đồ số quả táo thu hoạch: ngày thứ Nhất được 18 quả, ngày thứ Hai được 9 quả. Hỏi ngày thứ Nhất nhiều hơn ngày thứ Hai bao nhiêu quả táo?',
      items: [
        { label: 'Ngày 1', value: 18, color: '#10B981' },
        { label: 'Ngày 2', value: 9, color: '#F59E0B' },
      ],
      operation: 'chart_extremes_diff', operands: [18, 9], expectedNumericResult: 9,
      unit: 'quả táo', icon: '🍎',
      hint: 'Lấy 18 − 9 = 9.',
      explanation: ['18 − 9 = 9 quả táo.'],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): GIẢI TOÁN LỜI VĂN PHẠM VI 20 & TỔNG ÔN CHẶNG 6 ('interval')
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Giải Toán Lời Văn Gộp Thêm & Tách Bớt Trong Phạm Vi 20',
    topicTag: 'Toán lời văn ≤ 20',
    goals: [
      'Đọc hiểu đề toán lời văn, xác định đúng phép cộng hay phép trừ trong phạm vi 20',
      'Vận dụng Sơ đồ thanh Phần – Tổng để trình bày và kiểm tra kết quả',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Giải Toán Lời Văn So Sánh Nhiều Hơn – Ít Hơn Phạm Vi 20',
    topicTag: 'Toán so sánh ≤ 20',
    goals: [
      'Dùng Sơ đồ So sánh tìm phần hơn kém, tìm số lớn và tìm số bé trong phạm vi 20',
      'Phân biệt chính xác khi nào dùng phép cộng và khi nào dùng phép trừ',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Dãy Số Quy Luật Cộng – Trừ Phạm Vi 20 & Toán Gộp 3 Phần',
    topicTag: 'Dãy số & 3 phần ≤ 20',
    goals: [
      'Phát hiện quy luật tăng đều (+2, +3) và giảm đều (−2, −3) trong phạm vi 20',
      'Giải bài toán thực tế gộp 3 nhóm đồ vật trong phạm vi 20',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn Toàn Diện Chặng 6 — Sẵn Sàng Chinh Phục Ngày 20',
    topicTag: 'Tổng ôn Chặng 6',
    goals: [
      'Ôn luyện tổng hợp cả 4 kỹ năng: Make 10, Cộng đôi, Trừ qua 10, Toán lời văn ≤ 20',
      'Tăng tốc độ phản xạ và độ chính xác trước kỳ kiểm tra toàn Chặng 6',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const d = `g1-s6-d${day}`;
  if (day === 16) {
    return [
      makeAdd20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Bãi đỗ xe có 9 chiếc ô tô, có thêm 6 chiếc ô tô nữa chạy vào. Hỏi trong bãi có tất cả bao nhiêu chiếc ô tô?',
        labelA: 'Ban đầu', labelB: 'Chạy vào thêm', wholeLabel: 'Tất cả',
        a: 9, b: 6, unit: 'chiếc ô tô', iconA: '🚗', iconB: '🚙',
        hint: 'Thêm vào -> dùng phép cộng 9 + 6.',
        explanation: ['9 + 6 = 15 chiếc ô tô.'],
      }),
      makeSub20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trên cây có 14 con chim, có 6 con chim bay đi. Hỏi trên cây còn lại bao nhiêu con chim?',
        takenLabel: 'Bay đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 14, taken: 6, unit: 'con chim', iconTaken: '🐦', iconRemain: '🐤',
        hint: 'Bay đi -> dùng phép trừ 14 − 6.',
        explanation: ['14 − 6 = 8 con chim.'],
      }),
      makeAdd20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé Hoa hái được 8 bông hoa hồng và 7 bông hoa cúc. Hỏi bé Hoa hái được tất cả bao nhiêu bông hoa?',
        labelA: 'Hoa hồng', labelB: 'Hoa cúc', wholeLabel: 'Tổng số hoa',
        a: 8, b: 7, unit: 'bông hoa', iconA: '🌹', iconB: '🌼',
        hint: 'Gộp hai loại hoa: 8 + 7.',
        explanation: ['8 + 7 = 15 bông hoa.'],
      }),
      makeSub20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Mẹ mua 16 quả cam, cả nhà ăn hết 7 quả. Hỏi còn lại bao nhiêu quả cam?',
        takenLabel: 'Đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 16, taken: 7, unit: 'quả cam', iconTaken: '🍊', iconRemain: '🍊',
        hint: 'Tách 16 = 10 + 6, lấy 10 − 7 = 3 rồi 3 + 6 = 9.',
        explanation: ['16 − 7 = 9 quả cam.'],
      }),
      makeAdd20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tủ sách có 12 quyển truyện tranh, bố mua thêm 6 quyển nữa. Hỏi tủ sách có tất cả bao nhiêu quyển truyện?',
        labelA: 'Ban đầu', labelB: 'Mua thêm', wholeLabel: 'Tổng số truyện',
        a: 12, b: 6, unit: 'quyển truyện', iconA: '📘', iconB: '📗', strategy: 'standard',
        hint: '12 + 6 = 18.',
        explanation: ['12 + 6 = 18 quyển truyện.'],
      }),
      makeSub20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Hộp có 18 chiếc bánh, bé mang biếu bà 9 chiếc. Hỏi trong hộp còn lại bao nhiêu chiếc bánh?',
        takenLabel: 'Biếu bà', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 18, taken: 9, unit: 'chiếc bánh', iconTaken: '🧁', iconRemain: '🍪',
        hint: '18 − 9 = 9.',
        explanation: ['18 − 9 = 9 chiếc bánh.'],
      }),
      makeAdd20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Đàn gà nhà bà có 7 con gà trống và 9 con gà mái. Hỏi nhà bà có tất cả bao nhiêu con gà?',
        labelA: 'Gà trống', labelB: 'Gà mái', wholeLabel: 'Tổng số gà',
        a: 7, b: 9, unit: 'con gà', iconA: '🐓', iconB: '🐔',
        hint: '7 + 9 = 9 + 1 + 6 = 16.',
        explanation: ['7 + 9 = 16 con gà.'],
      }),
      makeSub20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Lớp 1B có 15 quả bóng, các bạn mang ra sân 8 quả. Hỏi trong phòng còn lại bao nhiêu quả bóng?',
        takenLabel: 'Mang ra sân', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 15, taken: 8, unit: 'quả bóng', iconTaken: '⚽', iconRemain: '🏀',
        hint: '15 − 8 = (10 − 8) + 5 = 7.',
        explanation: ['15 − 8 = 7 quả bóng.'],
      }),
      makeAdd20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Buổi sáng cửa hàng bán được 6 chiếc mũ, buổi chiều bán được 8 chiếc mũ. Cả ngày cửa hàng bán được bao nhiêu chiếc mũ?',
        labelA: 'Buổi sáng', labelB: 'Buổi chiều', wholeLabel: 'Cả ngày',
        a: 6, b: 8, unit: 'chiếc mũ', iconA: '🧢', iconB: '👒',
        hint: '6 + 8 = 6 + 4 + 4 = 14.',
        explanation: ['6 + 8 = 14 chiếc mũ.'],
      }),
      makeAdd20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé Nam có 9 viên bi, sau khi được anh tặng thêm một số viên thì bé có tất cả 16 viên bi. Hỏi anh đã tặng bé Nam bao nhiêu viên bi?',
        labelA: 'Ban đầu', labelB: 'Anh tặng', wholeLabel: 'Tất cả',
        a: 9, b: 7, unknown: 'part2', unit: 'viên bi', iconA: '🔮', iconB: '🎁',
        hint: 'Lấy 16 − 9 = 7.',
        explanation: ['16 − 9 = 7 viên bi.'],
      }),
      makeSub20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Trong rổ có 17 quả táo. Bé ăn một số quả thì trong rổ còn lại 9 quả. Hỏi bé đã ăn bao nhiêu quả táo?',
        takenLabel: 'Bé đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 17, taken: 8, unknown: 'taken', unit: 'quả táo', iconTaken: '🍎', iconRemain: '🍏',
        hint: 'Lấy 17 − 9 = 8.',
        explanation: ['17 − 9 = 8 quả táo.'],
      }),
    ];
  }

  if (day === 17) {
    return [
      makeComparison20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Bé An có 14 viên bi, bé Bình có 9 viên bi. Hỏi bé An có nhiều hơn bé Bình bao nhiêu viên bi?',
        longerLabel: 'Bé An', shorterLabel: 'Bé Bình', longerVal: 14, shorterVal: 9,
        unknown: 'diff', unit: 'viên bi', iconLonger: '🔮', iconShorter: '🔵',
        hint: 'Muốn biết nhiều hơn bao nhiêu, ta lấy 14 − 9.',
        explanation: ['14 − 9 = 5 viên bi.'],
      }),
      makeComparison20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Đĩa cam có 12 quả, đĩa táo có 7 quả. Hỏi đĩa táo có ít hơn đĩa cam bao nhiêu quả?',
        longerLabel: 'Đĩa cam', shorterLabel: 'Đĩa táo', longerVal: 12, shorterVal: 7,
        unknown: 'diff', unit: 'quả', iconLonger: '🍊', iconShorter: '🍎',
        hint: 'Lấy 12 − 7 = 5.',
        explanation: ['12 − 7 = 5 quả.'],
      }),
      makeComparison20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé Mai gấp được 8 ngôi sao, bé Lan gấp được nhiều hơn bé Mai 5 ngôi sao. Hỏi bé Lan gấp được bao nhiêu ngôi sao?',
        longerLabel: 'Bé Lan', shorterLabel: 'Bé Mai', longerVal: 13, shorterVal: 8,
        unknown: 'longer', unit: 'ngôi sao', iconLonger: '🌟', iconShorter: '⭐',
        hint: 'Nhiều hơn 5 ngôi sao -> lấy 8 + 5.',
        explanation: ['8 + 5 = 13 ngôi sao.'],
      }),
      makeComparison20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Anh Hùng có 15 quyển vở, em Bi có ít hơn anh Hùng 6 quyển vở. Hỏi em Bi có bao nhiêu quyển vở?',
        longerLabel: 'Anh Hùng', shorterLabel: 'Em Bi', longerVal: 15, shorterVal: 9,
        unknown: 'shorter', unit: 'quyển vở', iconLonger: '📘', iconShorter: '📓',
        hint: 'Ít hơn 6 quyển -> lấy 15 − 6.',
        explanation: ['15 − 6 = 9 quyển vở.'],
      }),
      makeComparison20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Cây thứ nhất có 9 quả xoài, cây thứ hai có nhiều hơn cây thứ nhất 7 quả xoài. Hỏi cây thứ hai có bao nhiêu quả xoài?',
        longerLabel: 'Cây thứ hai', shorterLabel: 'Cây thứ nhất', longerVal: 16, shorterVal: 9,
        unknown: 'longer', unit: 'quả xoài', iconLonger: '🥭', iconShorter: '🥭',
        hint: 'Lấy 9 + 7 = 16.',
        explanation: ['9 + 7 = 16 quả xoài.'],
      }),
      makeComparison20Question({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Đội Đỏ ghi được 16 điểm, đội Xanh ghi được 8 điểm. Hỏi đội Đỏ ghi nhiều hơn đội Xanh bao nhiêu điểm?',
        longerLabel: 'Đội Đỏ', shorterLabel: 'Đội Xanh', longerVal: 16, shorterVal: 8,
        unknown: 'diff', unit: 'điểm', iconLonger: '🔴', iconShorter: '🔵',
        hint: 'Lấy 16 − 8 = 8.',
        explanation: ['16 − 8 = 8 điểm.'],
      }),
      makeComparison20Question({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Sợi dây xanh dài 17 cm, sợi dây đỏ ngắn hơn sợi dây xanh 8 cm. Hỏi sợi dây đỏ dài bao nhiêu cm?',
        longerLabel: 'Dây xanh', shorterLabel: 'Dây đỏ', longerVal: 17, shorterVal: 9,
        unknown: 'shorter', unit: 'cm', iconLonger: '📏', iconShorter: '🧵',
        hint: 'Ngắn hơn 8 cm -> lấy 17 − 8.',
        explanation: ['17 − 8 = 9 cm.'],
      }),
      makeComparison20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bể A có 7 con cá vàng, bể B có nhiều hơn bể A 8 con cá vàng. Hỏi bể B có bao nhiêu con cá vàng?',
        longerLabel: 'Bể B', shorterLabel: 'Bể A', longerVal: 15, shorterVal: 7,
        unknown: 'longer', unit: 'con cá', iconLonger: '🐠', iconShorter: '🐟',
        hint: 'Lấy 7 + 8 = 15.',
        explanation: ['7 + 8 = 15 con cá.'],
      }),
      makeComparison20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Mẹ hái được 18 bông hoa, bé hái được 9 bông hoa. Hỏi mẹ hái nhiều hơn bé bao nhiêu bông hoa?',
        longerLabel: 'Mẹ', shorterLabel: 'Bé', longerVal: 18, shorterVal: 9,
        unknown: 'diff', unit: 'bông hoa', iconLonger: '🌹', iconShorter: '🌼',
        hint: 'Lấy 18 − 9 = 9.',
        explanation: ['18 − 9 = 9 bông hoa.'],
      }),
      makeComparison20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Tổ 1 có 13 bạn, tổ 2 có ít hơn tổ 1 là 5 bạn. Hỏi tổ 2 có bao nhiêu bạn?',
        longerLabel: 'Tổ 1', shorterLabel: 'Tổ 2', longerVal: 13, shorterVal: 8,
        unknown: 'shorter', unit: 'bạn', iconLonger: '👦', iconShorter: '👧',
        hint: 'Lấy 13 − 5 = 8.',
        explanation: ['13 − 5 = 8 bạn.'],
      }),
      makeChart20Question({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Biểu đồ số quả bóng của 3 bạn: An có 17 quả, Bình có 12 quả, Chi có 8 quả. Hỏi bạn nhiều nhất hơn bạn ít nhất bao nhiêu quả bóng?',
        items: [
          { label: 'Bé An', value: 17, color: '#0284C7' },
          { label: 'Bé Bình', value: 12, color: '#10B981' },
          { label: 'Bé Chi', value: 8, color: '#F59E0B' },
        ],
        operation: 'chart_extremes_diff', operands: [17, 8], expectedNumericResult: 9,
        unit: 'quả bóng', icon: '⚽',
        hint: 'Nhiều nhất là 17, ít nhất là 8. Lấy 17 − 8.',
        explanation: ['17 − 8 = 9 quả bóng.'],
      }),
    ];
  }

  if (day === 18) {
    return [
      makeSequence20Question({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tìm số còn thiếu trong dãy số đếm thêm 2: 8, 10, 12, ?',
        terms: [8, 10, 12, 14], missingIndex: 3, ruleHint: 'Mỗi số tăng thêm 2 (+2)',
        hint: '12 + 2 = 14.', explanation: ['Quy luật cộng 2: 12 + 2 = 14.'],
      }),
      makeSequence20Question({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tìm số còn thiếu trong dãy số giảm đều 2: 18, 16, 14, ?',
        terms: [18, 16, 14, 12], missingIndex: 3, ruleHint: 'Mỗi số giảm đi 2 (−2)',
        hint: '14 − 2 = 12.', explanation: ['Quy luật trừ 2: 14 − 2 = 12.'],
      }),
      makeSequence20Question({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Chú ếch nhảy tiến mỗi lần 3 bậc: 5, 8, 11, ?. Chú ếch nhảy tới số nào?',
        terms: [5, 8, 11, 14], missingIndex: 3, ruleHint: 'Mỗi bước tăng 3 (+3)', icon: '🐸',
        hint: '11 + 3 = 14.', explanation: ['11 + 3 = 14.'],
      }),
      makeSequence20Question({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Chú thỏ nhảy lùi mỗi lần 3 bậc: 19, 16, 13, ?. Chú thỏ dừng ở số nào?',
        terms: [19, 16, 13, 10], missingIndex: 3, ruleHint: 'Mỗi bước giảm 3 (−3)', icon: '🐰',
        hint: '13 − 3 = 10.', explanation: ['13 − 3 = 10.'],
      }),
      makeSequence20Question({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Điền số thích hợp vào chỗ chấm: 7, 10, ?, 16',
        terms: [7, 10, 13, 16], missingIndex: 2, ruleHint: 'Mỗi số tăng thêm 3 (+3)',
        hint: '10 + 3 = 13 (kiểm tra: 13 + 3 = 16).', explanation: ['10 + 3 = 13.'],
      }),
      makeThreePartAddQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé An có 5 viên bi xanh, 5 viên bi đỏ và 6 viên bi vàng. Hỏi bé An có tất cả bao nhiêu viên bi?',
        labels: ['Bi xanh', 'Bi đỏ', 'Bi vàng'], values: [5, 5, 6], icons: ['🔵', '🔴', '🟡'],
        wholeLabel: 'Tổng số bi', unit: 'viên bi',
        hint: '5 + 5 = 10, rồi 10 + 6 = 16.', explanation: ['5 + 5 + 6 = 16 viên bi.'],
      }),
      makeThreePartAddQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Đĩa bánh có 7 cái bánh dâu, 3 cái bánh cam và 8 cái bánh dừa. Hỏi đĩa có tất cả bao nhiêu cái bánh?',
        labels: ['Bánh dâu', 'Bánh cam', 'Bánh dừa'], values: [7, 3, 8], icons: ['🍓', '🍊', '🥥'],
        wholeLabel: 'Tổng số bánh', unit: 'cái bánh',
        hint: '7 + 3 = 10, rồi 10 + 8 = 18.', explanation: ['7 + 3 + 8 = 18 cái bánh.'],
      }),
      makeSequence20Question({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tìm số còn thiếu: 20, 17, 14, ?',
        terms: [20, 17, 14, 11], missingIndex: 3, ruleHint: 'Mỗi số giảm đi 3 (−3)',
        hint: '14 − 3 = 11.', explanation: ['14 − 3 = 11.'],
      }),
      makeSequence20Question({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tìm số còn thiếu: 4, 8, 12, ?',
        terms: [4, 8, 12, 16], missingIndex: 3, ruleHint: 'Mỗi số tăng thêm 4 (+4)',
        hint: '12 + 4 = 16.', explanation: ['12 + 4 = 16.'],
      }),
      makeSequence20Question({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Điền số vào dấu hỏi chấm: 19, 15, ?, 7',
        terms: [19, 15, 11, 7], missingIndex: 2, ruleHint: 'Mỗi số giảm đi 4 (−4)',
        hint: '15 − 4 = 11 (kiểm tra: 11 − 4 = 7).', explanation: ['15 − 4 = 11.'],
      }),
      makeThreePartAddQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Ba bạn gấp hạc giấy: Lan gấp 6 con, Mai gấp 4 con, Chi gấp 9 con. Cả ba bạn gấp được bao nhiêu con hạc?',
        labels: ['Bé Lan', 'Bé Mai', 'Bé Chi'], values: [6, 4, 9], icons: ['🕊️', '🦢', '🐦'],
        wholeLabel: 'Tổng số hạc', unit: 'con hạc',
        hint: '6 + 4 = 10, rồi 10 + 9 = 19.', explanation: ['6 + 4 + 9 = 19 con hạc.'],
      }),
    ];
  }

  // Day 19: Tổng ôn Chặng 6
  return [
    makeAdd20Question({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Ôn kỹ thuật Make 10: 9 + 6 = ?',
      labelA: 'Số 9', labelB: 'Số 6', wholeLabel: 'Tổng',
      a: 9, b: 6, unit: '', iconA: '🔵', iconB: '🟠',
      hint: '9 + 1 = 10, 10 + 5 = 15.', explanation: ['9 + 6 = 15.'],
    }),
    makeAdd20Question({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Ôn phép cộng đôi: 8 + 8 = ?',
      labelA: 'Nhóm 1', labelB: 'Nhóm 2', wholeLabel: 'Tổng',
      a: 8, b: 8, unit: '', iconA: '⭐', iconB: '⭐', strategy: 'double',
      hint: '8 + 8 = 16.', explanation: ['8 + 8 = 16.'],
    }),
    makeAdd20Question({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Ôn kỹ thuật Make 10: 7 + 5 = ?',
      labelA: 'Số 7', labelB: 'Số 5', wholeLabel: 'Tổng',
      a: 7, b: 5, unit: '', iconA: '🟢', iconB: '🟡',
      hint: '7 + 3 = 10, 10 + 2 = 12.', explanation: ['7 + 5 = 12.'],
    }),
    makePlaceValue20Question({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Ôn cộng không nhớ: 13 + 6 = ?',
      primaryNumber: 13, secondaryNumber: 6, operation: 'add',
      labelPrimary: 'Số 13', labelSecondary: 'Thêm 6', unit: '', iconPrimary: '🔵', iconSecondary: '🟣',
      hint: '3 + 6 = 9, ghép với 1 chục là 19.', explanation: ['13 + 6 = 19.'],
    }),
    makePlaceValue20Question({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Ôn trừ không nhớ: 18 − 5 = ?',
      primaryNumber: 18, secondaryNumber: 5, operation: 'subtract',
      labelPrimary: 'Số 18', labelSecondary: 'Bớt 5', unit: '', iconPrimary: '🟢', iconSecondary: '🟠',
      hint: '8 − 5 = 3, giữ nguyên 1 chục thành 13.', explanation: ['18 − 5 = 13.'],
    }),
    makeSub20Question({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Ôn trừ qua 10: 14 − 8 = ?',
      takenLabel: 'Bớt 8', remainLabel: 'Còn lại', wholeLabel: 'Số 14',
      whole: 14, taken: 8, unit: '', iconTaken: '🟠', iconRemain: '🔵',
      hint: '10 − 8 = 2, 2 + 4 = 6.', explanation: ['14 − 8 = 6.'],
    }),
    makeSub20Question({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Ôn trừ qua 10: 16 − 9 = ?',
      takenLabel: 'Bớt 9', remainLabel: 'Còn lại', wholeLabel: 'Số 16',
      whole: 16, taken: 9, unit: '', iconTaken: '🔴', iconRemain: '🟢',
      hint: '10 − 9 = 1, 1 + 6 = 7.', explanation: ['16 − 9 = 7.'],
    }),
    makeComparison20Question({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Bé Bo có 15 viên bi, bé Na có 9 viên bi. Hỏi bé Bo có nhiều hơn bé Na bao nhiêu viên bi?',
      longerLabel: 'Bé Bo', shorterLabel: 'Bé Na', longerVal: 15, shorterVal: 9,
      unknown: 'diff', unit: 'viên bi', iconLonger: '🔮', iconShorter: '🔵',
      hint: '15 − 9 = 6.', explanation: ['15 − 9 = 6 viên bi.'],
    }),
    makeSequence20Question({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tìm số còn thiếu: 6, 9, 12, ?',
      terms: [6, 9, 12, 15], missingIndex: 3, ruleHint: 'Mỗi số tăng thêm 3 (+3)',
      hint: '12 + 3 = 15.', explanation: ['12 + 3 = 15.'],
    }),
    makeAdd20Question({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Tìm số còn thiếu: 8 + ? = 17',
      labelA: 'Số 8', labelB: 'Số cần tìm', wholeLabel: 'Tổng',
      a: 8, b: 9, unknown: 'part2', unit: '', iconA: '🔵', iconB: '❓',
      hint: '8 + 2 = 10, 10 + 7 = 17 nên số cần tìm là 2 + 7 = 9.',
      explanation: ['8 + 9 = 17 nên số cần tìm là 9.'],
    }),
    makeComparison20Question({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Chị Hoa hái được 17 quả dâu, em Mai hái ít hơn chị Hoa 8 quả. Hỏi em Mai hái được bao nhiêu quả dâu?',
      longerLabel: 'Chị Hoa', shorterLabel: 'Em Mai', longerVal: 17, shorterVal: 9,
      unknown: 'shorter', unit: 'quả dâu', iconLonger: '🍓', iconShorter: '🍓',
      hint: '17 − 8 = 9.', explanation: ['17 − 8 = 9 quả dâu.'],
    }),
  ];
}

// ============================================================================
// XUẤT LỘ TRÌNH 20 NGÀY CHẶNG 6 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// ============================================================================

export const GRADE1_STAGE6_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s6-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Cộng Qua 10 Bằng Kỹ Thuật Tròn Chục (Make 10)',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '🔟',
    accentColor: '#E11D48',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s6-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Cộng Qua 10 Bằng Kỹ Thuật Tròn Chục (Make 10)',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá kỹ năng cộng qua 10 bằng kỹ thuật Tròn chục (Make 10: 9+k, 8+k, 7+k, 6+k)',
      'Kiểm tra khả năng giải thích bước tách số để gộp tròn 10',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s6-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Phép Cộng Đôi (Doubles) & Cộng Không Nhớ',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'remainder' as const,
    estimatedMinutes: 25,
    planetIcon: '👯',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s6-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Phép Cộng Đôi (Doubles) & Cộng Không Nhớ',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'remainder',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra phản xạ phép cộng đôi (6+6 đến 10+10), cộng gần đôi và cộng không nhớ',
      'Vận dụng nhóm tròn 10 trong phép cộng 3 số phạm vi 20',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s6-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · Trừ Qua 10 Bằng Cách Tách Số 10 & Trừ Không Nhớ',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '✂️',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s6-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · Trừ Qua 10 Bằng Cách Tách Số 10 & Trừ Không Nhớ',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra kỹ năng trừ không nhớ và trừ qua 10 bằng cách tách số 10 (11−k đến 18−9)',
      'Giải thích rõ ràng các bước tách 10 khi trừ qua 10',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 6
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s6-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Giải Toán Lời Văn Phạm Vi 20 & Tổng Ôn Chặng 6',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'interval' as const,
    estimatedMinutes: 25,
    planetIcon: '🌟',
    accentColor: '#EA580C',
    learningGoals: t.goals,
    questions: buildWeek4Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s6-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Giải Toán Lời Văn Phạm Vi 20 & Tổng Ôn Chặng 6',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 6 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Vận dụng + 2 Trình bày (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 6',
    skillDomain: 'interval',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột Chặng 6: Make 10, Cộng đôi & không nhớ, Trừ qua 10, Toán lời văn ≤ 20',
      'Cấp huy hiệu hoàn thành Chặng 6 và mở lối chinh phục Chặng 7',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
