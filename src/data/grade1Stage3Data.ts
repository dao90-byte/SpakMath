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
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 3
// CHỦ ĐỀ: PHÉP TRỪ TRONG PHẠM VI 10 & GIA ĐÌNH SỐ (FACT FAMILIES)
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 3 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA PHÙ HỢP LỨA TUỔI 6–7 TUỔI
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 3 trên InMonthSkillDomain:
//   - 'bar_model'   -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Phép trừ tách bớt, gạch bỏ & Liên kết số
//   - 'interval'    -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Đếm lùi trên trục số, Trừ với 0 & Khung 10
//   - 'remainder'   -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): Gia đình số (Fact Families) & Bảng trừ 10
//   - 'measurement' -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Toán đố còn lại, hơn–kém & Tổng ôn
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
 * Helper 1: Phép trừ Tách bớt / Liên kết số (Part-Whole Bar Model: whole - taken = remain).
 * Đảm bảo taken >= 1 và remain >= 1.
 */
function makeSubtractionBondQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  takenLabel: string;
  remainLabel: string;
  wholeLabel: string;
  whole: number;
  taken: number;
  unknown?: 'remain' | 'taken' | 'whole';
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
  const ans = unknown === 'remain' ? remain : unknown === 'taken' ? taken : whole;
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
      : unknown === 'taken'
      ? [`\\text{${takenLabel}} = ${whole} \\;?\\; ${remain}`, `\\text{Kết quả} = ?`]
      : [`\\text{${wholeLabel}} = ${taken} \\;?\\; ${remain}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'remain'
      ? [`${whole} - ${taken} = ${remain}\\text{${unitSuffix}}`]
      : unknown === 'taken'
      ? [`${whole} - ${remain} = ${taken}\\text{${unitSuffix}}`]
      : [`${taken} + ${remain} = ${whole}\\text{${unitSuffix}}`];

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
        actionPrompt: `Từ ${wholeLabel}, tách bớt ${takenLabel} để tìm ${remainLabel}.`,
        interactiveRule: 'Phần còn lại = Toàn thể − Phần bớt đi',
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
 * Helper 2: Phép trừ liên tiếp 2 bước (3-Part Bar Model: whole - b - c = remain).
 */
function makeTwoStepSubQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labels: [string, string, string];
  values: [number, number, number]; // [taken1, taken2, remain]
  icons: [string, string, string];
  wholeLabel: string;
  unit: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, labels, values, icons, wholeLabel, unit, hint, explanation } = params;
  const [t1, t2, rem] = values;
  const whole = t1 + t2 + rem;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${rem}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [rem + 1, Math.max(1, rem - 1), rem + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== rem).map((n) => `${n}${unitSuffix}`)
  );

  const colors: [string, string, string] = ['#F59E0B', '#EC4899', '#0284C7'];
  const bars = [0, 1, 2].map((idx) =>
    makeBarSpec({
      id: `p${idx + 1}`,
      label: labels[idx],
      units: values[idx],
      unitValue: 1,
      displayValue: idx === 2 ? '?' : `${values[idx]}${unitSuffix}`,
      isUnknown: idx === 2,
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
      `Trừ liên tiếp: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Bớt lần lượt từng phần để tìm phần còn lại.',
        interactiveRule: 'Còn lại = Ban đầu − Bớt lần 1 − Bớt lần 2',
        groups: [0, 1, 2].map((idx) =>
          makeGroup(`g${idx + 1}`, labels[idx], icons[idx], values[idx], 1, colors[idx], {
            isUnknown: idx === 2,
            hideCountBeforeSolve: idx === 2,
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
          displayLabel: `${wholeLabel}: ${whole}${unitSuffix}`,
        },
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{${labels[2]}} = ${whole} \\;?\\; ${t1} \\;?\\; ${t2}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [`${whole} - ${t1} = ${whole - t1}`, `${whole - t1} - ${t2} = ${rem}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${rem}\\text{${unitSuffix}}`,
        finalNumericValue: rem,
      }
    ),
  };
}

/**
 * Helper 3: Đếm lùi trên trục số (Count Back Sequence Pattern: start -> start-1 -> ... -> ans).
 */
function makeCountBackQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  start: number;
  subSteps: number;
  unit?: string;
  icon?: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, start, subSteps, unit = '', icon = '🐰', hint, explanation } = params;
  const ans = start - subSteps;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  // Đảm bảo ít nhất 4 số hạng giảm đều -1 chứa cả start và ans
  const terms: number[] = [];
  if (subSteps >= 3) {
    for (let i = 0; i <= subSteps; i++) {
      terms.push(start - i);
    }
  } else {
    const extraBefore = 3 - subSteps;
    const firstTerm = Math.min(10, start + extraBefore);
    for (let i = 0; i < 4; i++) {
      terms.push(firstTerm - i);
    }
    while (terms[terms.length - 1] > ans) {
      terms.push(terms[terms.length - 1] - 1);
    }
  }
  const missingIndex = terms.indexOf(ans);
  const stepLabels = terms.slice(0, -1).map(() => '-1');

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(0, ans - 1), ans + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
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
      `Đếm lùi trên trục số từ ${start} bớt ${subSteps}`,
      {
        itemName: unit || 'bước',
        unitLabel: unit || 'bước',
        actionPrompt: `Từ số ${start}, đếm lùi ${subSteps} bước trên trục số.`,
        interactiveRule: 'Mỗi bước lùi giảm đi 1 đơn vị',
        groups: [
          makeGroup('gStart', 'Xuất phát', icon, Math.max(1, start), 1, '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${start}`,
          }),
          makeGroup('gAns', 'Đích đến', '🎯', Math.max(1, ans), 1, '#F59E0B', {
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
        ruleHint: `Đếm lùi ${subSteps} bước từ số ${start}`,
        expectedValue: ans,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Đếm lùi từ } ${start} \\text{ bớt } ${subSteps} = ${start} \\;?\\; ${subSteps}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [`${start} - ${subSteps} = ${ans}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 4: Trừ với 0 (a - 0 = a) bằng Measurement Lab length_chart.
 */
function makeSubZeroQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  val: number;
  labelStart: string;
  unit: string;
  icon: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, val, labelStart, unit, icon, hint, explanation } = params;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${val}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [0, Math.max(1, val - 1), val + 1];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== val).map((n) => `${n}${unitSuffix}`)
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
      `Phép trừ với số 0: ${val} − 0`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Không bớt đi món nào (trừ 0) nên số lượng giữ nguyên.',
        interactiveRule: 'Số nào trừ đi 0 cũng bằng chính số đó',
        groups: [makeGroup('gStart', labelStart, icon, val, 1, '#0284C7')],
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation: 'chart_target_value',
        operands: [val, 0],
        expectedNumericResult: val,
        resultUnit: unit || 'đơn vị',
        chartItems: [
          { label: labelStart, value: val, unit: unit || 'đơn vị', color: '#0284C7' },
          { label: 'Bớt đi (0)', value: 0, unit: unit || 'đơn vị', color: '#94A3B8' },
          { label: 'Còn lại', value: val, unit: unit || 'đơn vị', color: '#10B981', masked: true },
        ],
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [`\\text{Còn lại} = ${val} \\;?\\; 0`, `\\text{Kết quả} = ?`],
        fullLatexSteps: [`${val} - 0 = ${val}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${val}\\text{${unitSuffix}}`,
        finalNumericValue: val,
      }
    ),
  };
}

/**
 * Helper 5: Trừ chính nó (a - a = 0) bằng Place Value Chart.
 */
function makeSubSelfQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  val: number;
  unit: string;
  icon: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, val, unit, icon, hint, explanation } = params;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `0${unitSuffix}`;
  const rawDistractors = params.distractors ?? [1, 2, val];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== 0).map((n) => `${n}${unitSuffix}`)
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
      `Trừ hết: ${val} − ${val} = 0`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: `Có ${val}, lấy hết cả ${val} thì không còn lại gì (bằng 0).`,
        interactiveRule: 'Một số trừ đi chính nó luôn bằng 0',
        groups: [makeGroup('gVal', 'Ban đầu', icon, val, 1, '#F59E0B')],
      },
      {
        kind: 'place_value_chart',
        mode: 'add_sub',
        primaryNumber: val,
        secondaryNumber: val,
        operation: 'subtract',
        expectedResult: 0,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [`\\text{Còn lại} = ${val} \\;?\\; ${val}`, `\\text{Kết quả} = ?`],
        fullLatexSteps: [`${val} - ${val} = 0\\text{${unitSuffix}}`],
        finalAnswerLatex: `0\\text{${unitSuffix}}`,
        finalNumericValue: 0,
      }
    ),
  };
}

/**
 * Helper 6: So sánh Phép Trừ (Comparison Bar Model: tìm diff = longer - shorter hoặc tìm shorter = longer - diff).
 */
function makeComparisonSubQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  longerLabel: string;
  shorterLabel: string;
  longerVal: number;
  shorterVal: number;
  unknown: 'diff' | 'shorter';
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
  const ans = unknown === 'diff' ? diff : shorterVal;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(1, ans - 1), ans + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const barLonger = makeBarSpec({
    id: 'longer',
    label: longerLabel,
    units: longerVal,
    unitValue: 1,
    displayValue: `${longerVal}${unitSuffix}`,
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
      : [`\\text{${shorterLabel}} = ${longerVal} \\;?\\; ${diff}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'diff'
      ? [`${longerVal} - ${shorterVal} = ${diff}\\text{${unitSuffix}}`]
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
        interactiveRule: unknown === 'diff' ? 'Phần hơn kém = Số lớn − Số bé' : 'Số bé = Số lớn − Phần ít hơn',
        groups: [
          makeGroup('gL', longerLabel, iconLonger, longerVal, 1, '#0284C7'),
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
          displayLabel: unknown === 'diff' ? 'Hơn kém: ?' : `Ít hơn ${diff}${unitSuffix}`,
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
// TUẦN 1 (NGÀY 1–4): PHÉP TRỪ TÁCH BỚT, GẠCH BỎ & LIÊN KẾT SỐ ('bar_model')
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Ý Nghĩa Phép Trừ — Tách Bớt & Gạch Bỏ (Phạm Vi 2–6)',
    topicTag: 'Tách bớt & Gạch bỏ',
    goals: [
      'Hiểu dấu trừ (−) là hành động lấy bớt, ăn bớt, bay đi để tìm phần còn lại',
      'Thực hiện thành thạo phép trừ trong phạm vi 6 qua hình ảnh trực quan',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Phép Trừ Từ Liên Kết Số (Phạm Vi 5–8)',
    topicTag: 'Liên kết số & Trừ',
    goals: [
      'Dùng Liên kết số (Toàn thể – Hai phần) để thực hiện phép trừ phạm vi 8',
      'Hiểu tách một phần khỏi toàn thể sẽ cho ra phần còn lại',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Phép Trừ Trong Phạm Vi 9 & 10',
    topicTag: 'Phép trừ phạm vi 10',
    goals: [
      'Tính thành thạo các phép trừ từ 9 và từ 10 bằng cặp Bạn thân của 10',
      'Vận dụng Sơ đồ thanh Phần – Tổng để giải bài toán tách bớt',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: Tìm Số Bớt Đi Trong Phép Trừ (a − ? = c)',
    topicTag: 'Tìm số bớt đi',
    goals: [
      'Tìm được số lượng đã lấy bớt khi biết ban đầu và phần còn lại',
      'Giải bài toán điền số còn thiếu dạng a − ? = c trong phạm vi 10',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const d = `g1-s3-d${day}`;
  if (day === 1) {
    return [
      makeSubtractionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trên đĩa có 4 quả táo. Bé ăn mất 1 quả táo. Hỏi trên đĩa còn lại bao nhiêu quả táo?',
        takenLabel: 'Đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 4, taken: 1, unit: 'quả táo', iconTaken: '🍎', iconRemain: '🍏',
        hint: '4 quả bớt đi 1 quả còn mấy quả?', explanation: ['4 − 1 = 3 quả táo.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trên cành có 5 chú chim. Có 2 chú chim bay đi. Hỏi trên cành còn lại bao nhiêu chú chim?',
        takenLabel: 'Bay đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 5, taken: 2, unit: 'chú chim', iconTaken: '🐦', iconRemain: '🐤',
        hint: '5 bớt 2 còn mấy?', explanation: ['5 − 2 = 3 chú chim.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé Mai có 6 bông hoa, bé tặng mẹ 2 bông hoa. Hỏi bé Mai còn lại bao nhiêu bông hoa?',
        takenLabel: 'Tặng mẹ', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 6, taken: 2, unit: 'bông hoa', iconTaken: '🌹', iconRemain: '🌼',
        hint: 'Gạch bớt 2 bông từ 6 bông.', explanation: ['6 − 2 = 4 bông hoa.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trong rổ có 5 quả cam. Mẹ lấy 3 quả cam để ép nước. Hỏi trong rổ còn lại bao nhiêu quả cam?',
        takenLabel: 'Lấy ép nước', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 5, taken: 3, unit: 'quả cam', iconTaken: '🍊', iconRemain: '🍊',
        hint: '5 trừ 3 bằng mấy?', explanation: ['5 − 3 = 2 quả cam.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé Bi có 6 viên bi. Bé cho bạn 3 viên bi. Hỏi bé Bi còn lại bao nhiêu viên bi?',
        takenLabel: 'Cho bạn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 6, taken: 3, unit: 'viên bi', iconTaken: '🔵', iconRemain: '🔮',
        hint: '6 bớt đi 3 còn mấy?', explanation: ['6 − 3 = 3 viên bi.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép trừ: 6 − 1 = ?',
        takenLabel: 'Bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 6, taken: 1, unit: '', iconTaken: '🟠', iconRemain: '🔵',
        hint: '6 bớt 1 là số liền trước của 6.', explanation: ['6 − 1 = 5.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép trừ: 4 − 2 = ?',
        takenLabel: 'Bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 4, taken: 2, unit: '', iconTaken: '🟡', iconRemain: '🟢',
        hint: '4 gồm 2 và 2.', explanation: ['4 − 2 = 2.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép trừ: 6 − 4 = ?',
        takenLabel: 'Bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 6, taken: 4, unit: '', iconTaken: '🔴', iconRemain: '🔵',
        hint: '6 bớt 4 còn mấy?', explanation: ['6 − 4 = 2.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trên bàn có 5 chiếc bánh quy. Bé ăn 4 chiếc. Hỏi trên bàn còn lại bao nhiêu chiếc bánh quy?',
        takenLabel: 'Đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 5, taken: 4, unit: 'chiếc bánh', iconTaken: '🍪', iconRemain: '🍪',
        hint: '5 bớt 4 còn mấy?', explanation: ['5 − 4 = 1 chiếc bánh.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Trong bãi đỗ có 6 chiếc ô tô. Có 5 chiếc rời bãi đi làm. Hỏi trong bãi còn lại bao nhiêu chiếc ô tô?',
        takenLabel: 'Rời bãi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 6, taken: 5, unit: 'chiếc ô tô', iconTaken: '🚗', iconRemain: '🚕',
        hint: '6 bớt 5 còn mấy?', explanation: ['6 − 5 = 1 chiếc ô tô.'],
      }),
      makeTwoStepSubQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé Na có 6 cái kẹo. Buổi sáng bé ăn 2 cái, buổi chiều bé ăn thêm 1 cái. Hỏi bé Na còn lại bao nhiêu cái kẹo?',
        labels: ['Ăn sáng', 'Ăn chiều', 'Còn lại'], values: [2, 1, 3], icons: ['🍬', '🍬', '❓'],
        wholeLabel: 'Ban đầu', unit: 'cái kẹo',
        hint: '6 bớt 2 còn 4, rồi bớt tiếp 1.', explanation: ['6 − 2 = 4, rồi 4 − 1 = 3 cái kẹo.'],
      }),
    ];
  }

  if (day === 2) {
    return [
      makeSubtractionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Từ Liên kết số 7: Tách 7 thành 3 và phần còn lại. Tính 7 − 3 = ?',
        takenLabel: 'Phần 3', remainLabel: 'Phần còn lại', wholeLabel: 'Toàn thể 7',
        whole: 7, taken: 3, unit: '', iconTaken: '🟠', iconRemain: '🔵',
        hint: '7 gồm 3 và mấy?', explanation: ['7 − 3 = 4.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Từ Liên kết số 8: Tách 8 thành 2 và phần còn lại. Tính 8 − 2 = ?',
        takenLabel: 'Phần 2', remainLabel: 'Phần còn lại', wholeLabel: 'Toàn thể 8',
        whole: 8, taken: 2, unit: '', iconTaken: '🟡', iconRemain: '🟢',
        hint: '8 gồm 2 và mấy?', explanation: ['8 − 2 = 6.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trong hộp có 7 chiếc bút chì. Bé lấy ra 4 chiếc để vẽ. Hỏi trong hộp còn lại bao nhiêu chiếc bút chì?',
        takenLabel: 'Lấy ra', remainLabel: 'Còn lại', wholeLabel: 'Trong hộp',
        whole: 7, taken: 4, unit: 'chiếc bút', iconTaken: '✏️', iconRemain: '🖍️',
        hint: '7 tách thành 4 và mấy?', explanation: ['7 − 4 = 3 chiếc bút.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Có 8 quả bóng bay. Có 3 quả bị bay lên trời. Hỏi còn lại bao nhiêu quả bóng bay?',
        takenLabel: 'Bay lên', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 8, taken: 3, unit: 'quả bóng', iconTaken: '🎈', iconRemain: '🎈',
        hint: '8 bớt 3 còn mấy?', explanation: ['8 − 3 = 5 quả bóng.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Đĩa có 8 quả dâu tây. Bé ăn 4 quả dâu tây. Hỏi trên đĩa còn lại bao nhiêu quả dâu tây?',
        takenLabel: 'Đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 8, taken: 4, unit: 'quả dâu', iconTaken: '🍓', iconRemain: '🍓',
        hint: '4 + 4 = 8 nên 8 − 4 = 4.', explanation: ['8 − 4 = 4 quả dâu.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép trừ: 7 − 2 = ?',
        takenLabel: 'Bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Toàn thể',
        whole: 7, taken: 2, unit: '', iconTaken: '🟠', iconRemain: '🔵',
        hint: '7 gồm 2 và 5.', explanation: ['7 − 2 = 5.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép trừ: 8 − 5 = ?',
        takenLabel: 'Bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Toàn thể',
        whole: 8, taken: 5, unit: '', iconTaken: '🔴', iconRemain: '🟢',
        hint: '8 gồm 5 và 3.', explanation: ['8 − 5 = 3.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính phép trừ: 7 − 5 = ?',
        takenLabel: 'Bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Toàn thể',
        whole: 7, taken: 5, unit: '', iconTaken: '🟣', iconRemain: '🔵',
        hint: '7 gồm 5 và 2.', explanation: ['7 − 5 = 2.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Hồ cá có 8 con cá vàng. Ba vớt ra 6 con sang bể mới. Hỏi trong hồ cũ còn lại bao nhiêu con cá?',
        takenLabel: 'Vớt sang bể mới', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 8, taken: 6, unit: 'con cá', iconTaken: '🐠', iconRemain: '🐟',
        hint: '8 bớt 6 còn mấy?', explanation: ['8 − 6 = 2 con cá.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Trên kệ có 7 quyển truyện. Bé đã đọc xong 6 quyển. Hỏi còn bao nhiêu quyển truyện bé chưa đọc?',
        takenLabel: 'Đã đọc', remainLabel: 'Chưa đọc', wholeLabel: 'Tổng truyện',
        whole: 7, taken: 6, unit: 'quyển truyện', iconTaken: '📘', iconRemain: '📖',
        hint: '7 trừ 6 bằng mấy?', explanation: ['7 − 6 = 1 quyển truyện.'],
      }),
      makeTwoStepSubQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Mẹ mua 8 quả trứng. Mẹ rán 3 quả cho bữa sáng và 2 quả cho bữa trưa. Hỏi mẹ còn lại bao nhiêu quả trứng?',
        labels: ['Bữa sáng', 'Bữa trưa', 'Còn lại'], values: [3, 2, 3], icons: ['🥚', '🥚', '❓'],
        wholeLabel: 'Ban đầu', unit: 'quả trứng',
        hint: '8 bớt 3 còn 5, rồi bớt tiếp 2.', explanation: ['8 − 3 = 5, rồi 5 − 2 = 3 quả trứng.'],
      }),
    ];
  }

  if (day === 3) {
    return [
      makeSubtractionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Có 9 quả táo trên cây. Gió thổi rụng 2 quả. Hỏi trên cây còn lại bao nhiêu quả táo?',
        takenLabel: 'Bị rụng', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 9, taken: 2, unit: 'quả táo', iconTaken: '🍎', iconRemain: '🍏',
        hint: '9 bớt 2 còn mấy?', explanation: ['9 − 2 = 7 quả táo.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Hộp có 10 chiếc bánh. Bé chia cho bạn 3 chiếc bánh. Hỏi trong hộp còn lại bao nhiêu chiếc bánh?',
        takenLabel: 'Chia bạn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 10, taken: 3, unit: 'chiếc bánh', iconTaken: '🧁', iconRemain: '🍪',
        hint: 'Nhớ cặp Bạn thân của 10: 3 đi với mấy?', explanation: ['10 − 3 = 7 chiếc bánh.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trong vườn có 9 bông hoa hồng. Mẹ cắt 4 bông cắm vào bình. Hỏi trong vườn còn lại bao nhiêu bông hoa?',
        takenLabel: 'Cắt cắm bình', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 9, taken: 4, unit: 'bông hoa', iconTaken: '🌹', iconRemain: '🌸',
        hint: '9 gồm 4 và mấy?', explanation: ['9 − 4 = 5 bông hoa.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé có 10 ngôi sao dán vở. Bé tặng em 4 ngôi sao. Hỏi bé còn lại bao nhiêu ngôi sao?',
        takenLabel: 'Tặng em', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 10, taken: 4, unit: 'ngôi sao', iconTaken: '⭐', iconRemain: '🌟',
        hint: 'Bạn thân của 4 để đủ 10 là số mấy?', explanation: ['10 − 4 = 6 ngôi sao.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Khay có 10 viên kẹo. Bé lấy đi 5 viên kẹo. Hỏi trên khay còn lại bao nhiêu viên kẹo?',
        takenLabel: 'Lấy đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 10, taken: 5, unit: 'viên kẹo', iconTaken: '🍬', iconRemain: '🍭',
        hint: '5 + 5 = 10 nên 10 − 5 = 5.', explanation: ['10 − 5 = 5 viên kẹo.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 10 − 2 = ?',
        takenLabel: 'Bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Toàn thể 10',
        whole: 10, taken: 2, unit: '', iconTaken: '🟠', iconRemain: '🔵',
        hint: '2 và 8 là cặp Bạn thân của 10.', explanation: ['10 − 2 = 8.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 9 − 3 = ?',
        takenLabel: 'Bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Toàn thể 9',
        whole: 9, taken: 3, unit: '', iconTaken: '🟡', iconRemain: '🟢',
        hint: '9 gồm 3 và 6.', explanation: ['9 − 3 = 6.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhanh: 10 − 7 = ?',
        takenLabel: 'Bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Toàn thể 10',
        whole: 10, taken: 7, unit: '', iconTaken: '🔴', iconRemain: '🔵',
        hint: '7 và 3 là cặp Bạn thân của 10.', explanation: ['10 − 7 = 3.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trên xe buýt có 9 hành khách. Đến trạm, có 6 hành khách bước xuống xe. Hỏi trên xe còn lại bao nhiêu hành khách?',
        takenLabel: 'Bước xuống', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 9, taken: 6, unit: 'hành khách', iconTaken: '🧑', iconRemain: '👧',
        hint: '9 trừ 6 bằng mấy?', explanation: ['9 − 6 = 3 hành khách.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé có 10 cái nhãn vở. Bé đã dán hết 8 cái lên sách vở. Hỏi bé còn lại bao nhiêu cái nhãn vở?',
        takenLabel: 'Đã dán', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 10, taken: 8, unit: 'cái nhãn', iconTaken: '🏷️', iconRemain: '🏷️',
        hint: '10 bớt 8 còn mấy?', explanation: ['10 − 8 = 2 cái nhãn.'],
      }),
      makeTwoStepSubQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Rổ có 10 quả cam. Chị ăn 2 quả, em ăn 3 quả. Hỏi trong rổ còn lại bao nhiêu quả cam?',
        labels: ['Chị ăn', 'Em ăn', 'Còn lại'], values: [2, 3, 5], icons: ['🍊', '🍊', '❓'],
        wholeLabel: 'Ban đầu', unit: 'quả cam',
        hint: 'Hai chị em ăn 2 + 3 = 5 quả. Còn lại 10 − 5.', explanation: ['10 − 2 = 8, rồi 8 − 3 = 5 quả cam.'],
      }),
    ];
  }

  // Day 4: Tìm số bớt đi trong phép trừ (a - ? = c)
  return [
    makeSubtractionBondQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Điền số thích hợp vào dấu hỏi chấm: 6 − ? = 4',
      takenLabel: 'Số bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 6, taken: 2, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🔵',
      hint: '6 bớt mấy thì còn 4?', explanation: ['6 − 2 = 4 nên số cần điền là 2.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Điền số thích hợp vào dấu hỏi chấm: 7 − ? = 5',
      takenLabel: 'Số bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 7, taken: 2, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🟢',
      hint: '7 bớt mấy thì còn 5?', explanation: ['7 − 2 = 5 nên số cần điền là 2.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Trên đĩa có 8 chiếc bánh. Sau khi bé ăn một số chiếc, trên đĩa còn lại 5 chiếc bánh. Hỏi bé đã ăn bao nhiêu chiếc bánh?',
      takenLabel: 'Bé đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 8, taken: 3, unknown: 'taken', unit: 'chiếc bánh', iconTaken: '❓', iconRemain: '🍪',
      hint: '8 trừ 5 bằng số bánh bé đã ăn.', explanation: ['8 − 5 = 3 chiếc bánh.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bình có 9 bông hoa. Mẹ tặng hàng xóm một số bông nên còn lại 4 bông. Hỏi mẹ đã tặng bao nhiêu bông hoa?',
      takenLabel: 'Đã tặng', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 9, taken: 5, unknown: 'taken', unit: 'bông hoa', iconTaken: '❓', iconRemain: '🌷',
      hint: '9 bớt mấy thì còn 4?', explanation: ['9 − 4 = 5 bông hoa.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Hộp có 10 viên bi. Bé cho bạn một số viên nên còn lại 6 viên bi. Hỏi bé đã cho bạn bao nhiêu viên bi?',
      takenLabel: 'Đã cho', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 10, taken: 4, unknown: 'taken', unit: 'viên bi', iconTaken: '❓', iconRemain: '🔮',
      hint: 'Bạn thân của 6 để đủ 10 là mấy?', explanation: ['10 − 6 = 4 viên bi.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 8 − ? = 2',
      takenLabel: 'Số bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 8, taken: 6, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🔵',
      hint: '8 trừ 2 bằng mấy?', explanation: ['8 − 6 = 2 nên số cần điền là 6.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 10 − ? = 3',
      takenLabel: 'Số bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 10, taken: 7, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🟡',
      hint: '10 trừ 3 bằng mấy?', explanation: ['10 − 7 = 3 nên số cần điền là 7.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tìm số còn thiếu: 9 − ? = 6',
      takenLabel: 'Số bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 9, taken: 3, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🟢',
      hint: '9 trừ 6 bằng mấy?', explanation: ['9 − 3 = 6 nên số cần điền là 3.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Trên cây có 10 quả xoài. Sau khi hái một số quả, trên cây còn lại 5 quả xoài. Hỏi đã hái bao nhiêu quả xoài?',
      takenLabel: 'Đã hái', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 10, taken: 5, unknown: 'taken', unit: 'quả xoài', iconTaken: '❓', iconRemain: '🥭',
      hint: '10 trừ 5 bằng mấy?', explanation: ['10 − 5 = 5 quả xoài.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Bé có 9 quả bóng bay. Sau khi tặng các bạn nhỏ, bé còn lại 2 quả. Hỏi bé đã tặng bao nhiêu quả bóng bay?',
      takenLabel: 'Đã tặng', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 9, taken: 7, unknown: 'taken', unit: 'quả bóng', iconTaken: '❓', iconRemain: '🎈',
      hint: '9 trừ 2 bằng mấy?', explanation: ['9 − 2 = 7 quả bóng.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Một hộp màu ban đầu có 10 cây bút. Bé làm rơi một số cây nên trong hộp chỉ còn 1 cây. Hỏi bé đã làm rơi bao nhiêu cây bút?',
      takenLabel: 'Bị rơi', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 10, taken: 9, unknown: 'taken', unit: 'cây bút', iconTaken: '❓', iconRemain: '🖍️',
      hint: '10 bớt 1 bằng mấy?', explanation: ['10 − 1 = 9 cây bút.'],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): ĐẾM LÙI TRÊN TRỤC SỐ, TRỪ VỚI 0 & KHUNG 10 ('interval')
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Chiến Lược Đếm Lùi (−1, −2, −3) Trên Trục Số',
    topicTag: 'Đếm lùi −1, −2, −3',
    goals: [
      'Áp dụng chiến lược Đếm lùi (Count Back) 1, 2, 3 bước trên trục số',
      'Tính nhẩm nhanh các phép trừ bớt 1, 2, 3 trong phạm vi 10',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Thực Hành Đếm Lùi Trên Trục Số Phạm Vi 10',
    topicTag: 'Trục số phép trừ',
    goals: [
      'Thành thạo nhảy lùi trên trục số từ 7, 8, 9, 10',
      'Vận dụng đếm lùi vào bài toán bậc thang và bước nhảy vui nhộn',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Phép Trừ Với Số 0 (a − 0 = a) & Trừ Chính Nó (a − a = 0)',
    topicTag: 'Trừ với 0 & Trừ hết',
    goals: [
      'Hiểu bản chất: số nào trừ đi 0 cũng bằng chính số đó (a − 0 = a)',
      'Hiểu bản chất: một số trừ đi chính nó luôn bằng 0 (a − a = 0)',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Trừ Nhanh Trên Khung 10 (Bớt Chấm Tròn Từ 10)',
    topicTag: 'Khung 10 phép trừ',
    goals: [
      'Nhìn nhanh Khung 10 để biết 10 bớt đi k chấm thì còn lại bao nhiêu chấm',
      'Củng cố phản xạ 5 cặp Bạn thân của 10 qua phép trừ',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const d = `g1-s3-d${day}`;
  if (day === 6) {
    return [
      makeCountBackQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Chú thỏ đứng ở vạch số 6 và nhảy lùi 1 bước. Chú thỏ dừng ở số mấy? (6 − 1 = ?)',
        start: 6, subSteps: 1, icon: '🐰', hint: 'Từ 6 đếm lùi 1 bước là 5.', explanation: ['6 − 1 = 5.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Từ số 7 trên trục số, đếm lùi 2 bước ta dừng ở số mấy? (7 − 2 = ?)',
        start: 7, subSteps: 2, icon: '🐸', hint: '7 → 6 → 5.', explanation: ['7 − 2 = 5.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Chú ếch ở vạch số 8 và nhảy lùi 3 bước. Chú ếch dừng ở số nào? (8 − 3 = ?)',
        start: 8, subSteps: 3, icon: '🐸', hint: '8 → 7 → 6 → 5.', explanation: ['8 − 3 = 5.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Từ số 9 trên trục số, đếm lùi 3 bước để tính 9 − 3 = ?',
        start: 9, subSteps: 3, icon: '🦊', hint: '9 → 8 → 7 → 6.', explanation: ['9 − 3 = 6.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Từ số 10 trên trục số, đếm lùi 3 bước để tính 10 − 3 = ?',
        start: 10, subSteps: 3, icon: '🐰', hint: '10 → 9 → 8 → 7.', explanation: ['10 − 3 = 7.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhanh bằng cách đếm lùi: 8 − 2 = ?',
        start: 8, subSteps: 2, icon: '🚀', hint: '8 → 7 → 6.', explanation: ['8 − 2 = 6.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhanh bằng cách đếm lùi: 9 − 2 = ?',
        start: 9, subSteps: 2, icon: '🚀', hint: '9 → 8 → 7.', explanation: ['9 − 2 = 7.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhanh bằng cách đếm lùi: 10 − 1 = ?',
        start: 10, subSteps: 1, icon: '🚀', hint: '10 lùi 1 là 9.', explanation: ['10 − 1 = 9.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé Bi đang đứng ở bậc thang thứ 7, bé bước xuống 3 bậc. Hỏi bé Bi đang ở bậc thang thứ mấy?',
        start: 7, subSteps: 3, icon: '🪜', hint: '7 → 6 → 5 → 4.', explanation: ['7 − 3 = 4. Bé Bi ở bậc thứ 4.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Chú sóc đứng ở vạch số 6 và nhảy lùi 3 bước về tổ. Tổ của chú sóc ở vạch số mấy?',
        start: 6, subSteps: 3, icon: '🐿️', hint: '6 → 5 → 4 → 3.', explanation: ['6 − 3 = 3. Tổ ở vạch số 3.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Chú rùa ở vạch số 10, chú bò lùi 2 bước rồi bò lùi thêm 2 bước nữa. Chú rùa đến vạch số mấy?',
        start: 10, subSteps: 4, icon: '🐢', hint: 'Lùi tổng cộng 2 + 2 = 4 bước từ 10.', explanation: ['10 − 2 = 8, rồi 8 − 2 = 6.'],
      }),
    ];
  }

  if (day === 7) {
    return [
      makeCountBackQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Đếm lùi từ số 8 bớt 4 bước trên trục số: 8 − 4 = ?',
        start: 8, subSteps: 4, icon: '🐸', hint: '8 → 7 → 6 → 5 → 4.', explanation: ['8 − 4 = 4.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Đếm lùi từ số 9 bớt 4 bước trên trục số: 9 − 4 = ?',
        start: 9, subSteps: 4, icon: '🐰', hint: '9 → 8 → 7 → 6 → 5.', explanation: ['9 − 4 = 5.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bắt đầu từ số 10, lùi 4 bước trên trục số ta đến số nào? (10 − 4 = ?)',
        start: 10, subSteps: 4, icon: '🦊', hint: '10 → 9 → 8 → 7 → 6.', explanation: ['10 − 4 = 6.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Chú mèo đứng ở vạch số 7 và nhảy lùi 4 bước. Chú mèo dừng ở số nào? (7 − 4 = ?)',
        start: 7, subSteps: 4, icon: '🐱', hint: '7 → 6 → 5 → 4 → 3.', explanation: ['7 − 4 = 3.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Từ số 10 đếm lùi 5 bước trên trục số: 10 − 5 = ?',
        start: 10, subSteps: 5, icon: '🐸', hint: '10 lùi 5 còn 5.', explanation: ['10 − 5 = 5.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhanh trên trục số: 9 − 5 = ?',
        start: 9, subSteps: 5, icon: '🚀', hint: '9 lùi 5 còn 4.', explanation: ['9 − 5 = 4.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhanh trên trục số: 8 − 5 = ?',
        start: 8, subSteps: 5, icon: '🚀', hint: '8 lùi 5 còn 3.', explanation: ['8 − 5 = 3.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhanh trên trục số: 6 − 4 = ?',
        start: 6, subSteps: 4, icon: '🚀', hint: '6 → 5 → 4 → 3 → 2.', explanation: ['6 − 4 = 2.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Thang máy đang ở tầng 9 và đi xuống 3 tầng. Hỏi thang máy dừng ở tầng mấy?',
        start: 9, subSteps: 3, icon: '🏢', hint: '9 → 8 → 7 → 6.', explanation: ['9 − 3 = 6. Thang máy ở tầng 6.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Thang máy đang ở tầng 10 và đi xuống 6 tầng. Hỏi thang máy dừng ở tầng mấy?',
        start: 10, subSteps: 6, icon: '🏢', hint: '10 trừ 6 bằng mấy?', explanation: ['10 − 6 = 4. Thang máy ở tầng 4.'],
      }),
      makeCountBackQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé Nam đang đứng ở ô số 8 trong trò chơi ô ăn quan. Bé đi lùi 3 ô rồi lại lùi thêm 1 ô nữa. Bé Nam đứng ở ô số mấy?',
        start: 8, subSteps: 4, icon: '🎲', hint: 'Đi lùi tổng cộng 3 + 1 = 4 ô từ ô 8.', explanation: ['8 − 3 = 5, rồi 5 − 1 = 4.'],
      }),
    ];
  }

  if (day === 8) {
    return [
      makeSubZeroQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trên bàn có 5 quả táo. Không có ai ăn quả táo nào (0 quả). Hỏi trên bàn còn lại bao nhiêu quả táo?',
        val: 5, labelStart: 'Ban đầu', unit: 'quả táo', icon: '🍎',
        hint: '5 trừ 0 bằng chính 5.', explanation: ['5 − 0 = 5 quả táo.'],
      }),
      makeSubSelfQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trên đĩa có 4 chiếc bánh. Bé ăn hết cả 4 chiếc bánh. Hỏi trên đĩa còn lại bao nhiêu chiếc bánh?',
        val: 4, unit: 'chiếc bánh', icon: '🍪',
        hint: 'Có 4 ăn hết 4 thì còn 0.', explanation: ['4 − 4 = 0 chiếc bánh.'],
      }),
      makeSubZeroQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tính phép trừ với số 0: 7 − 0 = ?',
        val: 7, labelStart: 'Số ban đầu', unit: '', icon: '⭐',
        hint: 'Số nào trừ 0 cũng giữ nguyên.', explanation: ['7 − 0 = 7.'],
      }),
      makeSubSelfQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tính phép trừ chính nó: 6 − 6 = ?',
        val: 6, unit: '', icon: '🔵',
        hint: '6 bớt hết 6 bằng 0.', explanation: ['6 − 6 = 0.'],
      }),
      makeSubZeroQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trong lọ có 9 viên kẹo. Bé chưa ăn viên nào (trừ 0). Hỏi trong lọ còn lại bao nhiêu viên kẹo?',
        val: 9, labelStart: 'Trong lọ', unit: 'viên kẹo', icon: '🍬',
        hint: '9 − 0 = 9.', explanation: ['9 − 0 = 9 viên kẹo.'],
      }),
      makeSubSelfQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhanh: 10 − 10 = ?',
        val: 10, unit: '', icon: '🔟',
        hint: '10 trừ 10 bằng 0.', explanation: ['10 − 10 = 0.'],
      }),
      makeSubZeroQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính nhanh: 10 − 0 = ?',
        val: 10, labelStart: 'Ban đầu', unit: '', icon: '🔟',
        hint: '10 trừ 0 bằng 10.', explanation: ['10 − 0 = 10.'],
      }),
      makeSubSelfQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trên cành có 8 chú chim. Cả 8 chú chim cùng bay đi hết. Hỏi trên cành còn lại bao nhiêu chú chim?',
        val: 8, unit: 'chú chim', icon: '🐦',
        hint: '8 trừ 8 bằng 0.', explanation: ['8 − 8 = 0 chú chim.'],
      }),
      makeSubZeroQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé Lan có 8 quyển vở và chưa dùng quyển nào. Hỏi bé Lan còn lại bao nhiêu quyển vở mới?',
        val: 8, labelStart: 'Vở mới', unit: 'quyển vở', icon: '📘',
        hint: '8 − 0 = 8.', explanation: ['8 − 0 = 8 quyển vở.'],
      }),
      makeSubSelfQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Điền số thích hợp vào dấu hỏi chấm: 9 − ? = 9',
        val: 9, unit: '', icon: '❓',
        hint: '9 trừ đi mấy thì vẫn giữ nguyên là 9?', explanation: ['9 − 0 = 9 nên số cần điền là 0.'],
      }),
      makeSubSelfQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Hộp có 7 quả dâu. Bé chia hết cả 7 quả cho các bạn. Hỏi trong hộp còn lại bao nhiêu quả dâu?',
        val: 7, unit: 'quả dâu', icon: '🍓',
        hint: 'Chia hết 7 quả tức là 7 − 7.', explanation: ['7 − 7 = 0 quả dâu.'],
      }),
    ];
  }

  // Day 9: Trừ nhanh trên Khung 10
  return [
    makeSubtractionBondQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Khung 10 đang đầy 10 chấm tròn. Gạch bớt 1 chấm tròn. Hỏi còn lại bao nhiêu chấm tròn? (10 − 1 = ?)',
      takenLabel: 'Gạch bớt', remainLabel: 'Còn lại', wholeLabel: 'Khung 10',
      whole: 10, taken: 1, unit: 'chấm', iconTaken: '⭕', iconRemain: '🔵',
      hint: '10 bớt 1 còn 9.', explanation: ['10 − 1 = 9 chấm.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Khung 10 có 10 chấm tròn. Gạch bớt 5 chấm tròn ở hàng dưới. Hỏi còn lại bao nhiêu chấm tròn?',
      takenLabel: 'Hàng dưới', remainLabel: 'Hàng trên', wholeLabel: 'Khung 10',
      whole: 10, taken: 5, unit: 'chấm', iconTaken: '⭕', iconRemain: '🔴',
      hint: 'Bớt cả hàng dưới (5 chấm) thì còn nguyên hàng trên (5 chấm).', explanation: ['10 − 5 = 5 chấm.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Khung 10 có 8 chấm (5 chấm hàng trên, 3 chấm hàng dưới). Lấy bớt 3 chấm hàng dưới thì còn lại bao nhiêu chấm?',
      takenLabel: 'Lấy bớt', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 8, taken: 3, unit: 'chấm', iconTaken: '🔵', iconRemain: '🔴',
      hint: '8 gồm 5 và 3, bớt 3 còn đúng 5!', explanation: ['8 − 3 = 5 chấm.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Khung 10 có 9 chấm (5 chấm hàng trên, 4 chấm hàng dưới). Lấy bớt 4 chấm hàng dưới thì còn lại bao nhiêu chấm?',
      takenLabel: 'Lấy bớt', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 9, taken: 4, unit: 'chấm', iconTaken: '🔵', iconRemain: '🔴',
      hint: '9 gồm 5 và 4, bớt 4 còn đúng 5!', explanation: ['9 − 4 = 5 chấm.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Khung 10 có 7 chấm (5 chấm hàng trên, 2 chấm hàng dưới). Lấy bớt 5 chấm hàng trên thì còn lại bao nhiêu chấm?',
      takenLabel: 'Hàng trên', remainLabel: 'Hàng dưới', wholeLabel: 'Ban đầu',
      whole: 7, taken: 5, unit: 'chấm', iconTaken: '🔴', iconRemain: '🔵',
      hint: '7 gồm 5 và 2, bớt 5 còn 2.', explanation: ['7 − 5 = 2 chấm.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tính nhanh trên Khung 10: 10 − 6 = ?',
      takenLabel: 'Bớt 6', remainLabel: 'Còn lại', wholeLabel: 'Khung 10',
      whole: 10, taken: 6, unit: '', iconTaken: '⭕', iconRemain: '🔵',
      hint: '6 và 4 là cặp Bạn thân của 10.', explanation: ['10 − 6 = 4.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tính nhanh trên Khung 10: 10 − 4 = ?',
      takenLabel: 'Bớt 4', remainLabel: 'Còn lại', wholeLabel: 'Khung 10',
      whole: 10, taken: 4, unit: '', iconTaken: '⭕', iconRemain: '🟢',
      hint: '4 và 6 là cặp Bạn thân của 10.', explanation: ['10 − 4 = 6.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tính nhanh trên Khung 10: 9 − 5 = ?',
      takenLabel: 'Bớt 5', remainLabel: 'Còn lại', wholeLabel: '9 chấm',
      whole: 9, taken: 5, unit: '', iconTaken: '🔴', iconRemain: '🔵',
      hint: '9 gồm 5 và 4.', explanation: ['9 − 5 = 4.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Hai bàn tay có 10 ngón tay. Bé gập xuống 3 ngón tay. Hỏi còn lại bao nhiêu ngón tay đang giơ lên?',
      takenLabel: 'Gập xuống', remainLabel: 'Đang giơ', wholeLabel: 'Hai bàn tay',
      whole: 10, taken: 3, unit: 'ngón tay', iconTaken: '✊', iconRemain: '🖐️',
      hint: '10 trừ 3 bằng mấy?', explanation: ['10 − 3 = 7 ngón tay.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Khung 10 đang đầy 10 chấm. Bé muốn chỉ còn lại 2 chấm thì bé cần lấy bớt đi bao nhiêu chấm?',
      takenLabel: 'Cần lấy bớt', remainLabel: 'Còn lại', wholeLabel: 'Khung 10',
      whole: 10, taken: 8, unknown: 'taken', unit: 'chấm', iconTaken: '❓', iconRemain: '🔵',
      hint: '10 − ? = 2.', explanation: ['10 − 8 = 2 nên cần lấy bớt 8 chấm.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Vỉ trứng có 10 ô đựng đầy trứng. Mẹ lấy ra 7 quả để làm bánh. Hỏi trong vỉ còn lại bao nhiêu quả trứng?',
      takenLabel: 'Làm bánh', remainLabel: 'Còn lại', wholeLabel: 'Vỉ 10 trứng',
      whole: 10, taken: 7, unit: 'quả trứng', iconTaken: '🥚', iconRemain: '🥚',
      hint: '10 − 7 = 3.', explanation: ['10 − 7 = 3 quả trứng.'],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): GIA ĐÌNH SỐ (FACT FAMILIES) & BẢNG TRỪ 10 ('remainder')
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Làm Quen Gia Đình Số — Từ Phép Cộng Suy Ra Phép Trừ',
    topicTag: 'Gia đình số (Phần 1)',
    goals: [
      'Hiểu mối liên hệ giữa phép cộng và phép trừ từ 3 số trong cùng một Gia đình số',
      'Biết từ 1 phép cộng a + b = c suy ra ngay 2 phép trừ c − a = b và c − b = a',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Hoàn Thiện 4 Phép Tính Gia Đình Số (Phạm Vi 5–9)',
    topicTag: 'Gia đình số (Phần 2)',
    goals: [
      'Lập và tính nhanh bộ 4 phép tính cộng – trừ từ 3 số cho trước',
      'Vận dụng Gia đình số để tìm số còn thiếu cực nhanh',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Bảng Trừ Phạm Vi 10 & Kiểm Tra Bằng Phép Cộng',
    topicTag: 'Bảng trừ phạm vi 10',
    goals: [
      'Thuần thục bảng trừ có số bị trừ là 7, 8, 9, 10',
      'Biết dùng phép cộng ngược lại để kiểm tra xem kết quả phép trừ đã đúng chưa',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Trừ Liên Tiếp 2 Bước (a − b − c) & Cộng Trừ Hỗn Hợp',
    topicTag: 'Trừ liên tiếp 2 bước',
    goals: [
      'Tính đúng dãy phép tính trừ liên tiếp từ trái sang phải trong phạm vi 10',
      'Giải các bài toán thực tế có 2 bước bớt đi hoặc thêm rồi bớt đơn giản',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const d = `g1-s3-d${day}`;
  if (day === 11) {
    return [
      makeSubtractionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Gia đình số (3, 4, 7): Biết 3 + 4 = 7. Hãy tính nhanh 7 − 3 = ?',
        takenLabel: 'Số 3', remainLabel: 'Số còn lại', wholeLabel: 'Tổng 7',
        whole: 7, taken: 3, unit: '', iconTaken: '🔵', iconRemain: '❓',
        hint: 'Từ 3 + 4 = 7 suy ra 7 − 3 = 4.', explanation: ['7 − 3 = 4.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Gia đình số (3, 4, 7): Biết 3 + 4 = 7. Hãy tính nhanh 7 − 4 = ?',
        takenLabel: 'Số 4', remainLabel: 'Số còn lại', wholeLabel: 'Tổng 7',
        whole: 7, taken: 4, unit: '', iconTaken: '🟢', iconRemain: '❓',
        hint: 'Từ 3 + 4 = 7 suy ra 7 − 4 = 3.', explanation: ['7 − 4 = 3.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Gia đình số (2, 6, 8): Biết 2 + 6 = 8. Tính ngay 8 − 6 = ?',
        takenLabel: 'Số 6', remainLabel: 'Số còn lại', wholeLabel: 'Tổng 8',
        whole: 8, taken: 6, unit: '', iconTaken: '🟠', iconRemain: '❓',
        hint: '2 + 6 = 8 nên 8 − 6 = 2.', explanation: ['8 − 6 = 2.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Gia đình số (3, 5, 8): Biết 3 + 5 = 8. Tính ngay 8 − 3 = ?',
        takenLabel: 'Số 3', remainLabel: 'Số còn lại', wholeLabel: 'Tổng 8',
        whole: 8, taken: 3, unit: '', iconTaken: '🟣', iconRemain: '❓',
        hint: '3 + 5 = 8 nên 8 − 3 = 5.', explanation: ['8 − 3 = 5.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Gia đình số (4, 5, 9): Biết 4 + 5 = 9. Tính ngay 9 − 5 = ?',
        takenLabel: 'Số 5', remainLabel: 'Số còn lại', wholeLabel: 'Tổng 9',
        whole: 9, taken: 5, unit: '', iconTaken: '🔴', iconRemain: '❓',
        hint: '4 + 5 = 9 nên 9 − 5 = 4.', explanation: ['9 − 5 = 4.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Biết 2 + 7 = 9. Tính nhanh 9 − 7 = ?',
        takenLabel: 'Số 7', remainLabel: 'Kết quả', wholeLabel: 'Tổng 9',
        whole: 9, taken: 7, unit: '', iconTaken: '🔵', iconRemain: '❓',
        hint: 'Dùng Gia đình số (2, 7, 9).', explanation: ['9 − 7 = 2.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Biết 6 + 4 = 10. Tính nhanh 10 − 6 = ?',
        takenLabel: 'Số 6', remainLabel: 'Kết quả', wholeLabel: 'Tổng 10',
        whole: 10, taken: 6, unit: '', iconTaken: '🟢', iconRemain: '❓',
        hint: 'Dùng Gia đình số (4, 6, 10).', explanation: ['10 − 6 = 4.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Biết 3 + 7 = 10. Tính nhanh 10 − 3 = ?',
        takenLabel: 'Số 3', remainLabel: 'Kết quả', wholeLabel: 'Tổng 10',
        whole: 10, taken: 3, unit: '', iconTaken: '🟠', iconRemain: '❓',
        hint: 'Dùng Gia đình số (3, 7, 10).', explanation: ['10 − 3 = 7.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Có 4 quả táo đỏ và 5 quả táo xanh, tất cả là 9 quả. Nếu lấy hết 4 quả táo đỏ ra thì còn lại mấy quả táo xanh?',
        takenLabel: 'Táo đỏ', remainLabel: 'Táo xanh', wholeLabel: 'Tổng 9 quả',
        whole: 9, taken: 4, unit: 'quả táo', iconTaken: '🍎', iconRemain: '🍏',
        hint: '9 − 4 = 5.', explanation: ['9 − 4 = 5 quả táo.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Trong Gia đình số (2, 8, 10), biết 2 + 8 = 10 và 10 − 2 = 8. Vậy 10 − 8 bằng bao nhiêu?',
        takenLabel: 'Số 8', remainLabel: 'Kết quả', wholeLabel: 'Tổng 10',
        whole: 10, taken: 8, unit: '', iconTaken: '🔵', iconRemain: '❓',
        hint: 'Số còn lại trong Gia đình số (2, 8, 10) là 2.', explanation: ['10 − 8 = 2.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Trong bình có 10 bông hoa gồm 3 bông cúc và 7 bông hồng. Nếu lấy ra 7 bông hồng thì còn lại bao nhiêu bông cúc?',
        takenLabel: 'Hoa hồng', remainLabel: 'Hoa cúc', wholeLabel: 'Tổng 10 bông',
        whole: 10, taken: 7, unit: 'bông cúc', iconTaken: '🌹', iconRemain: '🌼',
        hint: '10 − 7 = 3.', explanation: ['10 − 7 = 3 bông cúc.'],
      }),
    ];
  }

  if (day === 12) {
    return [
      makeSubtractionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Từ 3 số (2, 4, 6), biết 2 + 4 = 6. Vậy 6 − 2 bằng mấy?',
        takenLabel: 'Số 2', remainLabel: 'Kết quả', wholeLabel: 'Tổng 6',
        whole: 6, taken: 2, unit: '', iconTaken: '🔵', iconRemain: '❓',
        hint: '2 + 4 = 6 nên 6 − 2 = 4.', explanation: ['6 − 2 = 4.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Từ 3 số (1, 5, 6), biết 1 + 5 = 6. Vậy 6 − 5 bằng mấy?',
        takenLabel: 'Số 5', remainLabel: 'Kết quả', wholeLabel: 'Tổng 6',
        whole: 6, taken: 5, unit: '', iconTaken: '🟢', iconRemain: '❓',
        hint: '1 + 5 = 6 nên 6 − 5 = 1.', explanation: ['6 − 5 = 1.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Hoàn thiện Gia đình số (2, 5, 7): Đã có 2 + 5 = 7 và 5 + 2 = 7. Tính 7 − 5 = ?',
        takenLabel: 'Số 5', remainLabel: 'Kết quả', wholeLabel: 'Tổng 7',
        whole: 7, taken: 5, unit: '', iconTaken: '🟠', iconRemain: '❓',
        hint: '7 − 5 = 2.', explanation: ['7 − 5 = 2.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Hoàn thiện Gia đình số (1, 7, 8): Tính 8 − 7 = ?',
        takenLabel: 'Số 7', remainLabel: 'Kết quả', wholeLabel: 'Tổng 8',
        whole: 8, taken: 7, unit: '', iconTaken: '🟣', iconRemain: '❓',
        hint: '1 + 7 = 8 nên 8 − 7 = 1.', explanation: ['8 − 7 = 1.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Hoàn thiện Gia đình số (3, 6, 9): Tính 9 − 6 = ?',
        takenLabel: 'Số 6', remainLabel: 'Kết quả', wholeLabel: 'Tổng 9',
        whole: 9, taken: 6, unit: '', iconTaken: '🔴', iconRemain: '❓',
        hint: '3 + 6 = 9 nên 9 − 6 = 3.', explanation: ['9 − 6 = 3.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tìm số còn thiếu trong Gia đình số (4, ?, 9): biết 9 − 4 = ?',
        takenLabel: 'Số 4', remainLabel: 'Số thiếu', wholeLabel: 'Tổng 9',
        whole: 9, taken: 4, unit: '', iconTaken: '🔵', iconRemain: '❓',
        hint: '4 + 5 = 9.', explanation: ['9 − 4 = 5.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tìm số còn thiếu trong Gia đình số (?, 2, 9): biết 9 − 2 = ?',
        takenLabel: 'Số 2', remainLabel: 'Số thiếu', wholeLabel: 'Tổng 9',
        whole: 9, taken: 2, unit: '', iconTaken: '🟢', iconRemain: '❓',
        hint: '7 + 2 = 9.', explanation: ['9 − 2 = 7.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Biết ? − 3 = 5. Hỏi số ban đầu trước khi bớt 3 là số nào?',
        takenLabel: 'Đã bớt', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 8, taken: 3, unknown: 'whole', unit: '', iconTaken: '🟠', iconRemain: '🔵',
        hint: 'Dùng phép cộng trong Gia đình số: 3 + 5 = ?', explanation: ['3 + 5 = 8 nên 8 − 3 = 5.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Biết ? − 4 = 5. Hỏi số ban đầu trước khi bớt 4 là số nào?',
        takenLabel: 'Đã bớt', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 9, taken: 4, unknown: 'whole', unit: '', iconTaken: '🟡', iconRemain: '🟢',
        hint: 'Gộp 4 và 5 lại để tìm số ban đầu.', explanation: ['4 + 5 = 9 nên 9 − 4 = 5.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Sau khi ăn 2 quả táo, trên đĩa còn lại 6 quả táo. Hỏi lúc đầu trên đĩa có bao nhiêu quả táo?',
        takenLabel: 'Đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Lúc đầu',
        whole: 8, taken: 2, unknown: 'whole', unit: 'quả táo', iconTaken: '🍎', iconRemain: '🍏',
        hint: 'Lúc đầu = Đã ăn + Còn lại = 2 + 6.', explanation: ['2 + 6 = 8 quả táo.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Sau khi bé tặng bạn 4 viên bi, bé còn lại 6 viên bi. Hỏi lúc đầu bé có tất cả bao nhiêu viên bi?',
        takenLabel: 'Tặng bạn', remainLabel: 'Còn lại', wholeLabel: 'Lúc đầu',
        whole: 10, taken: 4, unknown: 'whole', unit: 'viên bi', iconTaken: '🔵', iconRemain: '🔮',
        hint: 'Gộp số bi tặng bạn (4) và số bi còn lại (6).', explanation: ['4 + 6 = 10 viên bi.'],
      }),
    ];
  }

  if (day === 13) {
    return [
      makeSubtractionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Bảng trừ 10: Tính nhanh 10 − 9 = ?',
        takenLabel: 'Bớt 9', remainLabel: 'Còn lại', wholeLabel: 'Tổng 10',
        whole: 10, taken: 9, unit: '', iconTaken: '🔴', iconRemain: '🔵',
        hint: '9 + 1 = 10 nên 10 − 9 = 1.', explanation: ['10 − 9 = 1.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Bảng trừ 9: Tính nhanh 9 − 8 = ?',
        takenLabel: 'Bớt 8', remainLabel: 'Còn lại', wholeLabel: 'Tổng 9',
        whole: 9, taken: 8, unit: '', iconTaken: '🟠', iconRemain: '🟢',
        hint: '8 + 1 = 9 nên 9 − 8 = 1.', explanation: ['9 − 8 = 1.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bảng trừ 10: Tính nhanh 10 − 6 = ?',
        takenLabel: 'Bớt 6', remainLabel: 'Còn lại', wholeLabel: 'Tổng 10',
        whole: 10, taken: 6, unit: '', iconTaken: '🟣', iconRemain: '🔵',
        hint: 'Kiểm tra bằng phép cộng: 6 + 4 = 10.', explanation: ['10 − 6 = 4.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bảng trừ 9: Tính nhanh 9 − 7 = ?',
        takenLabel: 'Bớt 7', remainLabel: 'Còn lại', wholeLabel: 'Tổng 9',
        whole: 9, taken: 7, unit: '', iconTaken: '🟡', iconRemain: '🟢',
        hint: 'Kiểm tra bằng phép cộng: 7 + 2 = 9.', explanation: ['9 − 7 = 2.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bảng trừ 8: Tính nhanh 8 − 3 = ?',
        takenLabel: 'Bớt 3', remainLabel: 'Còn lại', wholeLabel: 'Tổng 8',
        whole: 8, taken: 3, unit: '', iconTaken: '🟠', iconRemain: '🔵',
        hint: 'Kiểm tra bằng phép cộng: 3 + 5 = 8.', explanation: ['8 − 3 = 5.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính nhanh: 10 − 3 = ?',
        takenLabel: 'Bớt 3', remainLabel: 'Còn lại', wholeLabel: 'Tổng 10',
        whole: 10, taken: 3, unit: '', iconTaken: '🔴', iconRemain: '🟢',
        hint: '3 + 7 = 10.', explanation: ['10 − 3 = 7.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính nhanh: 8 − 6 = ?',
        takenLabel: 'Bớt 6', remainLabel: 'Còn lại', wholeLabel: 'Tổng 8',
        whole: 8, taken: 6, unit: '', iconTaken: '🟣', iconRemain: '🔵',
        hint: '6 + 2 = 8.', explanation: ['8 − 6 = 2.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính nhanh: 7 − 3 = ?',
        takenLabel: 'Bớt 3', remainLabel: 'Còn lại', wholeLabel: 'Tổng 7',
        whole: 7, taken: 3, unit: '', iconTaken: '🟠', iconRemain: '🟢',
        hint: '3 + 4 = 7.', explanation: ['7 − 3 = 4.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Cửa hàng có 10 chiếc mũ, buổi sáng đã bán được 4 chiếc. Hỏi cửa hàng còn lại bao nhiêu chiếc mũ?',
        takenLabel: 'Đã bán', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 10, taken: 4, unit: 'chiếc mũ', iconTaken: '🧢', iconRemain: '🎩',
        hint: '10 − 4 = 6.', explanation: ['10 − 4 = 6 chiếc mũ.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Hai phép trừ có cùng kết quả: Biết 9 − 4 = 5. Vậy 10 − ? cũng bằng 5?',
        takenLabel: 'Số cần tìm', remainLabel: 'Kết quả 5', wholeLabel: 'Tổng 10',
        whole: 10, taken: 5, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🔵',
        hint: '10 trừ mấy bằng 5?', explanation: ['10 − 5 = 5 nên số cần tìm là 5.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Hai phép trừ có cùng kết quả: Biết 8 − 2 = 6. Vậy 10 − ? cũng bằng 6?',
        takenLabel: 'Số cần tìm', remainLabel: 'Kết quả 6', wholeLabel: 'Tổng 10',
        whole: 10, taken: 4, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🟢',
        hint: '10 trừ mấy bằng 6?', explanation: ['10 − 4 = 6 nên số cần tìm là 4.'],
      }),
    ];
  }

  // Day 14: Trừ liên tiếp 2 bước (a - b - c)
  return [
    makeTwoStepSubQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Tính từ trái sang phải: 7 − 2 − 1 = ?',
      labels: ['Bớt 2', 'Bớt 1', 'Còn lại'], values: [2, 1, 4], icons: ['🟠', '🟡', '❓'],
      wholeLabel: 'Ban đầu 7', unit: '',
      hint: '7 − 2 = 5, rồi 5 − 1 = 4.', explanation: ['7 − 2 − 1 = 5 − 1 = 4.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Tính từ trái sang phải: 8 − 3 − 2 = ?',
      labels: ['Bớt 3', 'Bớt 2', 'Còn lại'], values: [3, 2, 3], icons: ['🟠', '🟡', '❓'],
      wholeLabel: 'Ban đầu 8', unit: '',
      hint: '8 − 3 = 5, rồi 5 − 2 = 3.', explanation: ['8 − 3 − 2 = 5 − 2 = 3.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Tính phép trừ liên tiếp: 10 − 4 − 2 = ?',
      labels: ['Bớt 4', 'Bớt 2', 'Còn lại'], values: [4, 2, 4], icons: ['🔴', '🟠', '❓'],
      wholeLabel: 'Ban đầu 10', unit: '',
      hint: '10 − 4 = 6, rồi 6 − 2 = 4.', explanation: ['10 − 4 − 2 = 6 − 2 = 4.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Tính phép trừ liên tiếp: 9 − 3 − 3 = ?',
      labels: ['Bớt 3', 'Bớt 3', 'Còn lại'], values: [3, 3, 3], icons: ['🟣', '🟠', '❓'],
      wholeLabel: 'Ban đầu 9', unit: '',
      hint: '9 − 3 = 6, rồi 6 − 3 = 3.', explanation: ['9 − 3 − 3 = 6 − 3 = 3.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Trên cây có 10 quả táo. Sáng mẹ hái 3 quả, chiều mẹ hái thêm 2 quả. Hỏi trên cây còn lại bao nhiêu quả táo?',
      labels: ['Hái sáng', 'Hái chiều', 'Còn lại'], values: [3, 2, 5], icons: ['🍎', '🍎', '❓'],
      wholeLabel: 'Ban đầu', unit: 'quả táo',
      hint: '10 − 3 = 7, rồi 7 − 2 = 5.', explanation: ['10 − 3 − 2 = 5 quả táo.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 10 − 5 − 2 = ?',
      labels: ['Bớt 5', 'Bớt 2', 'Còn lại'], values: [5, 2, 3], icons: ['🔵', '🟢', '❓'],
      wholeLabel: 'Ban đầu 10', unit: '',
      hint: '10 − 5 = 5, rồi 5 − 2 = 3.', explanation: ['10 − 5 − 2 = 3.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 9 − 2 − 4 = ?',
      labels: ['Bớt 2', 'Bớt 4', 'Còn lại'], values: [2, 4, 3], icons: ['🟠', '🔴', '❓'],
      wholeLabel: 'Ban đầu 9', unit: '',
      hint: '9 − 2 = 7, rồi 7 − 4 = 3.', explanation: ['9 − 2 − 4 = 3.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Tính nhanh: 8 − 1 − 4 = ?',
      labels: ['Bớt 1', 'Bớt 4', 'Còn lại'], values: [1, 4, 3], icons: ['🟡', '🟢', '❓'],
      wholeLabel: 'Ban đầu 8', unit: '',
      hint: '8 − 1 = 7, rồi 7 − 4 = 3.', explanation: ['8 − 1 − 4 = 3.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Trên xe buýt có 10 bạn. Trạm 1 có 3 bạn xuống xe, trạm 2 có 4 bạn xuống xe. Hỏi trên xe còn lại bao nhiêu bạn?',
      labels: ['Xuống trạm 1', 'Xuống trạm 2', 'Còn lại'], values: [3, 4, 3], icons: ['👦', '👧', '❓'],
      wholeLabel: 'Ban đầu', unit: 'bạn',
      hint: '10 − 3 = 7, rồi 7 − 4 = 3.', explanation: ['10 − 3 − 4 = 3 bạn.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Hộp có 9 chiếc bánh. Bé ăn 2 chiếc và tặng em 3 chiếc. Hỏi trong hộp còn lại bao nhiêu chiếc bánh?',
      labels: ['Bé ăn', 'Tặng em', 'Còn lại'], values: [2, 3, 4], icons: ['🍪', '🧁', '❓'],
      wholeLabel: 'Ban đầu', unit: 'chiếc bánh',
      hint: '9 − 2 = 7, rồi 7 − 3 = 4.', explanation: ['9 − 2 − 3 = 4 chiếc bánh.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Bé có 10 cái kẹo. Bé cho Lan 4 cái và cho Minh 4 cái. Hỏi bé còn lại bao nhiêu cái kẹo?',
      labels: ['Cho Lan', 'Cho Minh', 'Còn lại'], values: [4, 4, 2], icons: ['🍬', '🍭', '❓'],
      wholeLabel: 'Ban đầu', unit: 'cái kẹo',
      hint: 'Cho cả hai bạn 4 + 4 = 8 cái. Còn lại 10 − 8.', explanation: ['10 − 4 − 4 = 2 cái kẹo.'],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): TOÁN ĐỐ CÒN LẠI, HƠN–KÉM & TỔNG ÔN ('measurement')
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Câu Chuyện Toán Học — Còn Lại Bao Nhiêu?',
    topicTag: 'Toán đố còn lại',
    goals: [
      'Nhận diện từ khóa "còn lại", "bay đi", "cho đi", "đã ăn" để chọn đúng phép trừ',
      'Vẽ Sơ đồ thanh Phần – Tổng và tính chính xác trong phạm vi 10',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Câu Chuyện Toán Học — Nhiều Hơn, Ít Hơn Bao Nhiêu?',
    topicTag: 'Toán đố hơn kém',
    goals: [
      'Dùng phép trừ để tìm phần nhiều hơn hoặc ít hơn giữa hai nhóm đồ vật',
      'Đọc và hiểu Sơ đồ thanh So sánh chuẩn Singapore',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Câu Chuyện Toán Học — Tìm Số Bé Hơn ("Ít Hơn ... Đơn Vị")',
    topicTag: 'Toán đố ít hơn',
    goals: [
      'Hiểu dạng toán so sánh: biết số lớn và phần ít hơn, dùng phép trừ để tìm số bé',
      'Phân biệt rõ "nhiều hơn" (cộng) và "ít hơn" (trừ) ở trình độ Lớp 1',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn Chặng 3 — Vui Học Phép Trừ & Gia Đình Số',
    topicTag: 'Tổng ôn Chặng 3',
    goals: [
      'Ôn tập tổng hợp cả 4 trụ cột Chặng 3: Tách bớt, Đếm lùi & số 0, Gia đình số, Toán đố so sánh',
      'Sẵn sàng tự tin bước vào Ngày 20 Kiểm tra Toàn bộ Chặng 3',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const d = `g1-s3-d${day}`;
  if (day === 16) {
    return [
      makeSubtractionBondQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Trong sân có 8 con gà. Có 3 con gà chạy vào chuồng. Hỏi ngoài sân còn lại bao nhiêu con gà?',
        takenLabel: 'Vào chuồng', remainLabel: 'Ngoài sân', wholeLabel: 'Ban đầu',
        whole: 8, taken: 3, unit: 'con gà', iconTaken: '🐔', iconRemain: '🐤',
        hint: '8 − 3 = 5.', explanation: ['8 − 3 = 5 con gà.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé An có 9 chiếc bút màu. Bé cho em mượn 4 chiếc. Hỏi bé An còn lại bao nhiêu chiếc bút màu?',
        takenLabel: 'Cho mượn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 9, taken: 4, unit: 'chiếc bút', iconTaken: '🖍️', iconRemain: '✏️',
        hint: '9 − 4 = 5.', explanation: ['9 − 4 = 5 chiếc bút.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Mẹ mua 10 quả lê. Cả nhà đã ăn hết 6 quả lê. Hỏi còn lại bao nhiêu quả lê?',
        takenLabel: 'Đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 10, taken: 6, unit: 'quả lê', iconTaken: '🍐', iconRemain: '🍐',
        hint: '10 − 6 = 4.', explanation: ['10 − 6 = 4 quả lê.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Trên ao có 7 chú vịt. Có 2 chú vịt lên bờ. Hỏi dưới ao còn lại bao nhiêu chú vịt?',
        takenLabel: 'Lên bờ', remainLabel: 'Dưới ao', wholeLabel: 'Ban đầu',
        whole: 7, taken: 2, unit: 'chú vịt', iconTaken: '🦆', iconRemain: '🦆',
        hint: '7 − 2 = 5.', explanation: ['7 − 2 = 5 chú vịt.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé Lan gấp được 10 chiếc thuyền giấy. Bé thả xuống nước 3 chiếc. Hỏi bé Lan còn giữ bao nhiêu chiếc thuyền giấy?',
        takenLabel: 'Thả nước', remainLabel: 'Còn giữ', wholeLabel: 'Ban đầu',
        whole: 10, taken: 3, unit: 'chiếc thuyền', iconTaken: '⛵', iconRemain: '🚤',
        hint: '10 − 3 = 7.', explanation: ['10 − 3 = 7 chiếc thuyền.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tủ sách có 9 quyển truyện. Bé mang đi học 2 quyển. Hỏi trong tủ còn lại bao nhiêu quyển truyện?',
        takenLabel: 'Mang đi học', remainLabel: 'Còn lại', wholeLabel: 'Trong tủ',
        whole: 9, taken: 2, unit: 'quyển truyện', iconTaken: '📘', iconRemain: '📚',
        hint: '9 − 2 = 7.', explanation: ['9 − 2 = 7 quyển truyện.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bãi cỏ có 10 chú thỏ. Có 5 chú thỏ chạy vào hang. Hỏi trên bãi cỏ còn lại bao nhiêu chú thỏ?',
        takenLabel: 'Vào hang', remainLabel: 'Trên bãi cỏ', wholeLabel: 'Ban đầu',
        whole: 10, taken: 5, unit: 'chú thỏ', iconTaken: '🐰', iconRemain: '🐰',
        hint: '10 − 5 = 5.', explanation: ['10 − 5 = 5 chú thỏ.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bé Hùng có 8 chiếc ô tô đồ chơi. Bé cất vào hộp 5 chiếc. Hỏi bên ngoài còn lại bao nhiêu chiếc ô tô?',
        takenLabel: 'Cất vào hộp', remainLabel: 'Bên ngoài', wholeLabel: 'Ban đầu',
        whole: 8, taken: 5, unit: 'chiếc ô tô', iconTaken: '🚗', iconRemain: '🚕',
        hint: '8 − 5 = 3.', explanation: ['8 − 5 = 3 chiếc ô tô.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Lọ hoa có 9 bông hoa cúc. Có 3 bông bị héo nên mẹ bỏ đi. Hỏi lọ hoa còn lại bao nhiêu bông hoa tươi?',
        takenLabel: 'Bỏ đi', remainLabel: 'Hoa tươi', wholeLabel: 'Ban đầu',
        whole: 9, taken: 3, unit: 'bông hoa', iconTaken: '🌼', iconRemain: '🌻',
        hint: '9 − 3 = 6.', explanation: ['9 − 3 = 6 bông hoa.'],
      }),
      makeSubtractionBondQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Đĩa có 10 cái bánh. Cả nhà ăn một số cái nên còn lại 2 cái. Hỏi cả nhà đã ăn bao nhiêu cái bánh?',
        takenLabel: 'Đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
        whole: 10, taken: 8, unknown: 'taken', unit: 'cái bánh', iconTaken: '❓', iconRemain: '🍪',
        hint: '10 − 2 = 8.', explanation: ['10 − 2 = 8 cái bánh.'],
      }),
      makeTwoStepSubQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Mẹ hái 10 quả cam. Mẹ biếu bà 4 quả và cho bác 3 quả. Hỏi mẹ còn lại bao nhiêu quả cam?',
        labels: ['Biếu bà', 'Cho bác', 'Còn lại'], values: [4, 3, 3], icons: ['🍊', '🍊', '❓'],
        wholeLabel: 'Ban đầu', unit: 'quả cam',
        hint: '10 − 4 = 6, rồi 6 − 3 = 3.', explanation: ['10 − 4 − 3 = 3 quả cam.'],
      }),
    ];
  }

  if (day === 17) {
    return [
      makeComparisonSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé Bi có 7 viên bi, bé Bo có 4 viên bi. Hỏi bé Bi có nhiều hơn bé Bo bao nhiêu viên bi?',
        longerLabel: 'Bé Bi', shorterLabel: 'Bé Bo', longerVal: 7, shorterVal: 4,
        unknown: 'diff', unit: 'viên bi', iconLonger: '🔮', iconShorter: '🔵',
        hint: 'Lấy số bi của Bi trừ số bi của Bo: 7 − 4.', explanation: ['7 − 4 = 3 viên bi.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Giỏ cam có 8 quả, giỏ táo có 5 quả. Hỏi giỏ cam có nhiều hơn giỏ táo bao nhiêu quả?',
        longerLabel: 'Giỏ cam', shorterLabel: 'Giỏ táo', longerVal: 8, shorterVal: 5,
        unknown: 'diff', unit: 'quả', iconLonger: '🍊', iconShorter: '🍎',
        hint: '8 − 5 = 3.', explanation: ['8 − 5 = 3 quả.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé Lan hái được 9 bông hoa, bé Mai hái được 6 bông hoa. Hỏi bé Mai hái ít hơn bé Lan bao nhiêu bông hoa?',
        longerLabel: 'Bé Lan', shorterLabel: 'Bé Mai', longerVal: 9, shorterVal: 6,
        unknown: 'diff', unit: 'bông hoa', iconLonger: '🌹', iconShorter: '🌼',
        hint: '9 − 6 = 3.', explanation: ['9 − 6 = 3 bông hoa.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Tổ 1 có 10 bạn, tổ 2 có 7 bạn. Hỏi tổ 1 có nhiều hơn tổ 2 bao nhiêu bạn?',
        longerLabel: 'Tổ 1', shorterLabel: 'Tổ 2', longerVal: 10, shorterVal: 7,
        unknown: 'diff', unit: 'bạn', iconLonger: '👦', iconShorter: '👧',
        hint: '10 − 7 = 3.', explanation: ['10 − 7 = 3 bạn.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bác nông dân nuôi 9 con gà và 4 con vịt. Hỏi số con gà nhiều hơn số con vịt bao nhiêu con?',
        longerLabel: 'Con gà', shorterLabel: 'Con vịt', longerVal: 9, shorterVal: 4,
        unknown: 'diff', unit: 'con', iconLonger: '🐔', iconShorter: '🦆',
        hint: '9 − 4 = 5.', explanation: ['9 − 4 = 5 con.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Hộp đỏ có 10 chiếc bút chì, hộp xanh có 6 chiếc bút chì. Hỏi hộp xanh có ít hơn hộp đỏ bao nhiêu chiếc bút chì?',
        longerLabel: 'Hộp đỏ', shorterLabel: 'Hộp xanh', longerVal: 10, shorterVal: 6,
        unknown: 'diff', unit: 'chiếc bút', iconLonger: '✏️', iconShorter: '🖍️',
        hint: '10 − 6 = 4.', explanation: ['10 − 6 = 4 chiếc bút.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Anh Hai có 8 quyển vở, em Út có 3 quyển vở. Hỏi anh Hai có nhiều hơn em Út bao nhiêu quyển vở?',
        longerLabel: 'Anh Hai', shorterLabel: 'Em Út', longerVal: 8, shorterVal: 3,
        unknown: 'diff', unit: 'quyển vở', iconLonger: '📘', iconShorter: '📓',
        hint: '8 − 3 = 5.', explanation: ['8 − 3 = 5 quyển vở.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Cành trên có 10 chú chim, cành dưới có 4 chú chim. Hỏi cành dưới có ít hơn cành trên bao nhiêu chú chim?',
        longerLabel: 'Cành trên', shorterLabel: 'Cành dưới', longerVal: 10, shorterVal: 4,
        unknown: 'diff', unit: 'chú chim', iconLonger: '🐦', iconShorter: '🐤',
        hint: '10 − 4 = 6.', explanation: ['10 − 4 = 6 chú chim.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Đĩa A có 7 quả dâu, đĩa B có 2 quả dâu. Hỏi đĩa A có nhiều hơn đĩa B bao nhiêu quả dâu?',
        longerLabel: 'Đĩa A', shorterLabel: 'Đĩa B', longerVal: 7, shorterVal: 2,
        unknown: 'diff', unit: 'quả dâu', iconLonger: '🍓', iconShorter: '🍓',
        hint: '7 − 2 = 5.', explanation: ['7 − 2 = 5 quả dâu.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Tháp của Nam cao 10 khối, tháp của Minh cao 8 khối. Cần xếp thêm bao nhiêu khối vào tháp của Minh để hai tháp cao bằng nhau?',
        longerLabel: 'Tháp Nam', shorterLabel: 'Tháp Minh', longerVal: 10, shorterVal: 8,
        unknown: 'diff', unit: 'khối', iconLonger: '🧱', iconShorter: '🟦',
        hint: '10 − 8 = 2.', explanation: ['10 − 8 = 2 khối.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Giỏ A có 9 quả bóng, giỏ B có 5 quả bóng. Cần bỏ thêm bao nhiêu quả bóng vào giỏ B để hai giỏ có số bóng bằng nhau?',
        longerLabel: 'Giỏ A', shorterLabel: 'Giỏ B', longerVal: 9, shorterVal: 5,
        unknown: 'diff', unit: 'quả bóng', iconLonger: '⚽', iconShorter: '🏀',
        hint: '9 − 5 = 4.', explanation: ['9 − 5 = 4 quả bóng.'],
      }),
    ];
  }

  if (day === 18) {
    return [
      makeComparisonSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé An có 7 cái kẹo. Bé Bình có ít hơn bé An 2 cái kẹo. Hỏi bé Bình có bao nhiêu cái kẹo?',
        longerLabel: 'Bé An', shorterLabel: 'Bé Bình', longerVal: 7, shorterVal: 5,
        unknown: 'shorter', unit: 'cái kẹo', iconLonger: '🍬', iconShorter: '❓',
        hint: 'Ít hơn 2 cái nghĩa là lấy số kẹo của An trừ đi 2: 7 − 2.', explanation: ['7 − 2 = 5 cái kẹo.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Chị Hoa có 8 bông hoa. Em Na có ít hơn chị Hoa 3 bông hoa. Hỏi em Na có bao nhiêu bông hoa?',
        longerLabel: 'Chị Hoa', shorterLabel: 'Em Na', longerVal: 8, shorterVal: 5,
        unknown: 'shorter', unit: 'bông hoa', iconLonger: '🌸', iconShorter: '❓',
        hint: '8 − 3 = 5.', explanation: ['8 − 3 = 5 bông hoa.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Hộp xanh có 9 chiếc bút chì. Hộp đỏ có ít hơn hộp xanh 4 chiếc. Hỏi hộp đỏ có bao nhiêu chiếc bút chì?',
        longerLabel: 'Hộp xanh', shorterLabel: 'Hộp đỏ', longerVal: 9, shorterVal: 5,
        unknown: 'shorter', unit: 'chiếc bút', iconLonger: '✏️', iconShorter: '❓',
        hint: '9 − 4 = 5.', explanation: ['9 − 4 = 5 chiếc bút.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Khay trên có 10 chiếc bánh. Khay dưới có ít hơn khay trên 3 chiếc bánh. Hỏi khay dưới có bao nhiêu chiếc bánh?',
        longerLabel: 'Khay trên', shorterLabel: 'Khay dưới', longerVal: 10, shorterVal: 7,
        unknown: 'shorter', unit: 'chiếc bánh', iconLonger: '🧁', iconShorter: '❓',
        hint: '10 − 3 = 7.', explanation: ['10 − 3 = 7 chiếc bánh.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bác nuôi 10 con gà. Số con vịt ít hơn số con gà 4 con. Hỏi bác nuôi bao nhiêu con vịt?',
        longerLabel: 'Con gà', shorterLabel: 'Con vịt', longerVal: 10, shorterVal: 6,
        unknown: 'shorter', unit: 'con vịt', iconLonger: '🐔', iconShorter: '❓',
        hint: '10 − 4 = 6.', explanation: ['10 − 4 = 6 con vịt.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tuần trước bé đọc 8 trang sách. Tuần này bé đọc ít hơn tuần trước 2 trang. Hỏi tuần này bé đọc bao nhiêu trang sách?',
        longerLabel: 'Tuần trước', shorterLabel: 'Tuần này', longerVal: 8, shorterVal: 6,
        unknown: 'shorter', unit: 'trang', iconLonger: '📖', iconShorter: '❓',
        hint: '8 − 2 = 6.', explanation: ['8 − 2 = 6 trang.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Rổ táo có 9 quả. Rổ cam có ít hơn rổ táo 5 quả. Hỏi rổ cam có bao nhiêu quả?',
        longerLabel: 'Rổ táo', shorterLabel: 'Rổ cam', longerVal: 9, shorterVal: 4,
        unknown: 'shorter', unit: 'quả', iconLonger: '🍎', iconShorter: '❓',
        hint: '9 − 5 = 4.', explanation: ['9 − 5 = 4 quả.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Đoàn tàu A có 10 toa. Đoàn tàu B có ít hơn đoàn tàu A 6 toa. Hỏi đoàn tàu B có bao nhiêu toa?',
        longerLabel: 'Tàu A', shorterLabel: 'Tàu B', longerVal: 10, shorterVal: 4,
        unknown: 'shorter', unit: 'toa', iconLonger: '🚆', iconShorter: '❓',
        hint: '10 − 6 = 4.', explanation: ['10 − 6 = 4 toa.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bé Tí có 7 viên bi. Bé Tèo có ít hơn bé Tí 4 viên bi. Hỏi bé Tèo có bao nhiêu viên bi?',
        longerLabel: 'Bé Tí', shorterLabel: 'Bé Tèo', longerVal: 7, shorterVal: 3,
        unknown: 'shorter', unit: 'viên bi', iconLonger: '🔮', iconShorter: '❓',
        hint: '7 − 4 = 3.', explanation: ['7 − 4 = 3 viên bi.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Bình lớn có 10 bông hoa. Bình nhỏ có ít hơn bình lớn 7 bông hoa. Hỏi bình nhỏ có bao nhiêu bông hoa?',
        longerLabel: 'Bình lớn', shorterLabel: 'Bình nhỏ', longerVal: 10, shorterVal: 3,
        unknown: 'shorter', unit: 'bông hoa', iconLonger: '🌹', iconShorter: '❓',
        hint: '10 − 7 = 3.', explanation: ['10 − 7 = 3 bông hoa.'],
      }),
      makeComparisonSubQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Kệ trên có 9 quyển sách. Kệ dưới có ít hơn kệ trên 6 quyển sách. Hỏi kệ dưới có bao nhiêu quyển sách?',
        longerLabel: 'Kệ trên', shorterLabel: 'Kệ dưới', longerVal: 9, shorterVal: 3,
        unknown: 'shorter', unit: 'quyển sách', iconLonger: '📚', iconShorter: '❓',
        hint: '9 − 6 = 3.', explanation: ['9 − 6 = 3 quyển sách.'],
      }),
    ];
  }

  // Day 19: Tổng ôn Chặng 3 — Vui học Phép trừ & Gia đình số
  return [
    makeSubtractionBondQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Ôn tập Tuần 1: Trên đĩa có 8 quả táo, bé ăn mất 3 quả. Hỏi trên đĩa còn lại bao nhiêu quả táo?',
      takenLabel: 'Đã ăn', remainLabel: 'Còn lại', wholeLabel: 'Ban đầu',
      whole: 8, taken: 3, unit: 'quả táo', iconTaken: '🍎', iconRemain: '🍏',
      hint: '8 − 3 = 5.', explanation: ['8 − 3 = 5 quả táo.'],
    }),
    makeCountBackQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Ôn tập Tuần 2: Chú ếch ở vạch số 9 và nhảy lùi 3 bước trên trục số. Chú ếch dừng ở số mấy?',
      start: 9, subSteps: 3, icon: '🐸', hint: '9 → 8 → 7 → 6.', explanation: ['9 − 3 = 6.'],
    }),
    makeSubZeroQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Ôn tập Trừ với 0: Hộp có 7 cái bánh, chưa ai ăn cái nào (0 cái). Hỏi trong hộp còn bao nhiêu cái bánh?',
      val: 7, labelStart: 'Trong hộp', unit: 'cái bánh', icon: '🍪',
      hint: '7 − 0 = 7.', explanation: ['7 − 0 = 7 cái bánh.'],
    }),
    makeSubSelfQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Ôn tập Trừ hết: Trên cành có 6 chú chim, cả 6 chú chim cùng bay đi. Hỏi còn lại mấy chú chim?',
      val: 6, unit: 'chú chim', icon: '🐦',
      hint: '6 − 6 = 0.', explanation: ['6 − 6 = 0 chú chim.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Ôn tập Gia đình số (4, 6, 10): Biết 4 + 6 = 10. Tính nhanh 10 − 4 = ?',
      takenLabel: 'Số 4', remainLabel: 'Kết quả', wholeLabel: 'Tổng 10',
      whole: 10, taken: 4, unit: '', iconTaken: '🔵', iconRemain: '❓',
      hint: '10 − 4 = 6.', explanation: ['10 − 4 = 6.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tìm số còn thiếu: 10 − ? = 7',
      takenLabel: 'Số bớt đi', remainLabel: 'Còn lại', wholeLabel: 'Tổng 10',
      whole: 10, taken: 3, unknown: 'taken', unit: '', iconTaken: '❓', iconRemain: '🟢',
      hint: '10 − 7 = 3.', explanation: ['10 − 3 = 7 nên số cần điền là 3.'],
    }),
    makeComparisonSubQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Bé Lan có 9 bông hoa, bé Mai có 5 bông hoa. Hỏi bé Lan có nhiều hơn bé Mai bao nhiêu bông hoa?',
      longerLabel: 'Bé Lan', shorterLabel: 'Bé Mai', longerVal: 9, shorterVal: 5,
      unknown: 'diff', unit: 'bông hoa', iconLonger: '🌹', iconShorter: '🌼',
      hint: '9 − 5 = 4.', explanation: ['9 − 5 = 4 bông hoa.'],
    }),
    makeComparisonSubQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Hộp lớn có 10 viên bi. Hộp nhỏ có ít hơn hộp lớn 4 viên bi. Hỏi hộp nhỏ có bao nhiêu viên bi?',
      longerLabel: 'Hộp lớn', shorterLabel: 'Hộp nhỏ', longerVal: 10, shorterVal: 6,
      unknown: 'shorter', unit: 'viên bi', iconLonger: '🔮', iconShorter: '❓',
      hint: '10 − 4 = 6.', explanation: ['10 − 4 = 6 viên bi.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tính phép trừ liên tiếp: 10 − 3 − 2 = ?',
      labels: ['Bớt 3', 'Bớt 2', 'Còn lại'], values: [3, 2, 5], icons: ['🟠', '🟡', '❓'],
      wholeLabel: 'Ban đầu 10', unit: '',
      hint: '10 − 3 = 7, rồi 7 − 2 = 5.', explanation: ['10 − 3 − 2 = 5.'],
    }),
    makeSubtractionBondQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Sau khi cho em 3 cái kẹo, bé còn lại 6 cái kẹo. Hỏi lúc đầu bé có bao nhiêu cái kẹo?',
      takenLabel: 'Cho em', remainLabel: 'Còn lại', wholeLabel: 'Lúc đầu',
      whole: 9, taken: 3, unknown: 'whole', unit: 'cái kẹo', iconTaken: '🍬', iconRemain: '🍭',
      hint: 'Lúc đầu = 3 + 6 = 9.', explanation: ['3 + 6 = 9 cái kẹo.'],
    }),
    makeTwoStepSubQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Trong rổ có 9 quả cam. Buổi sáng bé ăn 2 quả, buổi chiều bé ăn 3 quả. Hỏi trong rổ còn lại bao nhiêu quả cam?',
      labels: ['Ăn sáng', 'Ăn chiều', 'Còn lại'], values: [2, 3, 4], icons: ['🍊', '🍊', '❓'],
      wholeLabel: 'Ban đầu', unit: 'quả cam',
      hint: '9 − 2 = 7, rồi 7 − 3 = 4.', explanation: ['9 − 2 − 3 = 4 quả cam.'],
    }),
  ];
}

// ============================================================================
// XUẤT DANH SÁCH 20 NGÀY CHẶNG 3 LỚP 1
// ============================================================================

export const GRADE1_STAGE3_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s3-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Phép Trừ Tách Bớt & Gạch Bỏ',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '✂️',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s3-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Phép Trừ Tách Bớt & Gạch Bỏ',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá kỹ năng trừ tách bớt, Liên kết số phép trừ trong phạm vi 10',
      'Kiểm tra kỹ năng tìm số bớt đi trong phép trừ',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s3-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Đếm Lùi Trên Trục Số & Trừ Với 0',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'interval' as const,
    estimatedMinutes: 25,
    planetIcon: '🐰',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s3-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Đếm Lùi Trên Trục Số & Trừ Với 0',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'interval',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra chiến lược đếm lùi trên trục số, trừ với 0 và trừ chính nó',
      'Ôn lại kỹ năng trừ nhanh trên Khung 10',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s3-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · Gia Đình Số Cộng – Trừ (Fact Families)',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'remainder' as const,
    estimatedMinutes: 25,
    planetIcon: '🏡',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s3-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · Gia Đình Số Cộng – Trừ (Fact Families)',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'remainder',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra khả năng liên kết cộng – trừ trong Gia đình số và bảng trừ phạm vi 10',
      'Vận dụng phép trừ liên tiếp 2 bước trong phạm vi 10',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 3
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s3-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Toán Đố Hơn Kém & Tổng Ôn Chặng 3',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '🌟',
    accentColor: '#EA580C',
    learningGoals: t.goals,
    questions: buildWeek4Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s3-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Toán Đố Hơn Kém & Tổng Ôn Chặng 3',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 3 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Vận dụng + 2 Trình bày (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 3',
    skillDomain: 'measurement',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột Chặng 3: Trừ tách bớt, Đếm lùi & số 0, Gia đình số, Toán đố hơn–kém',
      'Cấp huy hiệu hoàn thành Chặng 3 và mở lối chinh phục Chặng 4',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
