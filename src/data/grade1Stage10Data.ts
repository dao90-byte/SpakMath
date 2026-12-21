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
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 10
// CHỦ ĐỀ: BIỂU ĐỒ TRANH, TIỀN TỆ & TƯ DUY SƠ KHAI NHÂN CHIA
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 10 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA PHÙ HỢP LỨA TUỔI 6–7 TUỔI
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 10 trên InMonthSkillDomain:
//   - 'measurement' -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Đọc & Giải Toán Với Biểu Đồ Tranh
//   - 'bar_model'   -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Nhận Biết Mệnh Giá & Mua Sắm Đơn Giản
//   - 'remainder'   -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): Nhóm Bằng Nhau & Chia Đều Sơ Khai
//   - 'interval'    -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Tổng Kết Lớp 1 — Vui Học Toán Toàn Diện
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

// ============================================================================
// CÁC HÀM TẠO CÂU HỎI CHUẨN SINGAPORE CPA CHO CHẶNG 10
// ============================================================================

interface PictographColumn {
  label: string;
  value: number;
  icon: string;
  color: string;
}

/**
 * Helper 1: Đọc biểu đồ tranh (đếm 1 cột, tìm nhiều nhất / ít nhất, cộng 2 cột, so sánh hơn kém 2 cột).
 */
function makePictographQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  title: string;
  prompt: string;
  columns: PictographColumn[];
  mode: 'read' | 'max' | 'min' | 'sum_two' | 'diff_two' | 'extremes_diff';
  targetIndices: number[]; // [idx] for read/max/min, [i, j] for sum_two/diff_two
  unit: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, title, prompt, columns, mode, targetIndices, unit, hint, explanation } = params;
  const unitSuffix = unit ? ` ${unit}` : '';

  let ans = 0;
  let operation: MeasurementPictorialSpec['operation'] = 'chart_target_value';
  let operands: number[] = [];
  let guidedLatexSteps: string[] = [];
  let fullLatexSteps: string[] = [];

  if (mode === 'read' || mode === 'max' || mode === 'min') {
    const col = columns[targetIndices[0]];
    ans = col.value;
    operation = 'chart_target_value';
    operands = [ans];
    guidedLatexSteps = [
      `\\text{Đọc cột } \\text{${col.label}} = ?`,
    ];
    fullLatexSteps = [`\\text{${col.label}} = ${ans}\\text{${unitSuffix}}`];
  } else if (mode === 'sum_two') {
    const c1 = columns[targetIndices[0]];
    const c2 = columns[targetIndices[1]];
    ans = c1.value + c2.value;
    operation = 'unit_add';
    operands = [c1.value, c2.value];
    guidedLatexSteps = [
      `\\text{Tổng} = ${c1.value} \\;?\\; ${c2.value}`,
      `\\text{Kết quả} = ?`,
    ];
    fullLatexSteps = [`${c1.value} + ${c2.value} = ${ans}\\text{${unitSuffix}}`];
  } else if (mode === 'diff_two') {
    const c1 = columns[targetIndices[0]];
    const c2 = columns[targetIndices[1]];
    const big = Math.max(c1.value, c2.value);
    const small = Math.min(c1.value, c2.value);
    ans = big - small;
    operation = 'unit_subtract';
    operands = [big, small];
    guidedLatexSteps = [
      `\\text{Hơn kém} = ${big} \\;?\\; ${small}`,
      `\\text{Kết quả} = ?`,
    ];
    fullLatexSteps = [`${big} - ${small} = ${ans}\\text{${unitSuffix}}`];
  } else {
    const vals = columns.map((c) => c.value);
    const maxV = Math.max(...vals);
    const minV = Math.min(...vals);
    ans = maxV - minV;
    operation = 'chart_extremes_diff';
    operands = [maxV, minV];
    guidedLatexSteps = [
      `\\text{Hiệu lớn nhất và bé nhất} = ${maxV} \\;?\\; ${minV}`,
      `\\text{Kết quả} = ?`,
    ];
    fullLatexSteps = [`${maxV} - ${minV} = ${ans}\\text{${unitSuffix}}`];
  }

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

  const chartItems = columns.map((c, idx) => ({
    label: c.label,
    value: c.value,
    unit: unit || 'đơn vị',
    color: c.color,
    masked: mode === 'read' && idx === targetIndices[0] ? false : false,
  }));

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
        actionPrompt: 'Quan sát số lượng biểu tượng ở từng cột trên biểu đồ tranh.',
        interactiveRule: 'Mỗi hình vẽ trên biểu đồ ứng với 1 đơn vị',
        groups: columns.map((c, idx) =>
          makeGroup(`col${idx + 1}`, c.label, c.icon, c.value, 1, c.color)
        ),
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation,
        operands,
        expectedNumericResult: ans,
        resultUnit: unit || 'đơn vị',
        chartItems,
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
 * Helper 2: Tiền tệ & Mua sắm (Cộng tổng tiền mua 2 món hoặc gộp đồng xu / Tính tiền thừa).
 */
function makeMoneyPartWholeQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  part1Label: string;
  part2Label: string;
  wholeLabel: string;
  part1Val: number;
  part2Val: number;
  unknown: 'whole' | 'part2';
  unit: string; // 'xu' | 'nghìn đồng'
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
    part1Label,
    part2Label,
    wholeLabel,
    part1Val,
    part2Val,
    unknown,
    unit,
    icon1,
    icon2,
    color1 = '#F59E0B',
    color2 = '#0284C7',
    hint,
    explanation,
  } = params;

  const whole = part1Val + part2Val;
  const ans = unknown === 'whole' ? whole : part2Val;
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
    units: part1Val,
    unitValue: 1,
    displayValue: `${part1Val}${unitSuffix}`,
    color: color1,
  });

  const bar2 = makeBarSpec({
    id: 'p2',
    label: part2Label,
    units: part2Val,
    unitValue: 1,
    displayValue: unknown === 'part2' ? '?' : `${part2Val}${unitSuffix}`,
    isUnknown: unknown === 'part2',
    color: color2,
  });

  const guidedLatexSteps =
    unknown === 'whole'
      ? [`\\text{${wholeLabel}} = ${part1Val} \\;?\\; ${part2Val}`, `\\text{Kết quả} = ?`]
      : [`\\text{${part2Label}} = ${whole} \\;?\\; ${part1Val}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'whole'
      ? [`${part1Val} + ${part2Val} = ${whole}\\text{${unitSuffix}}`]
      : [`${whole} - ${part1Val} = ${part2Val}\\text{${unitSuffix}}`];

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
      `Sơ đồ Mua Sắm: ${wholeLabel}`,
      {
        itemName: unit,
        unitLabel: unit,
        actionPrompt:
          unknown === 'whole'
            ? `Gộp ${part1Label} và ${part2Label} để tìm ${wholeLabel}.`
            : `Từ ${wholeLabel}, trừ đi ${part1Label} để tìm ${part2Label}.`,
        interactiveRule:
          unknown === 'whole'
            ? 'Tổng tiền = Giá món 1 + Giá món 2'
            : 'Tiền thừa = Tiền đưa − Giá hàng',
        groups: [
          makeGroup('g1', part1Label, icon1, part1Val, 1, color1),
          makeGroup('g2', part2Label, icon2, part2Val, 1, color2, {
            isUnknown: unknown === 'part2',
            hideCountBeforeSolve: unknown === 'part2',
          }),
        ],
      },
      {
        kind: 'bar_model',
        family: 'part_whole',
        unitReferenceValue: 1,
        unitName: unit,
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
 * Helper 3: Tiền tệ 3 phần (mua 2 món rồi tính tiền thừa, hoặc gộp 3 đồng xu).
 */
function makeMoneyThreePartQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labels: [string, string, string];
  values: [number, number, number];
  icons: [string, string, string];
  wholeLabel: string;
  unknown: 'whole' | 'third';
  unit: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, labels, values, icons, wholeLabel, unknown, unit, hint, explanation } = params;
  const [v1, v2, v3] = values;
  const whole = v1 + v2 + v3;
  const ans = unknown === 'whole' ? whole : v3;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(1, ans - 1), ans + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const colors: [string, string, string] = ['#F59E0B', '#EC4899', '#10B981'];
  const bars = [0, 1, 2].map((idx) =>
    makeBarSpec({
      id: `p${idx + 1}`,
      label: labels[idx],
      units: values[idx],
      unitValue: 1,
      displayValue: unknown === 'third' && idx === 2 ? '?' : `${values[idx]}${unitSuffix}`,
      isUnknown: unknown === 'third' && idx === 2,
      color: colors[idx],
    })
  );

  const guidedLatexSteps =
    unknown === 'whole'
      ? [`\\text{${wholeLabel}} = ${v1} \\;?\\; ${v2} \\;?\\; ${v3}`, `\\text{Kết quả} = ?`]
      : [`\\text{${labels[2]}} = ${whole} \\;?\\; ${v1} \\;?\\; ${v2}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'whole'
      ? [`${v1} + ${v2} = ${v1 + v2}`, `${v1 + v2} + ${v3} = ${whole}\\text{${unitSuffix}}`]
      : [`${v1} + ${v2} = ${v1 + v2}`, `${whole} - ${v1 + v2} = ${v3}\\text{${unitSuffix}}`];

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
      `Sơ đồ 3 Phần: ${wholeLabel}`,
      {
        itemName: unit,
        unitLabel: unit,
        actionPrompt:
          unknown === 'whole'
            ? 'Cộng lần lượt 3 khoản để tìm tổng số tiền.'
            : 'Tính tổng 2 món hàng rồi lấy tiền mang theo trừ đi.',
        interactiveRule:
          unknown === 'whole'
            ? 'Tổng = Phần 1 + Phần 2 + Phần 3'
            : 'Tiền thừa = Tiền mang theo − (Món 1 + Món 2)',
        groups: [0, 1, 2].map((idx) =>
          makeGroup(`g${idx + 1}`, labels[idx], icons[idx], values[idx], 1, colors[idx], {
            isUnknown: unknown === 'third' && idx === 2,
            hideCountBeforeSolve: unknown === 'third' && idx === 2,
          })
        ),
      },
      {
        kind: 'bar_model',
        family: 'part_whole',
        unitReferenceValue: 1,
        unitName: unit,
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
 * Helper 4: Nhóm bằng nhau (Cộng lặp) hoặc Chia đều sơ khai bằng Bar Model nhiều thanh bằng nhau.
 * - mode 'total': biết số nhóm & mỗi nhóm -> tìm tổng (VD: 3 đĩa mỗi đĩa 2 quả = 6 quả)
 * - mode 'per_group': biết tổng & số nhóm -> tìm mỗi nhóm (VD: chia đều 8 kẹo cho 2 bạn = 4 kẹo)
 */
function makeEqualGroupsQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  groupPrefix: string; // VD: 'Đĩa', 'Bạn', 'Giỏ'
  numGroups: number;
  perGroup: number;
  mode: 'total' | 'per_group';
  unit: string;
  icon: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, groupPrefix, numGroups, perGroup, mode, unit, icon, hint, explanation } = params;
  const total = numGroups * perGroup;
  const ans = mode === 'total' ? total : perGroup;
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

  const palette = ['#0284C7', '#10B981', '#F59E0B', '#7C3AED', '#EC4899'];
  const barIds: string[] = [];
  const bars = Array.from({ length: numGroups }, (_, idx) => {
    const bid = `grp${idx + 1}`;
    barIds.push(bid);
    return makeBarSpec({
      id: bid,
      label: `${groupPrefix} ${idx + 1}`,
      units: perGroup,
      unitValue: 1,
      displayValue: mode === 'per_group' ? '?' : `${perGroup}${unitSuffix}`,
      isUnknown: mode === 'per_group',
      color: palette[idx % palette.length],
    });
  });

  const groups = Array.from({ length: numGroups }, (_, idx) =>
    makeGroup(`g${idx + 1}`, `${groupPrefix} ${idx + 1}`, icon, perGroup, 1, palette[idx % palette.length], {
      isUnknown: mode === 'per_group',
      hideCountBeforeSolve: mode === 'per_group',
    })
  );

  const repeatedTerms = Array.from({ length: numGroups }, () => String(perGroup));
  const guidedLatexSteps =
    mode === 'total'
      ? [
          `\\text{Tổng (${numGroups} nhóm bằng nhau)} = ${repeatedTerms.join(' \\;?\\; ')}`,
          `\\text{Kết quả} = ?`,
        ]
      : [
          `\\text{Chia đều } ${total} \\text{ thành } ${numGroups} \\text{ phần} = ?`,
          `\\text{Mỗi phần} = ?`,
        ];

  const fullLatexSteps =
    mode === 'total'
      ? [`${repeatedTerms.join(' + ')} = ${total}\\text{${unitSuffix}}`]
      : [`${repeatedTerms.join(' + ')} = ${total}`, `\\text{Mỗi ${groupPrefix.toLowerCase()} có } ${perGroup}\\text{${unitSuffix}}`];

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
      mode === 'total'
        ? `Cộng lặp ${numGroups} nhóm bằng nhau`
        : `Chia đều ${total} vào ${numGroups} nhóm`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          mode === 'total'
            ? `Đếm cộng lặp ${numGroups} nhóm, mỗi nhóm có ${perGroup} ${unit}.`
            : `Chia đều từng cái từ ${total} ${unit} vào ${numGroups} ${groupPrefix.toLowerCase()}.`,
        interactiveRule:
          mode === 'total'
            ? 'Cộng lặp các nhóm có số lượng bằng nhau'
            : 'Mỗi nhóm nhận được số lượng bằng nhau',
        groups,
      },
      {
        kind: 'bar_model',
        family: 'part_whole',
        unitReferenceValue: 1,
        unitName: unit || 'đơn vị',
        bars,
        totalBracket: {
          targetBarIds: barIds,
          numericValue: total,
          displayLabel: mode === 'total' ? 'Tổng cộng: ?' : `Tổng cộng: ${total}${unitSuffix}`,
          isUnknown: mode === 'total',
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
 * Helper 5: Dãy số bước nhảy đều (Đếm cách 2, 3, 4, 5 hoặc dãy quy luật ôn tập Lớp 1).
 */
function makeSkipCountQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  terms: number[];
  missingIndex: number;
  stepText: string; // e.g. '+2', '+5', '-2'
  ruleHint: string;
  unit?: string;
  icon?: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, terms, missingIndex, stepText, ruleHint, unit = '', icon = '🐸', hint, explanation } = params;
  const ans = terms[missingIndex];
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(1, ans - 1), ans + 2];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const stepLabels = terms.slice(0, -1).map(() => stepText);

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
      `Dãy số quy luật (${ruleHint})`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: `Quan sát khoảng cách đều nhau giữa các số liên tiếp để tìm số ở dấu ?.`,
        interactiveRule: ruleHint,
        groups: [
          makeGroup('gFirst', 'Số đầu', icon, Math.max(1, terms[0]), 1, '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${terms[0]}`,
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
          `\\text{Quy luật (${ruleHint})} \\Rightarrow ?`,
          `\\text{Số còn thiếu} = ?`,
        ],
        fullLatexSteps: [`\\text{Số cần điền là } ${ans}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 6: So sánh hơn kém (Comparison Bar Model) cho Tuần 2 & Tuần 4 ôn tập.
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
      `So sánh: ${longerLabel} và ${shorterLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Xếp thẳng hàng hai thanh để so sánh phần nhiều hơn – ít hơn.',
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
 * Helper 7: Cộng trừ số hai chữ số không nhớ bằng Place Value Chart (dùng cho Tuần 4 ôn tập toàn diện).
 */
function makePlaceValueAddSubQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  a: number;
  b: number;
  op: 'add' | 'subtract';
  unit: string;
  icon: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const { id, stage, skillDomain, prompt, a, b, op, unit, icon, hint, explanation } = params;
  const ans = op === 'add' ? a + b : a - b;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [ans + 1, Math.max(1, ans - 1), ans + 10];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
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
      op === 'add' ? `Cộng theo hàng chục & đơn vị: ${a} + ${b}` : `Trừ theo hàng chục & đơn vị: ${a} − ${b}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Tính hàng đơn vị trước rồi tính hàng chục.',
        interactiveRule: op === 'add' ? 'Cộng đơn vị với đơn vị, chục với chục' : 'Trừ đơn vị cho đơn vị, chục cho chục',
        groups: [
          makeGroup('gA', 'Số thứ nhất', icon, a, 1, '#0284C7', { displayMode: 'measurement', beforeSolveBadge: `${a}` }),
          makeGroup('gB', 'Số thứ hai', icon, b, 1, '#F59E0B', { displayMode: 'measurement', beforeSolveBadge: `${b}` }),
        ],
      },
      {
        kind: 'place_value_chart',
        mode: 'add_sub',
        primaryNumber: a,
        secondaryNumber: b,
        operation: op,
        expectedResult: ans,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [`\\text{Phép tính} = ${a} \\;?\\; ${b}`, `\\text{Kết quả} = ?`],
        fullLatexSteps: [op === 'add' ? `${a} + ${b} = ${ans}\\text{${unitSuffix}}` : `${a} - ${b} = ${ans}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1–4): ĐỌC & GIẢI TOÁN VỚI BIỂU ĐỒ TRANH ('measurement')
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Làm Quen & Đếm Số Lượng Trên Biểu Đồ Tranh',
    topicTag: 'Đếm biểu đồ tranh',
    goals: [
      'Hiểu mỗi hình vẽ trên biểu đồ tranh đại diện cho 1 đồ vật hoặc 1 bạn học sinh',
      'Đếm chính xác số lượng của từng cột trên biểu đồ tranh',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Tìm Nhiều Nhất & Ít Nhất Trên Biểu Đồ Tranh',
    topicTag: 'Nhiều nhất & Ít nhất',
    goals: [
      'Nhận biết nhanh cột cao nhất (nhiều nhất) và cột thấp nhất (ít nhất)',
      'Tìm hiệu giữa số lượng nhiều nhất và ít nhất trên biểu đồ tranh',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Cộng Gộp Hai Cột Trên Biểu Đồ Tranh',
    topicTag: 'Cộng 2 cột biểu đồ',
    goals: [
      'Đọc số liệu từ 2 cột khác nhau rồi thực hiện phép cộng tìm tổng',
      'Giải các bài toán thực tế về tổng số trái cây, đồ chơi, thú cưng trên biểu đồ',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: So Sánh Hơn – Kém Giữa Hai Cột Biểu Đồ Tranh',
    topicTag: 'So sánh 2 cột',
    goals: [
      'So sánh cột này nhiều hơn hoặc ít hơn cột kia bao nhiêu đơn vị',
      'Vận dụng thành thạo biểu đồ tranh để giải bài toán có lời văn',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const d = `g1-s10-d${day}`;
  if (day === 1) {
    const fruitCols: PictographColumn[] = [
      { label: 'Táo', value: 4, icon: '🍎', color: '#EF4444' },
      { label: 'Cam', value: 6, icon: '🍊', color: '#F59E0B' },
      { label: 'Chuối', value: 3, icon: '🍌', color: '#EAB308' },
    ];
    const petCols: PictographColumn[] = [
      { label: 'Mèo', value: 5, icon: '🐱', color: '#0284C7' },
      { label: 'Chó', value: 7, icon: '🐶', color: '#10B981' },
      { label: 'Thỏ', value: 4, icon: '🐰', color: '#EC4899' },
    ];
    const toyCols: PictographColumn[] = [
      { label: 'Ô tô', value: 6, icon: '🚗', color: '#0284C7' },
      { label: 'Búp bê', value: 4, icon: '🪆', color: '#EC4899' },
      { label: 'Bóng', value: 8, icon: '⚽', color: '#10B981' },
      { label: 'Gấu bông', value: 5, icon: '🧸', color: '#F59E0B' },
    ];
    const flowerCols: PictographColumn[] = [
      { label: 'Hoa hồng', value: 7, icon: '🌹', color: '#EF4444' },
      { label: 'Hoa cúc', value: 9, icon: '🌼', color: '#F59E0B' },
      { label: 'Hoa sen', value: 5, icon: '🪷', color: '#EC4899' },
    ];

    return [
      makePictographQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        title: 'Biểu đồ Trái cây trong giỏ',
        prompt: 'Quan sát biểu đồ tranh trái cây: Táo có 4 quả, Cam có 6 quả, Chuối có 3 quả. Hỏi trong giỏ có bao nhiêu quả táo?',
        columns: fruitCols, mode: 'read', targetIndices: [0], unit: 'quả táo',
        hint: 'Đếm số hình quả táo ở cột Táo.', explanation: ['Cột Táo có 4 quả táo.'],
      }),
      makePictographQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        title: 'Biểu đồ Trái cây trong giỏ',
        prompt: 'Trên biểu đồ tranh trái cây (Táo 4, Cam 6, Chuối 3), hỏi có bao nhiêu quả cam?',
        columns: fruitCols, mode: 'read', targetIndices: [1], unit: 'quả cam',
        hint: 'Nhìn vào cột Cam trên biểu đồ.', explanation: ['Cột Cam có 6 quả cam.'],
      }),
      makePictographQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        title: 'Biểu đồ Thú cưng yêu thích',
        prompt: 'Biểu đồ tranh cho biết số bạn thích thú cưng: Mèo 5 bạn, Chó 7 bạn, Thỏ 4 bạn. Hỏi có bao nhiêu bạn thích mèo?',
        columns: petCols, mode: 'read', targetIndices: [0], unit: 'bạn',
        hint: 'Đọc số lượng ở cột Mèo.', explanation: ['Có 5 bạn thích mèo.'],
      }),
      makePictographQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        title: 'Biểu đồ Thú cưng yêu thích',
        prompt: 'Trên biểu đồ thú cưng (Mèo 5 bạn, Chó 7 bạn, Thỏ 4 bạn), có bao nhiêu bạn thích chó?',
        columns: petCols, mode: 'read', targetIndices: [1], unit: 'bạn',
        hint: 'Đọc số lượng ở cột Chó.', explanation: ['Có 7 bạn thích chó.'],
      }),
      makePictographQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        title: 'Biểu đồ Thú cưng yêu thích',
        prompt: 'Trên biểu đồ thú cưng (Mèo 5 bạn, Chó 7 bạn, Thỏ 4 bạn), có bao nhiêu bạn thích thỏ?',
        columns: petCols, mode: 'read', targetIndices: [2], unit: 'bạn',
        hint: 'Đọc số lượng ở cột Thỏ.', explanation: ['Có 4 bạn thích thỏ.'],
      }),
      makePictographQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Đồ chơi góc lớp',
        prompt: 'Góc đồ chơi lớp 1A có biểu đồ: Ô tô 6 chiếc, Búp bê 4 con, Bóng 8 quả, Gấu bông 5 con. Hỏi có bao nhiêu quả bóng?',
        columns: toyCols, mode: 'read', targetIndices: [2], unit: 'quả bóng',
        hint: 'Nhìn vào cột Bóng trên biểu đồ.', explanation: ['Cột Bóng có 8 quả bóng.'],
      }),
      makePictographQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Đồ chơi góc lớp',
        prompt: 'Trên biểu đồ đồ chơi (Ô tô 6, Búp bê 4, Bóng 8, Gấu bông 5), có bao nhiêu con gấu bông?',
        columns: toyCols, mode: 'read', targetIndices: [3], unit: 'con gấu bông',
        hint: 'Đọc số lượng ở cột Gấu bông.', explanation: ['Có 5 con gấu bông.'],
      }),
      makePictographQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Vườn hoa trường em',
        prompt: 'Biểu đồ vườn hoa có: Hoa hồng 7 bông, Hoa cúc 9 bông, Hoa sen 5 bông. Hỏi có bao nhiêu bông hoa cúc?',
        columns: flowerCols, mode: 'read', targetIndices: [1], unit: 'bông hoa',
        hint: 'Đọc số liệu ở cột Hoa cúc.', explanation: ['Cột Hoa cúc có 9 bông hoa.'],
      }),
      makePictographQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Vườn hoa trường em',
        prompt: 'Trên biểu đồ vườn hoa (Hoa hồng 7, Hoa cúc 9, Hoa sen 5), có bao nhiêu bông hoa hồng?',
        columns: flowerCols, mode: 'read', targetIndices: [0], unit: 'bông hoa',
        hint: 'Đếm số hoa ở cột Hoa hồng.', explanation: ['Có 7 bông hoa hồng.'],
      }),
      makePictographQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        title: 'Biểu đồ Trái cây trong giỏ',
        prompt: 'Nếu mẹ bỏ thêm 2 quả chuối vào giỏ (lúc đầu có 3 quả chuối trên biểu đồ), thì cột Chuối sẽ có bao nhiêu quả?',
        columns: [
          { label: 'Chuối cũ', value: 3, icon: '🍌', color: '#EAB308' },
          { label: 'Thêm vào', value: 2, icon: '🍌', color: '#10B981' },
        ],
        mode: 'sum_two', targetIndices: [0, 1], unit: 'quả chuối',
        hint: 'Lấy 3 quả chuối cộng thêm 2 quả nữa.', explanation: ['3 + 2 = 5 quả chuối.'],
      }),
      makePictographQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        title: 'Biểu đồ Đồ chơi góc lớp',
        prompt: 'Góc đồ chơi có 6 ô tô và 4 búp bê. Hỏi hai loại đồ chơi này có tất cả bao nhiêu món?',
        columns: toyCols, mode: 'sum_two', targetIndices: [0, 1], unit: 'món đồ chơi',
        hint: 'Cộng số ô tô (6) với số búp bê (4).', explanation: ['6 + 4 = 10 món đồ chơi.'],
      }),
    ];
  }

  if (day === 2) {
    const snackCols: PictographColumn[] = [
      { label: 'Bánh quy', value: 8, icon: '🍪', color: '#F59E0B' },
      { label: 'Kẹo mút', value: 5, icon: '🍭', color: '#EC4899' },
      { label: 'Sữa chua', value: 9, icon: '🥛', color: '#0284C7' },
    ];
    const bookCols: PictographColumn[] = [
      { label: 'Truyện tranh', value: 10, icon: '📘', color: '#0284C7' },
      { label: 'Sách tô màu', value: 6, icon: '🎨', color: '#EC4899' },
      { label: 'Sách đố vui', value: 4, icon: '📙', color: '#F59E0B' },
    ];
    const weatherCols: PictographColumn[] = [
      { label: 'Ngày nắng', value: 9, icon: '☀️', color: '#F59E0B' },
      { label: 'Ngày mây', value: 5, icon: '⛅', color: '#0284C7' },
      { label: 'Ngày mưa', value: 3, icon: '🌧️', color: '#7C3AED' },
    ];
    const birdCols: PictographColumn[] = [
      { label: 'Chim sẻ', value: 7, icon: '🐦', color: '#0284C7' },
      { label: 'Vẹt xanh', value: 3, icon: '🦜', color: '#10B981' },
      { label: 'Bồ câu', value: 8, icon: '🕊️', color: '#7C3AED' },
    ];

    return [
      makePictographQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        title: 'Biểu đồ Món ăn vặt yêu thích',
        prompt: 'Biểu đồ món ăn vặt: Bánh quy 8 bạn, Kẹo mút 5 bạn, Sữa chua 9 bạn. Món được chọn NHIỀU NHẤT có bao nhiêu bạn?',
        columns: snackCols, mode: 'max', targetIndices: [2], unit: 'bạn',
        hint: 'So sánh 8, 5 và 9 xem số nào lớn nhất.', explanation: ['Sữa chua nhiều nhất với 9 bạn.'],
      }),
      makePictographQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        title: 'Biểu đồ Món ăn vặt yêu thích',
        prompt: 'Trên biểu đồ món ăn vặt (Bánh quy 8, Kẹo mút 5, Sữa chua 9), món được chọn ÍT NHẤT có bao nhiêu bạn?',
        columns: snackCols, mode: 'min', targetIndices: [1], unit: 'bạn',
        hint: 'Tìm cột thấp nhất trong 8, 5, 9.', explanation: ['Kẹo mút ít nhất với 5 bạn.'],
      }),
      makePictographQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        title: 'Biểu đồ Tủ sách lớp em',
        prompt: 'Tủ sách có: Truyện tranh 10 quyển, Sách tô màu 6 quyển, Sách đố vui 4 quyển. Loại sách NHIỀU NHẤT có bao nhiêu quyển?',
        columns: bookCols, mode: 'max', targetIndices: [0], unit: 'quyển sách',
        hint: 'Cột cao nhất là Truyện tranh.', explanation: ['Truyện tranh nhiều nhất với 10 quyển sách.'],
      }),
      makePictographQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        title: 'Biểu đồ Tủ sách lớp em',
        prompt: 'Trên biểu đồ tủ sách (10, 6, 4), loại sách ÍT NHẤT có bao nhiêu quyển?',
        columns: bookCols, mode: 'min', targetIndices: [2], unit: 'quyển sách',
        hint: 'Cột thấp nhất là Sách đố vui.', explanation: ['Sách đố vui ít nhất với 4 quyển sách.'],
      }),
      makePictographQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        title: 'Biểu đồ Thời tiết tháng này',
        prompt: 'Biểu đồ thời tiết ghi nhận: 9 ngày nắng, 5 ngày mây, 3 ngày mưa. Số ngày của loại thời tiết NHIỀU NHẤT là bao nhiêu?',
        columns: weatherCols, mode: 'max', targetIndices: [0], unit: 'ngày',
        hint: 'So sánh 9, 5 và 3.', explanation: ['Ngày nắng nhiều nhất với 9 ngày.'],
      }),
      makePictographQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Thời tiết tháng này',
        prompt: 'Trên biểu đồ thời tiết (9 ngày nắng, 5 ngày mây, 3 ngày mưa), số ngày của loại thời tiết ÍT NHẤT là bao nhiêu?',
        columns: weatherCols, mode: 'min', targetIndices: [2], unit: 'ngày',
        hint: 'Tìm số nhỏ nhất trong 9, 5, 3.', explanation: ['Ngày mưa ít nhất với 3 ngày.'],
      }),
      makePictographQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Vườn chim công viên',
        prompt: 'Biểu đồ chim: Chim sẻ 7 con, Vẹt xanh 3 con, Bồ câu 8 con. Loài chim có NHIỀU NHẤT gồm bao nhiêu con?',
        columns: birdCols, mode: 'max', targetIndices: [2], unit: 'con chim',
        hint: 'So sánh 7, 3 và 8.', explanation: ['Bồ câu nhiều nhất với 8 con chim.'],
      }),
      makePictographQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Vườn chim công viên',
        prompt: 'Trên biểu đồ vườn chim (Chim sẻ 7, Vẹt xanh 3, Bồ câu 8), loài chim có ÍT NHẤT gồm bao nhiêu con?',
        columns: birdCols, mode: 'min', targetIndices: [1], unit: 'con chim',
        hint: 'Tìm cột thấp nhất.', explanation: ['Vẹt xanh ít nhất với 3 con chim.'],
      }),
      makePictographQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        title: 'Hiệu nhiều nhất và ít nhất (Tủ sách)',
        prompt: 'Tủ sách có Truyện tranh 10 quyển, Sách tô màu 6 quyển, Sách đố vui 4 quyển. Loại nhiều nhất hơn loại ít nhất bao nhiêu quyển?',
        columns: bookCols, mode: 'extremes_diff', targetIndices: [0, 2], unit: 'quyển sách',
        hint: 'Lấy số lớn nhất (10) trừ số bé nhất (4).', explanation: ['10 − 4 = 6 quyển sách.'],
      }),
      makePictographQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        title: 'Hiệu nhiều nhất và ít nhất (Thời tiết)',
        prompt: 'Biểu đồ thời tiết có 9 ngày nắng, 5 ngày mây, 3 ngày mưa. Hỏi ngày nắng nhiều hơn ngày mưa bao nhiêu ngày?',
        columns: weatherCols, mode: 'extremes_diff', targetIndices: [0, 2], unit: 'ngày',
        hint: 'Lấy ngày nắng (9) trừ ngày mưa (3).', explanation: ['9 − 3 = 6 ngày.'],
      }),
      makePictographQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        title: 'Hiệu nhiều nhất và ít nhất (Vườn chim)',
        prompt: 'Biểu đồ vườn chim có Chim sẻ 7 con, Vẹt xanh 3 con, Bồ câu 8 con. Loài nhiều nhất hơn loài ít nhất bao nhiêu con?',
        columns: birdCols, mode: 'extremes_diff', targetIndices: [2, 1], unit: 'con chim',
        hint: 'Lấy Bồ câu (8) trừ Vẹt xanh (3).', explanation: ['8 − 3 = 5 con chim.'],
      }),
    ];
  }

  if (day === 3) {
    const sportCols: PictographColumn[] = [
      { label: 'Bóng đá', value: 6, icon: '⚽', color: '#10B981' },
      { label: 'Bơi lội', value: 5, icon: '🏊', color: '#0284C7' },
      { label: 'Nhảy dây', value: 4, icon: '🪢', color: '#EC4899' },
    ];
    const fruitCols: PictographColumn[] = [
      { label: 'Dâu tây', value: 7, icon: '🍓', color: '#EF4444' },
      { label: 'Nho tím', value: 5, icon: '🍇', color: '#7C3AED' },
      { label: 'Lê xanh', value: 6, icon: '🍐', color: '#10B981' },
    ];
    const starCols: PictographColumn[] = [
      { label: 'Tổ 1', value: 8, icon: '⭐', color: '#F59E0B' },
      { label: 'Tổ 2', value: 6, icon: '🌟', color: '#0284C7' },
      { label: 'Tổ 3', value: 7, icon: '✨', color: '#7C3AED' },
    ];
    const vehicleCols: PictographColumn[] = [
      { label: 'Xe đạp', value: 9, icon: '🚲', color: '#0284C7' },
      { label: 'Xe máy', value: 8, icon: '🛵', color: '#F59E0B' },
      { label: 'Xe buýt', value: 3, icon: '🚌', color: '#10B981' },
    ];

    return [
      makePictographQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        title: 'Biểu đồ Môn thể thao',
        prompt: 'Biểu đồ thể thao: Bóng đá 6 bạn, Bơi lội 5 bạn, Nhảy dây 4 bạn. Hỏi Bóng đá và Nhảy dây có tất cả bao nhiêu bạn?',
        columns: sportCols, mode: 'sum_two', targetIndices: [0, 2], unit: 'bạn',
        hint: 'Cộng số bạn thích Bóng đá (6) và Nhảy dây (4).', explanation: ['6 + 4 = 10 bạn.'],
      }),
      makePictographQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        title: 'Biểu đồ Môn thể thao',
        prompt: 'Trên biểu đồ thể thao (Bóng đá 6, Bơi lội 5, Nhảy dây 4), tổng số bạn thích Bơi lội và Nhảy dây là bao nhiêu?',
        columns: sportCols, mode: 'sum_two', targetIndices: [1, 2], unit: 'bạn',
        hint: 'Tính 5 + 4.', explanation: ['5 + 4 = 9 bạn.'],
      }),
      makePictographQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        title: 'Biểu đồ Môn thể thao',
        prompt: 'Trên biểu đồ thể thao (Bóng đá 6, Bơi lội 5, Nhảy dây 4), tổng số bạn thích Bóng đá và Bơi lội là bao nhiêu?',
        columns: sportCols, mode: 'sum_two', targetIndices: [0, 1], unit: 'bạn',
        hint: 'Tính 6 + 5.', explanation: ['6 + 5 = 11 bạn.'],
      }),
      makePictographQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        title: 'Biểu đồ Đĩa hoa quả',
        prompt: 'Biểu đồ hoa quả: Dâu tây 7 quả, Nho tím 5 quả, Lê xanh 6 quả. Tổng số quả dâu tây và nho tím là bao nhiêu?',
        columns: fruitCols, mode: 'sum_two', targetIndices: [0, 1], unit: 'quả',
        hint: 'Lấy 7 + 5.', explanation: ['7 + 5 = 12 quả.'],
      }),
      makePictographQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        title: 'Biểu đồ Đĩa hoa quả',
        prompt: 'Trên biểu đồ hoa quả (Dâu tây 7, Nho tím 5, Lê xanh 6), tổng số quả nho tím và lê xanh là bao nhiêu?',
        columns: fruitCols, mode: 'sum_two', targetIndices: [1, 2], unit: 'quả',
        hint: 'Tính 5 + 6.', explanation: ['5 + 6 = 11 quả.'],
      }),
      makePictographQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Đĩa hoa quả',
        prompt: 'Trên biểu đồ hoa quả (Dâu tây 7, Nho tím 5, Lê xanh 6), tổng số quả dâu tây và lê xanh là bao nhiêu?',
        columns: fruitCols, mode: 'sum_two', targetIndices: [0, 2], unit: 'quả',
        hint: 'Tính 7 + 6.', explanation: ['7 + 6 = 13 quả.'],
      }),
      makePictographQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Sao thi đua',
        prompt: 'Tuần này Tổ 1 được 8 sao, Tổ 2 được 6 sao, Tổ 3 được 7 sao. Hỏi Tổ 1 và Tổ 2 được tất cả bao nhiêu ngôi sao?',
        columns: starCols, mode: 'sum_two', targetIndices: [0, 1], unit: 'ngôi sao',
        hint: 'Tính 8 + 6.', explanation: ['8 + 6 = 14 ngôi sao.'],
      }),
      makePictographQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Sao thi đua',
        prompt: 'Trên biểu đồ sao thi đua (Tổ 1: 8, Tổ 2: 6, Tổ 3: 7), Tổ 2 và Tổ 3 có tất cả bao nhiêu ngôi sao?',
        columns: starCols, mode: 'sum_two', targetIndices: [1, 2], unit: 'ngôi sao',
        hint: 'Tính 6 + 7.', explanation: ['6 + 7 = 13 ngôi sao.'],
      }),
      makePictographQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        title: 'Biểu đồ Sao thi đua',
        prompt: 'Trên biểu đồ sao thi đua (Tổ 1: 8, Tổ 2: 6, Tổ 3: 7), Tổ 1 và Tổ 3 có tất cả bao nhiêu ngôi sao?',
        columns: starCols, mode: 'sum_two', targetIndices: [0, 2], unit: 'ngôi sao',
        hint: 'Tính 8 + 7.', explanation: ['8 + 7 = 15 ngôi sao.'],
      }),
      makePictographQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        title: 'Biểu đồ Xe trước cổng trường',
        prompt: 'Biểu đồ xe có: 9 xe đạp, 8 xe máy, 3 xe buýt. Hỏi tổng số xe đạp và xe máy là bao nhiêu chiếc?',
        columns: vehicleCols, mode: 'sum_two', targetIndices: [0, 1], unit: 'chiếc xe',
        hint: 'Lấy 9 + 8.', explanation: ['9 + 8 = 17 chiếc xe.'],
      }),
      makePictographQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        title: 'Biểu đồ Xe trước cổng trường',
        prompt: 'Trên biểu đồ xe (9 xe đạp, 8 xe máy, 3 xe buýt), tổng số xe đạp và xe buýt là bao nhiêu chiếc?',
        columns: vehicleCols, mode: 'sum_two', targetIndices: [0, 2], unit: 'chiếc xe',
        hint: 'Lấy 9 + 3.', explanation: ['9 + 3 = 12 chiếc xe.'],
      }),
    ];
  }

  // Day 4: So sánh hơn kém giữa 2 cột biểu đồ tranh
  const fishCols: PictographColumn[] = [
    { label: 'Cá vàng', value: 9, icon: '🐠', color: '#F59E0B' },
    { label: 'Cá xanh', value: 5, icon: '🐟', color: '#0284C7' },
    { label: 'Cá hồng', value: 7, icon: '🐡', color: '#EC4899' },
  ];
  const cakeCols: PictographColumn[] = [
    { label: 'Bánh dâu', value: 10, icon: '🍰', color: '#EC4899' },
    { label: 'Bánh sô-cô-la', value: 6, icon: '🍫', color: '#92400E' },
    { label: 'Bánh cam', value: 4, icon: '🧁', color: '#F59E0B' },
  ];
  const penCols: PictographColumn[] = [
    { label: 'Bút chì', value: 12, icon: '✏️', color: '#F59E0B' },
    { label: 'Bút màu', value: 8, icon: '🖍️', color: '#EC4899' },
    { label: 'Tẩy', value: 5, icon: '🧽', color: '#0284C7' },
  ];
  const treeCols: PictographColumn[] = [
    { label: 'Cây xoài', value: 11, icon: '🌳', color: '#10B981' },
    { label: 'Cây dừa', value: 7, icon: '🌴', color: '#0284C7' },
    { label: 'Cây thông', value: 4, icon: '🌲', color: '#059669' },
  ];

  return [
    makePictographQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
      title: 'Biểu đồ Bể cá lớp em',
      prompt: 'Biểu đồ bể cá: Cá vàng 9 con, Cá xanh 5 con, Cá hồng 7 con. Hỏi cá vàng nhiều hơn cá xanh bao nhiêu con?',
      columns: fishCols, mode: 'diff_two', targetIndices: [0, 1], unit: 'con cá',
      hint: 'Lấy số cá vàng (9) trừ số cá xanh (5).', explanation: ['9 − 5 = 4 con cá.'],
    }),
    makePictographQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
      title: 'Biểu đồ Bể cá lớp em',
      prompt: 'Trên biểu đồ bể cá (Cá vàng 9, Cá xanh 5, Cá hồng 7), cá vàng nhiều hơn cá hồng bao nhiêu con?',
      columns: fishCols, mode: 'diff_two', targetIndices: [0, 2], unit: 'con cá',
      hint: 'Lấy 9 − 7.', explanation: ['9 − 7 = 2 con cá.'],
    }),
    makePictographQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
      title: 'Biểu đồ Bể cá lớp em',
      prompt: 'Trên biểu đồ bể cá (Cá vàng 9, Cá xanh 5, Cá hồng 7), cá xanh ít hơn cá hồng bao nhiêu con?',
      columns: fishCols, mode: 'diff_two', targetIndices: [2, 1], unit: 'con cá',
      hint: 'Lấy 7 − 5.', explanation: ['7 − 5 = 2 con cá.'],
    }),
    makePictographQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
      title: 'Biểu đồ Tiệm bánh ngọt',
      prompt: 'Tiệm bánh bán được: Bánh dâu 10 cái, Bánh sô-cô-la 6 cái, Bánh cam 4 cái. Bánh dâu nhiều hơn bánh sô-cô-la bao nhiêu cái?',
      columns: cakeCols, mode: 'diff_two', targetIndices: [0, 1], unit: 'cái bánh',
      hint: 'Tính 10 − 6.', explanation: ['10 − 6 = 4 cái bánh.'],
    }),
    makePictographQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
      title: 'Biểu đồ Tiệm bánh ngọt',
      prompt: 'Trên biểu đồ tiệm bánh (Bánh dâu 10, Sô-cô-la 6, Bánh cam 4), bánh cam ít hơn bánh dâu bao nhiêu cái?',
      columns: cakeCols, mode: 'extremes_diff', targetIndices: [0, 2], unit: 'cái bánh',
      hint: 'Tính 10 − 4.', explanation: ['10 − 4 = 6 cái bánh.'],
    }),
    makePictographQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
      title: 'Biểu đồ Tiệm bánh ngọt',
      prompt: 'Trên biểu đồ tiệm bánh (Bánh dâu 10, Sô-cô-la 6, Bánh cam 4), bánh sô-cô-la nhiều hơn bánh cam bao nhiêu cái?',
      columns: cakeCols, mode: 'diff_two', targetIndices: [1, 2], unit: 'cái bánh',
      hint: 'Tính 6 − 4.', explanation: ['6 − 4 = 2 cái bánh.'],
    }),
    makePictographQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
      title: 'Biểu đồ Đồ dùng học tập',
      prompt: 'Biểu đồ đồ dùng: Bút chì 12 chiếc, Bút màu 8 chiếc, Tẩy 5 chiếc. Bút chì nhiều hơn bút màu bao nhiêu chiếc?',
      columns: penCols, mode: 'diff_two', targetIndices: [0, 1], unit: 'chiếc',
      hint: 'Tính 12 − 8.', explanation: ['12 − 8 = 4 chiếc.'],
    }),
    makePictographQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
      title: 'Biểu đồ Đồ dùng học tập',
      prompt: 'Trên biểu đồ đồ dùng (Bút chì 12, Bút màu 8, Tẩy 5), tẩy ít hơn bút màu bao nhiêu chiếc?',
      columns: penCols, mode: 'diff_two', targetIndices: [1, 2], unit: 'chiếc',
      hint: 'Tính 8 − 5.', explanation: ['8 − 5 = 3 chiếc.'],
    }),
    makePictographQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
      title: 'Biểu đồ Vườn cây ăn quả',
      prompt: 'Biểu đồ vườn cây: Cây xoài 11 cây, Cây dừa 7 cây, Cây thông 4 cây. Cây xoài nhiều hơn cây dừa bao nhiêu cây?',
      columns: treeCols, mode: 'diff_two', targetIndices: [0, 1], unit: 'cây',
      hint: 'Tính 11 − 7.', explanation: ['11 − 7 = 4 cây.'],
    }),
    makePictographQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
      title: 'Biểu đồ Vườn cây ăn quả',
      prompt: 'Trên biểu đồ vườn cây (Xoài 11, Dừa 7, Thông 4), cây nhiều nhất hơn cây ít nhất bao nhiêu cây?',
      columns: treeCols, mode: 'extremes_diff', targetIndices: [0, 2], unit: 'cây',
      hint: 'Lấy Cây xoài (11) trừ Cây thông (4).', explanation: ['11 − 4 = 7 cây.'],
    }),
    makePictographQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
      title: 'Biểu đồ Đồ dùng học tập',
      prompt: 'Trên biểu đồ đồ dùng (Bút chì 12, Bút màu 8, Tẩy 5), bút chì nhiều hơn tẩy bao nhiêu chiếc?',
      columns: penCols, mode: 'extremes_diff', targetIndices: [0, 2], unit: 'chiếc',
      hint: 'Lấy 12 − 5.', explanation: ['12 − 5 = 7 chiếc.'],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): NHẬN BIẾT MỆNH GIÁ & MUA SẮM ĐƠN GIẢN ('bar_model')
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Làm Quen Đồng Xu (1 Xu, 2 Xu, 5 Xu, 10 Xu) & Đếm Tiền',
    topicTag: 'Đồng xu 1–10 xu',
    goals: [
      'Nhận biết giá trị các đồng xu đơn giản: 1 xu, 2 xu, 5 xu và 10 xu',
      'Cộng gộp 2 hoặc 3 đồng xu để tìm tổng số tiền trong ví',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Mua 2 Món Hàng Bằng Đồng Xu (Phạm Vi 20 Xu)',
    topicTag: 'Mua 2 món bằng xu',
    goals: [
      'Đọc giá tiền từng món đồ và cộng tổng số xu phải trả khi mua 2 món',
      'Áp dụng Sơ đồ thanh Phần – Tổng vào bài toán mua sắm siêu thị mini',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Mua Sắm Với Tờ Tiền Đơn Giản (1–20 Nghìn Đồng)',
    topicTag: 'Tờ 1–20 nghìn đồng',
    goals: [
      'Làm quen với các tờ tiền quen thuộc: 1 nghìn, 2 nghìn, 5 nghìn, 10 nghìn, 20 nghìn đồng',
      'Tính tổng số tiền cần trả khi mua đồ dùng học tập và quà vặt',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Tính Tiền Thừa Khi Mua Sắm Đơn Giản',
    topicTag: 'Tính tiền thừa',
    goals: [
      'Biết lấy số tiền đưa cho cô bán hàng trừ đi giá món đồ để tìm tiền thừa',
      'Giải bài toán mua 2 món rồi tính số tiền còn dư trong phạm vi 20',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const d = `g1-s10-d${day}`;
  if (day === 6) {
    return [
      makeMoneyPartWholeQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trong ví bé An có 1 đồng 2 xu và 1 đồng 1 xu. Hỏi bé An có tất cả bao nhiêu xu?',
        part1Label: 'Đồng 2 xu', part2Label: 'Đồng 1 xu', wholeLabel: 'Tổng số xu',
        part1Val: 2, part2Val: 1, unknown: 'whole', unit: 'xu', icon1: '🪙', icon2: '🪙',
        hint: 'Gộp 2 xu và 1 xu.', explanation: ['2 + 1 = 3 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Bé Bi có 1 đồng 5 xu và 1 đồng 1 xu. Hỏi bé Bi có tất cả bao nhiêu xu?',
        part1Label: 'Đồng 5 xu', part2Label: 'Đồng 1 xu', wholeLabel: 'Tổng số xu',
        part1Val: 5, part2Val: 1, unknown: 'whole', unit: 'xu', icon1: '🪙', icon2: '🪙',
        hint: 'Tính 5 + 1.', explanation: ['5 + 1 = 6 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé Mai có 1 đồng 5 xu và 1 đồng 2 xu. Hỏi bé Mai có tất cả bao nhiêu xu?',
        part1Label: 'Đồng 5 xu', part2Label: 'Đồng 2 xu', wholeLabel: 'Tổng số xu',
        part1Val: 5, part2Val: 2, unknown: 'whole', unit: 'xu', icon1: '🪙', icon2: '🪙',
        hint: 'Gộp 5 xu với 2 xu.', explanation: ['5 + 2 = 7 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé Nam có 2 đồng xu, mỗi đồng đều là 5 xu. Hỏi bé Nam có tất cả bao nhiêu xu?',
        part1Label: 'Đồng thứ nhất', part2Label: 'Đồng thứ hai', wholeLabel: 'Tổng số xu',
        part1Val: 5, part2Val: 5, unknown: 'whole', unit: 'xu', icon1: '🪙', icon2: '🪙',
        hint: 'Lấy 5 xu cộng 5 xu.', explanation: ['5 + 5 = 10 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé Lan có 1 đồng 10 xu và 1 đồng 2 xu. Hỏi bé Lan có tất cả bao nhiêu xu?',
        part1Label: 'Đồng 10 xu', part2Label: 'Đồng 2 xu', wholeLabel: 'Tổng số xu',
        part1Val: 10, part2Val: 2, unknown: 'whole', unit: 'xu', icon1: '🪙', icon2: '🪙',
        hint: 'Tính 10 + 2.', explanation: ['10 + 2 = 12 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé Hùng có 1 đồng 10 xu và 1 đồng 5 xu. Hỏi bé Hùng có tất cả bao nhiêu xu?',
        part1Label: 'Đồng 10 xu', part2Label: 'Đồng 5 xu', wholeLabel: 'Tổng số xu',
        part1Val: 10, part2Val: 5, unknown: 'whole', unit: 'xu', icon1: '🪙', icon2: '🪙',
        hint: 'Tính 10 + 5.', explanation: ['10 + 5 = 15 xu.'],
      }),
      makeMoneyThreePartQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Trong heo đất có 3 đồng xu: 5 xu, 2 xu và 1 xu. Hỏi trong heo đất có tất cả bao nhiêu xu?',
        labels: ['Đồng 5 xu', 'Đồng 2 xu', 'Đồng 1 xu'], values: [5, 2, 1], icons: ['🪙', '🪙', '🪙'],
        wholeLabel: 'Tổng số xu', unknown: 'whole', unit: 'xu',
        hint: 'Cộng 5 + 2 + 1.', explanation: ['5 + 2 = 7, rồi 7 + 1 = 8 xu.'],
      }),
      makeMoneyThreePartQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé Thảo có 3 đồng xu: 5 xu, 2 xu và 2 xu. Hỏi bé Thảo có tất cả bao nhiêu xu?',
        labels: ['Đồng 5 xu', 'Đồng 2 xu', 'Đồng 2 xu'], values: [5, 2, 2], icons: ['🪙', '🪙', '🪙'],
        wholeLabel: 'Tổng số xu', unknown: 'whole', unit: 'xu',
        hint: 'Cộng 5 + 2 + 2.', explanation: ['5 + 2 = 7, rồi 7 + 2 = 9 xu.'],
      }),
      makeMoneyThreePartQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé Minh có 3 đồng xu: 10 xu, 5 xu và 2 xu. Hỏi bé Minh có tất cả bao nhiêu xu?',
        labels: ['Đồng 10 xu', 'Đồng 5 xu', 'Đồng 2 xu'], values: [10, 5, 2], icons: ['🪙', '🪙', '🪙'],
        wholeLabel: 'Tổng số xu', unknown: 'whole', unit: 'xu',
        hint: 'Cộng 10 + 5 + 2.', explanation: ['10 + 5 = 15, rồi 15 + 2 = 17 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé Bo muốn đổi 1 đồng 10 xu lấy 1 đồng 5 xu và thêm mấy xu nữa cho đủ 10 xu?',
        part1Label: 'Đã có 5 xu', part2Label: 'Cần thêm', wholeLabel: 'Đủ 10 xu',
        part1Val: 5, part2Val: 5, unknown: 'part2', unit: 'xu', icon1: '🪙', icon2: '❓',
        hint: '10 xu trừ đi 5 xu còn mấy xu?', explanation: ['10 − 5 = 5 xu.'],
      }),
      makeMoneyThreePartQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Trong hộp có 1 đồng 10 xu, 1 đồng 5 xu và 1 đồng 5 xu. Hỏi trong hộp có tất cả bao nhiêu xu?',
        labels: ['Đồng 10 xu', 'Đồng 5 xu', 'Đồng 5 xu'], values: [10, 5, 5], icons: ['🪙', '🪙', '🪙'],
        wholeLabel: 'Tổng số xu', unknown: 'whole', unit: 'xu',
        hint: '5 + 5 = 10, rồi 10 + 10 = ?', explanation: ['10 + 5 = 15, rồi 15 + 5 = 20 xu.'],
      }),
    ];
  }

  if (day === 7) {
    return [
      makeMoneyPartWholeQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Cục tẩy giá 2 xu, chiếc bút chì giá 3 xu. Bé mua cả 2 món hết bao nhiêu xu?',
        part1Label: 'Cục tẩy', part2Label: 'Bút chì', wholeLabel: 'Tổng tiền',
        part1Val: 2, part2Val: 3, unknown: 'whole', unit: 'xu', icon1: '🧽', icon2: '✏️',
        hint: 'Cộng giá cục tẩy (2) và bút chì (3).', explanation: ['2 + 3 = 5 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Cái kẹo mút giá 4 xu, gói bim bim giá 5 xu. Mua cả 2 món cần trả bao nhiêu xu?',
        part1Label: 'Kẹo mút', part2Label: 'Bim bim', wholeLabel: 'Tổng tiền',
        part1Val: 4, part2Val: 5, unknown: 'whole', unit: 'xu', icon1: '🍭', icon2: '🍿',
        hint: 'Tính 4 + 5.', explanation: ['4 + 5 = 9 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Quả táo giá 6 xu, quả cam giá 4 xu. Mẹ mua 1 quả táo và 1 quả cam hết bao nhiêu xu?',
        part1Label: 'Quả táo', part2Label: 'Quả cam', wholeLabel: 'Tổng tiền',
        part1Val: 6, part2Val: 4, unknown: 'whole', unit: 'xu', icon1: '🍎', icon2: '🍊',
        hint: '6 và 4 là cặp bạn thân của 10!', explanation: ['6 + 4 = 10 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Quyển vở giá 7 xu, chiếc thước kẻ giá 5 xu. Bé mua cả hai món hết bao nhiêu xu?',
        part1Label: 'Quyển vở', part2Label: 'Thước kẻ', wholeLabel: 'Tổng tiền',
        part1Val: 7, part2Val: 5, unknown: 'whole', unit: 'xu', icon1: '📓', icon2: '📏',
        hint: 'Tính 7 + 5.', explanation: ['7 + 5 = 12 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Hộp sữa giá 8 xu, cái bánh mì giá 6 xu. Bé mua cả hai món hết bao nhiêu xu?',
        part1Label: 'Hộp sữa', part2Label: 'Bánh mì', wholeLabel: 'Tổng tiền',
        part1Val: 8, part2Val: 6, unknown: 'whole', unit: 'xu', icon1: '🥛', icon2: '🥐',
        hint: 'Tính 8 + 6.', explanation: ['8 + 6 = 14 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Chiếc ô tô đồ chơi giá 9 xu, quả bóng nhỏ giá 6 xu. Mua cả hai món hết bao nhiêu xu?',
        part1Label: 'Ô tô đồ chơi', part2Label: 'Quả bóng', wholeLabel: 'Tổng tiền',
        part1Val: 9, part2Val: 6, unknown: 'whole', unit: 'xu', icon1: '🚗', icon2: '⚽',
        hint: 'Tính 9 + 6.', explanation: ['9 + 6 = 15 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Hộp bút màu giá 10 xu, quyển vở tập tô giá 7 xu. Mua cả hai món hết bao nhiêu xu?',
        part1Label: 'Bút màu', part2Label: 'Vở tập tô', wholeLabel: 'Tổng tiền',
        part1Val: 10, part2Val: 7, unknown: 'whole', unit: 'xu', icon1: '🖍️', icon2: '🎨',
        hint: 'Tính 10 + 7.', explanation: ['10 + 7 = 17 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Cây kem ốc quế giá 8 xu, ly nước cam giá 8 xu. Bé mua 1 cây kem và 1 ly nước cam hết bao nhiêu xu?',
        part1Label: 'Kem ốc quế', part2Label: 'Nước cam', wholeLabel: 'Tổng tiền',
        part1Val: 8, part2Val: 8, unknown: 'whole', unit: 'xu', icon1: '🍦', icon2: '🧃',
        hint: 'Tính 8 + 8.', explanation: ['8 + 8 = 16 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Chú gấu bông nhỏ giá 11 xu, chiếc kẹp tóc giá 5 xu. Mua cả hai món hết bao nhiêu xu?',
        part1Label: 'Gấu bông', part2Label: 'Kẹp tóc', wholeLabel: 'Tổng tiền',
        part1Val: 11, part2Val: 5, unknown: 'whole', unit: 'xu', icon1: '🧸', icon2: '🎀',
        hint: 'Tính 11 + 5.', explanation: ['11 + 5 = 16 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé Na mua 1 chiếc mũ giá 12 xu và 1 đôi tất giá 7 xu. Hỏi bé Na phải trả tất cả bao nhiêu xu?',
        part1Label: 'Chiếc mũ', part2Label: 'Đôi tất', wholeLabel: 'Tổng tiền',
        part1Val: 12, part2Val: 7, unknown: 'whole', unit: 'xu', icon1: '🧢', icon2: '🧦',
        hint: 'Tính 12 + 7.', explanation: ['12 + 7 = 19 xu.'],
      }),
      makeMoneyThreePartQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé Bi mua 1 cục tẩy 3 xu, 1 bút chì 4 xu và 1 quyển vở 8 xu. Hỏi bé Bi phải trả tất cả bao nhiêu xu?',
        labels: ['Cục tẩy', 'Bút chì', 'Quyển vở'], values: [3, 4, 8], icons: ['🧽', '✏️', '📓'],
        wholeLabel: 'Tổng tiền', unknown: 'whole', unit: 'xu',
        hint: 'Cộng 3 + 4 = 7, rồi cộng tiếp 8.', explanation: ['3 + 4 = 7, rồi 7 + 8 = 15 xu.'],
      }),
    ];
  }

  if (day === 8) {
    return [
      makeMoneyPartWholeQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Bé có 1 tờ 5 nghìn đồng và 1 tờ 2 nghìn đồng. Hỏi bé có tất cả bao nhiêu nghìn đồng?',
        part1Label: 'Tờ 5 nghìn', part2Label: 'Tờ 2 nghìn', wholeLabel: 'Tổng tiền',
        part1Val: 5, part2Val: 2, unknown: 'whole', unit: 'nghìn đồng', icon1: '💵', icon2: '💵',
        hint: 'Tính 5 + 2.', explanation: ['5 + 2 = 7 nghìn đồng.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Bé có 1 tờ 10 nghìn đồng và 1 tờ 1 nghìn đồng. Hỏi bé có tất cả bao nhiêu nghìn đồng?',
        part1Label: 'Tờ 10 nghìn', part2Label: 'Tờ 1 nghìn', wholeLabel: 'Tổng tiền',
        part1Val: 10, part2Val: 1, unknown: 'whole', unit: 'nghìn đồng', icon1: '💵', icon2: '💵',
        hint: 'Tính 10 + 1.', explanation: ['10 + 1 = 11 nghìn đồng.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé có 1 tờ 10 nghìn đồng và 1 tờ 5 nghìn đồng. Hỏi bé có tất cả bao nhiêu nghìn đồng?',
        part1Label: 'Tờ 10 nghìn', part2Label: 'Tờ 5 nghìn', wholeLabel: 'Tổng tiền',
        part1Val: 10, part2Val: 5, unknown: 'whole', unit: 'nghìn đồng', icon1: '💵', icon2: '💵',
        hint: 'Tính 10 + 5.', explanation: ['10 + 5 = 15 nghìn đồng.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bút chì giá 4 nghìn đồng, gọt bút chì giá 5 nghìn đồng. Mua cả 2 món hết bao nhiêu nghìn đồng?',
        part1Label: 'Bút chì', part2Label: 'Gọt bút chì', wholeLabel: 'Tổng tiền',
        part1Val: 4, part2Val: 5, unknown: 'whole', unit: 'nghìn đồng', icon1: '✏️', icon2: '📎',
        hint: 'Tính 4 + 5.', explanation: ['4 + 5 = 9 nghìn đồng.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Hộp sữa tươi giá 8 nghìn đồng, chiếc bánh bao giá 6 nghìn đồng. Mua cả 2 món hết bao nhiêu nghìn đồng?',
        part1Label: 'Sữa tươi', part2Label: 'Bánh bao', wholeLabel: 'Tổng tiền',
        part1Val: 8, part2Val: 6, unknown: 'whole', unit: 'nghìn đồng', icon1: '🥛', icon2: '🥟',
        hint: 'Tính 8 + 6.', explanation: ['8 + 6 = 14 nghìn đồng.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Quyển vở ô ly giá 7 nghìn đồng, hộp màu sáp giá 10 nghìn đồng. Mua cả 2 món hết bao nhiêu nghìn đồng?',
        part1Label: 'Vở ô ly', part2Label: 'Màu sáp', wholeLabel: 'Tổng tiền',
        part1Val: 7, part2Val: 10, unknown: 'whole', unit: 'nghìn đồng', icon1: '📓', icon2: '🖍️',
        hint: 'Tính 7 + 10.', explanation: ['7 + 10 = 17 nghìn đồng.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Mẹ cho bé 2 tờ tiền, mỗi tờ đều là 10 nghìn đồng. Hỏi mẹ cho bé tất cả bao nhiêu nghìn đồng?',
        part1Label: 'Tờ thứ nhất', part2Label: 'Tờ thứ hai', wholeLabel: 'Tổng tiền',
        part1Val: 10, part2Val: 10, unknown: 'whole', unit: 'nghìn đồng', icon1: '💵', icon2: '💵',
        hint: 'Tính 10 + 10.', explanation: ['10 + 10 = 20 nghìn đồng.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bông hoa hồng giá 6 nghìn đồng, chậu cây nhỏ giá 12 nghìn đồng. Mua cả 2 món hết bao nhiêu nghìn đồng?',
        part1Label: 'Hoa hồng', part2Label: 'Chậu cây', wholeLabel: 'Tổng tiền',
        part1Val: 6, part2Val: 12, unknown: 'whole', unit: 'nghìn đồng', icon1: '🌹', icon2: '🪴',
        hint: 'Tính 6 + 12.', explanation: ['6 + 12 = 18 nghìn đồng.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Cái bánh ngọt giá 9 nghìn đồng, ly trà sữa nhỏ giá 10 nghìn đồng. Mua cả 2 món hết bao nhiêu nghìn đồng?',
        part1Label: 'Bánh ngọt', part2Label: 'Trà sữa', wholeLabel: 'Tổng tiền',
        part1Val: 9, part2Val: 10, unknown: 'whole', unit: 'nghìn đồng', icon1: '🍰', icon2: '🧋',
        hint: 'Tính 9 + 10.', explanation: ['9 + 10 = 19 nghìn đồng.'],
      }),
      makeComparisonQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Quyển truyện tranh giá 15 nghìn đồng, quyển vở giá 8 nghìn đồng. Hỏi quyển truyện đắt hơn quyển vở bao nhiêu nghìn đồng?',
        longerLabel: 'Truyện tranh', shorterLabel: 'Quyển vở',
        longerVal: 15, shorterVal: 8, unknown: 'diff', unit: 'nghìn đồng',
        iconLonger: '📘', iconShorter: '📓',
        hint: 'Lấy giá truyện (15) trừ giá vở (8).', explanation: ['15 − 8 = 7 nghìn đồng.'],
      }),
      makeMoneyThreePartQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Trong ví bé có 1 tờ 10 nghìn, 1 tờ 5 nghìn và 1 tờ 2 nghìn đồng. Hỏi bé có tất cả bao nhiêu nghìn đồng?',
        labels: ['Tờ 10 nghìn', 'Tờ 5 nghìn', 'Tờ 2 nghìn'], values: [10, 5, 2], icons: ['💵', '💵', '💵'],
        wholeLabel: 'Tổng tiền', unknown: 'whole', unit: 'nghìn đồng',
        hint: 'Cộng 10 + 5 + 2.', explanation: ['10 + 5 = 15, rồi 15 + 2 = 17 nghìn đồng.'],
      }),
    ];
  }

  // Day 9: Tính tiền thừa khi mua sắm đơn giản
  return [
    makeMoneyPartWholeQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Bé có 5 xu, bé mua 1 viên kẹo giá 2 xu. Hỏi bé còn thừa bao nhiêu xu?',
      part1Label: 'Mua kẹo', part2Label: 'Tiền thừa', wholeLabel: 'Tiền mang theo',
      part1Val: 2, part2Val: 3, unknown: 'part2', unit: 'xu', icon1: '🍬', icon2: '🪙',
      hint: 'Lấy 5 xu trừ đi 2 xu.', explanation: ['5 − 2 = 3 xu.'],
    }),
    makeMoneyPartWholeQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Bé có 10 xu, bé mua 1 chiếc bút chì giá 4 xu. Hỏi cô bán hàng trả lại bé bao nhiêu xu?',
      part1Label: 'Mua bút chì', part2Label: 'Tiền thừa', wholeLabel: 'Tiền đưa',
      part1Val: 4, part2Val: 6, unknown: 'part2', unit: 'xu', icon1: '✏️', icon2: '🪙',
      hint: 'Lấy 10 − 4.', explanation: ['10 − 4 = 6 xu.'],
    }),
    makeMoneyPartWholeQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bé đưa tờ 10 nghìn đồng để mua 1 hộp sữa giá 7 nghìn đồng. Hỏi bé nhận lại bao nhiêu nghìn đồng tiền thừa?',
      part1Label: 'Hộp sữa', part2Label: 'Tiền thừa', wholeLabel: 'Tiền đưa',
      part1Val: 7, part2Val: 3, unknown: 'part2', unit: 'nghìn đồng', icon1: '🥛', icon2: '💵',
      hint: 'Tính 10 − 7.', explanation: ['10 − 7 = 3 nghìn đồng.'],
    }),
    makeMoneyPartWholeQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bé có 10 nghìn đồng, bé mua 1 quyển vở giá 6 nghìn đồng. Hỏi bé còn thừa bao nhiêu nghìn đồng?',
      part1Label: 'Quyển vở', part2Label: 'Tiền thừa', wholeLabel: 'Tiền ban đầu',
      part1Val: 6, part2Val: 4, unknown: 'part2', unit: 'nghìn đồng', icon1: '📓', icon2: '💵',
      hint: 'Tính 10 − 6.', explanation: ['10 − 6 = 4 nghìn đồng.'],
    }),
    makeMoneyPartWholeQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bé có 15 xu, bé mua 1 quả bóng giá 8 xu. Hỏi bé còn lại bao nhiêu xu?',
      part1Label: 'Quả bóng', part2Label: 'Còn lại', wholeLabel: 'Tiền ban đầu',
      part1Val: 8, part2Val: 7, unknown: 'part2', unit: 'xu', icon1: '⚽', icon2: '🪙',
      hint: 'Tính 15 − 8.', explanation: ['15 − 8 = 7 xu.'],
    }),
    makeMoneyPartWholeQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé đưa tờ 20 nghìn đồng để mua 1 quyển truyện giá 12 nghìn đồng. Hỏi bé được trả lại bao nhiêu nghìn đồng?',
      part1Label: 'Quyển truyện', part2Label: 'Tiền thừa', wholeLabel: 'Tiền đưa',
      part1Val: 12, part2Val: 8, unknown: 'part2', unit: 'nghìn đồng', icon1: '📘', icon2: '💵',
      hint: 'Tính 20 − 12.', explanation: ['20 − 12 = 8 nghìn đồng.'],
    }),
    makeMoneyPartWholeQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé đưa tờ 20 nghìn đồng để mua 1 hộp màu giá 15 nghìn đồng. Hỏi cô bán hàng trả lại bé bao nhiêu nghìn đồng?',
      part1Label: 'Hộp màu', part2Label: 'Tiền thừa', wholeLabel: 'Tiền đưa',
      part1Val: 15, part2Val: 5, unknown: 'part2', unit: 'nghìn đồng', icon1: '🖍️', icon2: '💵',
      hint: 'Tính 20 − 15.', explanation: ['20 − 15 = 5 nghìn đồng.'],
    }),
    makeMoneyPartWholeQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé có 18 xu, bé mua 1 chú vịt đồ chơi giá 9 xu. Hỏi bé còn thừa bao nhiêu xu?',
      part1Label: 'Vịt đồ chơi', part2Label: 'Tiền thừa', wholeLabel: 'Tiền ban đầu',
      part1Val: 9, part2Val: 9, unknown: 'part2', unit: 'xu', icon1: '🦆', icon2: '🪙',
      hint: 'Tính 18 − 9.', explanation: ['18 − 9 = 9 xu.'],
    }),
    makeMoneyPartWholeQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé có 20 nghìn đồng, bé mua 1 cây kem giá 11 nghìn đồng. Hỏi bé còn lại bao nhiêu nghìn đồng?',
      part1Label: 'Cây kem', part2Label: 'Còn lại', wholeLabel: 'Tiền ban đầu',
      part1Val: 11, part2Val: 9, unknown: 'part2', unit: 'nghìn đồng', icon1: '🍦', icon2: '💵',
      hint: 'Tính 20 − 11.', explanation: ['20 − 11 = 9 nghìn đồng.'],
    }),
    makeMoneyThreePartQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Bé có 10 xu. Bé mua 1 cục tẩy 3 xu và 1 cái kẹo 2 xu. Hỏi bé còn thừa bao nhiêu xu?',
      labels: ['Cục tẩy', 'Cái kẹo', 'Tiền thừa'], values: [3, 2, 5], icons: ['🧽', '🍬', '🪙'],
      wholeLabel: 'Tiền ban đầu', unknown: 'third', unit: 'xu',
      hint: 'Tổng 2 món là 3 + 2 = 5 xu. Lấy 10 − 5.', explanation: ['3 + 2 = 5 xu, còn thừa 10 − 5 = 5 xu.'],
    }),
    makeMoneyThreePartQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Bé đưa tờ 20 nghìn đồng để mua 1 hộp sữa 8 nghìn và 1 chiếc bánh 6 nghìn. Hỏi bé nhận lại bao nhiêu nghìn đồng tiền thừa?',
      labels: ['Hộp sữa', 'Chiếc bánh', 'Tiền thừa'], values: [8, 6, 6], icons: ['🥛', '🧁', '💵'],
      wholeLabel: 'Tiền đưa', unknown: 'third', unit: 'nghìn đồng',
      hint: 'Tổng 2 món là 8 + 6 = 14 nghìn. Lấy 20 − 14.', explanation: ['8 + 6 = 14 nghìn đồng, tiền thừa là 20 − 14 = 6 nghìn đồng.'],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): NHÓM BẰNG NHAU & CHIA ĐỀU SƠ KHAI ('remainder')
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Nhận Biết Nhóm Bằng Nhau & Cộng Lặp (Nhóm 2, Nhóm 3)',
    topicTag: 'Cộng lặp nhóm 2 & 3',
    goals: [
      'Hiểu ý nghĩa các nhóm có số lượng bằng nhau (ví dụ: 3 đĩa mỗi đĩa 2 quả)',
      'Dùng phép cộng lặp (2 + 2 + 2) để tìm tổng số đồ vật một cách trực quan',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Cộng Lặp Nhóm 4, Nhóm 5 & Đếm Bước Nhảy',
    topicTag: 'Cộng lặp nhóm 4 & 5',
    goals: [
      'Thực hiện cộng lặp với nhóm 4 và nhóm 5 trong phạm vi 20',
      'Kết nối cộng lặp với đếm bước nhảy đều (+2, +3, +4, +5) chuẩn bị cho Lớp 2',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Chia Đều Trực Quan Cho 2 Bạn (Một Nửa)',
    topicTag: 'Chia đều cho 2 bạn',
    goals: [
      'Hiểu ý nghĩa chia đều thành 2 phần bằng nhau (chia đôi / một nửa)',
      'Tìm được mỗi bạn nhận bao nhiêu đồ vật khi chia đều trong phạm vi 20',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Chia Đều Vào Các Nhóm Bằng Nhau (3, 4, 5 Nhóm)',
    topicTag: 'Chia đều 3–5 nhóm',
    goals: [
      'Chia đều một số lượng đồ vật vào 3, 4 hoặc 5 đĩa/giỏ bằng nhau',
      'Kiểm tra lại kết quả chia đều bằng phép cộng lặp các nhóm',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const d = `g1-s10-d${day}`;
  if (day === 11) {
    return [
      makeEqualGroupsQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Có 2 đĩa táo, mỗi đĩa có 2 quả táo. Hỏi có tất cả bao nhiêu quả táo?',
        groupPrefix: 'Đĩa', numGroups: 2, perGroup: 2, mode: 'total', unit: 'quả táo', icon: '🍎',
        hint: 'Cộng lặp 2 đĩa: 2 + 2.', explanation: ['2 + 2 = 4 quả táo.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Có 3 đĩa cam, mỗi đĩa có 2 quả cam. Hỏi có tất cả bao nhiêu quả cam?',
        groupPrefix: 'Đĩa', numGroups: 3, perGroup: 2, mode: 'total', unit: 'quả cam', icon: '🍊',
        hint: 'Cộng lặp 3 số 2: 2 + 2 + 2.', explanation: ['2 + 2 + 2 = 6 quả cam.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Có 4 đôi tất, mỗi đôi có 2 chiếc tất. Hỏi có tất cả bao nhiêu chiếc tất?',
        groupPrefix: 'Đôi', numGroups: 4, perGroup: 2, mode: 'total', unit: 'chiếc tất', icon: '🧦',
        hint: 'Cộng lặp 4 số 2: 2 + 2 + 2 + 2.', explanation: ['2 + 2 + 2 + 2 = 8 chiếc tất.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Có 5 đôi giày, mỗi đôi có 2 chiếc giày. Hỏi có tất cả bao nhiêu chiếc giày?',
        groupPrefix: 'Đôi', numGroups: 5, perGroup: 2, mode: 'total', unit: 'chiếc giày', icon: '👟',
        hint: 'Cộng lặp 5 số 2.', explanation: ['2 + 2 + 2 + 2 + 2 = 10 chiếc giày.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Có 2 hộp bánh, mỗi hộp có 3 cái bánh. Hỏi có tất cả bao nhiêu cái bánh?',
        groupPrefix: 'Hộp', numGroups: 2, perGroup: 3, mode: 'total', unit: 'cái bánh', icon: '🧁',
        hint: 'Cộng lặp 2 số 3: 3 + 3.', explanation: ['3 + 3 = 6 cái bánh.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Có 3 tổ chim, mỗi tổ có 3 chú chim non. Hỏi có tất cả bao nhiêu chú chim non?',
        groupPrefix: 'Tổ', numGroups: 3, perGroup: 3, mode: 'total', unit: 'chú chim', icon: '🐤',
        hint: 'Cộng lặp 3 số 3: 3 + 3 + 3.', explanation: ['3 + 3 + 3 = 9 chú chim.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Có 4 bình hoa, mỗi bình cắm 3 bông hoa. Hỏi có tất cả bao nhiêu bông hoa?',
        groupPrefix: 'Bình', numGroups: 4, perGroup: 3, mode: 'total', unit: 'bông hoa', icon: '🌷',
        hint: 'Cộng lặp 4 số 3: 3 + 3 + 3 + 3.', explanation: ['3 + 3 + 3 + 3 = 12 bông hoa.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Có 5 đĩa dâu tây, mỗi đĩa có 3 quả dâu tây. Hỏi có tất cả bao nhiêu quả dâu tây?',
        groupPrefix: 'Đĩa', numGroups: 5, perGroup: 3, mode: 'total', unit: 'quả dâu', icon: '🍓',
        hint: 'Cộng lặp 5 số 3.', explanation: ['3 + 3 + 3 + 3 + 3 = 15 quả dâu.'],
      }),
      makeSkipCountQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Đếm cách 2 để tìm số quả ở đĩa thứ 5: 2, 4, 6, 8, ?',
        terms: [2, 4, 6, 8, 10], missingIndex: 4, stepText: '+2', ruleHint: 'Mỗi bước cộng thêm 2',
        hint: 'Lấy 8 cộng thêm 2.', explanation: ['8 + 2 = 10.'],
      }),
      makeSkipCountQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Đếm cách 3 để tìm số bông hoa ở bình thứ 5: 3, 6, 9, 12, ?',
        terms: [3, 6, 9, 12, 15], missingIndex: 4, stepText: '+3', ruleHint: 'Mỗi bước cộng thêm 3',
        hint: 'Lấy 12 cộng thêm 3.', explanation: ['12 + 3 = 15.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Mỗi chiếc xe đạp có 2 bánh xe. Hỏi 6 chiếc xe đạp có tất cả bao nhiêu bánh xe?',
        groupPrefix: 'Xe', numGroups: 6, perGroup: 2, mode: 'total', unit: 'bánh xe', icon: '🚲',
        hint: 'Cộng lặp 6 số 2.', explanation: ['2 + 2 + 2 + 2 + 2 + 2 = 12 bánh xe.'],
      }),
    ];
  }

  if (day === 12) {
    return [
      makeEqualGroupsQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Có 2 chiếc ô tô, mỗi chiếc có 4 bánh xe. Hỏi có tất cả bao nhiêu bánh xe?',
        groupPrefix: 'Ô tô', numGroups: 2, perGroup: 4, mode: 'total', unit: 'bánh xe', icon: '🚗',
        hint: 'Cộng lặp 4 + 4.', explanation: ['4 + 4 = 8 bánh xe.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Có 2 bàn tay, mỗi bàn tay có 5 ngón tay. Hỏi có tất cả bao nhiêu ngón tay?',
        groupPrefix: 'Bàn tay', numGroups: 2, perGroup: 5, mode: 'total', unit: 'ngón tay', icon: '✋',
        hint: 'Cộng lặp 5 + 5.', explanation: ['5 + 5 = 10 ngón tay.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Có 3 chú mèo, mỗi chú mèo có 4 cái chân. Hỏi 3 chú mèo có tất cả bao nhiêu cái chân?',
        groupPrefix: 'Mèo', numGroups: 3, perGroup: 4, mode: 'total', unit: 'cái chân', icon: '🐱',
        hint: 'Cộng lặp 4 + 4 + 4.', explanation: ['4 + 4 + 4 = 12 cái chân.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Có 4 giỏ lê, mỗi giỏ có 4 quả lê. Hỏi có tất cả bao nhiêu quả lê?',
        groupPrefix: 'Giỏ', numGroups: 4, perGroup: 4, mode: 'total', unit: 'quả lê', icon: '🍐',
        hint: 'Cộng lặp 4 + 4 + 4 + 4.', explanation: ['4 + 4 + 4 + 4 = 16 quả lê.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Có 3 hộp bút chì, mỗi hộp có 5 chiếc bút chì. Hỏi có tất cả bao nhiêu chiếc bút chì?',
        groupPrefix: 'Hộp', numGroups: 3, perGroup: 5, mode: 'total', unit: 'chiếc bút chì', icon: '✏️',
        hint: 'Cộng lặp 5 + 5 + 5.', explanation: ['5 + 5 + 5 = 15 chiếc bút chì.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Có 4 túi kẹo, mỗi túi có 5 viên kẹo. Hỏi có tất cả bao nhiêu viên kẹo?',
        groupPrefix: 'Túi', numGroups: 4, perGroup: 5, mode: 'total', unit: 'viên kẹo', icon: '🍬',
        hint: 'Cộng lặp 5 + 5 + 5 + 5.', explanation: ['5 + 5 + 5 + 5 = 20 viên kẹo.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Có 5 chiếc ghế đẩu, mỗi chiếc ghế có 4 chân. Hỏi 5 chiếc ghế có tất cả bao nhiêu chân?',
        groupPrefix: 'Ghế', numGroups: 5, perGroup: 4, mode: 'total', unit: 'chân ghế', icon: '🪑',
        hint: 'Cộng lặp 5 số 4.', explanation: ['4 + 4 + 4 + 4 + 4 = 20 chân ghế.'],
      }),
      makeSkipCountQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Đếm bước nhảy +4 trên trục số: 4, 8, 12, ?',
        terms: [4, 8, 12, 16], missingIndex: 3, stepText: '+4', ruleHint: 'Mỗi bước cộng thêm 4',
        hint: 'Lấy 12 + 4.', explanation: ['12 + 4 = 16.'],
      }),
      makeSkipCountQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Đếm bước nhảy +5 trên trục số: 5, 10, 15, ?',
        terms: [5, 10, 15, 20], missingIndex: 3, stepText: '+5', ruleHint: 'Mỗi bước cộng thêm 5',
        hint: 'Lấy 15 + 5.', explanation: ['15 + 5 = 20.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Mỗi bông hoa có 5 cánh hoa. Hỏi 3 bông hoa như thế có tất cả bao nhiêu cánh hoa?',
        groupPrefix: 'Bông hoa', numGroups: 3, perGroup: 5, mode: 'total', unit: 'cánh hoa', icon: '🌸',
        hint: 'Cộng lặp 5 + 5 + 5.', explanation: ['5 + 5 + 5 = 15 cánh hoa.'],
      }),
      makeSkipCountQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Tìm số còn thiếu trong dãy đếm cách 5: 5, 10, ?, 20',
        terms: [5, 10, 15, 20], missingIndex: 2, stepText: '+5', ruleHint: 'Mỗi bước cộng thêm 5',
        hint: 'Lấy 10 cộng thêm 5.', explanation: ['10 + 5 = 15.'],
      }),
    ];
  }

  if (day === 13) {
    return [
      makeEqualGroupsQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Chia đều 4 quả táo cho 2 bạn. Hỏi mỗi bạn nhận được bao nhiêu quả táo?',
        groupPrefix: 'Bạn', numGroups: 2, perGroup: 2, mode: 'per_group', unit: 'quả táo', icon: '🍎',
        hint: 'Số nào cộng với chính nó bằng 4?', explanation: ['Vì 2 + 2 = 4 nên mỗi bạn được 2 quả táo.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Chia đều 6 cái bánh cho 2 bạn. Hỏi mỗi bạn được bao nhiêu cái bánh?',
        groupPrefix: 'Bạn', numGroups: 2, perGroup: 3, mode: 'per_group', unit: 'cái bánh', icon: '🍪',
        hint: '3 + 3 = 6.', explanation: ['Chia đều 6 cái bánh cho 2 bạn, mỗi bạn được 3 cái bánh.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Chia đều 8 cái kẹo cho 2 bạn. Hỏi mỗi bạn nhận được bao nhiêu cái kẹo?',
        groupPrefix: 'Bạn', numGroups: 2, perGroup: 4, mode: 'per_group', unit: 'cái kẹo', icon: '🍬',
        hint: '4 + 4 = 8.', explanation: ['Chia đều 8 cái kẹo cho 2 bạn, mỗi bạn được 4 cái kẹo.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Chia đều 10 bông hoa vào 2 lọ. Hỏi mỗi lọ có bao nhiêu bông hoa?',
        groupPrefix: 'Lọ', numGroups: 2, perGroup: 5, mode: 'per_group', unit: 'bông hoa', icon: '🌹',
        hint: '5 + 5 = 10.', explanation: ['Mỗi lọ có 5 bông hoa.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Chia đều 12 viên bi cho 2 bạn. Hỏi mỗi bạn được bao nhiêu viên bi?',
        groupPrefix: 'Bạn', numGroups: 2, perGroup: 6, mode: 'per_group', unit: 'viên bi', icon: '🔮',
        hint: '6 + 6 = 12.', explanation: ['Mỗi bạn nhận được 6 viên bi.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Xếp đều 14 quả cam vào 2 rổ. Hỏi mỗi rổ có bao nhiêu quả cam?',
        groupPrefix: 'Rổ', numGroups: 2, perGroup: 7, mode: 'per_group', unit: 'quả cam', icon: '🍊',
        hint: '7 + 7 = 14.', explanation: ['Mỗi rổ có 7 quả cam.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Chia đều 16 chiếc bút chì cho 2 bạn. Hỏi mỗi bạn nhận được bao nhiêu chiếc bút chì?',
        groupPrefix: 'Bạn', numGroups: 2, perGroup: 8, mode: 'per_group', unit: 'chiếc bút chì', icon: '✏️',
        hint: '8 + 8 = 16.', explanation: ['Mỗi bạn nhận được 8 chiếc bút chì.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Chia đều 18 quả dâu tây vào 2 đĩa. Hỏi mỗi đĩa có bao nhiêu quả dâu tây?',
        groupPrefix: 'Đĩa', numGroups: 2, perGroup: 9, mode: 'per_group', unit: 'quả dâu', icon: '🍓',
        hint: '9 + 9 = 18.', explanation: ['Mỗi đĩa có 9 quả dâu.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Chia đều 20 quyển vở thành 2 chồng bằng nhau. Hỏi mỗi chồng có bao nhiêu quyển vở?',
        groupPrefix: 'Chồng', numGroups: 2, perGroup: 10, mode: 'per_group', unit: 'quyển vở', icon: '📓',
        hint: '10 + 10 = 20.', explanation: ['Mỗi chồng có 10 quyển vở.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Một hộp có 12 cái bánh. Bé ăn hết một nửa số bánh đó. Hỏi bé đã ăn bao nhiêu cái bánh?',
        groupPrefix: 'Phần', numGroups: 2, perGroup: 6, mode: 'per_group', unit: 'cái bánh', icon: '🧁',
        hint: 'Một nửa nghĩa là chia đều thành 2 phần bằng nhau: 6 + 6 = 12.', explanation: ['Một nửa của 12 là 6 cái bánh.'],
      }),
      makeEqualGroupsQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Cô giáo có 16 nhãn vở, cô tặng một nửa cho bé Mai. Hỏi bé Mai nhận được bao nhiêu nhãn vở?',
        groupPrefix: 'Phần', numGroups: 2, perGroup: 8, mode: 'per_group', unit: 'nhãn vở', icon: '🏷️',
        hint: 'Chia đôi 16: 8 + 8 = 16.', explanation: ['Một nửa của 16 là 8 nhãn vở.'],
      }),
    ];
  }

  // Day 14: Chia đều vào 3, 4, 5 nhóm bằng nhau
  return [
    makeEqualGroupsQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Chia đều 6 quả táo vào 3 đĩa. Hỏi mỗi đĩa có bao nhiêu quả táo?',
      groupPrefix: 'Đĩa', numGroups: 3, perGroup: 2, mode: 'per_group', unit: 'quả táo', icon: '🍎',
      hint: '2 + 2 + 2 = 6.', explanation: ['Mỗi đĩa có 2 quả táo.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Chia đều 9 cái bánh cho 3 bạn. Hỏi mỗi bạn nhận được bao nhiêu cái bánh?',
      groupPrefix: 'Bạn', numGroups: 3, perGroup: 3, mode: 'per_group', unit: 'cái bánh', icon: '🍪',
      hint: '3 + 3 + 3 = 9.', explanation: ['Mỗi bạn nhận được 3 cái bánh.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Chia đều 8 chiếc kẹo vào 4 túi bằng nhau. Hỏi mỗi túi có bao nhiêu chiếc kẹo?',
      groupPrefix: 'Túi', numGroups: 4, perGroup: 2, mode: 'per_group', unit: 'chiếc kẹo', icon: '🍬',
      hint: '2 + 2 + 2 + 2 = 8.', explanation: ['Mỗi túi có 2 chiếc kẹo.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Chia đều 12 quả cam vào 3 rổ bằng nhau. Hỏi mỗi rổ có bao nhiêu quả cam?',
      groupPrefix: 'Rổ', numGroups: 3, perGroup: 4, mode: 'per_group', unit: 'quả cam', icon: '🍊',
      hint: '4 + 4 + 4 = 12.', explanation: ['Mỗi rổ có 4 quả cam.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Chia đều 12 bông hoa vào 4 bình bằng nhau. Hỏi mỗi bình có bao nhiêu bông hoa?',
      groupPrefix: 'Bình', numGroups: 4, perGroup: 3, mode: 'per_group', unit: 'bông hoa', icon: '🌼',
      hint: '3 + 3 + 3 + 3 = 12.', explanation: ['Mỗi bình có 3 bông hoa.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Chia đều 10 viên bi cho 5 bạn. Hỏi mỗi bạn nhận được bao nhiêu viên bi?',
      groupPrefix: 'Bạn', numGroups: 5, perGroup: 2, mode: 'per_group', unit: 'viên bi', icon: '🔮',
      hint: '2 + 2 + 2 + 2 + 2 = 10.', explanation: ['Mỗi bạn nhận được 2 viên bi.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Chia đều 15 quyển vở cho 3 bạn. Hỏi mỗi bạn nhận được bao nhiêu quyển vở?',
      groupPrefix: 'Bạn', numGroups: 3, perGroup: 5, mode: 'per_group', unit: 'quyển vở', icon: '📓',
      hint: '5 + 5 + 5 = 15.', explanation: ['Mỗi bạn nhận được 5 quyển vở.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Chia đều 15 quả dâu tây cho 5 bạn. Hỏi mỗi bạn nhận được bao nhiêu quả dâu tây?',
      groupPrefix: 'Bạn', numGroups: 5, perGroup: 3, mode: 'per_group', unit: 'quả dâu', icon: '🍓',
      hint: '3 + 3 + 3 + 3 + 3 = 15.', explanation: ['Mỗi bạn nhận được 3 quả dâu.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Xếp đều 16 chiếc cốc lên 4 khay. Hỏi mỗi khay có bao nhiêu chiếc cốc?',
      groupPrefix: 'Khay', numGroups: 4, perGroup: 4, mode: 'per_group', unit: 'chiếc cốc', icon: '🥛',
      hint: '4 + 4 + 4 + 4 = 16.', explanation: ['Mỗi khay có 4 chiếc cốc.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Cô giáo chia đều 20 ngôi sao thưởng cho 4 tổ. Hỏi mỗi tổ nhận được bao nhiêu ngôi sao?',
      groupPrefix: 'Tổ', numGroups: 4, perGroup: 5, mode: 'per_group', unit: 'ngôi sao', icon: '⭐',
      hint: '5 + 5 + 5 + 5 = 20.', explanation: ['Mỗi tổ nhận được 5 ngôi sao.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Mẹ chia đều 20 cái bánh vào 5 hộp quà. Hỏi mỗi hộp quà có bao nhiêu cái bánh?',
      groupPrefix: 'Hộp', numGroups: 5, perGroup: 4, mode: 'per_group', unit: 'cái bánh', icon: '🧁',
      hint: '4 + 4 + 4 + 4 + 4 = 20.', explanation: ['Mỗi hộp quà có 4 cái bánh.'],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): TỔNG KẾT LỚP 1 — VUI HỌC TOÁN TOÀN DIỆN ('interval')
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Ôn Tập Số Học & Cộng Trừ Toàn Diện Lớp 1',
    topicTag: 'Ôn số học & Cộng trừ',
    goals: [
      'Củng cố phép cộng, phép trừ trong phạm vi 20 và số có hai chữ số không nhớ',
      'Vận dụng Sơ đồ thanh để giải nhanh các bài toán tìm tổng và tìm phần còn lại',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Ôn Tập Đo Lường, Thời Gian & Biểu Đồ Tranh',
    topicTag: 'Ôn đo lường & Biểu đồ',
    goals: [
      'Ôn tập đo độ dài (cm), cộng trừ độ dài và đọc giờ chẵn cơ bản',
      'Đọc và so sánh số liệu nhanh trên biểu đồ tranh nhiều cột',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Ôn Tập Tiền Tệ, Mua Sắm & So Sánh Hơn Kém',
    topicTag: 'Ôn tiền tệ & So sánh',
    goals: [
      'Thành thạo tính tổng tiền mua 2 món hàng và tính tiền thừa',
      'Giải chuẩn xác các bài toán so sánh nhiều hơn – ít hơn trong đời sống',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Ôn Tập Nhóm Bằng Nhau, Quy Luật Dãy Số & Chào Lớp 2!',
    topicTag: 'Tổng ôn chào Lớp 2',
    goals: [
      'Thành thạo cộng lặp nhóm bằng nhau, chia đều sơ khai và tìm số trong dãy quy luật',
      'Sẵn sàng tâm thế tự tin chinh phục Đề Kiểm Tra Toàn Chặng 10 và bước lên Lớp 2',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const d = `g1-s10-d${day}`;
  if (day === 16) {
    return [
      makePlaceValueAddSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tính nhẩm nhanh: 8 + 7 = ?',
        a: 8, b: 7, op: 'add', unit: '', icon: '⭐',
        hint: 'Tách 7 = 2 + 5; 8 + 2 = 10, 10 + 5 = 15.', explanation: ['8 + 7 = 15.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tính nhẩm nhanh: 15 − 6 = ?',
        a: 15, b: 6, op: 'subtract', unit: '', icon: '🔵',
        hint: '15 − 5 = 10, 10 − 1 = 9.', explanation: ['15 − 6 = 9.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tính cộng không nhớ: 23 + 14 = ?',
        a: 23, b: 14, op: 'add', unit: '', icon: '🧱',
        hint: 'Hàng đơn vị 3 + 4 = 7, hàng chục 2 + 1 = 3.', explanation: ['23 + 14 = 37.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tính trừ không nhớ: 48 − 15 = ?',
        a: 48, b: 15, op: 'subtract', unit: '', icon: '🧱',
        hint: 'Hàng đơn vị 8 − 5 = 3, hàng chục 4 − 1 = 3.', explanation: ['48 − 15 = 33.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tính cộng số tròn chục: 30 + 40 = ?',
        a: 30, b: 40, op: 'add', unit: '', icon: '🔟',
        hint: '3 chục + 4 chục = 7 chục.', explanation: ['30 + 40 = 70.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Lớp 1A có 32 bạn, lớp 1B có 35 bạn. Hỏi cả hai lớp có tất cả bao nhiêu bạn?',
        a: 32, b: 35, op: 'add', unit: 'bạn', icon: '🧒',
        hint: 'Tính 32 + 35.', explanation: ['32 + 35 = 67 bạn.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Vườn nhà bà có 56 cây cam, bà đã thu hoạch 24 cây. Hỏi còn bao nhiêu cây cam chưa thu hoạch?',
        a: 56, b: 24, op: 'subtract', unit: 'cây cam', icon: '🍊',
        hint: 'Tính 56 − 24.', explanation: ['56 − 24 = 32 cây cam.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tính trừ số tròn chục: 80 − 30 = ?',
        a: 80, b: 30, op: 'subtract', unit: '', icon: '🔟',
        hint: '8 chục trừ 3 chục còn 5 chục.', explanation: ['80 − 30 = 50.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé An sưu tầm được 41 con tem, bé được tặng thêm 27 con tem nữa. Hỏi bé An có tất cả bao nhiêu con tem?',
        a: 41, b: 27, op: 'add', unit: 'con tem', icon: '📮',
        hint: 'Tính 41 + 27.', explanation: ['41 + 27 = 68 con tem.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Một cuộn dây dài 79 cm, bố cắt đi 35 cm để buộc hàng. Hỏi cuộn dây còn lại dài bao nhiêu cm?',
        a: 79, b: 35, op: 'subtract', unit: 'cm', icon: '📏',
        hint: 'Tính 79 − 35.', explanation: ['79 − 35 = 44 cm.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Thư viện có 54 quyển truyện, cô thủ thư mua thêm 35 quyển mới. Hỏi thư viện có tất cả bao nhiêu quyển truyện?',
        a: 54, b: 35, op: 'add', unit: 'quyển truyện', icon: '📚',
        hint: 'Tính 54 + 35.', explanation: ['54 + 35 = 89 quyển truyện.'],
      }),
    ];
  }

  if (day === 17) {
    const ribbonCols: PictographColumn[] = [
      { label: 'Dây đỏ', value: 14, icon: '🎀', color: '#EF4444' },
      { label: 'Dây xanh', value: 9, icon: '🎗️', color: '#0284C7' },
      { label: 'Dây vàng', value: 6, icon: '📏', color: '#F59E0B' },
    ];
    const parkCols: PictographColumn[] = [
      { label: 'Cầu trượt', value: 8, icon: '🛝', color: '#0284C7' },
      { label: 'Xích đu', value: 6, icon: '🎡', color: '#EC4899' },
      { label: 'Bập bênh', value: 5, icon: '🎠', color: '#10B981' },
    ];

    return [
      makePictographQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        title: 'So sánh độ dài dây ruy-băng',
        prompt: 'Dây đỏ dài 14 cm, dây xanh dài 9 cm, dây vàng dài 6 cm. Hỏi sợi dây DÀI NHẤT dài bao nhiêu cm?',
        columns: ribbonCols, mode: 'max', targetIndices: [0], unit: 'cm',
        hint: 'So sánh 14, 9 và 6.', explanation: ['Dây đỏ dài nhất: 14 cm.'],
      }),
      makePictographQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Dây đỏ dài 14 cm, dây xanh dài 9 cm, dây vàng dài 6 cm. Hỏi sợi dây NGẮN NHẤT dài bao nhiêu cm?',
        title: 'So sánh độ dài dây ruy-băng',
        columns: ribbonCols, mode: 'min', targetIndices: [2], unit: 'cm',
        hint: 'So sánh 14, 9 và 6.', explanation: ['Dây vàng ngắn nhất: 6 cm.'],
      }),
      makePictographQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        title: 'Cộng độ dài hai sợi dây',
        prompt: 'Nếu nối dây xanh (9 cm) và dây vàng (6 cm) lại với nhau thì được sợi dây dài bao nhiêu cm?',
        columns: ribbonCols, mode: 'sum_two', targetIndices: [1, 2], unit: 'cm',
        hint: 'Tính 9 + 6.', explanation: ['9 + 6 = 15 cm.'],
      }),
      makePictographQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        title: 'Hiệu độ dài dài nhất – ngắn nhất',
        prompt: 'Dây đỏ (14 cm) dài hơn dây vàng (6 cm) bao nhiêu cm?',
        columns: ribbonCols, mode: 'extremes_diff', targetIndices: [0, 2], unit: 'cm',
        hint: 'Tính 14 − 6.', explanation: ['14 − 6 = 8 cm.'],
      }),
      makePictographQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        title: 'Biểu đồ Trò chơi công viên',
        prompt: 'Biểu đồ công viên: Cầu trượt 8 bạn, Xích đu 6 bạn, Bập bênh 5 bạn. Tổng số bạn chơi Cầu trượt và Xích đu là bao nhiêu?',
        columns: parkCols, mode: 'sum_two', targetIndices: [0, 1], unit: 'bạn',
        hint: 'Tính 8 + 6.', explanation: ['8 + 6 = 14 bạn.'],
      }),
      makePictographQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        title: 'Biểu đồ Trò chơi công viên',
        prompt: 'Trên biểu đồ công viên (Cầu trượt 8, Xích đu 6, Bập bênh 5), số bạn chơi Cầu trượt nhiều hơn Bập bênh bao nhiêu bạn?',
        columns: parkCols, mode: 'extremes_diff', targetIndices: [0, 2], unit: 'bạn',
        hint: 'Tính 8 − 5.', explanation: ['8 − 5 = 3 bạn.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé bắt đầu vẽ tranh lúc 8 giờ sáng và vẽ trong 2 giờ. Hỏi bé vẽ xong lúc mấy giờ?',
        part1Label: 'Bắt đầu', part2Label: 'Thời gian vẽ', wholeLabel: 'Giờ xong',
        part1Val: 8, part2Val: 2, unknown: 'whole', unit: 'giờ', icon1: '🕗', icon2: '🎨',
        hint: 'Lấy 8 giờ cộng thêm 2 giờ.', explanation: ['8 + 2 = 10 giờ.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bộ phim hoạt hình bắt đầu lúc 7 giờ tối và kéo dài 1 giờ. Hỏi phim kết thúc lúc mấy giờ?',
        part1Label: 'Bắt đầu', part2Label: 'Thời lượng', wholeLabel: 'Giờ kết thúc',
        part1Val: 7, part2Val: 1, unknown: 'whole', unit: 'giờ', icon1: '🕖', icon2: '🎬',
        hint: 'Lấy 7 + 1.', explanation: ['7 + 1 = 8 giờ.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Chiếc bút chì mới dài 18 cm. Sau một tháng sử dụng, bút bị ngắn đi 5 cm. Hỏi chiếc bút chì còn dài bao nhiêu cm?',
        a: 18, b: 5, op: 'subtract', unit: 'cm', icon: '✏️',
        hint: 'Tính 18 − 5.', explanation: ['18 − 5 = 13 cm.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Một tuần lễ có 7 ngày. Hỏi 2 tuần lễ có tất cả bao nhiêu ngày?',
        a: 7, b: 7, op: 'add', unit: 'ngày', icon: '📅',
        hint: 'Cộng 7 + 7.', explanation: ['7 + 7 = 14 ngày.'],
      }),
      makeComparisonQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Thước của Lan dài 20 cm, thước của Mai dài 15 cm. Hỏi thước của Lan dài hơn thước của Mai bao nhiêu cm?',
        longerLabel: 'Thước Lan', shorterLabel: 'Thước Mai',
        longerVal: 20, shorterVal: 15, unknown: 'diff', unit: 'cm',
        iconLonger: '📏', iconShorter: '📐',
        hint: 'Tính 20 − 15.', explanation: ['20 − 15 = 5 cm.'],
      }),
    ];
  }

  if (day === 18) {
    return [
      makeMoneyPartWholeQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Bé mua 1 chiếc bánh giá 6 xu và 1 hộp sữa giá 5 xu. Hỏi bé phải trả tất cả bao nhiêu xu?',
        part1Label: 'Chiếc bánh', part2Label: 'Hộp sữa', wholeLabel: 'Tổng tiền',
        part1Val: 6, part2Val: 5, unknown: 'whole', unit: 'xu', icon1: '🧁', icon2: '🥛',
        hint: 'Tính 6 + 5.', explanation: ['6 + 5 = 11 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Bé đưa 10 xu để mua 1 quyển vở giá 7 xu. Hỏi bé nhận lại bao nhiêu xu tiền thừa?',
        part1Label: 'Quyển vở', part2Label: 'Tiền thừa', wholeLabel: 'Tiền đưa',
        part1Val: 7, part2Val: 3, unknown: 'part2', unit: 'xu', icon1: '📓', icon2: '🪙',
        hint: 'Tính 10 − 7.', explanation: ['10 − 7 = 3 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Hộp bút giá 12 nghìn đồng, cục tẩy giá 4 nghìn đồng. Mua cả 2 món hết bao nhiêu nghìn đồng?',
        part1Label: 'Hộp bút', part2Label: 'Cục tẩy', wholeLabel: 'Tổng tiền',
        part1Val: 12, part2Val: 4, unknown: 'whole', unit: 'nghìn đồng', icon1: '🖊️', icon2: '🧽',
        hint: 'Tính 12 + 4.', explanation: ['12 + 4 = 16 nghìn đồng.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé đưa tờ 20 nghìn đồng để mua 1 quả bóng giá 14 nghìn đồng. Hỏi bé còn thừa bao nhiêu nghìn đồng?',
        part1Label: 'Quả bóng', part2Label: 'Tiền thừa', wholeLabel: 'Tiền đưa',
        part1Val: 14, part2Val: 6, unknown: 'part2', unit: 'nghìn đồng', icon1: '⚽', icon2: '💵',
        hint: 'Tính 20 − 14.', explanation: ['20 − 14 = 6 nghìn đồng.'],
      }),
      makeComparisonQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé Hùng có 13 viên bi, bé Nam có 8 viên bi. Hỏi bé Hùng có nhiều hơn bé Nam bao nhiêu viên bi?',
        longerLabel: 'Bé Hùng', shorterLabel: 'Bé Nam',
        longerVal: 13, shorterVal: 8, unknown: 'diff', unit: 'viên bi',
        iconLonger: '🔮', iconShorter: '🔵',
        hint: 'Tính 13 − 8.', explanation: ['13 − 8 = 5 viên bi.'],
      }),
      makeComparisonQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Chị Hoa gấp được 15 ngôi sao giấy. Em Mai gấp ít hơn chị Hoa 4 ngôi sao. Hỏi em Mai gấp được bao nhiêu ngôi sao?',
        longerLabel: 'Chị Hoa', shorterLabel: 'Em Mai',
        longerVal: 15, shorterVal: 11, unknown: 'shorter', unit: 'ngôi sao',
        iconLonger: '⭐', iconShorter: '🌟',
        hint: 'Tính 15 − 4.', explanation: ['15 − 4 = 11 ngôi sao.'],
      }),
      makeComparisonQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tổ 1 trồng được 9 cây hoa. Tổ 2 trồng được nhiều hơn Tổ 1 là 5 cây hoa. Hỏi Tổ 2 trồng được bao nhiêu cây hoa?',
        longerLabel: 'Tổ 2', shorterLabel: 'Tổ 1',
        longerVal: 14, shorterVal: 9, unknown: 'longer', unit: 'cây hoa',
        iconLonger: '🌻', iconShorter: '🌼',
        hint: 'Tính 9 + 5.', explanation: ['9 + 5 = 14 cây hoa.'],
      }),
      makeMoneyThreePartQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé có 15 xu, bé mua 1 cây kem 6 xu và 1 cái kẹo 4 xu. Hỏi bé còn thừa bao nhiêu xu?',
        labels: ['Cây kem', 'Cái kẹo', 'Tiền thừa'], values: [6, 4, 5], icons: ['🍦', '🍬', '🪙'],
        wholeLabel: 'Tiền ban đầu', unknown: 'third', unit: 'xu',
        hint: 'Tổng 2 món là 6 + 4 = 10 xu. Lấy 15 − 10.', explanation: ['6 + 4 = 10 xu, còn thừa 15 − 10 = 5 xu.'],
      }),
      makeMoneyPartWholeQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Quyển sách tô màu giá 9 nghìn đồng, hộp bút chì giá 9 nghìn đồng. Mua cả 2 món hết bao nhiêu nghìn đồng?',
        part1Label: 'Sách tô màu', part2Label: 'Bút chì', wholeLabel: 'Tổng tiền',
        part1Val: 9, part2Val: 9, unknown: 'whole', unit: 'nghìn đồng', icon1: '🎨', icon2: '✏️',
        hint: 'Tính 9 + 9.', explanation: ['9 + 9 = 18 nghìn đồng.'],
      }),
      makeComparisonQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Đôi giày giá 19 nghìn đồng, chiếc mũ giá 11 nghìn đồng. Hỏi đôi giày đắt hơn chiếc mũ bao nhiêu nghìn đồng?',
        longerLabel: 'Đôi giày', shorterLabel: 'Chiếc mũ',
        longerVal: 19, shorterVal: 11, unknown: 'diff', unit: 'nghìn đồng',
        iconLonger: '👟', iconShorter: '🧢',
        hint: 'Tính 19 − 11.', explanation: ['19 − 11 = 8 nghìn đồng.'],
      }),
      makeMoneyThreePartQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé có 20 nghìn đồng, bé mua 1 quyển vở 7 nghìn và 1 chiếc thước 5 nghìn. Hỏi bé còn thừa bao nhiêu nghìn đồng?',
        labels: ['Quyển vở', 'Chiếc thước', 'Tiền thừa'], values: [7, 5, 8], icons: ['📓', '📏', '💵'],
        wholeLabel: 'Tiền mang theo', unknown: 'third', unit: 'nghìn đồng',
        hint: '7 + 5 = 12 nghìn, lấy 20 − 12.', explanation: ['7 + 5 = 12 nghìn đồng, còn thừa 20 − 12 = 8 nghìn đồng.'],
      }),
    ];
  }

  // Day 19: Tổng ôn nhóm bằng nhau, chia đều, dãy quy luật & Chào Lớp 2!
  return [
    makeEqualGroupsQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Có 4 đĩa táo, mỗi đĩa có 2 quả táo. Hỏi có tất cả bao nhiêu quả táo?',
      groupPrefix: 'Đĩa', numGroups: 4, perGroup: 2, mode: 'total', unit: 'quả táo', icon: '🍎',
      hint: 'Cộng lặp 2 + 2 + 2 + 2.', explanation: ['2 + 2 + 2 + 2 = 8 quả táo.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Chia đều 10 cái kẹo cho 2 bạn. Hỏi mỗi bạn nhận được bao nhiêu cái kẹo?',
      groupPrefix: 'Bạn', numGroups: 2, perGroup: 5, mode: 'per_group', unit: 'cái kẹo', icon: '🍬',
      hint: '5 + 5 = 10.', explanation: ['Mỗi bạn nhận được 5 cái kẹo.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Có 3 hộp màu, mỗi hộp có 5 chiếc bút màu. Hỏi có tất cả bao nhiêu chiếc bút màu?',
      groupPrefix: 'Hộp', numGroups: 3, perGroup: 5, mode: 'total', unit: 'chiếc bút màu', icon: '🖍️',
      hint: 'Cộng lặp 5 + 5 + 5.', explanation: ['5 + 5 + 5 = 15 chiếc bút màu.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Chia đều 12 quả cam vào 4 đĩa. Hỏi mỗi đĩa có bao nhiêu quả cam?',
      groupPrefix: 'Đĩa', numGroups: 4, perGroup: 3, mode: 'per_group', unit: 'quả cam', icon: '🍊',
      hint: '3 + 3 + 3 + 3 = 12.', explanation: ['Mỗi đĩa có 3 quả cam.'],
    }),
    makeSkipCountQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Tìm số tiếp theo trong dãy số chẵn: 2, 4, 6, 8, ?',
      terms: [2, 4, 6, 8, 10], missingIndex: 4, stepText: '+2', ruleHint: 'Mỗi số tăng thêm 2',
      hint: '8 + 2 = ?', explanation: ['8 + 2 = 10.'],
    }),
    makeSkipCountQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tìm số tiếp theo trong dãy số tròn chục: 10, 20, 30, 40, ?',
      terms: [10, 20, 30, 40, 50], missingIndex: 4, stepText: '+10', ruleHint: 'Mỗi số tăng thêm 10',
      hint: '40 + 10 = ?', explanation: ['40 + 10 = 50.'],
    }),
    makeSkipCountQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tìm số còn thiếu trong dãy đếm lùi cách 2: 12, 10, 8, ?',
      terms: [12, 10, 8, 6], missingIndex: 3, stepText: '-2', ruleHint: 'Mỗi số giảm đi 2',
      hint: '8 − 2 = ?', explanation: ['8 − 2 = 6.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Có 4 chiếc bàn, mỗi bàn có 4 bạn ngồi học. Hỏi có tất cả bao nhiêu bạn?',
      groupPrefix: 'Bàn', numGroups: 4, perGroup: 4, mode: 'total', unit: 'bạn', icon: '🪑',
      hint: 'Cộng lặp 4 + 4 + 4 + 4.', explanation: ['4 + 4 + 4 + 4 = 16 bạn.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Chia đều 18 bông hoa cho 2 bình. Hỏi mỗi bình có bao nhiêu bông hoa?',
      groupPrefix: 'Bình', numGroups: 2, perGroup: 9, mode: 'per_group', unit: 'bông hoa', icon: '🌹',
      hint: '9 + 9 = 18.', explanation: ['Mỗi bình có 9 bông hoa.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Chào mừng lên Lớp 2! Cô giáo chuẩn bị 4 túi quà, mỗi túi có 5 ngôi sao. Hỏi có tất cả bao nhiêu ngôi sao?',
      groupPrefix: 'Túi quà', numGroups: 4, perGroup: 5, mode: 'total', unit: 'ngôi sao', icon: '⭐',
      hint: 'Cộng lặp 5 + 5 + 5 + 5.', explanation: ['5 + 5 + 5 + 5 = 20 ngôi sao.'],
    }),
    makeEqualGroupsQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Cô giáo chia đều 15 quyển truyện cho 5 bạn xuất sắc. Hỏi mỗi bạn nhận được bao nhiêu quyển truyện?',
      groupPrefix: 'Bạn', numGroups: 5, perGroup: 3, mode: 'per_group', unit: 'quyển truyện', icon: '📘',
      hint: '3 + 3 + 3 + 3 + 3 = 15.', explanation: ['Mỗi bạn nhận được 3 quyển truyện.'],
    }),
  ];
}

// ============================================================================
// XUẤT LỘ TRÌNH 20 NGÀY HỌC CHẶNG 10 (LỚP 1 CHUẨN QUỐC TẾ SINGAPORE CPA)
// ============================================================================

export const GRADE1_STAGE10_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s10-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Đọc & Giải Toán Với Biểu Đồ Tranh',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '📊',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s10-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Đọc & Giải Toán Với Biểu Đồ Tranh',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá kỹ năng đọc số lượng, tìm nhiều nhất – ít nhất trên biểu đồ tranh',
      'Kiểm tra kỹ năng cộng gộp và so sánh hơn kém giữa 2 cột biểu đồ',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s10-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Nhận Biết Mệnh Giá & Mua Sắm Đơn Giản',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '🪙',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s10-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Nhận Biết Mệnh Giá & Mua Sắm Đơn Giản',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra kỹ năng đếm đồng xu, tờ tiền đơn giản và tính tổng tiền mua 2 món',
      'Vận dụng tính tiền thừa khi mua sắm trong đời sống hằng ngày',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s10-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · Nhóm Bằng Nhau & Chia Đều Sơ Khai',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'remainder' as const,
    estimatedMinutes: 25,
    planetIcon: '🍬',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s10-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · Nhóm Bằng Nhau & Chia Đều Sơ Khai',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'remainder',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra kỹ năng cộng lặp các nhóm bằng nhau và đếm bước nhảy đều',
      'Đánh giá tư duy chia đều trực quan chuẩn bị vững vàng lên Lớp 2',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 10
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s10-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Tổng Kết Lớp 1 — Vui Học Toán Toàn Diện',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'interval' as const,
    estimatedMinutes: 25,
    planetIcon: '🎓',
    accentColor: '#EA580C',
    learningGoals: t.goals,
    questions: buildWeek4Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s10-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Tổng Kết Lớp 1 — Vui Học Toán Toàn Diện',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 10 (Tổng Kết Lớp 1)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Vận dụng + 2 Trình bày (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 10',
    skillDomain: 'interval',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột Chặng 10: Biểu đồ tranh, Tiền tệ & Mua sắm, Nhóm bằng nhau & Chia đều, Tổng ôn Lớp 1',
      'Cấp huy hiệu hoàn thành toàn bộ chương trình Toán Lớp 1 chuẩn Singapore CPA',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
