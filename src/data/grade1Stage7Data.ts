import type {
  SingaporeCPASpec,
  CPAConcreteGroup,
  BarModelPictorialSpec,
  MeasurementPictorialSpec,
  SequencePatternPictorialSpec,
} from '../types/singaporeCPA';
import { makeBarSpec } from '../utils/singaporeCPABuilder';
import type {
  InMonthDayPlan,
  InMonthQuestion,
  InMonthSkillDomain,
  InMonthVisualModelConfig,
} from './inMonthNovemberData';

// ============================================================================
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 7
// CHỦ ĐỀ: ĐO LƯỜNG ĐỘ DÀI, KHỐI LƯỢNG & XEM ĐỒNG HỒ
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 7 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA PHÙ HỢP LỨA TUỔI 6–7 TUỔI
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 7 trên InMonthSkillDomain:
//   - 'measurement' -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): So Sánh & Đo Độ Dài (kẹp giấy, gang tay, thước cm)
//   - 'remainder'   -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Cân Thăng Bằng: Nặng Hơn – Nhẹ Hơn (khối gỗ, kg)
//   - 'interval'    -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): Xem Đồng Hồ: Giờ Đúng & Giờ Rưỡi
//   - 'bar_model'   -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Ngày Trong Tuần & Tổng Ôn Chặng 7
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

/**
 * Helper 1: Đọc số đo trực quan trên biểu đồ / thước đo / cân / đồng hồ (Measurement Lab length_chart).
 */
function makeChartReadQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  visualTitle: string;
  items: { label: string; value: number; color: string; masked?: boolean }[];
  expectedValue: number;
  operation?: 'chart_target_value' | 'chart_extremes_diff';
  unit: string;
  answerPrefix?: string;
  icon: string;
  groupLabel: string;
  actionPrompt: string;
  interactiveRule: string;
  guidedStep: string;
  fullStep: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    visualTitle,
    items,
    expectedValue,
    operation = 'chart_target_value',
    unit,
    answerPrefix = '',
    icon,
    groupLabel,
    actionPrompt,
    interactiveRule,
    guidedStep,
    fullStep,
    hint,
    explanation,
  } = params;

  const prefix = answerPrefix ? `${answerPrefix} ` : '';
  const suffix = unit ? ` ${unit}` : '';
  const formatAns = (n: number) => `${prefix}${n}${suffix}`.trim();
  const correctAnswer = formatAns(expectedValue);

  const rawDistractors = params.distractors ?? [
    expectedValue + 1,
    Math.max(1, expectedValue - 1),
    expectedValue + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== expectedValue).map(formatAns)
  );

  const chartItems = items.map((it) => ({
    label: it.label,
    value: it.value,
    unit: unit || 'đơn vị',
    color: it.color,
    masked: it.masked,
  }));

  const finalLatex = answerPrefix
    ? `\\text{${answerPrefix} } ${expectedValue}${unit ? `\\text{ ${unit}}` : ''}`
    : `${expectedValue}${unit ? `\\text{ ${unit}}` : ''}`;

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
      visualTitle,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt,
        interactiveRule,
        groups: [
          makeGroup('gMain', groupLabel, icon, Math.max(1, expectedValue), 1, items[0]?.color ?? '#0284C7', {
            isUnknown: true,
            hideCountBeforeSolve: true,
          }),
        ],
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation,
        operands: items.map((i) => i.value),
        expectedNumericResult: expectedValue,
        resultUnit: unit || 'đơn vị',
        chartItems,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [guidedStep, '\\text{Kết quả} = ?'],
        fullLatexSteps: [fullStep],
        finalAnswerLatex: finalLatex,
        finalNumericValue: expectedValue,
      }
    ),
  };
}

/**
 * Helper 2: Cộng / Tách bớt đại lượng đo lường bằng Sơ đồ thanh Phần – Tổng (Part-Whole Bar Model).
 */
function makePartWholeMeasureQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  visualTitle: string;
  part1Label: string;
  part2Label: string;
  wholeLabel: string;
  part1: number;
  part2: number;
  unknown: 'whole' | 'part2' | 'part1';
  unit: string;
  icon1: string;
  icon2: string;
  color1?: string;
  color2?: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    visualTitle,
    part1Label,
    part2Label,
    wholeLabel,
    part1,
    part2,
    unknown,
    unit,
    icon1,
    icon2,
    color1 = '#0284C7',
    color2 = '#F59E0B',
    hint,
    explanation,
  } = params;

  const whole = part1 + part2;
  const ans = unknown === 'whole' ? whole : unknown === 'part2' ? part2 : part1;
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

  const bar1 = makeBarSpec({
    id: 'p1',
    label: part1Label,
    units: part1,
    unitValue: 1,
    displayValue: unknown === 'part1' ? '?' : `${part1}${unitSuffix}`,
    isUnknown: unknown === 'part1',
    color: color1,
  });

  const bar2 = makeBarSpec({
    id: 'p2',
    label: part2Label,
    units: part2,
    unitValue: 1,
    displayValue: unknown === 'part2' ? '?' : `${part2}${unitSuffix}`,
    isUnknown: unknown === 'part2',
    color: color2,
  });

  const guidedLatexSteps =
    unknown === 'whole'
      ? [`\\text{${wholeLabel}} = ${part1} \\;?\\; ${part2}`, '\\text{Kết quả} = ?']
      : unknown === 'part2'
      ? [`\\text{${part2Label}} = ${whole} \\;?\\; ${part1}`, '\\text{Kết quả} = ?']
      : [`\\text{${part1Label}} = ${whole} \\;?\\; ${part2}`, '\\text{Kết quả} = ?'];

  const fullLatexSteps =
    unknown === 'whole'
      ? [`${part1} + ${part2} = ${whole}\\text{${unitSuffix}}`]
      : unknown === 'part2'
      ? [`${whole} - ${part1} = ${part2}\\text{${unitSuffix}}`]
      : [`${whole} - ${part2} = ${part1}\\text{${unitSuffix}}`];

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
      visualTitle,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          unknown === 'whole'
            ? `Gộp ${part1Label} và ${part2Label} để tìm ${wholeLabel}.`
            : `Từ ${wholeLabel}, tách phần đã biết để tìm phần còn lại.`,
        interactiveRule:
          unknown === 'whole'
            ? 'Tổng = Phần 1 + Phần 2'
            : 'Phần còn lại = Tổng − Phần đã biết',
        groups: [
          makeGroup('g1', part1Label, icon1, part1, 1, color1, {
            isUnknown: unknown === 'part1',
            hideCountBeforeSolve: unknown === 'part1',
          }),
          makeGroup('g2', part2Label, icon2, part2, 1, color2, {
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
        bars: [bar1, bar2],
        totalBracket: {
          targetBarIds: ['p1', 'p2'],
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
 * Helper 3: So sánh đo lường (Dài hơn / Ngắn hơn, Nặng hơn / Nhẹ hơn, Khoảng thời gian) bằng Comparison Bar Model.
 */
function makeCompareMeasureQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  visualTitle: string;
  longerLabel: string;
  shorterLabel: string;
  longerVal: number;
  shorterVal: number;
  unknown: 'diff' | 'shorter' | 'longer';
  unit: string;
  diffWord?: string;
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
    visualTitle,
    longerLabel,
    shorterLabel,
    longerVal,
    shorterVal,
    unknown,
    unit,
    diffWord = 'Hơn kém',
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
      ? [`\\text{${diffWord}} = ${longerVal} \\;?\\; ${shorterVal}`, '\\text{Kết quả} = ?']
      : unknown === 'shorter'
      ? [`\\text{${shorterLabel}} = ${longerVal} \\;?\\; ${diff}`, '\\text{Kết quả} = ?']
      : [`\\text{${longerLabel}} = ${shorterVal} \\;?\\; ${diff}`, '\\text{Kết quả} = ?'];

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
      visualTitle,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: `So sánh ${longerLabel} và ${shorterLabel} trên hai thanh thẳng hàng.`,
        interactiveRule:
          unknown === 'longer'
            ? 'Số lớn = Số bé + Phần hơn'
            : unknown === 'shorter'
            ? 'Số bé = Số lớn − Phần kém'
            : 'Phần hơn kém = Số lớn − Số bé',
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
          displayLabel: unknown === 'diff' ? `${diffWord}: ?` : `${diffWord} ${diff}${unitSuffix}`,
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
 * Helper 4: Bài toán 2 bước (3-Part Bar Model: cộng 3 đoạn hoặc trừ liên tiếp 2 lần).
 */
function makeTwoStepMeasureQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  visualTitle: string;
  labels: [string, string, string];
  values: [number, number, number];
  icons: [string, string, string];
  wholeLabel: string;
  mode: 'sum_all' | 'sub_remain';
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
    visualTitle,
    labels,
    values,
    icons,
    wholeLabel,
    mode,
    unit,
    hint,
    explanation,
  } = params;

  const [v1, v2, v3] = values;
  const whole = v1 + v2 + v3;
  const ans = mode === 'sum_all' ? whole : v3;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(1, ans - 1), ans + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const colors: [string, string, string] = ['#0284C7', '#F59E0B', '#10B981'];
  const bars = [0, 1, 2].map((idx) =>
    makeBarSpec({
      id: `p${idx + 1}`,
      label: labels[idx],
      units: values[idx],
      unitValue: 1,
      displayValue: mode === 'sub_remain' && idx === 2 ? '?' : `${values[idx]}${unitSuffix}`,
      isUnknown: mode === 'sub_remain' && idx === 2,
      color: colors[idx],
    })
  );

  const guidedLatexSteps =
    mode === 'sum_all'
      ? [`\\text{${wholeLabel}} = ${v1} \\;?\\; ${v2} \\;?\\; ${v3}`, '\\text{Kết quả} = ?']
      : [`\\text{${labels[2]}} = ${whole} \\;?\\; ${v1} \\;?\\; ${v2}`, '\\text{Kết quả} = ?'];

  const fullLatexSteps =
    mode === 'sum_all'
      ? [`${v1} + ${v2} = ${v1 + v2}`, `${v1 + v2} + ${v3} = ${whole}\\text{${unitSuffix}}`]
      : [`${whole} - ${v1} = ${whole - v1}`, `${whole - v1} - ${v2} = ${v3}\\text{${unitSuffix}}`];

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
      visualTitle,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          mode === 'sum_all'
            ? 'Gộp cả 3 phần để tìm tổng độ lớn.'
            : 'Từ tổng ban đầu, lần lượt tách 2 phần đã dùng để tìm phần còn lại.',
        interactiveRule:
          mode === 'sum_all'
            ? 'Tổng = Phần 1 + Phần 2 + Phần 3'
            : 'Còn lại = Ban đầu − Dùng lần 1 − Dùng lần 2',
        groups: [0, 1, 2].map((idx) =>
          makeGroup(`g${idx + 1}`, labels[idx], icons[idx], values[idx], 1, colors[idx], {
            isUnknown: mode === 'sub_remain' && idx === 2,
            hideCountBeforeSolve: mode === 'sub_remain' && idx === 2,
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
          displayLabel: mode === 'sum_all' ? `${wholeLabel}: ?` : `${wholeLabel}: ${whole}${unitSuffix}`,
          isUnknown: mode === 'sum_all',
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
 * Helper 5: Đếm tiến / Đếm lùi theo giờ trên đồng hồ hoặc Thứ trong tuần (Sequence Pattern).
 */
function makeTimeSequenceQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  visualTitle: string;
  start: number;
  delta: number; // dương: tiến, âm: lùi
  unit: string;
  answerPrefix?: string;
  icon: string;
  ruleHint: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    visualTitle,
    start,
    delta,
    unit,
    answerPrefix = '',
    icon,
    ruleHint,
    hint,
    explanation,
  } = params;

  const ans = start + delta;
  const step = delta >= 0 ? 1 : -1;
  const absDelta = Math.abs(delta);
  const terms: number[] = [];

  if (absDelta >= 3) {
    for (let i = 0; i <= absDelta; i++) {
      terms.push(start + i * step);
    }
  } else {
    // Tạo dãy 4 số hạng đều đặn chứa cả start và ans
    if (step > 0) {
      const first = Math.max(1, start - (3 - absDelta));
      for (let i = 0; i < 4; i++) {
        terms.push(first + i);
      }
      while (terms[terms.length - 1] < ans) {
        terms.push(terms[terms.length - 1] + 1);
      }
    } else {
      const first = start + (3 - absDelta);
      for (let i = 0; i < 4; i++) {
        terms.push(first - i);
      }
      while (terms[terms.length - 1] > ans) {
        terms.push(terms[terms.length - 1] - 1);
      }
    }
  }

  const missingIndex = terms.indexOf(ans);
  const stepLabels = terms.slice(0, -1).map(() => (step > 0 ? '+1' : '-1'));

  const prefix = answerPrefix ? `${answerPrefix} ` : '';
  const suffix = unit ? ` ${unit}` : '';
  const formatAns = (n: number) => `${prefix}${n}${suffix}`.trim();
  const correctAnswer = formatAns(ans);

  const rawDistractors = params.distractors ?? [
    ans + 1,
    Math.max(1, ans - 1),
    ans + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map(formatAns)
  );

  const opSymbol = delta >= 0 ? '+' : '-';
  const finalLatex = answerPrefix
    ? `\\text{${answerPrefix} } ${ans}${unit ? `\\text{ ${unit}}` : ''}`
    : `${ans}${unit ? `\\text{ ${unit}}` : ''}`;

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
      visualTitle,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: ruleHint,
        interactiveRule: step > 0 ? 'Đếm tiến thêm từng bước 1' : 'Đếm lùi bớt từng bước 1',
        groups: [
          makeGroup('gStart', 'Ban đầu', icon, Math.max(1, start), 1, '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${start}`,
          }),
          makeGroup('gAns', 'Kết quả', '🎯', Math.max(1, ans), 1, '#F59E0B', {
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
          `\\text{Kết quả} = ${start} \\;?\\; ${absDelta}`,
          '\\text{Đáp án} = ?',
        ],
        fullLatexSteps: [`${start} ${opSymbol} ${absDelta} = ${ans}`],
        finalAnswerLatex: finalLatex,
        finalNumericValue: ans,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1–4): SO SÁNH & ĐO ĐỘ DÀI ('measurement')
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: So Sánh Dài Hơn – Ngắn Hơn & Đo Bằng Kẹp Giấy, Gang Tay',
    topicTag: 'Đo bằng kẹp giấy & gang tay',
    goals: [
      'Biết đo độ dài đồ vật bằng đơn vị tự quy ước như kẹp giấy, gang tay, que tính',
      'So sánh độ dài hai đồ vật dài hơn – ngắn hơn bằng số đơn vị đo',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Làm Quen Thước Kẻ & Đơn Vị Xăng-ti-mét (cm)',
    topicTag: 'Thước kẻ & đơn vị cm',
    goals: [
      'Đọc đúng số đo độ dài theo xăng-ti-mét (cm) khi đặt vật thẳng hàng từ vạch số 0',
      'Nhận biết và so sánh độ dài các đồ dùng học tập trong phạm vi 20 cm',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Cộng Độ Dài (cm) Trong Phạm Vi 20',
    topicTag: 'Cộng độ dài (cm)',
    goals: [
      'Thực hiện phép cộng số đo độ dài cùng đơn vị cm trong phạm vi 20',
      'Giải bài toán nối liền hai hoặc ba đoạn dây, băng giấy bằng Sơ đồ thanh',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: Trừ Độ Dài & So Sánh Dài Hơn – Ngắn Hơn (cm)',
    topicTag: 'Trừ & so sánh độ dài',
    goals: [
      'Tính phần độ dài còn lại sau khi cắt bớt một đoạn trong phạm vi 20 cm',
      'Tìm phần dài hơn – ngắn hơn giữa hai đồ vật bằng Sơ đồ so sánh',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const d = `g1-s7-d${day}`;
  if (day === 1) {
    return [
      makeChartReadQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé xếp liền nhau 4 chiếc kẹp giấy thì vừa bằng chiều dài cục tẩy. Hỏi cục tẩy dài bằng mấy chiếc kẹp giấy?',
        visualTitle: 'Đo cục tẩy bằng kẹp giấy',
        items: [
          { label: 'Cục tẩy', value: 4, color: '#0284C7', masked: true },
          { label: 'Nút áo', value: 1, color: '#94A3B8' },
        ],
        expectedValue: 4, unit: 'kẹp giấy', icon: '📎', groupLabel: 'Cục tẩy',
        actionPrompt: 'Đếm số kẹp giấy xếp sát nhau từ đầu này đến đầu kia của cục tẩy.',
        interactiveRule: 'Độ dài vật = Số kẹp giấy xếp liền nhau',
        guidedStep: '\\text{Chiều dài cục tẩy} = ?',
        fullStep: '\\text{Cục tẩy dài } 4\\text{ kẹp giấy}',
        hint: 'Xếp vừa khít 4 chiếc kẹp giấy thì cục tẩy dài mấy kẹp giấy?',
        explanation: ['Cục tẩy dài bằng 4 chiếc kẹp giấy.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé dùng gang tay đo chiều rộng quyển sách được 3 gang tay. Hỏi quyển sách rộng mấy gang tay?',
        visualTitle: 'Đo quyển sách bằng gang tay',
        items: [
          { label: 'Quyển sách', value: 3, color: '#10B981', masked: true },
          { label: 'Hộp phấn', value: 2, color: '#F59E0B' },
        ],
        expectedValue: 3, unit: 'gang tay', icon: '🖐️', groupLabel: 'Quyển sách',
        actionPrompt: 'Đếm số gang tay đo được trên mép quyển sách.',
        interactiveRule: 'Mỗi gang tay là 1 đơn vị đo',
        guidedStep: '\\text{Chiều rộng sách} = ?',
        fullStep: '\\text{Quyển sách rộng } 3\\text{ gang tay}',
        hint: 'Đọc số gang tay bé vừa đo được.',
        explanation: ['Quyển sách rộng 3 gang tay.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bút chì dài 7 kẹp giấy, bút sáp dài 4 kẹp giấy. Hỏi bút chì dài hơn bút sáp bao nhiêu kẹp giấy?',
        visualTitle: 'So sánh bút chì và bút sáp',
        longerLabel: 'Bút chì', shorterLabel: 'Bút sáp', longerVal: 7, shorterVal: 4,
        unknown: 'diff', unit: 'kẹp giấy', diffWord: 'Dài hơn',
        iconLonger: '✏️', iconShorter: '🖍️',
        hint: 'Lấy số kẹp giấy của bút chì trừ số kẹp giấy của bút sáp.',
        explanation: ['7 − 4 = 3 kẹp giấy. Vậy bút chì dài hơn bút sáp 3 kẹp giấy.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Cái bàn dài 8 gang tay, cái ghế dài 5 gang tay. Hỏi cái bàn dài hơn cái ghế bao nhiêu gang tay?',
        visualTitle: 'So sánh bàn và ghế theo gang tay',
        longerLabel: 'Cái bàn', shorterLabel: 'Cái ghế', longerVal: 8, shorterVal: 5,
        unknown: 'diff', unit: 'gang tay', diffWord: 'Dài hơn',
        iconLonger: '🪑', iconShorter: '🖐️',
        hint: 'Lấy 8 trừ 5 để tìm phần dài hơn.',
        explanation: ['8 − 5 = 3 gang tay.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé xếp nối tiếp 1 chiếc bút dài 6 kẹp giấy và 1 cục tẩy dài 2 kẹp giấy. Hỏi cả hai vật xếp liền nhau dài bao nhiêu kẹp giấy?',
        visualTitle: 'Xếp nối tiếp bút và cục tẩy',
        part1Label: 'Chiếc bút', part2Label: 'Cục tẩy', wholeLabel: 'Tổng chiều dài',
        part1: 6, part2: 2, unknown: 'whole', unit: 'kẹp giấy',
        icon1: '✏️', icon2: '📎',
        hint: 'Gộp 6 kẹp giấy và 2 kẹp giấy.',
        explanation: ['6 + 2 = 8 kẹp giấy.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Thước kẻ dài 9 kẹp giấy. Chiếc lược ngắn hơn thước kẻ 3 kẹp giấy. Hỏi chiếc lược dài bao nhiêu kẹp giấy?',
        visualTitle: 'Tìm chiều dài chiếc lược',
        longerLabel: 'Thước kẻ', shorterLabel: 'Chiếc lược', longerVal: 9, shorterVal: 6,
        unknown: 'shorter', unit: 'kẹp giấy', diffWord: 'Ngắn hơn',
        iconLonger: '📏', iconShorter: '📎',
        hint: 'Ngắn hơn 3 kẹp giấy thì lấy 9 trừ 3.',
        explanation: ['9 − 3 = 6 kẹp giấy.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Cành hoa cúc dài 5 que tính. Cành hoa hồng dài hơn cành hoa cúc 4 que tính. Hỏi cành hoa hồng dài bao nhiêu que tính?',
        visualTitle: 'Tìm chiều dài cành hoa hồng',
        longerLabel: 'Hoa hồng', shorterLabel: 'Hoa cúc', longerVal: 9, shorterVal: 5,
        unknown: 'longer', unit: 'que tính', diffWord: 'Dài hơn',
        iconLonger: '🌹', iconShorter: '🌼',
        hint: 'Dài hơn 4 que tính thì lấy 5 cộng 4.',
        explanation: ['5 + 4 = 9 que tính.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bảng lớp dài 10 gang tay. Bé đã lau xong 4 gang tay. Hỏi còn bao nhiêu gang tay bảng bé chưa lau?',
        visualTitle: 'Phần bảng chưa lau',
        part1Label: 'Đã lau', part2Label: 'Chưa lau', wholeLabel: 'Cả bảng',
        part1: 4, part2: 6, unknown: 'part2', unit: 'gang tay',
        icon1: '🧽', icon2: '🖐️',
        hint: 'Lấy 10 gang tay trừ 4 gang tay đã lau.',
        explanation: ['10 − 4 = 6 gang tay.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Dây đỏ dài 10 kẹp giấy, dây xanh dài 6 kẹp giấy, dây vàng dài 4 kẹp giấy. Hỏi dây dài nhất hơn dây ngắn nhất bao nhiêu kẹp giấy?',
        visualTitle: 'So sánh 3 sợi dây theo kẹp giấy',
        items: [
          { label: 'Dây đỏ', value: 10, color: '#EF4444' },
          { label: 'Dây xanh', value: 6, color: '#0284C7' },
          { label: 'Dây vàng', value: 4, color: '#F59E0B' },
        ],
        expectedValue: 6, operation: 'chart_extremes_diff', unit: 'kẹp giấy',
        icon: '📎', groupLabel: 'Phần dài hơn',
        actionPrompt: 'Tìm dây dài nhất (10) và dây ngắn nhất (4) rồi trừ nhau.',
        interactiveRule: 'Hiệu = Dài nhất − Ngắn nhất',
        guidedStep: '\\text{Hơn kém} = 10 \\;?\\; 4',
        fullStep: '10 - 4 = 6\\text{ kẹp giấy}',
        hint: 'Dây dài nhất là 10, dây ngắn nhất là 4.',
        explanation: ['10 − 4 = 6 kẹp giấy.'],
      }),
      makeTwoStepMeasureQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Bé xếp liền nhau 3 đồ vật: tẩy dài 2 kẹp giấy, gọt bút dài 3 kẹp giấy và bút chì dài 6 kẹp giấy. Hỏi cả 3 vật xếp nối tiếp dài bao nhiêu kẹp giấy?',
        visualTitle: 'Tổng độ dài 3 đồ vật',
        labels: ['Tẩy', 'Gọt bút', 'Bút chì'], values: [2, 3, 6],
        icons: ['🧽', '📎', '✏️'], wholeLabel: 'Tổng chiều dài',
        mode: 'sum_all', unit: 'kẹp giấy',
        hint: 'Cộng lần lượt: 2 + 3 rồi cộng tiếp 6.',
        explanation: ['2 + 3 = 5, rồi 5 + 6 = 11 kẹp giấy.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Băng giấy xanh dài 12 kẹp giấy. Băng giấy hồng ngắn hơn băng giấy xanh 5 kẹp giấy. Hỏi băng giấy hồng dài bao nhiêu kẹp giấy?',
        visualTitle: 'Tìm độ dài băng giấy hồng',
        longerLabel: 'Băng xanh', shorterLabel: 'Băng hồng', longerVal: 12, shorterVal: 7,
        unknown: 'shorter', unit: 'kẹp giấy', diffWord: 'Ngắn hơn',
        iconLonger: '🎀', iconShorter: '📎',
        hint: 'Ngắn hơn 5 kẹp giấy nên lấy 12 trừ 5.',
        explanation: ['12 − 5 = 7 kẹp giấy.'],
      }),
    ];
  }

  if (day === 2) {
    return [
      makeChartReadQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Đặt đầu cục tẩy ở vạch số 0 trên thước kẻ cm, đầu kia chạm đúng vạch số 5. Hỏi cục tẩy dài bao nhiêu cm?',
        visualTitle: 'Đọc thước cm: Cục tẩy 5 cm',
        items: [
          { label: 'Cục tẩy', value: 5, color: '#0284C7', masked: true },
          { label: 'Gọt bút', value: 3, color: '#10B981' },
        ],
        expectedValue: 5, unit: 'cm', icon: '📏', groupLabel: 'Cục tẩy',
        actionPrompt: 'Khi 1 đầu đặt ở vạch 0, vạch ở đầu kia chính là độ dài (cm).',
        interactiveRule: 'Đọc số tại vạch kết thúc trên thước',
        guidedStep: '\\text{Độ dài cục tẩy} = ?',
        fullStep: '\\text{Cục tẩy dài } 5\\text{ cm}',
        hint: 'Từ vạch 0 đến vạch 5 là mấy cm?',
        explanation: ['Đặt từ vạch 0 đến vạch 5 nên cục tẩy dài 5 cm.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Đặt chiếc bút màu từ vạch 0 đến vạch số 9 trên thước cm. Hỏi chiếc bút màu dài bao nhiêu cm?',
        visualTitle: 'Đọc thước cm: Bút màu 9 cm',
        items: [
          { label: 'Bút màu', value: 9, color: '#F59E0B', masked: true },
          { label: 'Cục tẩy', value: 4, color: '#94A3B8' },
        ],
        expectedValue: 9, unit: 'cm', icon: '🖍️', groupLabel: 'Bút màu',
        actionPrompt: 'Quan sát vạch số 9 nơi đầu bút chạm tới.',
        interactiveRule: 'Từ 0 đến 9 là 9 cm',
        guidedStep: '\\text{Độ dài bút màu} = ?',
        fullStep: '\\text{Bút màu dài } 9\\text{ cm}',
        hint: 'Đầu bút chạm vạch số 9.',
        explanation: ['Chiếc bút màu dài 9 cm.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé đo chiếc bút chì trên thước từ vạch 0 đến vạch 14. Hỏi chiếc bút chì dài bao nhiêu cm?',
        visualTitle: 'Đo bút chì trên thước cm',
        items: [
          { label: 'Bút chì', value: 14, color: '#0284C7', masked: true },
          { label: 'Bút sáp', value: 8, color: '#10B981' },
        ],
        expectedValue: 14, unit: 'cm', icon: '✏️', groupLabel: 'Bút chì',
        actionPrompt: 'Đọc số đo ở vạch 14 trên thước cm.',
        interactiveRule: 'Từ vạch 0 đến vạch 14 dài 14 cm',
        guidedStep: '\\text{Độ dài bút chì} = ?',
        fullStep: '\\text{Bút chì dài } 14\\text{ cm}',
        hint: 'Từ 0 đến 14 là bao nhiêu cm?',
        explanation: ['Chiếc bút chì dài 14 cm.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Chiếc lược dài 12 cm, cái kéo dài 16 cm. Hỏi cái kéo dài hơn chiếc lược bao nhiêu cm?',
        visualTitle: 'So sánh lược và kéo (cm)',
        items: [
          { label: 'Cái kéo', value: 16, color: '#0284C7' },
          { label: 'Chiếc lược', value: 12, color: '#10B981' },
        ],
        expectedValue: 4, operation: 'chart_extremes_diff', unit: 'cm',
        icon: '✂️', groupLabel: 'Phần dài hơn',
        actionPrompt: 'So sánh độ dài 16 cm và 12 cm.',
        interactiveRule: 'Phần dài hơn = 16 − 12',
        guidedStep: '\\text{Dài hơn} = 16 \\;?\\; 12',
        fullStep: '16 - 12 = 4\\text{ cm}',
        hint: 'Lấy 16 trừ 12.',
        explanation: ['16 − 12 = 4 cm.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Một chiếc chìa khóa đặt từ vạch 0 đến vạch 7 trên thước cm. Hỏi chìa khóa dài bao nhiêu cm?',
        visualTitle: 'Đo chìa khóa (cm)',
        items: [
          { label: 'Chìa khóa', value: 7, color: '#F59E0B', masked: true },
          { label: 'Kẹp giấy', value: 3, color: '#94A3B8' },
        ],
        expectedValue: 7, unit: 'cm', icon: '🔑', groupLabel: 'Chìa khóa',
        actionPrompt: 'Đọc số đo tại đầu chìa khóa.',
        interactiveRule: 'Từ 0 đến 7 là 7 cm',
        guidedStep: '\\text{Độ dài chìa khóa} = ?',
        fullStep: '\\text{Chìa khóa dài } 7\\text{ cm}',
        hint: 'Vạch kết thúc là số 7.',
        explanation: ['Chìa khóa dài 7 cm.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Sợi dây đỏ đặt từ vạch 2 đến vạch 8 trên thước kẻ cm. Hỏi sợi dây đỏ dài bao nhiêu cm?',
        visualTitle: 'Đo từ vạch 2 đến vạch 8',
        longerLabel: 'Vạch cuối', shorterLabel: 'Vạch đầu', longerVal: 8, shorterVal: 2,
        unknown: 'diff', unit: 'cm', diffWord: 'Độ dài dây',
        iconLonger: '📏', iconShorter: '🧶',
        hint: 'Không đặt ở vạch 0 thì lấy vạch cuối trừ vạch đầu: 8 − 2.',
        explanation: ['Từ vạch 2 đến vạch 8 dài: 8 − 2 = 6 cm.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Cục tẩy đặt từ vạch 3 đến vạch 7 trên thước cm. Hỏi cục tẩy dài bao nhiêu cm?',
        visualTitle: 'Đo từ vạch 3 đến vạch 7',
        longerLabel: 'Vạch cuối', shorterLabel: 'Vạch đầu', longerVal: 7, shorterVal: 3,
        unknown: 'diff', unit: 'cm', diffWord: 'Độ dài tẩy',
        iconLonger: '📏', iconShorter: '🧽',
        hint: 'Lấy vạch cuối (7) trừ vạch đầu (3).',
        explanation: ['7 − 3 = 4 cm.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Chiếc đinh đặt từ vạch 1 đến vạch 10 trên thước cm. Hỏi chiếc đinh dài bao nhiêu cm?',
        visualTitle: 'Đo từ vạch 1 đến vạch 10',
        longerLabel: 'Vạch cuối', shorterLabel: 'Vạch đầu', longerVal: 10, shorterVal: 1,
        unknown: 'diff', unit: 'cm', diffWord: 'Độ dài đinh',
        iconLonger: '📏', iconShorter: '📌',
        hint: 'Lấy 10 trừ 1.',
        explanation: ['10 − 1 = 9 cm.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bút mực dài 15 cm, bút chì dài 11 cm, cục tẩy dài 5 cm. Hỏi vật dài nhất hơn vật ngắn nhất bao nhiêu cm?',
        visualTitle: 'So sánh 3 đồ dùng học tập',
        items: [
          { label: 'Bút mực', value: 15, color: '#0284C7' },
          { label: 'Bút chì', value: 11, color: '#F59E0B' },
          { label: 'Cục tẩy', value: 5, color: '#10B981' },
        ],
        expectedValue: 10, operation: 'chart_extremes_diff', unit: 'cm',
        icon: '📏', groupLabel: 'Chênh lệch',
        actionPrompt: 'Lấy độ dài bút mực (15 cm) trừ độ dài cục tẩy (5 cm).',
        interactiveRule: '15 − 5 = 10 cm',
        guidedStep: '\\text{Hơn kém} = 15 \\;?\\; 5',
        fullStep: '15 - 5 = 10\\text{ cm}',
        hint: 'Dài nhất là 15 cm, ngắn nhất là 5 cm.',
        explanation: ['15 − 5 = 10 cm.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Một thanh sô-cô-la đặt từ vạch 4 đến vạch 15 trên thước cm. Hỏi thanh sô-cô-la dài bao nhiêu cm?',
        visualTitle: 'Đo từ vạch 4 đến vạch 15',
        longerLabel: 'Vạch cuối', shorterLabel: 'Vạch đầu', longerVal: 15, shorterVal: 4,
        unknown: 'diff', unit: 'cm', diffWord: 'Chiều dài',
        iconLonger: '📏', iconShorter: '🍫',
        hint: 'Lấy vạch 15 trừ vạch 4.',
        explanation: ['15 − 4 = 11 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Đầu chiếc lá đặt ở vạch 3 cm. Chiếc lá dài đúng 6 cm. Hỏi đầu kia của chiếc lá chạm vào vạch số mấy (cm)?',
        visualTitle: 'Tìm vạch cuối của chiếc lá',
        part1Label: 'Vạch đầu', part2Label: 'Độ dài lá', wholeLabel: 'Vạch cuối',
        part1: 3, part2: 6, unknown: 'whole', unit: 'cm',
        icon1: '📏', icon2: '🍃',
        hint: 'Từ vạch 3 tiến thêm 6 cm nữa.',
        explanation: ['3 + 6 = 9 cm. Đầu kia chạm vạch 9 cm.'],
      }),
    ];
  }

  if (day === 3) {
    return [
      makePartWholeMeasureQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tính phép cộng độ dài: 4 cm + 5 cm = ?',
        visualTitle: 'Cộng độ dài: 4 cm + 5 cm',
        part1Label: 'Đoạn 1', part2Label: 'Đoạn 2', wholeLabel: 'Tổng độ dài',
        part1: 4, part2: 5, unknown: 'whole', unit: 'cm',
        icon1: '📏', icon2: '📐',
        hint: 'Cộng hai số 4 và 5 rồi giữ nguyên đơn vị cm.',
        explanation: ['4 cm + 5 cm = 9 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Tính phép cộng độ dài: 7 cm + 3 cm = ?',
        visualTitle: 'Cộng độ dài: 7 cm + 3 cm',
        part1Label: 'Đoạn 1', part2Label: 'Đoạn 2', wholeLabel: 'Tổng độ dài',
        part1: 7, part2: 3, unknown: 'whole', unit: 'cm',
        icon1: '📏', icon2: '📐',
        hint: '7 và 3 là cặp Bạn thân của 10.',
        explanation: ['7 cm + 3 cm = 10 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé nối một sợi dây đỏ dài 6 cm với một sợi dây xanh dài 8 cm. Hỏi sợi dây mới dài bao nhiêu cm?',
        visualTitle: 'Nối dây đỏ và dây xanh',
        part1Label: 'Dây đỏ', part2Label: 'Dây xanh', wholeLabel: 'Cả sợi dây',
        part1: 6, part2: 8, unknown: 'whole', unit: 'cm',
        icon1: '🧶', icon2: '🧵',
        hint: 'Lấy 6 cm cộng 8 cm.',
        explanation: ['6 cm + 8 cm = 14 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Kiến con bò đoạn đường thứ nhất dài 9 cm, rồi bò tiếp đoạn thứ hai dài 4 cm. Hỏi kiến con đã bò tổng cộng bao nhiêu cm?',
        visualTitle: 'Quãng đường kiến con bò',
        part1Label: 'Đoạn 1', part2Label: 'Đoạn 2', wholeLabel: 'Tổng quãng đường',
        part1: 9, part2: 4, unknown: 'whole', unit: 'cm',
        icon1: '🐜', icon2: '🌿',
        hint: '9 + 4 = 9 + 1 + 3.',
        explanation: ['9 cm + 4 cm = 13 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Băng giấy vàng dài 10 cm, băng giấy tím dài 7 cm. Hỏi cả hai băng giấy dài bao nhiêu cm?',
        visualTitle: 'Tổng chiều dài 2 băng giấy',
        part1Label: 'Băng vàng', part2Label: 'Băng tím', wholeLabel: 'Cả hai băng',
        part1: 10, part2: 7, unknown: 'whole', unit: 'cm',
        icon1: '🎀', icon2: '🎗️',
        hint: '10 cộng thêm 7 bằng 17.',
        explanation: ['10 cm + 7 cm = 17 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính phép cộng: 12 cm + 5 cm = ?',
        visualTitle: 'Cộng độ dài: 12 cm + 5 cm',
        part1Label: 'Đoạn 1', part2Label: 'Đoạn 2', wholeLabel: 'Tổng độ dài',
        part1: 12, part2: 5, unknown: 'whole', unit: 'cm',
        icon1: '📏', icon2: '📐',
        hint: '2 + 5 = 7, nên 12 + 5 = 17.',
        explanation: ['12 cm + 5 cm = 17 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Ốc sên buổi sáng bò được 8 cm, buổi chiều bò được 7 cm. Hỏi cả ngày ốc sên bò được bao nhiêu cm?',
        visualTitle: 'Quãng đường ốc sên bò',
        part1Label: 'Buổi sáng', part2Label: 'Buổi chiều', wholeLabel: 'Cả ngày',
        part1: 8, part2: 7, unknown: 'whole', unit: 'cm',
        icon1: '🐌', icon2: '☀️',
        hint: '8 + 7 = 8 + 2 + 5.',
        explanation: ['8 cm + 7 cm = 15 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Cây non cao 11 cm. Sau một tuần cây cao thêm 6 cm nữa. Hỏi bây giờ cây non cao bao nhiêu cm?',
        visualTitle: 'Chiều cao cây non',
        part1Label: 'Ban đầu', part2Label: 'Cao thêm', wholeLabel: 'Hiện tại',
        part1: 11, part2: 6, unknown: 'whole', unit: 'cm',
        icon1: '🌱', icon2: '🌿',
        hint: 'Lấy 11 cm cộng 6 cm.',
        explanation: ['11 cm + 6 cm = 17 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Tính phép cộng: 13 cm + 6 cm = ?',
        visualTitle: 'Cộng độ dài: 13 cm + 6 cm',
        part1Label: 'Đoạn 1', part2Label: 'Đoạn 2', wholeLabel: 'Tổng độ dài',
        part1: 13, part2: 6, unknown: 'whole', unit: 'cm',
        icon1: '📏', icon2: '📐',
        hint: '3 + 6 = 9, nên 13 + 6 = 19.',
        explanation: ['13 cm + 6 cm = 19 cm.'],
      }),
      makeTwoStepMeasureQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Bé ghép nối tiếp 3 thanh gỗ nhỏ dài lần lượt 5 cm, 6 cm và 7 cm. Hỏi thanh gỗ ghép lại dài bao nhiêu cm?',
        visualTitle: 'Ghép 3 thanh gỗ nhỏ',
        labels: ['Thanh 1', 'Thanh 2', 'Thanh 3'], values: [5, 6, 7],
        icons: ['🪵', '🪵', '🪵'], wholeLabel: 'Tổng chiều dài',
        mode: 'sum_all', unit: 'cm',
        hint: '5 + 6 = 11, rồi 11 + 7 = ?',
        explanation: ['5 + 6 = 11 cm, rồi 11 + 7 = 18 cm.'],
      }),
      makeTwoStepMeasureQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Đường gấp khúc gồm 3 đoạn thẳng dài 8 cm, 4 cm và 8 cm. Hỏi độ dài đường gấp khúc đó là bao nhiêu cm?',
        visualTitle: 'Độ dài đường gấp khúc 3 đoạn',
        labels: ['Đoạn 1', 'Đoạn 2', 'Đoạn 3'], values: [8, 4, 8],
        icons: ['📏', '📐', '📏'], wholeLabel: 'Tổng độ dài',
        mode: 'sum_all', unit: 'cm',
        hint: '8 + 4 = 12, rồi 12 + 8 = ?',
        explanation: ['8 + 4 = 12 cm, rồi 12 + 8 = 20 cm.'],
      }),
    ];
  }

  // day === 4
  return [
    makePartWholeMeasureQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Tính phép trừ độ dài: 10 cm − 4 cm = ?',
      visualTitle: 'Trừ độ dài: 10 cm − 4 cm',
      part1Label: 'Cắt bớt', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
      part1: 4, part2: 6, unknown: 'part2', unit: 'cm',
      icon1: '✂️', icon2: '📏',
      hint: '10 bớt 4 còn mấy?',
      explanation: ['10 cm − 4 cm = 6 cm.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Tính phép trừ độ dài: 15 cm − 5 cm = ?',
      visualTitle: 'Trừ độ dài: 15 cm − 5 cm',
      part1Label: 'Cắt bớt', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
      part1: 5, part2: 10, unknown: 'part2', unit: 'cm',
      icon1: '✂️', icon2: '📏',
      hint: '15 bớt 5 còn đúng 1 chục (10).',
      explanation: ['15 cm − 5 cm = 10 cm.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Sợi dây ruy-băng dài 14 cm. Bé cắt đi 6 cm để gói quà. Hỏi sợi dây còn lại dài bao nhiêu cm?',
      visualTitle: 'Cắt dây ruy-băng',
      part1Label: 'Đã cắt', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
      part1: 6, part2: 8, unknown: 'part2', unit: 'cm',
      icon1: '✂️', icon2: '🎀',
      hint: 'Lấy 14 cm trừ 6 cm.',
      explanation: ['14 cm − 6 cm = 8 cm.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Bút chì dài 16 cm, bút sáp dài 9 cm. Hỏi bút chì dài hơn bút sáp bao nhiêu cm?',
      visualTitle: 'So sánh bút chì và bút sáp',
      longerLabel: 'Bút chì', shorterLabel: 'Bút sáp', longerVal: 16, shorterVal: 9,
      unknown: 'diff', unit: 'cm', diffWord: 'Dài hơn',
      iconLonger: '✏️', iconShorter: '🖍️',
      hint: 'Lấy 16 trừ 9.',
      explanation: ['16 cm − 9 cm = 7 cm.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Thanh kẹo dẻo dài 18 cm. Bé ăn bớt 7 cm. Hỏi thanh kẹo còn lại dài bao nhiêu cm?',
      visualTitle: 'Thanh kẹo dẻo còn lại',
      part1Label: 'Đã ăn', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
      part1: 7, part2: 11, unknown: 'part2', unit: 'cm',
      icon1: '🍬', icon2: '📏',
      hint: '8 − 7 = 1, nên 18 − 7 = 11.',
      explanation: ['18 cm − 7 cm = 11 cm.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Đoạn dây xanh dài 17 cm. Đoạn dây đỏ ngắn hơn đoạn dây xanh 5 cm. Hỏi đoạn dây đỏ dài bao nhiêu cm?',
      visualTitle: 'Tìm chiều dài dây đỏ',
      longerLabel: 'Dây xanh', shorterLabel: 'Dây đỏ', longerVal: 17, shorterVal: 12,
      unknown: 'shorter', unit: 'cm', diffWord: 'Ngắn hơn',
      iconLonger: '🧶', iconShorter: '🧵',
      hint: 'Ngắn hơn 5 cm thì lấy 17 trừ 5.',
      explanation: ['17 cm − 5 cm = 12 cm.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Băng giấy trắng dài 9 cm. Băng giấy vàng dài hơn băng giấy trắng 6 cm. Hỏi băng giấy vàng dài bao nhiêu cm?',
      visualTitle: 'Tìm chiều dài băng giấy vàng',
      longerLabel: 'Băng vàng', shorterLabel: 'Băng trắng', longerVal: 15, shorterVal: 9,
      unknown: 'longer', unit: 'cm', diffWord: 'Dài hơn',
      iconLonger: '🎀', iconShorter: '📄',
      hint: 'Dài hơn 6 cm thì lấy 9 cộng 6.',
      explanation: ['9 cm + 6 cm = 15 cm.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Băng giấy dài 19 cm. Sau khi bé cắt đi một đoạn thì còn lại 11 cm. Hỏi bé đã cắt đi bao nhiêu cm?',
      visualTitle: 'Tìm đoạn đã cắt',
      part1Label: 'Đã cắt', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
      part1: 8, part2: 11, unknown: 'part1', unit: 'cm',
      icon1: '✂️', icon2: '📏',
      hint: 'Lấy ban đầu (19 cm) trừ còn lại (11 cm).',
      explanation: ['19 cm − 11 cm = 8 cm.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tính phép trừ độ dài: 20 cm − 8 cm = ?',
      visualTitle: 'Trừ độ dài: 20 cm − 8 cm',
      part1Label: 'Cắt bớt', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
      part1: 8, part2: 12, unknown: 'part2', unit: 'cm',
      icon1: '✂️', icon2: '📏',
      hint: '20 − 8 = 12.',
      explanation: ['20 cm − 8 cm = 12 cm.'],
    }),
    makeTwoStepMeasureQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Sợi dây dài 18 cm. Lần thứ nhất bé cắt 5 cm, lần thứ hai bé cắt tiếp 4 cm. Hỏi sợi dây còn lại dài bao nhiêu cm?',
      visualTitle: 'Cắt dây 2 lần liên tiếp',
      labels: ['Cắt lần 1', 'Cắt lần 2', 'Còn lại'], values: [5, 4, 9],
      icons: ['✂️', '✂️', '🧶'], wholeLabel: 'Ban đầu',
      mode: 'sub_remain', unit: 'cm',
      hint: '18 − 5 = 13, rồi 13 − 4 = ?',
      explanation: ['18 − 5 = 13 cm, rồi 13 − 4 = 9 cm.'],
    }),
    makeTwoStepMeasureQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Cuộn băng dính dài 20 cm. Bé dùng 6 cm dán tranh và 5 cm dán hộp. Hỏi cuộn băng dính còn lại bao nhiêu cm?',
      visualTitle: 'Băng dính còn lại sau 2 lần dùng',
      labels: ['Dán tranh', 'Dán hộp', 'Còn lại'], values: [6, 5, 9],
      icons: ['🖼️', '📦', '📏'], wholeLabel: 'Ban đầu',
      mode: 'sub_remain', unit: 'cm',
      hint: '20 − 6 = 14, rồi 14 − 5 = ?',
      explanation: ['20 − 6 = 14 cm, rồi 14 − 5 = 9 cm.'],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): CÂN THĂNG BẰNG: NẶNG HƠN – NHẸ HƠN ('remainder')
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Cân Thăng Bằng — Đo Khối Lượng Bằng Khối Gỗ & Viên Bi',
    topicTag: 'Cân bằng khối gỗ',
    goals: [
      'Hiểu nguyên lý cân thăng bằng: hai đĩa ngang bằng nhau là nặng bằng nhau',
      'Đếm và cộng trừ khối lượng đồ vật theo đơn vị khối gỗ, viên bi',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Làm Quen Quả Cân & Đơn Vị Ki-lô-gam (kg)',
    topicTag: 'Đơn vị ki-lô-gam (kg)',
    goals: [
      'Nhận biết đơn vị đo khối lượng ki-lô-gam (kg) qua các quả cân quen thuộc',
      'Thực hiện phép cộng khối lượng theo kg trong phạm vi 20',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: So Sánh Nặng Hơn – Nhẹ Hơn (kg & Khối Gỗ)',
    topicTag: 'Nặng hơn – nhẹ hơn',
    goals: [
      'So sánh hai đồ vật để tìm phần nặng hơn hoặc nhẹ hơn',
      'Tìm khối lượng của vật nặng hơn hoặc nhẹ hơn dựa vào Sơ đồ so sánh',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Giữ Cân Thăng Bằng & Toán Đố Khối Lượng',
    topicTag: 'Giữ cân thăng bằng',
    goals: [
      'Tính số quả cân cần thêm hoặc bớt để hai đĩa cân thăng bằng',
      'Giải toán đố mua thêm, chia bớt khối lượng 1–2 bước trong phạm vi 20 kg',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const d = `g1-s7-d${day}`;
  if (day === 6) {
    return [
      makeChartReadQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Trên cân thăng bằng, 1 quả táo nặng bằng đúng 5 khối gỗ. Hỏi quả táo nặng mấy khối gỗ?',
        visualTitle: 'Cân quả táo bằng khối gỗ',
        items: [
          { label: 'Quả táo', value: 5, color: '#EF4444', masked: true },
          { label: 'Quả dâu', value: 1, color: '#EC4899' },
        ],
        expectedValue: 5, unit: 'khối gỗ', icon: '🍎', groupLabel: 'Quả táo',
        actionPrompt: 'Khi hai đĩa cân thăng bằng, số khối gỗ chính là khối lượng quả táo.',
        interactiveRule: 'Hai đĩa ngang bằng = Nặng bằng nhau',
        guidedStep: '\\text{Quả táo} = ?',
        fullStep: '\\text{Quả táo nặng } 5\\text{ khối gỗ}',
        hint: 'Hai đĩa cân thăng bằng với 5 khối gỗ.',
        explanation: ['Quả táo nặng bằng 5 khối gỗ.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: '1 chiếc ô tô đồ chơi thăng bằng với 8 viên bi. Hỏi ô tô đồ chơi nặng bằng mấy viên bi?',
        visualTitle: 'Cân ô tô bằng viên bi',
        items: [
          { label: 'Ô tô đồ chơi', value: 8, color: '#0284C7', masked: true },
          { label: 'Cục tẩy', value: 3, color: '#94A3B8' },
        ],
        expectedValue: 8, unit: 'viên bi', icon: '🚗', groupLabel: 'Ô tô đồ chơi',
        actionPrompt: 'Đếm số viên bi ở đĩa bên kia khi cân thăng bằng.',
        interactiveRule: 'Khối lượng ô tô = 8 viên bi',
        guidedStep: '\\text{Ô tô đồ chơi} = ?',
        fullStep: '\\text{Ô tô nặng } 8\\text{ viên bi}',
        hint: 'Đĩa cân thăng bằng với 8 viên bi.',
        explanation: ['Ô tô đồ chơi nặng bằng 8 viên bi.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Quả cam nặng 4 khối gỗ, quả lê nặng 5 khối gỗ. Hỏi cả hai quả nặng bằng bao nhiêu khối gỗ?',
        visualTitle: 'Tổng khối lượng cam và lê',
        part1Label: 'Quả cam', part2Label: 'Quả lê', wholeLabel: 'Cả hai quả',
        part1: 4, part2: 5, unknown: 'whole', unit: 'khối gỗ',
        icon1: '🍊', icon2: '🍐',
        hint: 'Gộp 4 khối gỗ và 5 khối gỗ.',
        explanation: ['4 + 5 = 9 khối gỗ.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Gấu bông nặng 6 khối gỗ, búp bê nặng 7 khối gỗ. Hỏi cả hai món đồ chơi nặng bao nhiêu khối gỗ?',
        visualTitle: 'Tổng khối lượng gấu bông và búp bê',
        part1Label: 'Gấu bông', part2Label: 'Búp bê', wholeLabel: 'Cả hai món',
        part1: 6, part2: 7, unknown: 'whole', unit: 'khối gỗ',
        icon1: '🧸', icon2: '🪆',
        hint: '6 + 7 = 13.',
        explanation: ['6 + 7 = 13 khối gỗ.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Quả xoài nặng 9 khối gỗ, quả chuối nặng 5 khối gỗ. Hỏi quả xoài nặng hơn quả chuối mấy khối gỗ?',
        visualTitle: 'So sánh quả xoài và quả chuối',
        longerLabel: 'Quả xoài', shorterLabel: 'Quả chuối', longerVal: 9, shorterVal: 5,
        unknown: 'diff', unit: 'khối gỗ', diffWord: 'Nặng hơn',
        iconLonger: '🥭', iconShorter: '🍌',
        hint: 'Lấy 9 trừ 5.',
        explanation: ['9 − 5 = 4 khối gỗ.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Cả hộp bút và quyển vở nặng 12 khối gỗ. Biết hộp bút nặng 5 khối gỗ. Hỏi quyển vở nặng mấy khối gỗ?',
        visualTitle: 'Tìm khối lượng quyển vở',
        part1Label: 'Hộp bút', part2Label: 'Quyển vở', wholeLabel: 'Cả hai vật',
        part1: 5, part2: 7, unknown: 'part2', unit: 'khối gỗ',
        icon1: '✏️', icon2: '📓',
        hint: 'Lấy 12 trừ 5.',
        explanation: ['12 − 5 = 7 khối gỗ.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bình nước nặng 11 khối gỗ. Cái cốc nhẹ hơn bình nước 4 khối gỗ. Hỏi cái cốc nặng mấy khối gỗ?',
        visualTitle: 'Tìm khối lượng cái cốc',
        longerLabel: 'Bình nước', shorterLabel: 'Cái cốc', longerVal: 11, shorterVal: 7,
        unknown: 'shorter', unit: 'khối gỗ', diffWord: 'Nhẹ hơn',
        iconLonger: '🍼', iconShorter: '🥤',
        hint: 'Nhẹ hơn 4 khối gỗ thì lấy 11 trừ 4.',
        explanation: ['11 − 4 = 7 khối gỗ.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Quả bóng nhựa nặng 6 viên bi. Quả bóng cao su nặng hơn bóng nhựa 5 viên bi. Hỏi bóng cao su nặng mấy viên bi?',
        visualTitle: 'Tìm khối lượng bóng cao su',
        longerLabel: 'Bóng cao su', shorterLabel: 'Bóng nhựa', longerVal: 11, shorterVal: 6,
        unknown: 'longer', unit: 'viên bi', diffWord: 'Nặng hơn',
        iconLonger: '🏀', iconShorter: '⚽',
        hint: 'Nặng hơn 5 viên bi thì lấy 6 cộng 5.',
        explanation: ['6 + 5 = 11 viên bi.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Quả dứa nặng 12 khối gỗ, quả cam nặng 6 khối gỗ, quả chanh nặng 3 khối gỗ. Hỏi quả nặng nhất hơn quả nhẹ nhất bao nhiêu khối gỗ?',
        visualTitle: 'So sánh 3 loại quả',
        items: [
          { label: 'Quả dứa', value: 12, color: '#F59E0B' },
          { label: 'Quả cam', value: 6, color: '#EA580C' },
          { label: 'Quả chanh', value: 3, color: '#10B981' },
        ],
        expectedValue: 9, operation: 'chart_extremes_diff', unit: 'khối gỗ',
        icon: '🍍', groupLabel: 'Chênh lệch',
        actionPrompt: 'Lấy khối lượng quả dứa (12) trừ quả chanh (3).',
        interactiveRule: '12 − 3 = 9 khối gỗ',
        guidedStep: '\\text{Nặng hơn} = 12 \\;?\\; 3',
        fullStep: '12 - 3 = 9\\text{ khối gỗ}',
        hint: 'Nặng nhất là 12, nhẹ nhất là 3.',
        explanation: ['12 − 3 = 9 khối gỗ.'],
      }),
      makeTwoStepMeasureQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Đĩa cân bên trái có 1 quả táo (4 khối gỗ), 1 quả cam (5 khối gỗ) và 1 quả lê (6 khối gỗ). Hỏi đĩa bên phải cần mấy khối gỗ để cân thăng bằng?',
        visualTitle: 'Cân thăng bằng với 3 quả',
        labels: ['Quả táo', 'Quả cam', 'Quả lê'], values: [4, 5, 6],
        icons: ['🍎', '🍊', '🍐'], wholeLabel: 'Tổng khối gỗ',
        mode: 'sum_all', unit: 'khối gỗ',
        hint: 'Cộng 4 + 5 + 6.',
        explanation: ['4 + 5 = 9, rồi 9 + 6 = 15 khối gỗ.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Hai quả cam giống hệt nhau, mỗi quả nặng 5 khối gỗ. Hỏi cả 2 quả cam nặng bằng bao nhiêu khối gỗ?',
        visualTitle: 'Hai quả cam giống nhau',
        part1Label: 'Cam 1', part2Label: 'Cam 2', wholeLabel: 'Cả 2 quả cam',
        part1: 5, part2: 5, unknown: 'whole', unit: 'khối gỗ',
        icon1: '🍊', icon2: '🍊',
        hint: '5 cộng 5 bằng mấy?',
        explanation: ['5 + 5 = 10 khối gỗ.'],
      }),
    ];
  }

  if (day === 7) {
    return [
      makeChartReadQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Túi gạo đặt trên cân thăng bằng với 1 quả cân 2 kg. Hỏi túi gạo nặng mấy kg?',
        visualTitle: 'Cân túi gạo 2 kg',
        items: [
          { label: 'Túi gạo', value: 2, color: '#0284C7', masked: true },
          { label: 'Gói đường', value: 1, color: '#94A3B8' },
        ],
        expectedValue: 2, unit: 'kg', icon: '⚖️', groupLabel: 'Túi gạo',
        actionPrompt: 'Đọc số kg trên quả cân khi cân thăng bằng.',
        interactiveRule: 'Túi gạo = 2 kg',
        guidedStep: '\\text{Túi gạo} = ?',
        fullStep: '\\text{Túi gạo nặng } 2\\text{ kg}',
        hint: 'Quả cân ghi số 2 kg.',
        explanation: ['Túi gạo nặng 2 kg.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Tính phép cộng khối lượng: 3 kg + 5 kg = ?',
        visualTitle: 'Cộng khối lượng: 3 kg + 5 kg',
        part1Label: 'Quả cân 1', part2Label: 'Quả cân 2', wholeLabel: 'Tổng khối lượng',
        part1: 3, part2: 5, unknown: 'whole', unit: 'kg',
        icon1: '⚖️', icon2: '🏋️',
        hint: '3 + 5 = 8, giữ nguyên đơn vị kg.',
        explanation: ['3 kg + 5 kg = 8 kg.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Quả dưa hấu thăng bằng với 1 quả cân 2 kg và 1 quả cân 3 kg. Hỏi quả dưa hấu nặng bao nhiêu kg?',
        visualTitle: 'Cân quả dưa hấu',
        part1Label: 'Quả cân 2 kg', part2Label: 'Quả cân 3 kg', wholeLabel: 'Quả dưa hấu',
        part1: 2, part2: 3, unknown: 'whole', unit: 'kg',
        icon1: '⚖️', icon2: '🍉',
        hint: 'Cộng hai quả cân 2 kg và 3 kg.',
        explanation: ['2 kg + 3 kg = 5 kg.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Mẹ mua 4 kg cam và 6 kg táo. Hỏi mẹ mua tất cả bao nhiêu kg trái cây?',
        visualTitle: 'Tổng khối lượng cam và táo',
        part1Label: 'Cam', part2Label: 'Táo', wholeLabel: 'Tất cả',
        part1: 4, part2: 6, unknown: 'whole', unit: 'kg',
        icon1: '🍊', icon2: '🍎',
        hint: '4 + 6 = 10.',
        explanation: ['4 kg + 6 kg = 10 kg.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Con mèo nặng 3 kg, con chó nặng 8 kg. Hỏi cả hai con nặng bao nhiêu kg?',
        visualTitle: 'Tổng cân nặng mèo và chó',
        part1Label: 'Con mèo', part2Label: 'Con chó', wholeLabel: 'Cả hai con',
        part1: 3, part2: 8, unknown: 'whole', unit: 'kg',
        icon1: '🐱', icon2: '🐶',
        hint: '3 + 8 = 11.',
        explanation: ['3 kg + 8 kg = 11 kg.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính phép cộng: 7 kg + 6 kg = ?',
        visualTitle: 'Cộng khối lượng: 7 kg + 6 kg',
        part1Label: 'Phần 1', part2Label: 'Phần 2', wholeLabel: 'Tổng khối lượng',
        part1: 7, part2: 6, unknown: 'whole', unit: 'kg',
        icon1: '⚖️', icon2: '⚖️',
        hint: '7 + 6 = 7 + 3 + 3.',
        explanation: ['7 kg + 6 kg = 13 kg.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bao gạo nếp nặng 10 kg, bao gạo tẻ nặng 8 kg. Hỏi cả hai bao gạo nặng bao nhiêu kg?',
        visualTitle: 'Tổng khối lượng 2 bao gạo',
        part1Label: 'Gạo nếp', part2Label: 'Gạo tẻ', wholeLabel: 'Cả hai bao',
        part1: 10, part2: 8, unknown: 'whole', unit: 'kg',
        icon1: '🌾', icon2: '🍚',
        hint: '10 cộng 8 bằng 18.',
        explanation: ['10 kg + 8 kg = 18 kg.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Giỏ khoai tây nặng 9 kg, giỏ cà rốt nặng 5 kg. Hỏi cả hai giỏ nặng bao nhiêu kg?',
        visualTitle: 'Tổng khối lượng khoai và cà rốt',
        part1Label: 'Khoai tây', part2Label: 'Cà rốt', wholeLabel: 'Cả hai giỏ',
        part1: 9, part2: 5, unknown: 'whole', unit: 'kg',
        icon1: '🥔', icon2: '🥕',
        hint: '9 + 5 = 14.',
        explanation: ['9 kg + 5 kg = 14 kg.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tính phép cộng: 12 kg + 7 kg = ?',
        visualTitle: 'Cộng khối lượng: 12 kg + 7 kg',
        part1Label: 'Phần 1', part2Label: 'Phần 2', wholeLabel: 'Tổng khối lượng',
        part1: 12, part2: 7, unknown: 'whole', unit: 'kg',
        icon1: '⚖️', icon2: '⚖️',
        hint: '2 + 7 = 9, nên 12 + 7 = 19.',
        explanation: ['12 kg + 7 kg = 19 kg.'],
      }),
      makeTwoStepMeasureQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Một thùng quả thăng bằng với 3 quả cân: 5 kg, 5 kg và 2 kg. Hỏi thùng quả nặng bao nhiêu kg?',
        visualTitle: 'Tổng 3 quả cân',
        labels: ['Quả cân 5 kg', 'Quả cân 5 kg', 'Quả cân 2 kg'], values: [5, 5, 2],
        icons: ['⚖️', '⚖️', '⚖️'], wholeLabel: 'Thùng quả',
        mode: 'sum_all', unit: 'kg',
        hint: '5 + 5 = 10, rồi 10 + 2 = ?',
        explanation: ['5 + 5 + 2 = 12 kg.'],
      }),
      makeTwoStepMeasureQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Bố xách 3 túi hàng nặng lần lượt 6 kg, 4 kg và 7 kg. Hỏi bố xách tất cả bao nhiêu kg?',
        visualTitle: 'Tổng khối lượng 3 túi hàng',
        labels: ['Túi 1', 'Túi 2', 'Túi 3'], values: [6, 4, 7],
        icons: ['🛍️', '🛍️', '🛍️'], wholeLabel: 'Tất cả',
        mode: 'sum_all', unit: 'kg',
        hint: '6 + 4 = 10, rồi 10 + 7 = ?',
        explanation: ['6 + 4 = 10 kg, rồi 10 + 7 = 17 kg.'],
      }),
    ];
  }

  if (day === 8) {
    return [
      makeCompareMeasureQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Quả mít nặng 9 kg, quả dưa hấu nặng 5 kg. Hỏi quả mít nặng hơn quả dưa hấu mấy kg?',
        visualTitle: 'So sánh quả mít và dưa hấu',
        longerLabel: 'Quả mít', shorterLabel: 'Dưa hấu', longerVal: 9, shorterVal: 5,
        unknown: 'diff', unit: 'kg', diffWord: 'Nặng hơn',
        iconLonger: '🍈', iconShorter: '🍉',
        hint: 'Lấy 9 kg trừ 5 kg.',
        explanation: ['9 kg − 5 kg = 4 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Túi gạo nặng 10 kg, túi đậu nặng 3 kg. Hỏi túi đậu nhẹ hơn túi gạo mấy kg?',
        visualTitle: 'So sánh túi gạo và túi đậu',
        longerLabel: 'Túi gạo', shorterLabel: 'Túi đậu', longerVal: 10, shorterVal: 3,
        unknown: 'diff', unit: 'kg', diffWord: 'Nhẹ hơn',
        iconLonger: '🌾', iconShorter: '🫘',
        hint: 'Lấy 10 kg trừ 3 kg.',
        explanation: ['10 kg − 3 kg = 7 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Con chó nặng 12 kg. Con mèo nhẹ hơn con chó 8 kg. Hỏi con mèo nặng bao nhiêu kg?',
        visualTitle: 'Tìm cân nặng con mèo',
        longerLabel: 'Con chó', shorterLabel: 'Con mèo', longerVal: 12, shorterVal: 4,
        unknown: 'shorter', unit: 'kg', diffWord: 'Nhẹ hơn',
        iconLonger: '🐶', iconShorter: '🐱',
        hint: 'Nhẹ hơn 8 kg thì lấy 12 trừ 8.',
        explanation: ['12 kg − 8 kg = 4 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Thùng táo nặng 8 kg. Thùng lê nặng hơn thùng táo 5 kg. Hỏi thùng lê nặng bao nhiêu kg?',
        visualTitle: 'Tìm khối lượng thùng lê',
        longerLabel: 'Thùng lê', shorterLabel: 'Thùng táo', longerVal: 13, shorterVal: 8,
        unknown: 'longer', unit: 'kg', diffWord: 'Nặng hơn',
        iconLonger: '🍐', iconShorter: '🍎',
        hint: 'Nặng hơn 5 kg thì lấy 8 cộng 5.',
        explanation: ['8 kg + 5 kg = 13 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bao ngô nặng 15 kg, bao khoai nặng 9 kg. Hỏi bao ngô nặng hơn bao khoai bao nhiêu kg?',
        visualTitle: 'So sánh bao ngô và bao khoai',
        longerLabel: 'Bao ngô', shorterLabel: 'Bao khoai', longerVal: 15, shorterVal: 9,
        unknown: 'diff', unit: 'kg', diffWord: 'Nặng hơn',
        iconLonger: '🌽', iconShorter: '🥔',
        hint: 'Lấy 15 trừ 9.',
        explanation: ['15 kg − 9 kg = 6 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bé Bi nặng 19 kg. Em gái nhẹ hơn bé Bi 6 kg. Hỏi em gái nặng bao nhiêu kg?',
        visualTitle: 'Tìm cân nặng em gái',
        longerLabel: 'Bé Bi', shorterLabel: 'Em gái', longerVal: 19, shorterVal: 13,
        unknown: 'shorter', unit: 'kg', diffWord: 'Nhẹ hơn',
        iconLonger: '👦', iconShorter: '👧',
        hint: '19 trừ 6 bằng mấy?',
        explanation: ['19 kg − 6 kg = 13 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Chú thỏ nặng 4 kg. Chú cừu nặng hơn chú thỏ 11 kg. Hỏi chú cừu nặng bao nhiêu kg?',
        visualTitle: 'Tìm cân nặng chú cừu',
        longerLabel: 'Chú cừu', shorterLabel: 'Chú thỏ', longerVal: 15, shorterVal: 4,
        unknown: 'longer', unit: 'kg', diffWord: 'Nặng hơn',
        iconLonger: '🐑', iconShorter: '🐰',
        hint: '4 + 11 = 15.',
        explanation: ['4 kg + 11 kg = 15 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Cặp sách của anh nặng 7 kg, cặp sách của em nặng 3 kg. Hỏi cặp của anh nặng hơn cặp của em mấy kg?',
        visualTitle: 'So sánh 2 chiếc cặp sách',
        longerLabel: 'Cặp anh', shorterLabel: 'Cặp em', longerVal: 7, shorterVal: 3,
        unknown: 'diff', unit: 'kg', diffWord: 'Nặng hơn',
        iconLonger: '🎒', iconShorter: '🎒',
        hint: 'Lấy 7 trừ 3.',
        explanation: ['7 kg − 3 kg = 4 kg.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Gấu con nặng 18 kg, cún con nặng 10 kg, mèo con nặng 5 kg. Hỏi bạn nặng nhất hơn bạn nhẹ nhất mấy kg?',
        visualTitle: 'So sánh cân nặng 3 bạn nhỏ',
        items: [
          { label: 'Gấu con', value: 18, color: '#7C3AED' },
          { label: 'Cún con', value: 10, color: '#0284C7' },
          { label: 'Mèo con', value: 5, color: '#F59E0B' },
        ],
        expectedValue: 13, operation: 'chart_extremes_diff', unit: 'kg',
        icon: '🐻', groupLabel: 'Chênh lệch',
        actionPrompt: 'Lấy cân nặng gấu con (18 kg) trừ mèo con (5 kg).',
        interactiveRule: '18 − 5 = 13 kg',
        guidedStep: '\\text{Nặng hơn} = 18 \\;?\\; 5',
        fullStep: '18 - 5 = 13\\text{ kg}',
        hint: '18 − 5 = 13.',
        explanation: ['18 kg − 5 kg = 13 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Bao xi măng nặng 20 kg. Bao cát nhẹ hơn bao xi măng 7 kg. Hỏi bao cát nặng bao nhiêu kg?',
        visualTitle: 'Tìm khối lượng bao cát',
        longerLabel: 'Bao xi măng', shorterLabel: 'Bao cát', longerVal: 20, shorterVal: 13,
        unknown: 'shorter', unit: 'kg', diffWord: 'Nhẹ hơn',
        iconLonger: '🧱', iconShorter: '🪨',
        hint: '20 trừ 7 bằng 13.',
        explanation: ['20 kg − 7 kg = 13 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Quả bí ngô nặng 14 kg, quả bưởi nặng 3 kg. Hỏi quả bí ngô nặng hơn quả bưởi bao nhiêu kg?',
        visualTitle: 'So sánh bí ngô và bưởi',
        longerLabel: 'Bí ngô', shorterLabel: 'Quả bưởi', longerVal: 14, shorterVal: 3,
        unknown: 'diff', unit: 'kg', diffWord: 'Nặng hơn',
        iconLonger: '🎃', iconShorter: '🍊',
        hint: '14 − 3 = 11.',
        explanation: ['14 kg − 3 kg = 11 kg.'],
      }),
    ];
  }

  // day === 9
  return [
    makePartWholeMeasureQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Đĩa cân trái có quả dưa 7 kg. Đĩa cân phải mới có quả cân 4 kg. Cần đặt thêm mấy kg vào đĩa phải để cân thăng bằng?',
      visualTitle: 'Thêm quả cân để thăng bằng',
      part1Label: 'Đã có', part2Label: 'Cần thêm', wholeLabel: 'Quả dưa',
      part1: 4, part2: 3, unknown: 'part2', unit: 'kg',
      icon1: '⚖️', icon2: '➕',
      hint: '4 cộng mấy bằng 7?',
      explanation: ['7 kg − 4 kg = 3 kg. Cần thêm 3 kg.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Đĩa cân trái có túi gạo 10 kg. Đĩa cân phải có quả cân 6 kg. Cần thêm mấy kg vào đĩa phải để cân thăng bằng?',
      visualTitle: 'Giữ cân thăng bằng 10 kg',
      part1Label: 'Đã có', part2Label: 'Cần thêm', wholeLabel: 'Túi gạo',
      part1: 6, part2: 4, unknown: 'part2', unit: 'kg',
      icon1: '⚖️', icon2: '➕',
      hint: '10 − 6 = 4.',
      explanation: ['10 kg − 6 kg = 4 kg.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Bao gạo nặng 15 kg. Mẹ lấy ra 6 kg để nấu cơm. Hỏi trong bao còn lại bao nhiêu kg gạo?',
      visualTitle: 'Gạo còn lại trong bao',
      part1Label: 'Đã lấy', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
      part1: 6, part2: 9, unknown: 'part2', unit: 'kg',
      icon1: '🍚', icon2: '🌾',
      hint: 'Lấy 15 kg trừ 6 kg.',
      explanation: ['15 kg − 6 kg = 9 kg.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Cả quả cân 2 kg và hộp bánh trên đĩa trái nặng bằng quả cân 9 kg ở đĩa phải. Hỏi hộp bánh nặng mấy kg?',
      visualTitle: 'Tìm khối lượng hộp bánh',
      part1Label: 'Quả cân 2 kg', part2Label: 'Hộp bánh', wholeLabel: 'Tổng đĩa phải',
      part1: 2, part2: 7, unknown: 'part2', unit: 'kg',
      icon1: '⚖️', icon2: '🎂',
      hint: 'Lấy 9 kg trừ 2 kg.',
      explanation: ['9 kg − 2 kg = 7 kg.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Cửa hàng có 14 kg cam, đã bán đi 8 kg cam. Hỏi cửa hàng còn lại bao nhiêu kg cam?',
      visualTitle: 'Số kg cam còn lại',
      part1Label: 'Đã bán', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
      part1: 8, part2: 6, unknown: 'part2', unit: 'kg',
      icon1: '🍊', icon2: '🧺',
      hint: '14 − 8 = 6.',
      explanation: ['14 kg − 8 kg = 6 kg.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Đĩa trái có 12 kg gạo, đĩa phải có 16 kg gạo. Cần lấy bớt mấy kg ở đĩa phải để hai đĩa nặng bằng nhau?',
      visualTitle: 'Bớt gạo để cân thăng bằng',
      part1Label: 'Đĩa trái', part2Label: 'Cần bớt', wholeLabel: 'Đĩa phải',
      part1: 12, part2: 4, unknown: 'part2', unit: 'kg',
      icon1: '🌾', icon2: '⚖️',
      hint: 'Lấy 16 trừ 12.',
      explanation: ['16 kg − 12 kg = 4 kg.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Bác nông dân thu hoạch được 18 kg bí đỏ, bác biếu hàng xóm 5 kg. Hỏi bác còn lại bao nhiêu kg bí đỏ?',
      visualTitle: 'Bí đỏ còn lại',
      part1Label: 'Biếu hàng xóm', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
      part1: 5, part2: 13, unknown: 'part2', unit: 'kg',
      icon1: '🎃', icon2: '🧺',
      hint: '18 − 5 = 13.',
      explanation: ['18 kg − 5 kg = 13 kg.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Sau khi mẹ bán đi 7 kg táo thì còn lại 9 kg táo. Hỏi lúc đầu mẹ có bao nhiêu kg táo?',
      visualTitle: 'Tìm số kg táo lúc đầu',
      part1Label: 'Đã bán', part2Label: 'Còn lại', wholeLabel: 'Lúc đầu',
      part1: 7, part2: 9, unknown: 'whole', unit: 'kg',
      icon1: '🍎', icon2: '🍏',
      hint: 'Gộp số táo đã bán (7 kg) và còn lại (9 kg).',
      explanation: ['7 kg + 9 kg = 16 kg.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Cả thùng và cam nặng 13 kg. Riêng vỏ thùng nặng 2 kg. Hỏi phần cam bên trong nặng bao nhiêu kg?',
      visualTitle: 'Tìm khối lượng cam bên trong',
      part1Label: 'Vỏ thùng', part2Label: 'Phần cam', wholeLabel: 'Cả thùng cam',
      part1: 2, part2: 11, unknown: 'part2', unit: 'kg',
      icon1: '📦', icon2: '🍊',
      hint: 'Lấy cả thùng (13 kg) trừ vỏ thùng (2 kg).',
      explanation: ['13 kg − 2 kg = 11 kg.'],
    }),
    makeTwoStepMeasureQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Bao đường nặng 20 kg. Buổi sáng cô bán 6 kg, buổi chiều cô bán 5 kg. Hỏi trong bao còn lại bao nhiêu kg đường?',
      visualTitle: 'Số kg đường còn lại',
      labels: ['Bán sáng', 'Bán chiều', 'Còn lại'], values: [6, 5, 9],
      icons: ['🛍️', '🛍️', '⚖️'], wholeLabel: 'Ban đầu',
      mode: 'sub_remain', unit: 'kg',
      hint: '20 − 6 = 14, rồi 14 − 5 = ?',
      explanation: ['20 − 6 = 14 kg, rồi 14 − 5 = 9 kg.'],
    }),
    makeTwoStepMeasureQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Đĩa cân trái có túi xoài 15 kg. Đĩa phải đã có quả cân 5 kg và quả cân 4 kg. Cần đặt thêm mấy kg vào đĩa phải để cân thăng bằng?',
      visualTitle: 'Thêm quả cân cho đủ 15 kg',
      labels: ['Quả cân 5 kg', 'Quả cân 4 kg', 'Cần thêm'], values: [5, 4, 6],
      icons: ['⚖️', '⚖️', '❓'], wholeLabel: 'Túi xoài',
      mode: 'sub_remain', unit: 'kg',
      hint: '15 − 5 = 10, rồi 10 − 4 = ?',
      explanation: ['15 − 5 = 10 kg, rồi 10 − 4 = 6 kg.'],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): XEM ĐỒNG HỒ: GIỜ ĐÚNG & GIỜ RƯỠI ('interval')
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Xem Đồng Hồ — Giờ Đúng (1 Giờ – 12 Giờ)',
    topicTag: 'Xem giờ đúng',
    goals: [
      'Nhận biết kim ngắn chỉ giờ, kim dài chỉ số 12 là giờ đúng',
      'Đọc thành thạo các mốc giờ đúng gắn với sinh hoạt hằng ngày của bé',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Xem Đồng Hồ — Giờ Rưỡi (Kim Dài Chỉ Số 6)',
    topicTag: 'Xem giờ rưỡi',
    goals: [
      'Nhận biết khi kim dài chỉ số 6 là giờ rưỡi và kim ngắn nằm giữa hai số',
      'Đọc đúng các mốc giờ rưỡi quen thuộc như 6 giờ rưỡi, 7 giờ rưỡi, 11 giờ rưỡi',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Thêm & Bớt 1–2 Giờ Trên Đồng Hồ',
    topicTag: 'Cộng trừ giờ',
    goals: [
      'Xác định được mấy giờ sau khi thêm 1 giờ, 2 giờ hoặc 3 giờ',
      'Xác định được mấy giờ trước đó khi lùi lại 1 giờ hoặc 2 giờ',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Tính Khoảng Thời Gian (Mấy Giờ?)',
    topicTag: 'Tính khoảng thời gian',
    goals: [
      'Tính được khoảng thời gian từ giờ bắt đầu đến giờ kết thúc (bằng phép trừ)',
      'Giải bài toán thời gian thực tế về giờ học, giờ chơi, giờ ngủ của bé',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const d = `g1-s7-d${day}`;
  if (day === 11) {
    return [
      makeChartReadQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trên đồng hồ, kim dài chỉ đúng số 12, kim ngắn chỉ đúng số 7. Hỏi đồng hồ đang chỉ mấy giờ?',
        visualTitle: 'Đọc giờ đúng: 7 giờ',
        items: [
          { label: 'Kim ngắn (giờ)', value: 7, color: '#0284C7', masked: true },
          { label: 'Kim dài (số 12)', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 7, unit: 'giờ', icon: '🕖', groupLabel: 'Giờ hiện tại',
        actionPrompt: 'Kim dài chỉ số 12 là giờ đúng; xem kim ngắn chỉ số mấy.',
        interactiveRule: 'Kim ngắn chỉ số 7 -> 7 giờ',
        guidedStep: '\\text{Đồng hồ chỉ} = ?',
        fullStep: '\\text{Đồng hồ chỉ } 7\\text{ giờ}',
        hint: 'Kim ngắn chỉ số 7, kim dài chỉ số 12.',
        explanation: ['Kim dài chỉ 12, kim ngắn chỉ 7 là 7 giờ đúng.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Khi đồng hồ chỉ đúng 9 giờ, kim dài chỉ đúng vào số mấy trên mặt đồng hồ?',
        visualTitle: 'Vị trí kim dài khi giờ đúng',
        items: [
          { label: 'Kim dài', value: 12, color: '#F59E0B', masked: true },
          { label: 'Kim ngắn', value: 9, color: '#0284C7' },
        ],
        expectedValue: 12, unit: '', answerPrefix: 'Số', icon: '🕘', groupLabel: 'Số kim dài chỉ',
        actionPrompt: 'Mọi mốc giờ đúng, kim dài luôn chỉ thẳng lên đỉnh đồng hồ.',
        interactiveRule: 'Giờ đúng -> Kim dài chỉ số 12',
        guidedStep: '\\text{Kim dài chỉ} = ?',
        fullStep: '\\text{Kim dài chỉ số } 12',
        hint: 'Giờ đúng thì kim dài luôn chỉ số 12.',
        explanation: ['Khi là giờ đúng, kim dài luôn chỉ số 12.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé thức dậy khi kim ngắn chỉ số 6 và kim dài chỉ số 12. Hỏi bé thức dậy lúc mấy giờ?',
        visualTitle: 'Giờ thức dậy buổi sáng',
        items: [
          { label: 'Giờ thức dậy', value: 6, color: '#10B981', masked: true },
          { label: 'Kim dài', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 6, unit: 'giờ', icon: '🕕', groupLabel: 'Giờ thức dậy',
        actionPrompt: 'Kim ngắn chỉ số 6 và kim dài chỉ số 12.',
        interactiveRule: '6 giờ đúng',
        guidedStep: '\\text{Giờ thức dậy} = ?',
        fullStep: '\\text{Bé thức dậy lúc } 6\\text{ giờ}',
        hint: 'Xem kim ngắn chỉ số 6.',
        explanation: ['Bé thức dậy lúc 6 giờ sáng.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Cả nhà ăn cơm trưa khi kim ngắn chỉ số 11 và kim dài chỉ số 12. Hỏi lúc đó là mấy giờ?',
        visualTitle: 'Giờ ăn cơm trưa',
        items: [
          { label: 'Giờ ăn trưa', value: 11, color: '#F59E0B', masked: true },
          { label: 'Kim dài', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 11, unit: 'giờ', icon: '🕚', groupLabel: 'Giờ ăn trưa',
        actionPrompt: 'Kim ngắn chỉ số 11, kim dài chỉ số 12.',
        interactiveRule: '11 giờ đúng',
        guidedStep: '\\text{Giờ ăn trưa} = ?',
        fullStep: '\\text{Lúc đó là } 11\\text{ giờ}',
        hint: 'Kim ngắn chỉ vào số 11.',
        explanation: ['Lúc đó là 11 giờ trưa.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé tan học buổi chiều khi kim ngắn chỉ số 4 và kim dài chỉ số 12. Hỏi bé tan học lúc mấy giờ?',
        visualTitle: 'Giờ tan học buổi chiều',
        items: [
          { label: 'Giờ tan học', value: 4, color: '#0284C7', masked: true },
          { label: 'Kim dài', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 4, unit: 'giờ', icon: '🕓', groupLabel: 'Giờ tan học',
        actionPrompt: 'Kim ngắn chỉ số 4, kim dài chỉ số 12.',
        interactiveRule: '4 giờ đúng',
        guidedStep: '\\text{Giờ tan học} = ?',
        fullStep: '\\text{Bé tan học lúc } 4\\text{ giờ}',
        hint: 'Kim ngắn chỉ số 4.',
        explanation: ['Bé tan học lúc 4 giờ chiều.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Khi cả kim ngắn và kim dài đều chập vào nhau ở số 12 thì đồng hồ chỉ mấy giờ?',
        visualTitle: 'Hai kim cùng chỉ số 12',
        items: [
          { label: 'Kim ngắn', value: 12, color: '#7C3AED', masked: true },
          { label: 'Kim dài', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 12, unit: 'giờ', icon: '🕛', groupLabel: 'Giờ hiện tại',
        actionPrompt: 'Kim ngắn chỉ số 12 và kim dài cũng chỉ số 12.',
        interactiveRule: '12 giờ đúng',
        guidedStep: '\\text{Đồng hồ chỉ} = ?',
        fullStep: '\\text{Đồng hồ chỉ } 12\\text{ giờ}',
        hint: 'Cả hai kim đều ở số 12.',
        explanation: ['Hai kim cùng chỉ số 12 là 12 giờ đúng.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé học bài buổi tối khi kim ngắn chỉ số 8 và kim dài chỉ số 12. Hỏi bé bắt đầu học lúc mấy giờ?',
        visualTitle: 'Giờ học bài buổi tối',
        items: [
          { label: 'Giờ học bài', value: 8, color: '#0284C7', masked: true },
          { label: 'Kim dài', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 8, unit: 'giờ', icon: '🕗', groupLabel: 'Giờ học bài',
        actionPrompt: 'Kim ngắn chỉ số 8, kim dài chỉ số 12.',
        interactiveRule: '8 giờ đúng',
        guidedStep: '\\text{Giờ học bài} = ?',
        fullStep: '\\text{Bé học bài lúc } 8\\text{ giờ}',
        hint: 'Kim ngắn chỉ số 8.',
        explanation: ['Bé bắt đầu học lúc 8 giờ tối.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé đi ngủ khi kim ngắn chỉ số 9 và kim dài chỉ số 12. Hỏi bé đi ngủ lúc mấy giờ?',
        visualTitle: 'Giờ đi ngủ buổi tối',
        items: [
          { label: 'Giờ đi ngủ', value: 9, color: '#7C3AED', masked: true },
          { label: 'Kim dài', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 9, unit: 'giờ', icon: '🕘', groupLabel: 'Giờ đi ngủ',
        actionPrompt: 'Kim ngắn chỉ số 9, kim dài chỉ số 12.',
        interactiveRule: '9 giờ đúng',
        guidedStep: '\\text{Giờ đi ngủ} = ?',
        fullStep: '\\text{Bé đi ngủ lúc } 9\\text{ giờ}',
        hint: 'Kim ngắn chỉ số 9.',
        explanation: ['Bé đi ngủ lúc 9 giờ tối.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Đồng hồ chỉ 3 giờ đúng. Hỏi kim ngắn đang chỉ vào số mấy?',
        visualTitle: 'Kim ngắn lúc 3 giờ đúng',
        items: [
          { label: 'Kim ngắn', value: 3, color: '#10B981', masked: true },
          { label: 'Kim dài', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 3, unit: '', answerPrefix: 'Số', icon: '🕒', groupLabel: 'Kim ngắn',
        actionPrompt: 'Kim ngắn luôn chỉ đúng số giờ.',
        interactiveRule: '3 giờ -> Kim ngắn chỉ số 3',
        guidedStep: '\\text{Kim ngắn chỉ} = ?',
        fullStep: '\\text{Kim ngắn chỉ số } 3',
        hint: '3 giờ thì kim ngắn chỉ số mấy?',
        explanation: ['Lúc 3 giờ đúng, kim ngắn chỉ số 3.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bây giờ là 2 giờ đúng. Khi kim dài quay đúng 1 vòng trở lại số 12 thì đồng hồ chỉ mấy giờ?',
        visualTitle: 'Quay thêm 1 giờ từ 2 giờ',
        start: 2, delta: 1, unit: 'giờ', icon: '🕒',
        ruleHint: 'Kim dài quay 1 vòng là thêm 1 giờ',
        hint: '2 giờ thêm 1 giờ là mấy giờ?',
        explanation: ['2 + 1 = 3 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bây giờ là 5 giờ đúng. Khi kim dài quay thêm 1 vòng nữa trở lại số 12 thì đồng hồ chỉ mấy giờ?',
        visualTitle: 'Quay thêm 1 giờ từ 5 giờ',
        start: 5, delta: 1, unit: 'giờ', icon: '🕕',
        ruleHint: 'Từ 5 giờ tiến thêm 1 giờ',
        hint: '5 giờ thêm 1 giờ là mấy giờ?',
        explanation: ['5 + 1 = 6 giờ.'],
      }),
    ];
  }

  if (day === 12) {
    return [
      makeChartReadQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Khi đồng hồ chỉ giờ rưỡi, kim dài luôn chỉ thẳng xuống số mấy trên mặt đồng hồ?',
        visualTitle: 'Vị trí kim dài khi giờ rưỡi',
        items: [
          { label: 'Kim dài (giờ rưỡi)', value: 6, color: '#F59E0B', masked: true },
          { label: 'Kim dài (giờ đúng)', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 6, unit: '', answerPrefix: 'Số', icon: '🕡', groupLabel: 'Kim dài',
        actionPrompt: 'Nửa vòng đồng hồ là từ số 12 đi xuống số 6.',
        interactiveRule: 'Giờ rưỡi -> Kim dài chỉ số 6',
        guidedStep: '\\text{Kim dài chỉ} = ?',
        fullStep: '\\text{Kim dài chỉ số } 6',
        hint: 'Giờ rưỡi thì kim dài chỉ thẳng xuống dưới (số 6).',
        explanation: ['Khi đồng hồ chỉ giờ rưỡi, kim dài luôn chỉ số 6.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Kim dài chỉ số 6, kim ngắn nằm giữa số 7 và số 8. Hỏi đồng hồ chỉ mấy giờ rưỡi?',
        visualTitle: 'Đọc giờ rưỡi: 7 giờ rưỡi',
        items: [
          { label: 'Số giờ đã qua', value: 7, color: '#0284C7', masked: true },
          { label: 'Số giờ sắp tới', value: 8, color: '#94A3B8' },
        ],
        expectedValue: 7, unit: 'giờ rưỡi', icon: '🕢', groupLabel: 'Giờ hiện tại',
        actionPrompt: 'Kim ngắn qua số 7 chưa tới số 8, kim dài chỉ số 6 -> 7 giờ rưỡi.',
        interactiveRule: 'Đọc theo số nhỏ hơn mà kim ngắn vừa đi qua',
        guidedStep: '\\text{Đồng hồ chỉ} = ?',
        fullStep: '\\text{Đồng hồ chỉ } 7\\text{ giờ rưỡi}',
        hint: 'Kim ngắn vừa qua số 7 nên là 7 giờ rưỡi.',
        explanation: ['Kim ngắn nằm giữa 7 và 8, kim dài chỉ 6 là 7 giờ rưỡi.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé ăn sáng khi kim dài chỉ số 6 và kim ngắn nằm giữa số 6 và số 7. Hỏi bé ăn sáng lúc mấy giờ rưỡi?',
        visualTitle: 'Giờ ăn sáng: 6 giờ rưỡi',
        items: [
          { label: 'Giờ ăn sáng', value: 6, color: '#10B981', masked: true },
          { label: 'Số tiếp theo', value: 7, color: '#94A3B8' },
        ],
        expectedValue: 6, unit: 'giờ rưỡi', icon: '🕡', groupLabel: 'Giờ ăn sáng',
        actionPrompt: 'Kim ngắn nằm giữa 6 và 7 -> vừa đi qua số 6.',
        interactiveRule: '6 giờ rưỡi',
        guidedStep: '\\text{Giờ ăn sáng} = ?',
        fullStep: '\\text{Bé ăn sáng lúc } 6\\text{ giờ rưỡi}',
        hint: 'Giữa 6 và 7 là 6 giờ rưỡi.',
        explanation: ['Bé ăn sáng lúc 6 giờ rưỡi.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Giờ ra chơi bắt đầu khi kim dài chỉ số 6, kim ngắn nằm giữa số 9 và số 10. Hỏi giờ ra chơi bắt đầu lúc mấy giờ rưỡi?',
        visualTitle: 'Giờ ra chơi: 9 giờ rưỡi',
        items: [
          { label: 'Giờ ra chơi', value: 9, color: '#F59E0B', masked: true },
          { label: 'Số tiếp theo', value: 10, color: '#94A3B8' },
        ],
        expectedValue: 9, unit: 'giờ rưỡi', icon: '🕤', groupLabel: 'Giờ ra chơi',
        actionPrompt: 'Kim ngắn nằm giữa 9 và 10, kim dài chỉ 6.',
        interactiveRule: '9 giờ rưỡi',
        guidedStep: '\\text{Giờ ra chơi} = ?',
        fullStep: '\\text{Giờ ra chơi lúc } 9\\text{ giờ rưỡi}',
        hint: 'Kim ngắn vừa đi qua số 9.',
        explanation: ['Giờ ra chơi bắt đầu lúc 9 giờ rưỡi.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé ngủ trưa khi kim dài chỉ số 6, kim ngắn nằm giữa số 11 và số 12. Hỏi bé ngủ trưa lúc mấy giờ rưỡi?',
        visualTitle: 'Giờ ngủ trưa: 11 giờ rưỡi',
        items: [
          { label: 'Giờ ngủ trưa', value: 11, color: '#7C3AED', masked: true },
          { label: 'Số tiếp theo', value: 12, color: '#94A3B8' },
        ],
        expectedValue: 11, unit: 'giờ rưỡi', icon: '🕦', groupLabel: 'Giờ ngủ trưa',
        actionPrompt: 'Kim ngắn nằm giữa 11 và 12, kim dài chỉ số 6.',
        interactiveRule: '11 giờ rưỡi',
        guidedStep: '\\text{Giờ ngủ trưa} = ?',
        fullStep: '\\text{Bé ngủ trưa lúc } 11\\text{ giờ rưỡi}',
        hint: 'Kim ngắn vừa qua số 11.',
        explanation: ['Bé ngủ trưa lúc 11 giờ rưỡi.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Kim dài chỉ số 6, kim ngắn nằm giữa số 2 và số 3. Hỏi đồng hồ chỉ mấy giờ rưỡi?',
        visualTitle: 'Đọc giờ rưỡi: 2 giờ rưỡi',
        items: [
          { label: 'Giờ hiện tại', value: 2, color: '#0284C7', masked: true },
          { label: 'Số tiếp theo', value: 3, color: '#94A3B8' },
        ],
        expectedValue: 2, unit: 'giờ rưỡi', icon: '🕝', groupLabel: 'Giờ hiện tại',
        actionPrompt: 'Kim ngắn giữa 2 và 3, kim dài chỉ số 6.',
        interactiveRule: '2 giờ rưỡi',
        guidedStep: '\\text{Đồng hồ chỉ} = ?',
        fullStep: '\\text{Đồng hồ chỉ } 2\\text{ giờ rưỡi}',
        hint: 'Kim ngắn vừa đi qua số 2.',
        explanation: ['Đồng hồ chỉ 2 giờ rưỡi.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé tập vẽ khi kim dài chỉ số 6, kim ngắn nằm giữa số 4 và số 5. Hỏi bé tập vẽ lúc mấy giờ rưỡi?',
        visualTitle: 'Giờ tập vẽ: 4 giờ rưỡi',
        items: [
          { label: 'Giờ tập vẽ', value: 4, color: '#10B981', masked: true },
          { label: 'Số tiếp theo', value: 5, color: '#94A3B8' },
        ],
        expectedValue: 4, unit: 'giờ rưỡi', icon: '🕟', groupLabel: 'Giờ tập vẽ',
        actionPrompt: 'Kim ngắn giữa 4 và 5, kim dài chỉ số 6.',
        interactiveRule: '4 giờ rưỡi',
        guidedStep: '\\text{Giờ tập vẽ} = ?',
        fullStep: '\\text{Bé tập vẽ lúc } 4\\text{ giờ rưỡi}',
        hint: 'Giữa 4 và 5 là 4 giờ rưỡi.',
        explanation: ['Bé tập vẽ lúc 4 giờ rưỡi.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé xem hoạt hình khi kim dài chỉ số 6, kim ngắn nằm giữa số 5 và số 6. Hỏi lúc đó là mấy giờ rưỡi?',
        visualTitle: 'Giờ xem hoạt hình: 5 giờ rưỡi',
        items: [
          { label: 'Giờ xem phim', value: 5, color: '#F59E0B', masked: true },
          { label: 'Số tiếp theo', value: 6, color: '#94A3B8' },
        ],
        expectedValue: 5, unit: 'giờ rưỡi', icon: '🕠', groupLabel: 'Giờ xem phim',
        actionPrompt: 'Kim ngắn giữa 5 và 6, kim dài chỉ số 6.',
        interactiveRule: '5 giờ rưỡi',
        guidedStep: '\\text{Lúc đó là} = ?',
        fullStep: '\\text{Lúc đó là } 5\\text{ giờ rưỡi}',
        hint: 'Kim ngắn vừa đi qua số 5.',
        explanation: ['Lúc đó là 5 giờ rưỡi.'],
      }),
      makeChartReadQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Kim dài chỉ số 6, kim ngắn nằm giữa số 8 và số 9. Hỏi đồng hồ đang chỉ mấy giờ rưỡi?',
        visualTitle: 'Đọc giờ rưỡi: 8 giờ rưỡi',
        items: [
          { label: 'Giờ hiện tại', value: 8, color: '#0284C7', masked: true },
          { label: 'Số tiếp theo', value: 9, color: '#94A3B8' },
        ],
        expectedValue: 8, unit: 'giờ rưỡi', icon: '🕣', groupLabel: 'Giờ hiện tại',
        actionPrompt: 'Kim ngắn giữa 8 và 9, kim dài chỉ số 6.',
        interactiveRule: '8 giờ rưỡi',
        guidedStep: '\\text{Đồng hồ chỉ} = ?',
        fullStep: '\\text{Đồng hồ chỉ } 8\\text{ giờ rưỡi}',
        hint: 'Kim ngắn vừa đi qua số 8.',
        explanation: ['Đồng hồ chỉ 8 giờ rưỡi.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bây giờ là 3 giờ rưỡi. Sau đúng 1 giờ nữa thì đồng hồ chỉ mấy giờ rưỡi?',
        visualTitle: 'Sau 1 giờ từ 3 giờ rưỡi',
        start: 3, delta: 1, unit: 'giờ rưỡi', icon: '🕞',
        ruleHint: 'Từ 3 giờ rưỡi tiến thêm 1 giờ',
        hint: '3 + 1 = 4, giữ nguyên phần rưỡi.',
        explanation: ['3 giờ rưỡi thêm 1 giờ là 4 giờ rưỡi.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bây giờ là 7 giờ rưỡi. Sau đúng 2 giờ nữa thì đồng hồ chỉ mấy giờ rưỡi?',
        visualTitle: 'Sau 2 giờ từ 7 giờ rưỡi',
        start: 7, delta: 2, unit: 'giờ rưỡi', icon: '🕢',
        ruleHint: 'Từ 7 giờ rưỡi tiến thêm 2 giờ',
        hint: '7 + 2 = 9, giữ nguyên phần rưỡi.',
        explanation: ['7 giờ rưỡi thêm 2 giờ là 9 giờ rưỡi.'],
      }),
    ];
  }

  if (day === 13) {
    return [
      makeTimeSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Bây giờ là 7 giờ sáng. Sau 1 giờ nữa là mấy giờ?',
        visualTitle: 'Thêm 1 giờ từ 7 giờ',
        start: 7, delta: 1, unit: 'giờ', icon: '🕖',
        ruleHint: 'Từ 7 giờ đếm tiến thêm 1 giờ',
        hint: '7 + 1 = 8.',
        explanation: ['7 giờ + 1 giờ = 8 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Bây giờ là 9 giờ. Sau 2 giờ nữa là mấy giờ?',
        visualTitle: 'Thêm 2 giờ từ 9 giờ',
        start: 9, delta: 2, unit: 'giờ', icon: '🕘',
        ruleHint: 'Từ 9 giờ đếm tiến thêm 2 giờ',
        hint: '9 + 2 = 11.',
        explanation: ['9 giờ + 2 giờ = 11 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé bắt đầu học lúc 8 giờ và học trong 2 giờ. Hỏi bé học xong lúc mấy giờ?',
        visualTitle: 'Giờ học xong: 8 giờ + 2 giờ',
        start: 8, delta: 2, unit: 'giờ', icon: '📚',
        ruleHint: 'Từ 8 giờ cộng thêm 2 giờ',
        hint: '8 + 2 = 10.',
        explanation: ['8 giờ + 2 giờ = 10 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé đi công viên lúc 3 giờ chiều và chơi trong 2 giờ. Hỏi bé về nhà lúc mấy giờ?',
        visualTitle: 'Giờ về nhà: 3 giờ + 2 giờ',
        start: 3, delta: 2, unit: 'giờ', icon: '🎡',
        ruleHint: 'Từ 3 giờ tiến thêm 2 giờ',
        hint: '3 + 2 = 5.',
        explanation: ['3 giờ + 2 giờ = 5 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bây giờ là 6 giờ. Hỏi 1 giờ trước đó là mấy giờ?',
        visualTitle: 'Lùi 1 giờ từ 6 giờ',
        start: 6, delta: -1, unit: 'giờ', icon: '🕕',
        ruleHint: 'Từ 6 giờ đếm lùi 1 giờ',
        hint: '6 − 1 = 5.',
        explanation: ['6 giờ − 1 giờ = 5 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé vẽ tranh lúc 4 giờ chiều và vẽ trong 3 giờ. Hỏi bé vẽ xong lúc mấy giờ?',
        visualTitle: 'Thêm 3 giờ từ 4 giờ',
        start: 4, delta: 3, unit: 'giờ', icon: '🎨',
        ruleHint: 'Từ 4 giờ tiến thêm 3 giờ',
        hint: '4 + 3 = 7.',
        explanation: ['4 giờ + 3 giờ = 7 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bây giờ là 10 giờ. Hỏi 2 giờ trước đó là mấy giờ?',
        visualTitle: 'Lùi 2 giờ từ 10 giờ',
        start: 10, delta: -2, unit: 'giờ', icon: '🕙',
        ruleHint: 'Từ 10 giờ đếm lùi 2 giờ',
        hint: '10 − 2 = 8.',
        explanation: ['10 giờ − 2 giờ = 8 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Chuyến xe xuất phát lúc 6 giờ sáng và đi trong 3 giờ. Hỏi xe tới nơi lúc mấy giờ?',
        visualTitle: 'Thêm 3 giờ từ 6 giờ',
        start: 6, delta: 3, unit: 'giờ', icon: '🚌',
        ruleHint: 'Từ 6 giờ tiến thêm 3 giờ',
        hint: '6 + 3 = 9.',
        explanation: ['6 giờ + 3 giờ = 9 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bây giờ là 9 giờ rưỡi. Hỏi 2 giờ trước đó là mấy giờ rưỡi?',
        visualTitle: 'Lùi 2 giờ từ 9 giờ rưỡi',
        start: 9, delta: -2, unit: 'giờ rưỡi', icon: '🕤',
        ruleHint: 'Từ 9 giờ rưỡi đếm lùi 2 giờ',
        hint: '9 − 2 = 7, giữ nguyên phần rưỡi.',
        explanation: ['9 giờ rưỡi lùi 2 giờ là 7 giờ rưỡi.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé hoàn thành bài tập lúc 11 giờ sau khi làm trong 3 giờ. Hỏi bé bắt đầu làm bài lúc mấy giờ?',
        visualTitle: 'Tìm giờ bắt đầu: 11 giờ − 3 giờ',
        start: 11, delta: -3, unit: 'giờ', icon: '📝',
        ruleHint: 'Từ 11 giờ lùi lại 3 giờ',
        hint: '11 − 3 = 8.',
        explanation: ['11 giờ − 3 giờ = 8 giờ.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Mẹ bắt đầu nấu ăn lúc 5 giờ rưỡi và nấu xong sau 1 giờ. Hỏi mẹ nấu xong lúc mấy giờ rưỡi?',
        visualTitle: 'Thêm 1 giờ từ 5 giờ rưỡi',
        start: 5, delta: 1, unit: 'giờ rưỡi', icon: '🍲',
        ruleHint: 'Từ 5 giờ rưỡi tiến thêm 1 giờ',
        hint: '5 + 1 = 6, giữ nguyên phần rưỡi.',
        explanation: ['5 giờ rưỡi + 1 giờ = 6 giờ rưỡi.'],
      }),
    ];
  }

  // day === 14
  return [
    makeCompareMeasureQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Bé học toán từ 8 giờ đến 9 giờ. Hỏi bé học toán trong mấy giờ?',
      visualTitle: 'Khoảng thời gian: 8 giờ đến 9 giờ',
      longerLabel: 'Giờ xong', shorterLabel: 'Giờ bắt đầu', longerVal: 9, shorterVal: 8,
      unknown: 'diff', unit: 'giờ', diffWord: 'Thời gian',
      iconLonger: '🕘', iconShorter: '🕗',
      hint: 'Lấy giờ kết thúc (9) trừ giờ bắt đầu (8).',
      explanation: ['9 − 8 = 1 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Bé đọc sách từ 2 giờ đến 4 giờ chiều. Hỏi bé đọc sách trong mấy giờ?',
      visualTitle: 'Khoảng thời gian: 2 giờ đến 4 giờ',
      longerLabel: 'Giờ xong', shorterLabel: 'Giờ bắt đầu', longerVal: 4, shorterVal: 2,
      unknown: 'diff', unit: 'giờ', diffWord: 'Thời gian',
      iconLonger: '🕓', iconShorter: '🕑',
      hint: 'Lấy 4 trừ 2.',
      explanation: ['4 − 2 = 2 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Buổi học sáng bắt đầu từ 8 giờ đến 11 giờ. Hỏi buổi học sáng kéo dài mấy giờ?',
      visualTitle: 'Thời gian buổi học sáng',
      longerLabel: 'Giờ tan học', shorterLabel: 'Giờ vào học', longerVal: 11, shorterVal: 8,
      unknown: 'diff', unit: 'giờ', diffWord: 'Kéo dài',
      iconLonger: '🕚', iconShorter: '🕗',
      hint: 'Lấy 11 trừ 8.',
      explanation: ['11 − 8 = 3 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Bé đi dã ngoại từ 7 giờ sáng đến 12 giờ trưa. Hỏi chuyến dã ngoại kéo dài mấy giờ?',
      visualTitle: 'Thời gian đi dã ngoại',
      longerLabel: 'Giờ kết thúc', shorterLabel: 'Giờ bắt đầu', longerVal: 12, shorterVal: 7,
      unknown: 'diff', unit: 'giờ', diffWord: 'Kéo dài',
      iconLonger: '🕛', iconShorter: '🕖',
      hint: 'Lấy 12 trừ 7.',
      explanation: ['12 − 7 = 5 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Mẹ đi chợ từ 6 giờ đến 8 giờ sáng. Hỏi mẹ đi chợ hết mấy giờ?',
      visualTitle: 'Thời gian mẹ đi chợ',
      longerLabel: 'Giờ về', shorterLabel: 'Giờ đi', longerVal: 8, shorterVal: 6,
      unknown: 'diff', unit: 'giờ', diffWord: 'Thời gian',
      iconLonger: '🕗', iconShorter: '🕕',
      hint: '8 − 6 = 2.',
      explanation: ['8 − 6 = 2 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Phim hoạt hình chiếu từ 5 giờ đến 7 giờ tối. Hỏi bộ phim chiếu trong mấy giờ?',
      visualTitle: 'Thời lượng phim hoạt hình',
      longerLabel: 'Giờ hết phim', shorterLabel: 'Giờ bắt đầu', longerVal: 7, shorterVal: 5,
      unknown: 'diff', unit: 'giờ', diffWord: 'Thời lượng',
      iconLonger: '🕖', iconShorter: '🕔',
      hint: '7 − 5 = 2.',
      explanation: ['7 − 5 = 2 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Lớp vẽ mở cửa từ 1 giờ chiều đến 5 giờ chiều. Hỏi lớp vẽ mở cửa mấy giờ?',
      visualTitle: 'Thời gian mở cửa lớp vẽ',
      longerLabel: 'Giờ đóng cửa', shorterLabel: 'Giờ mở cửa', longerVal: 5, shorterVal: 1,
      unknown: 'diff', unit: 'giờ', diffWord: 'Mở cửa',
      iconLonger: '🕔', iconShorter: '🕐',
      hint: '5 − 1 = 4.',
      explanation: ['5 − 1 = 4 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Bé chơi lắp ráp từ 3 giờ đến 6 giờ chiều. Hỏi bé chơi lắp ráp mấy giờ?',
      visualTitle: 'Thời gian chơi lắp ráp',
      longerLabel: 'Giờ xong', shorterLabel: 'Giờ bắt đầu', longerVal: 6, shorterVal: 3,
      unknown: 'diff', unit: 'giờ', diffWord: 'Thời gian',
      iconLonger: '🕕', iconShorter: '🕒',
      hint: '6 − 3 = 3.',
      explanation: ['6 − 3 = 3 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Bố làm việc buổi sáng từ 7 giờ đến 11 giờ. Hỏi buổi sáng bố làm việc mấy giờ?',
      visualTitle: 'Giờ làm việc buổi sáng',
      longerLabel: 'Giờ nghỉ trưa', shorterLabel: 'Giờ vào làm', longerVal: 11, shorterVal: 7,
      unknown: 'diff', unit: 'giờ', diffWord: 'Làm việc',
      iconLonger: '🕚', iconShorter: '🕖',
      hint: '11 − 7 = 4.',
      explanation: ['11 − 7 = 4 giờ.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Buổi sáng bé học 3 giờ, buổi chiều bé học 2 giờ. Hỏi cả ngày bé học tất cả mấy giờ?',
      visualTitle: 'Tổng số giờ học cả ngày',
      part1Label: 'Buổi sáng', part2Label: 'Buổi chiều', wholeLabel: 'Cả ngày',
      part1: 3, part2: 2, unknown: 'whole', unit: 'giờ',
      icon1: '☀️', icon2: '🌤️',
      hint: 'Cộng số giờ học buổi sáng và buổi chiều.',
      explanation: ['3 giờ + 2 giờ = 5 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Bé Lan học đàn từ 4 giờ đến 6 giờ. Bé Nam học vẽ từ 2 giờ đến 5 giờ. Hỏi bé Nam học nhiều hơn bé Lan mấy giờ?',
      visualTitle: 'So sánh thời gian học của Nam và Lan',
      longerLabel: 'Bé Nam', shorterLabel: 'Bé Lan', longerVal: 3, shorterVal: 2,
      unknown: 'diff', unit: 'giờ', diffWord: 'Nhiều hơn',
      iconLonger: '🎨', iconShorter: '🎹',
      hint: 'Lan học 6 − 4 = 2 giờ; Nam học 5 − 2 = 3 giờ. So sánh 3 và 2.',
      explanation: ['Bé Lan học 2 giờ, bé Nam học 3 giờ. Nam học nhiều hơn: 3 − 2 = 1 giờ.'],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): NGÀY TRONG TUẦN & TỔNG ÔN CHẶNG 7 ('bar_model')
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: 7 Ngày Trong Tuần & Đếm Số Ngày (1 Tuần, 2 Tuần)',
    topicTag: '7 ngày trong tuần',
    goals: [
      'Ghi nhớ 1 tuần lễ có 7 ngày, 2 tuần lễ có 14 ngày',
      'Tính số ngày đi học, ngày nghỉ cuối tuần và cộng trừ số ngày trong phạm vi 20',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Lịch Tuần — Hôm Qua, Hôm Nay & Ngày Mai',
    topicTag: 'Hôm qua – hôm nay – ngày mai',
    goals: [
      'Xác định đúng Thứ của ngày hôm qua, ngày mai và sau 2–3 ngày',
      'Vận dụng dãy số Thứ 2 đến Thứ 7 để giải bài toán lịch tuần đơn giản',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Toán Đố Tổng Hợp — Độ Dài & Khối Lượng',
    topicTag: 'Toán đố độ dài – khối lượng',
    goals: [
      'Vận dụng Sơ đồ thanh Bar Model giải toán đố 1–2 bước về cm và kg',
      'Phân biệt đúng phép cộng – phép trừ trong bài toán hơn kém, nối thêm, cắt bớt',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn Chặng 7 — Đo Lường, Thời Gian & Lịch Tuần',
    topicTag: 'Tổng ôn Chặng 7',
    goals: [
      'Ôn tập vững vàng cả 4 trụ cột Chặng 7: Độ dài (cm), Khối lượng (kg), Đồng hồ & Lịch tuần',
      'Sẵn sàng tự tin bước vào bài Kiểm tra Toàn Chặng 7 (Ngày 20)',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const d = `g1-s7-d${day}`;
  if (day === 16) {
    return [
      makeChartReadQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Một tuần lễ có tất cả bao nhiêu ngày?',
        visualTitle: 'Số ngày trong 1 tuần lễ',
        items: [
          { label: '1 tuần lễ', value: 7, color: '#0284C7', masked: true },
          { label: 'Ngày đi học', value: 5, color: '#10B981' },
        ],
        expectedValue: 7, unit: 'ngày', icon: '📅', groupLabel: '1 tuần lễ',
        actionPrompt: 'Đếm từ Thứ 2, Thứ 3, Thứ 4, Thứ 5, Thứ 6, Thứ 7 đến Chủ nhật.',
        interactiveRule: '1 tuần = 7 ngày',
        guidedStep: '\\text{1 tuần có} = ?',
        fullStep: '1\\text{ tuần} = 7\\text{ ngày}',
        hint: 'Từ Thứ 2 đến Chủ nhật có mấy ngày?',
        explanation: ['Một tuần lễ có 7 ngày.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Một tuần lễ có 7 ngày. Bé đi học 5 ngày từ Thứ 2 đến Thứ 6. Hỏi bé được nghỉ mấy ngày cuối tuần?',
        visualTitle: 'Ngày đi học và ngày nghỉ',
        part1Label: 'Đi học', part2Label: 'Nghỉ cuối tuần', wholeLabel: '1 tuần',
        part1: 5, part2: 2, unknown: 'part2', unit: 'ngày',
        icon1: '🎒', icon2: '🎈',
        hint: 'Lấy 7 ngày trừ 5 ngày đi học.',
        explanation: ['7 − 5 = 2 ngày (Thứ 7 và Chủ nhật).'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: '1 tuần có 7 ngày. Hỏi 2 tuần lễ có tất cả bao nhiêu ngày?',
        visualTitle: 'Số ngày trong 2 tuần lễ',
        part1Label: 'Tuần 1', part2Label: 'Tuần 2', wholeLabel: '2 tuần lễ',
        part1: 7, part2: 7, unknown: 'whole', unit: 'ngày',
        icon1: '📅', icon2: '📅',
        hint: '7 ngày + 7 ngày = ?',
        explanation: ['7 + 7 = 14 ngày. Vậy 2 tuần có 14 ngày.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé về quê chơi 1 tuần và thêm 3 ngày nữa. Hỏi bé ở quê tất cả bao nhiêu ngày?',
        visualTitle: '1 tuần và 3 ngày',
        part1Label: '1 tuần', part2Label: 'Thêm 3 ngày', wholeLabel: 'Tổng số ngày',
        part1: 7, part2: 3, unknown: 'whole', unit: 'ngày',
        icon1: '📅', icon2: '🏡',
        hint: 'Đổi 1 tuần = 7 ngày, rồi cộng thêm 3 ngày.',
        explanation: ['7 + 3 = 10 ngày.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé nghỉ hè ở nhà bà ngoại 1 tuần và 5 ngày. Hỏi bé ở nhà bà ngoại mấy ngày?',
        visualTitle: '1 tuần và 5 ngày',
        part1Label: '1 tuần', part2Label: 'Thêm 5 ngày', wholeLabel: 'Tổng số ngày',
        part1: 7, part2: 5, unknown: 'whole', unit: 'ngày',
        icon1: '📅', icon2: '🌻',
        hint: '7 ngày + 5 ngày = ?',
        explanation: ['7 + 5 = 12 ngày.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trong 2 tuần lễ, mỗi tuần bé đi học 5 ngày. Hỏi trong 2 tuần bé đi học mấy ngày?',
        visualTitle: 'Số ngày đi học trong 2 tuần',
        part1Label: 'Tuần 1', part2Label: 'Tuần 2', wholeLabel: '2 tuần',
        part1: 5, part2: 5, unknown: 'whole', unit: 'ngày',
        icon1: '🏫', icon2: '🏫',
        hint: '5 + 5 = 10 ngày.',
        explanation: ['5 + 5 = 10 ngày đi học.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Kỳ nghỉ kéo dài 14 ngày. Bé đã nghỉ được 6 ngày. Hỏi bé còn được nghỉ bao nhiêu ngày nữa?',
        visualTitle: 'Số ngày nghỉ còn lại',
        part1Label: 'Đã nghỉ', part2Label: 'Còn lại', wholeLabel: 'Kỳ nghỉ',
        part1: 6, part2: 8, unknown: 'part2', unit: 'ngày',
        icon1: '🏖️', icon2: '📅',
        hint: 'Lấy 14 trừ 6.',
        explanation: ['14 − 6 = 8 ngày.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Hạt đậu nảy mầm sau 4 ngày và ra lá sau thêm 7 ngày nữa. Hỏi từ lúc gieo hạt đến lúc ra lá mất mấy ngày?',
        visualTitle: 'Số ngày hạt đậu ra lá',
        part1Label: 'Nảy mầm', part2Label: 'Ra lá', wholeLabel: 'Tổng số ngày',
        part1: 4, part2: 7, unknown: 'whole', unit: 'ngày',
        icon1: '🌱', icon2: '🌿',
        hint: '4 + 7 = 11.',
        explanation: ['4 + 7 = 11 ngày.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé đọc xong quyển truyện trong 2 tuần và 2 ngày. Hỏi bé đọc quyển truyện đó hết mấy ngày?',
        visualTitle: '2 tuần và 2 ngày',
        part1Label: '2 tuần', part2Label: 'Thêm 2 ngày', wholeLabel: 'Tổng số ngày',
        part1: 14, part2: 2, unknown: 'whole', unit: 'ngày',
        icon1: '📅', icon2: '📖',
        hint: '2 tuần = 14 ngày, cộng thêm 2 ngày.',
        explanation: ['14 + 2 = 16 ngày.'],
      }),
      makeTwoStepMeasureQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé đi du lịch 2 tuần (14 ngày): ở biển 5 ngày, lên núi 4 ngày, số ngày còn lại về thăm ông bà. Hỏi bé thăm ông bà mấy ngày?',
        visualTitle: 'Lịch trình 14 ngày của bé',
        labels: ['Ở biển', 'Lên núi', 'Thăm ông bà'], values: [5, 4, 5],
        icons: ['🏖️', '⛰️', '🏡'], wholeLabel: '2 tuần',
        mode: 'sub_remain', unit: 'ngày',
        hint: '14 − 5 = 9, rồi 9 − 4 = ?',
        explanation: ['14 − 5 = 9 ngày, rồi 9 − 4 = 5 ngày.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Còn 18 ngày nữa là đến sinh nhật bé. Sau 1 tuần lễ (7 ngày) trôi qua, còn bao nhiêu ngày nữa đến sinh nhật bé?',
        visualTitle: 'Đếm ngược đến sinh nhật',
        part1Label: 'Đã qua 1 tuần', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
        part1: 7, part2: 11, unknown: 'part2', unit: 'ngày',
        icon1: '📅', icon2: '🎂',
        hint: 'Lấy 18 trừ 7.',
        explanation: ['18 − 7 = 11 ngày.'],
      }),
    ];
  }

  if (day === 17) {
    return [
      makeTimeSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Hôm nay là Thứ 3. Hỏi ngày mai là Thứ mấy?',
        visualTitle: 'Ngày mai của Thứ 3',
        start: 3, delta: 1, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Ngày mai = Hôm nay tiến thêm 1 ngày',
        hint: 'Sau Thứ 3 là Thứ mấy?',
        explanation: ['Sau Thứ 3 là Thứ 4 (3 + 1 = 4).'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Hôm nay là Thứ 5. Hỏi hôm qua là Thứ mấy?',
        visualTitle: 'Hôm qua của Thứ 5',
        start: 5, delta: -1, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Hôm qua = Hôm nay lùi lại 1 ngày',
        hint: 'Trước Thứ 5 là Thứ mấy?',
        explanation: ['Trước Thứ 5 là Thứ 4 (5 − 1 = 4).'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Hôm nay là Thứ 2. Hỏi 2 ngày nữa là Thứ mấy?',
        visualTitle: 'Sau 2 ngày từ Thứ 2',
        start: 2, delta: 2, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Từ Thứ 2 tiến thêm 2 ngày',
        hint: 'Thứ 2 -> Thứ 3 -> Thứ 4.',
        explanation: ['2 + 2 = 4, tức là Thứ 4.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Hôm nay là Thứ 4. Hỏi 3 ngày nữa là Thứ mấy?',
        visualTitle: 'Sau 3 ngày từ Thứ 4',
        start: 4, delta: 3, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Từ Thứ 4 tiến thêm 3 ngày',
        hint: '4 + 3 = 7.',
        explanation: ['4 + 3 = 7, tức là Thứ 7.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Hôm nay là Thứ 6. Hỏi 2 ngày trước là Thứ mấy?',
        visualTitle: '2 ngày trước của Thứ 6',
        start: 6, delta: -2, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Từ Thứ 6 lùi lại 2 ngày',
        hint: '6 − 2 = 4.',
        explanation: ['6 − 2 = 4, tức là Thứ 4.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Ngày mai là Thứ 7. Hỏi hôm nay là Thứ mấy?',
        visualTitle: 'Tìm hôm nay khi ngày mai là Thứ 7',
        start: 7, delta: -1, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Lùi 1 ngày từ ngày mai (Thứ 7)',
        hint: 'Trước Thứ 7 là Thứ mấy?',
        explanation: ['7 − 1 = 6, vậy hôm nay là Thứ 6.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Hôm qua là Thứ 3. Hỏi hôm nay là Thứ mấy?',
        visualTitle: 'Tìm hôm nay khi hôm qua là Thứ 3',
        start: 3, delta: 1, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Tiến 1 ngày từ hôm qua (Thứ 3)',
        hint: 'Sau Thứ 3 là Thứ mấy?',
        explanation: ['3 + 1 = 4, vậy hôm nay là Thứ 4.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Hôm qua là Thứ 4. Hỏi ngày mai là Thứ mấy?',
        visualTitle: 'Từ hôm qua (Thứ 4) đến ngày mai',
        start: 4, delta: 2, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Hôm qua -> Hôm nay -> Ngày mai (tiến 2 ngày)',
        hint: 'Hôm qua Thứ 4 -> Hôm nay Thứ 5 -> Ngày mai Thứ mấy?',
        explanation: ['4 + 2 = 6, vậy ngày mai là Thứ 6.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Hôm nay là Thứ 7. Hỏi 3 ngày trước là Thứ mấy?',
        visualTitle: '3 ngày trước của Thứ 7',
        start: 7, delta: -3, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Từ Thứ 7 lùi lại 3 ngày',
        hint: '7 − 3 = 4.',
        explanation: ['7 − 3 = 4, tức là Thứ 4.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Ngày mai là Thứ 6. Hỏi hôm qua là Thứ mấy?',
        visualTitle: 'Từ ngày mai (Thứ 6) lùi về hôm qua',
        start: 6, delta: -2, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Lùi 2 ngày từ Thứ 6',
        hint: 'Ngày mai Thứ 6 -> Hôm nay Thứ 5 -> Hôm qua Thứ mấy?',
        explanation: ['6 − 2 = 4, vậy hôm qua là Thứ 4.'],
      }),
      makeTimeSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Hôm nay là ngày 10, là Thứ 3. Hỏi 4 ngày nữa (ngày 14) là Thứ mấy?',
        visualTitle: 'Sau 4 ngày từ Thứ 3',
        start: 3, delta: 4, unit: '', answerPrefix: 'Thứ', icon: '📅',
        ruleHint: 'Từ Thứ 3 tiến thêm 4 ngày',
        hint: '3 + 4 = 7.',
        explanation: ['3 + 4 = 7, tức là Thứ 7.'],
      }),
    ];
  }

  if (day === 18) {
    return [
      makePartWholeMeasureQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Sợi dây xanh dài 8 cm, sợi dây đỏ dài 7 cm. Hỏi cả hai sợi dây dài bao nhiêu cm?',
        visualTitle: 'Tổng chiều dài 2 sợi dây',
        part1Label: 'Dây xanh', part2Label: 'Dây đỏ', wholeLabel: 'Cả hai dây',
        part1: 8, part2: 7, unknown: 'whole', unit: 'cm',
        icon1: '🧶', icon2: '🧵',
        hint: '8 + 7 = 15.',
        explanation: ['8 cm + 7 cm = 15 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Mẹ mua 6 kg gạo và 5 kg đường. Hỏi mẹ mua tất cả bao nhiêu kg?',
        visualTitle: 'Tổng khối lượng gạo và đường',
        part1Label: 'Gạo', part2Label: 'Đường', wholeLabel: 'Tất cả',
        part1: 6, part2: 5, unknown: 'whole', unit: 'kg',
        icon1: '🌾', icon2: '🧂',
        hint: '6 + 5 = 11.',
        explanation: ['6 kg + 5 kg = 11 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bút chì của An dài 15 cm, bút chì của Bình dài 9 cm. Hỏi bút của An dài hơn bút của Bình bao nhiêu cm?',
        visualTitle: 'So sánh bút của An và Bình',
        longerLabel: 'Bút của An', shorterLabel: 'Bút của Bình', longerVal: 15, shorterVal: 9,
        unknown: 'diff', unit: 'cm', diffWord: 'Dài hơn',
        iconLonger: '✏️', iconShorter: '✏️',
        hint: 'Lấy 15 trừ 9.',
        explanation: ['15 cm − 9 cm = 6 cm.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Túi cam nặng 14 kg. Túi quýt nhẹ hơn túi cam 6 kg. Hỏi túi quýt nặng bao nhiêu kg?',
        visualTitle: 'Tìm khối lượng túi quýt',
        longerLabel: 'Túi cam', shorterLabel: 'Túi quýt', longerVal: 14, shorterVal: 8,
        unknown: 'shorter', unit: 'kg', diffWord: 'Nhẹ hơn',
        iconLonger: '🍊', iconShorter: '🍊',
        hint: 'Nhẹ hơn 6 kg thì lấy 14 trừ 6.',
        explanation: ['14 kg − 6 kg = 8 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Đoạn dây vàng dài 7 cm. Đoạn dây tím dài hơn đoạn dây vàng 8 cm. Hỏi đoạn dây tím dài bao nhiêu cm?',
        visualTitle: 'Tìm chiều dài dây tím',
        longerLabel: 'Dây tím', shorterLabel: 'Dây vàng', longerVal: 15, shorterVal: 7,
        unknown: 'longer', unit: 'cm', diffWord: 'Dài hơn',
        iconLonger: '🎀', iconShorter: '🎗️',
        hint: 'Dài hơn 8 cm thì lấy 7 cộng 8.',
        explanation: ['7 cm + 8 cm = 15 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Thanh gỗ dài 19 cm. Chú thợ cưa đi 7 cm. Hỏi thanh gỗ còn lại dài bao nhiêu cm?',
        visualTitle: 'Thanh gỗ còn lại',
        part1Label: 'Đã cưa', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
        part1: 7, part2: 12, unknown: 'part2', unit: 'cm',
        icon1: '🪚', icon2: '🪵',
        hint: '19 − 7 = 12.',
        explanation: ['19 cm − 7 cm = 12 cm.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Thùng táo có 17 kg. Cô bán đi một số táo thì còn lại 8 kg. Hỏi cô đã bán bao nhiêu kg táo?',
        visualTitle: 'Số kg táo đã bán',
        part1Label: 'Đã bán', part2Label: 'Còn lại', wholeLabel: 'Ban đầu',
        part1: 9, part2: 8, unknown: 'part1', unit: 'kg',
        icon1: '🍎', icon2: '🧺',
        hint: 'Lấy 17 trừ 8.',
        explanation: ['17 kg − 8 kg = 9 kg.'],
      }),
      makeCompareMeasureQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Gà trống nặng 4 kg. Chó con nặng hơn gà trống 9 kg. Hỏi chó con nặng bao nhiêu kg?',
        visualTitle: 'Tìm cân nặng chó con',
        longerLabel: 'Chó con', shorterLabel: 'Gà trống', longerVal: 13, shorterVal: 4,
        unknown: 'longer', unit: 'kg', diffWord: 'Nặng hơn',
        iconLonger: '🐶', iconShorter: '🐓',
        hint: '4 + 9 = 13.',
        explanation: ['4 kg + 9 kg = 13 kg.'],
      }),
      makePartWholeMeasureQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Sau khi cắt đi 6 cm dây để buộc hoa thì sợi dây còn lại 11 cm. Hỏi lúc đầu sợi dây dài bao nhiêu cm?',
        visualTitle: 'Tìm chiều dài sợi dây lúc đầu',
        part1Label: 'Đã cắt', part2Label: 'Còn lại', wholeLabel: 'Lúc đầu',
        part1: 6, part2: 11, unknown: 'whole', unit: 'cm',
        icon1: '✂️', icon2: '🧶',
        hint: 'Gộp 6 cm và 11 cm.',
        explanation: ['6 cm + 11 cm = 17 cm.'],
      }),
      makeTwoStepMeasureQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Sợi dây dài 19 cm. Bé cắt 5 cm làm nơ và 6 cm gói quà. Hỏi sợi dây còn lại dài bao nhiêu cm?',
        visualTitle: 'Sợi dây còn lại sau 2 lần cắt',
        labels: ['Làm nơ', 'Gói quà', 'Còn lại'], values: [5, 6, 8],
        icons: ['🎀', '🎁', '🧶'], wholeLabel: 'Ban đầu',
        mode: 'sub_remain', unit: 'cm',
        hint: '19 − 5 = 14, rồi 14 − 6 = ?',
        explanation: ['19 − 5 = 14 cm, rồi 14 − 6 = 8 cm.'],
      }),
      makeTwoStepMeasureQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bà mua 4 kg cam, 5 kg táo và 6 kg dưa hấu. Hỏi bà mua tất cả bao nhiêu kg trái cây?',
        visualTitle: 'Tổng khối lượng 3 loại quả',
        labels: ['Cam', 'Táo', 'Dưa hấu'], values: [4, 5, 6],
        icons: ['🍊', '🍎', '🍉'], wholeLabel: 'Tất cả',
        mode: 'sum_all', unit: 'kg',
        hint: '4 + 5 = 9, rồi 9 + 6 = ?',
        explanation: ['4 + 5 + 6 = 15 kg.'],
      }),
    ];
  }

  // day === 19: Tổng ôn Chặng 7
  return [
    makeChartReadQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Cây bút đặt từ vạch 0 đến vạch 13 trên thước cm. Hỏi cây bút dài bao nhiêu cm?',
      visualTitle: 'Ôn tập đọc thước cm',
      items: [
        { label: 'Cây bút', value: 13, color: '#0284C7', masked: true },
        { label: 'Cục tẩy', value: 4, color: '#94A3B8' },
      ],
      expectedValue: 13, unit: 'cm', icon: '✏️', groupLabel: 'Cây bút',
      actionPrompt: 'Đọc số đo tại vạch cuối của cây bút.',
      interactiveRule: 'Từ 0 đến 13 là 13 cm',
      guidedStep: '\\text{Chiều dài bút} = ?',
      fullStep: '\\text{Cây bút dài } 13\\text{ cm}',
      hint: 'Từ vạch 0 đến vạch 13.',
      explanation: ['Cây bút dài 13 cm.'],
    }),
    makeChartReadQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Kim dài chỉ số 6, kim ngắn nằm giữa số 10 và số 11. Hỏi đồng hồ chỉ mấy giờ rưỡi?',
      visualTitle: 'Ôn tập xem giờ rưỡi',
      items: [
        { label: 'Giờ hiện tại', value: 10, color: '#F59E0B', masked: true },
        { label: 'Số tiếp theo', value: 11, color: '#94A3B8' },
      ],
      expectedValue: 10, unit: 'giờ rưỡi', icon: '🕥', groupLabel: 'Giờ hiện tại',
      actionPrompt: 'Kim ngắn vừa đi qua số 10, kim dài chỉ số 6.',
      interactiveRule: '10 giờ rưỡi',
      guidedStep: '\\text{Đồng hồ chỉ} = ?',
      fullStep: '\\text{Đồng hồ chỉ } 10\\text{ giờ rưỡi}',
      hint: 'Giữa 10 và 11 là 10 giờ rưỡi.',
      explanation: ['Đồng hồ chỉ 10 giờ rưỡi.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Băng giấy xanh dài 9 cm, băng giấy đỏ dài 8 cm. Hỏi cả hai băng giấy dài bao nhiêu cm?',
      visualTitle: 'Ôn tập cộng độ dài',
      part1Label: 'Băng xanh', part2Label: 'Băng đỏ', wholeLabel: 'Cả hai băng',
      part1: 9, part2: 8, unknown: 'whole', unit: 'cm',
      icon1: '🎀', icon2: '🎗️',
      hint: '9 + 8 = 17.',
      explanation: ['9 cm + 8 cm = 17 cm.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Quả dưa hấu nặng 6 kg, quả mít nặng 13 kg. Hỏi quả mít nặng hơn quả dưa hấu mấy kg?',
      visualTitle: 'Ôn tập so sánh khối lượng',
      longerLabel: 'Quả mít', shorterLabel: 'Dưa hấu', longerVal: 13, shorterVal: 6,
      unknown: 'diff', unit: 'kg', diffWord: 'Nặng hơn',
      iconLonger: '🍈', iconShorter: '🍉',
      hint: '13 − 6 = 7.',
      explanation: ['13 kg − 6 kg = 7 kg.'],
    }),
    makeTimeSequenceQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bé bắt đầu vẽ lúc 3 giờ chiều và vẽ trong 2 giờ. Hỏi bé vẽ xong lúc mấy giờ?',
      visualTitle: 'Ôn tập cộng thêm giờ',
      start: 3, delta: 2, unit: 'giờ', icon: '🎨',
      ruleHint: 'Từ 3 giờ tiến thêm 2 giờ',
      hint: '3 + 2 = 5.',
      explanation: ['3 giờ + 2 giờ = 5 giờ.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé học bài từ 7 giờ tối đến 9 giờ tối. Hỏi bé học bài trong mấy giờ?',
      visualTitle: 'Ôn tập tính khoảng thời gian',
      longerLabel: 'Giờ xong', shorterLabel: 'Giờ bắt đầu', longerVal: 9, shorterVal: 7,
      unknown: 'diff', unit: 'giờ', diffWord: 'Thời gian',
      iconLonger: '🕘', iconShorter: '🕖',
      hint: '9 − 7 = 2.',
      explanation: ['9 − 7 = 2 giờ.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Đĩa cân trái có bao gạo 11 kg. Đĩa cân phải đã có quả cân 5 kg. Cần đặt thêm mấy kg để cân thăng bằng?',
      visualTitle: 'Ôn tập giữ cân thăng bằng',
      part1Label: 'Đã có', part2Label: 'Cần thêm', wholeLabel: 'Bao gạo',
      part1: 5, part2: 6, unknown: 'part2', unit: 'kg',
      icon1: '⚖️', icon2: '➕',
      hint: '11 − 5 = 6.',
      explanation: ['11 kg − 5 kg = 6 kg.'],
    }),
    makePartWholeMeasureQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé đi trại hè 1 tuần và 4 ngày. Hỏi bé đi trại hè tất cả bao nhiêu ngày?',
      visualTitle: 'Ôn tập đổi tuần sang ngày',
      part1Label: '1 tuần', part2Label: 'Thêm 4 ngày', wholeLabel: 'Tổng số ngày',
      part1: 7, part2: 4, unknown: 'whole', unit: 'ngày',
      icon1: '📅', icon2: '⛺',
      hint: '1 tuần = 7 ngày, 7 + 4 = ?',
      explanation: ['7 + 4 = 11 ngày.'],
    }),
    makeTimeSequenceQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Hôm nay là Thứ 4. Hỏi 2 ngày nữa là Thứ mấy?',
      visualTitle: 'Ôn tập lịch tuần',
      start: 4, delta: 2, unit: '', answerPrefix: 'Thứ', icon: '📅',
      ruleHint: 'Từ Thứ 4 tiến thêm 2 ngày',
      hint: '4 + 2 = 6.',
      explanation: ['4 + 2 = 6, tức là Thứ 6.'],
    }),
    makeCompareMeasureQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Đoạn dây đặt từ vạch 3 cm đến vạch 16 cm trên thước kẻ. Hỏi đoạn dây dài bao nhiêu cm?',
      visualTitle: 'Ôn tập đo không từ vạch 0',
      longerLabel: 'Vạch cuối', shorterLabel: 'Vạch đầu', longerVal: 16, shorterVal: 3,
      unknown: 'diff', unit: 'cm', diffWord: 'Chiều dài',
      iconLonger: '📏', iconShorter: '🧶',
      hint: 'Lấy vạch cuối (16) trừ vạch đầu (3).',
      explanation: ['16 − 3 = 13 cm.'],
    }),
    makeTwoStepMeasureQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Bao gạo nặng 18 kg. Tuần đầu nhà ăn hết 5 kg, tuần sau ăn hết 6 kg. Hỏi trong bao còn lại bao nhiêu kg gạo?',
      visualTitle: 'Ôn tập toán đố 2 bước',
      labels: ['Tuần đầu', 'Tuần sau', 'Còn lại'], values: [5, 6, 7],
      icons: ['🍚', '🍚', '🌾'], wholeLabel: 'Ban đầu',
      mode: 'sub_remain', unit: 'kg',
      hint: '18 − 5 = 13, rồi 13 − 6 = ?',
      explanation: ['18 − 5 = 13 kg, rồi 13 − 6 = 7 kg.'],
    }),
  ];
}

// ============================================================================
// XUẤT LỊCH TRÌNH 20 NGÀY HỌC CHẶNG 7 (LỚP 1 — SINGAPORE CPA)
// ============================================================================

export const GRADE1_STAGE7_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s7-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · So Sánh & Đo Độ Dài (cm)',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '📏',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s7-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · So Sánh & Đo Độ Dài (cm)',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá kỹ năng đo độ dài bằng kẹp giấy, gang tay và thước kẻ cm',
      'Kiểm tra phép cộng, trừ và so sánh độ dài trong phạm vi 20 cm',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s7-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Cân Thăng Bằng: Nặng Hơn – Nhẹ Hơn (kg)',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'remainder' as const,
    estimatedMinutes: 25,
    planetIcon: '⚖️',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s7-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Cân Thăng Bằng: Nặng Hơn – Nhẹ Hơn (kg)',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'remainder',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra kỹ năng đọc cân thăng bằng theo khối gỗ và đơn vị kg',
      'Vận dụng cộng trừ và so sánh nặng hơn – nhẹ hơn trong phạm vi 20 kg',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s7-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · Xem Đồng Hồ: Giờ Đúng & Giờ Rưỡi',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'interval' as const,
    estimatedMinutes: 25,
    planetIcon: '🕒',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s7-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · Xem Đồng Hồ: Giờ Đúng & Giờ Rưỡi',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'interval',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra khả năng đọc giờ đúng, giờ rưỡi và cộng trừ 1–2 giờ',
      'Tính khoảng thời gian từ giờ bắt đầu đến giờ kết thúc',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 7
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s7-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Ngày Trong Tuần & Tổng Ôn Chặng 7',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '📅',
    accentColor: '#EA580C',
    learningGoals: t.goals,
    questions: buildWeek4Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s7-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Ngày Trong Tuần & Tổng Ôn Chặng 7',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 7 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Vận dụng + 2 Trình bày (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 7',
    skillDomain: 'bar_model',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột Chặng 7: Độ dài (cm), Khối lượng (kg), Đồng hồ & Lịch tuần',
      'Cấp huy hiệu hoàn thành Chặng 7 và mở lối chinh phục Chặng 8',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
