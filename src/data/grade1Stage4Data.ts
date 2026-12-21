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
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 4
// CHỦ ĐỀ: HÌNH HỌC 2D, KHỐI 3D & QUY LUẬT KHÔNG GIAN
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 4 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA PHÙ HỢP LỨA TUỔI 6–7 TUỔI
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 4 trên InMonthSkillDomain:
//   - 'interval'    -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Hình Phẳng 2D & Phân Loại
//   - 'measurement' -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Khối Hình 3D Trong Đời Sống
//   - 'bar_model'   -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): Ghép & Cắt Hình Sáng Tạo
//   - 'remainder'   -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Quy Luật Hình Học & Tổng Ôn Chặng 4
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
 * Helper 1: Biểu đồ đặc điểm hình học 2D/3D (Measurement Lab length_chart).
 * expectedNumericResult luôn > 0 và nằm trong chartItems (target) hoặc max - min (extremes_diff).
 */
function makeChartPropertyQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  title: string;
  items: { label: string; value: number; color: string; masked?: boolean }[];
  targetValue: number;
  unit: string;
  icon: string;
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
    title,
    items,
    targetValue,
    unit,
    icon,
    actionPrompt,
    interactiveRule,
    guidedStep,
    fullStep,
    hint,
    explanation,
  } = params;

  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${targetValue}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [
    targetValue + 1,
    Math.max(1, targetValue - 1),
    targetValue + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== targetValue).map((n) => `${n}${unitSuffix}`)
  );

  const concreteGroups: CPAConcreteGroup[] = items
    .filter((it) => it.value > 0)
    .slice(0, 3)
    .map((it, idx) =>
      makeGroup(`g${idx + 1}`, it.label, icon, it.value, 1, it.color, {
        isUnknown: it.masked,
        hideCountBeforeSolve: it.masked,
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
    visualModel: buildMeasurementVisual(
      title,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt,
        interactiveRule,
        groups: concreteGroups.length > 0 ? concreteGroups : [makeGroup('g1', title, icon, targetValue, 1, '#0284C7')],
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation: 'chart_target_value',
        operands: items.map((it) => it.value),
        expectedNumericResult: targetValue,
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
        guidedLatexSteps: [guidedStep, `\\text{Kết quả} = ?`],
        fullLatexSteps: [fullStep],
        finalAnswerLatex: `${targetValue}\\text{${unitSuffix}}`,
        finalNumericValue: targetValue,
      }
    ),
  };
}

/**
 * Helper 2: Đặc điểm bằng 0 (ví dụ: hình tròn có 0 cạnh thẳng, khối cầu có 0 mặt phẳng).
 * Dùng Place Value Chart (a - a = 0) để đảm bảo CPA hợp lệ với đáp án 0.
 */
function makeZeroPropertyQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  title: string;
  refCount: number;
  refLabel: string;
  unit: string;
  icon: string;
  actionPrompt: string;
  interactiveRule: string;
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
    refCount,
    refLabel,
    unit,
    icon,
    actionPrompt,
    interactiveRule,
    hint,
    explanation,
  } = params;

  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `0${unitSuffix}`;
  const rawDistractors = params.distractors ?? [1, 2, refCount];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0).map((n) => `${n}${unitSuffix}`)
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
      title,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt,
        interactiveRule,
        groups: [makeGroup('gRef', refLabel, icon, Math.max(1, refCount), 1, '#0284C7')],
      },
      {
        kind: 'place_value_chart',
        mode: 'add_sub',
        primaryNumber: refCount,
        secondaryNumber: refCount,
        operation: 'subtract',
        expectedResult: 0,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [`\\text{Số ${unit || 'đơn vị'} thẳng} = ?`],
        fullLatexSteps: [`${refCount} - ${refCount} = 0\\text{${unitSuffix}}`],
        finalAnswerLatex: `0\\text{${unitSuffix}}`,
        finalNumericValue: 0,
      }
    ),
  };
}

/**
 * Helper 3: Gộp 2 nhóm hình học / số cạnh / mảnh ghép (Part-Whole Bar Model: a + b = total).
 */
function makePartWholeGeoQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labelA: string;
  labelB: string;
  wholeLabel: string;
  valA: number;
  valB: number;
  unknown?: 'total' | 'b' | 'a';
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
    unknown = 'total',
    unit,
    iconA,
    iconB,
    colorA = '#0284C7',
    colorB = '#10B981',
    hint,
    explanation,
  } = params;

  const total = valA + valB;
  const ans = unknown === 'total' ? total : unknown === 'b' ? valB : valA;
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

  const barA = makeBarSpec({
    id: 'a',
    label: labelA,
    units: valA,
    unitValue: 1,
    displayValue: unknown === 'a' ? '?' : `${valA}${unitSuffix}`,
    isUnknown: unknown === 'a',
    color: colorA,
  });

  const barB = makeBarSpec({
    id: 'b',
    label: labelB,
    units: valB,
    unitValue: 1,
    displayValue: unknown === 'b' ? '?' : `${valB}${unitSuffix}`,
    isUnknown: unknown === 'b',
    color: colorB,
  });

  const guidedLatexSteps =
    unknown === 'total'
      ? [`\\text{${wholeLabel}} = ${valA} \\;?\\; ${valB}`, `\\text{Kết quả} = ?`]
      : unknown === 'b'
      ? [`\\text{${labelB}} = ${total} \\;?\\; ${valA}`, `\\text{Kết quả} = ?`]
      : [`\\text{${labelA}} = ${total} \\;?\\; ${valB}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'total'
      ? [`${valA} + ${valB} = ${total}\\text{${unitSuffix}}`]
      : unknown === 'b'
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
      `Sơ đồ Hình học: ${wholeLabel}`,
      {
        itemName: unit || 'hình',
        unitLabel: unit || 'hình',
        actionPrompt:
          unknown === 'total'
            ? `Gộp ${labelA} và ${labelB} để tìm ${wholeLabel}.`
            : `Từ ${wholeLabel}, tách bớt phần đã biết để tìm phần còn lại.`,
        interactiveRule:
          unknown === 'total'
            ? 'Tổng = Phần 1 + Phần 2'
            : 'Phần chưa biết = Tổng − Phần đã biết',
        groups: [
          makeGroup('gA', labelA, iconA, valA, 1, colorA, {
            isUnknown: unknown === 'a',
            hideCountBeforeSolve: unknown === 'a',
          }),
          makeGroup('gB', labelB, iconB, valB, 1, colorB, {
            isUnknown: unknown === 'b',
            hideCountBeforeSolve: unknown === 'b',
          }),
        ],
      },
      {
        kind: 'bar_model',
        family: 'part_whole',
        unitReferenceValue: 1,
        unitName: unit || 'hình',
        bars: [barA, barB],
        totalBracket: {
          targetBarIds: ['a', 'b'],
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
 * Helper 4: Gộp 3 nhóm hình học / khối 3D / mảnh Tangram (3-Part Bar Model: a + b + c = total).
 */
function makeThreePartGeoQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labels: [string, string, string];
  values: [number, number, number];
  icons: [string, string, string];
  wholeLabel: string;
  unknown?: 'total' | 'c';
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
    unknown = 'total',
    unit,
    hint,
    explanation,
  } = params;

  const [v1, v2, v3] = values;
  const total = v1 + v2 + v3;
  const ans = unknown === 'total' ? total : v3;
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

  const colors: [string, string, string] = ['#0284C7', '#10B981', '#F59E0B'];
  const bars = [0, 1, 2].map((idx) =>
    makeBarSpec({
      id: `p${idx + 1}`,
      label: labels[idx],
      units: values[idx],
      unitValue: 1,
      displayValue: unknown === 'c' && idx === 2 ? '?' : `${values[idx]}${unitSuffix}`,
      isUnknown: unknown === 'c' && idx === 2,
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
      `Sơ đồ 3 phần: ${wholeLabel}`,
      {
        itemName: unit || 'hình',
        unitLabel: unit || 'hình',
        actionPrompt:
          unknown === 'total'
            ? 'Gộp đủ cả 3 nhóm hình để tìm tổng số.'
            : 'Từ tổng số, tách bớt 2 nhóm đã biết để tìm nhóm còn lại.',
        interactiveRule:
          unknown === 'total'
            ? 'Tổng = Nhóm 1 + Nhóm 2 + Nhóm 3'
            : 'Nhóm còn lại = Tổng − Nhóm 1 − Nhóm 2',
        groups: [0, 1, 2].map((idx) =>
          makeGroup(`g${idx + 1}`, labels[idx], icons[idx], values[idx], 1, colors[idx], {
            isUnknown: unknown === 'c' && idx === 2,
            hideCountBeforeSolve: unknown === 'c' && idx === 2,
          })
        ),
      },
      {
        kind: 'bar_model',
        family: 'part_whole',
        unitReferenceValue: 1,
        unitName: unit || 'hình',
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
 * Helper 5: So sánh số cạnh, số khối, số hình (Comparison Bar Model).
 */
function makeGeoCompareQuestion(params: {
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
    ans + 1,
    Math.max(1, ans - 1),
    ans + 2,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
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
        actionPrompt: 'Xếp thẳng hàng hai nhóm để so sánh phần nhiều hơn – ít hơn.',
        interactiveRule:
          unknown === 'diff'
            ? 'Phần nhiều hơn = Nhóm nhiều − Nhóm ít'
            : unknown === 'shorter'
            ? 'Nhóm ít = Nhóm nhiều − Phần ít hơn'
            : 'Nhóm nhiều = Nhóm ít + Phần nhiều hơn',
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
 * Helper 6: Quy luật hình học & Dãy số cách đều (Sequence Pattern — arithmetic).
 * Đảm bảo terms.length >= 4 và hiệu liên tiếp không đổi.
 */
function makeGeoSequenceQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  title: string;
  terms: number[];
  missingIndex: number;
  ruleHint: string;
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
    title,
    terms,
    missingIndex,
    ruleHint,
    unit,
    icon,
    hint,
    explanation,
  } = params;

  const ans = terms[missingIndex];
  const step = terms[1] - terms[0];
  const stepLabel = step >= 0 ? `+${step}` : `${step}`;
  const stepLabels = terms.slice(0, -1).map(() => stepLabel);

  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + Math.abs(step),
    Math.max(1, ans - Math.abs(step)),
    ans + 1,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const prevVal = missingIndex > 0 ? terms[missingIndex - 1] : terms[1];
  const absStep = Math.abs(step);
  const fullExpr =
    missingIndex > 0
      ? step >= 0
        ? `${prevVal} + ${absStep} = ${ans}\\text{${unitSuffix}}`
        : `${prevVal} - ${absStep} = ${ans}\\text{${unitSuffix}}`
      : step >= 0
      ? `${prevVal} - ${absStep} = ${ans}\\text{${unitSuffix}}`
      : `${prevVal} + ${absStep} = ${ans}\\text{${unitSuffix}}`;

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
      title,
      {
        itemName: unit || 'hình',
        unitLabel: unit || 'hình',
        actionPrompt: `Quan sát quy luật tăng/giảm đều (${stepLabel}) giữa các bước.`,
        interactiveRule: ruleHint,
        groups: [
          makeGroup('gPrev', 'Bước trước', icon, Math.max(1, prevVal), 1, '#0284C7'),
          makeGroup('gAns', 'Bước cần tìm', '🎯', Math.max(1, ans), 1, '#F59E0B', {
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
        fullLatexSteps: [fullExpr],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1–4): HÌNH PHẲNG 2D & PHÂN LOẠI ('interval')
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Hình Tam Giác & Hình Tròn Quanh Em',
    topicTag: 'Tam giác & Hình tròn',
    goals: [
      'Nhận biết hình tam giác có 3 cạnh thẳng, 3 đỉnh và hình tròn có đường cong khép kín (0 cạnh thẳng)',
      'Đếm số cạnh, số đỉnh của hình tam giác và phân biệt với hình tròn trong đời sống',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Hình Vuông & Hình Chữ Nhật',
    topicTag: 'Vuông & Chữ nhật',
    goals: [
      'Nhận biết hình vuông và hình chữ nhật đều có 4 cạnh thẳng và 4 đỉnh góc vuông',
      'Phân biệt hình vuông (4 cạnh bằng nhau) và hình chữ nhật (2 cạnh dài, 2 cạnh ngắn)',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Phân Loại & Đếm Tổng Số Hình Phẳng 2D',
    topicTag: 'Đếm hình 2D',
    goals: [
      'Phân loại và đếm chính xác số lượng từng loại hình phẳng 2D trong một bức tranh',
      'Tính tổng số hình phẳng khi gộp nhiều nhóm hình khác nhau',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: So Sánh Số Cạnh, Số Đỉnh & Số Lượng Hình 2D',
    topicTag: 'So sánh hình 2D',
    goals: [
      'So sánh số cạnh và số đỉnh giữa hình vuông, hình chữ nhật và hình tam giác',
      'Giải bài toán nhiều hơn – ít hơn với số lượng hình phẳng 2D',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const d = `g1-s4-d${day}`;

  if (day === 1) {
    return [
      makeChartPropertyQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Một hình tam giác có bao nhiêu cạnh thẳng?',
        title: 'Số cạnh của hình tam giác',
        items: [
          { label: 'Hình tam giác', value: 3, color: '#0284C7', masked: true },
          { label: 'Hình vuông', value: 4, color: '#10B981' },
        ],
        targetValue: 3, unit: 'cạnh', icon: '🔺',
        actionPrompt: 'Đếm từng cạnh thẳng xung quanh hình tam giác.',
        interactiveRule: 'Mỗi hình tam giác luôn có đúng 3 cạnh thẳng',
        guidedStep: '\\text{Số cạnh hình tam giác} = ?',
        fullStep: '3\\text{ cạnh}',
        hint: 'Bé hãy đếm 3 đường thẳng bao quanh chiếc cờ tam giác nhé.',
        explanation: ['Hình tam giác có đúng 3 cạnh thẳng.'],
        distractors: [2, 4, 5],
      }),
      makeChartPropertyQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Một hình tam giác có bao nhiêu đỉnh (góc nhọn)?',
        title: 'Số đỉnh của hình tam giác',
        items: [
          { label: 'Đỉnh tam giác', value: 3, color: '#F59E0B', masked: true },
          { label: 'Đỉnh hình vuông', value: 4, color: '#0284C7' },
        ],
        targetValue: 3, unit: 'đỉnh', icon: '🔺',
        actionPrompt: 'Chạm vào từng góc nhọn của hình tam giác để đếm.',
        interactiveRule: 'Hình tam giác có 3 cạnh và 3 đỉnh',
        guidedStep: '\\text{Số đỉnh hình tam giác} = ?',
        fullStep: '3\\text{ đỉnh}',
        hint: 'Nơi 2 cạnh gặp nhau tạo thành 1 đỉnh. Tam giác có mấy đỉnh?',
        explanation: ['Hình tam giác có 3 đỉnh.'],
        distractors: [2, 4, 1],
      }),
      makeZeroPropertyQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Một chiếc đồng hồ mặt hình tròn có bao nhiêu cạnh thẳng?',
        title: 'Cạnh thẳng của hình tròn',
        refCount: 3, refLabel: 'Tam giác (3 cạnh)', unit: 'cạnh', icon: '⚪',
        actionPrompt: 'Hình tròn được tạo bởi đường cong khép kín, không có cạnh thẳng nào.',
        interactiveRule: 'Hình tròn có 0 cạnh thẳng và 0 đỉnh',
        hint: 'Đường viền hình tròn cong tròn đều, có cạnh thẳng nào không?',
        explanation: ['Hình tròn chỉ có đường cong khép kín nên có 0 cạnh thẳng.'],
        distractors: [1, 2, 3],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trên bảng có 2 hình tam giác tách rời nhau. Hỏi cả 2 hình tam giác đó có tất cả bao nhiêu cạnh?',
        labelA: 'Tam giác 1', labelB: 'Tam giác 2', wholeLabel: 'Tổng số cạnh',
        valA: 3, valB: 3, unit: 'cạnh', iconA: '🔺', iconB: '🔺',
        hint: 'Mỗi hình tam giác có 3 cạnh. Gộp 3 và 3 lại nhé!',
        explanation: ['2 hình tam giác có tất cả: 3 + 3 = 6 cạnh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé vẽ 4 hình tròn màu đỏ và 3 hình tròn màu xanh. Hỏi bé đã vẽ tất cả bao nhiêu hình tròn?',
        labelA: 'Tròn đỏ', labelB: 'Tròn xanh', wholeLabel: 'Tổng hình tròn',
        valA: 4, valB: 3, unit: 'hình tròn', iconA: '🔴', iconB: '🔵',
        hint: 'Gộp 4 hình tròn đỏ với 3 hình tròn xanh.',
        explanation: ['Tổng số hình tròn là: 4 + 3 = 7 hình tròn.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé cắt được 3 hình tam giác lớn và 5 hình tam giác nhỏ. Hỏi bé cắt được tất cả bao nhiêu hình tam giác?',
        labelA: 'Tam giác lớn', labelB: 'Tam giác nhỏ', wholeLabel: 'Tổng tam giác',
        valA: 3, valB: 5, unit: 'hình', iconA: '🔺', iconB: '📐',
        hint: 'Lấy 3 gộp với 5.',
        explanation: ['3 + 5 = 8 hình tam giác.'],
      }),
      makeZeroPropertyQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Một chiếc đĩa ăn hình tròn có bao nhiêu đỉnh nhọn?',
        title: 'Số đỉnh của hình tròn',
        refCount: 4, refLabel: 'Hình vuông (4 đỉnh)', unit: 'đỉnh', icon: '🍽️',
        actionPrompt: 'Hình tròn trơn mượt xung quanh, không có góc nhọn hay đỉnh nào.',
        interactiveRule: 'Hình tròn có 0 đỉnh',
        hint: 'Hình tròn có góc nhọn nào không bé?',
        explanation: ['Hình tròn không có góc nhọn nên có 0 đỉnh.'],
        distractors: [1, 3, 4],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé xếp 3 hình tam giác tách rời nhau bằng que tính. Hỏi bé cần dùng tất cả bao nhiêu que tính?',
        labels: ['Tam giác 1', 'Tam giác 2', 'Tam giác 3'],
        values: [3, 3, 3], icons: ['🔺', '🔺', '🔺'],
        wholeLabel: 'Tổng que tính', unit: 'que tính',
        hint: 'Mỗi hình tam giác cần 3 que tính. Cộng 3 + 3 + 3.',
        explanation: ['3 + 3 = 6, rồi 6 + 3 = 9 que tính.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trong bức tranh ông mặt trời có 1 hình tròn ở giữa và 6 hình tam giác làm tia nắng. Hỏi có tất cả bao nhiêu hình?',
        labelA: 'Hình tròn', labelB: 'Hình tam giác', wholeLabel: 'Tổng số hình',
        valA: 1, valB: 6, unit: 'hình', iconA: '☀️', iconB: '🔺',
        hint: 'Gộp 1 hình tròn và 6 hình tam giác.',
        explanation: ['1 + 6 = 7 hình.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé vẽ 2 hình tam giác và 2 hình tròn. Hỏi tổng số cạnh thẳng của tất cả các hình đó là bao nhiêu?',
        labelA: 'Tam giác 1', labelB: 'Tam giác 2', wholeLabel: 'Tổng cạnh thẳng',
        valA: 3, valB: 3, unit: 'cạnh', iconA: '🔺', iconB: '🔺',
        hint: 'Hình tròn có 0 cạnh thẳng, nên chỉ đếm cạnh của 2 hình tam giác thôi nhé!',
        explanation: ['2 hình tròn có 0 cạnh thẳng. 2 hình tam giác có: 3 + 3 = 6 cạnh thẳng.'],
        distractors: [8, 4, 5],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Một đoàn cờ trang trí có tất cả 10 lá cờ gồm cờ hình tam giác và cờ hình tròn. Biết có 4 lá cờ hình tròn. Hỏi có bao nhiêu lá cờ hình tam giác?',
        labelA: 'Cờ hình tròn', labelB: 'Cờ tam giác', wholeLabel: 'Tổng lá cờ',
        valA: 4, valB: 6, unknown: 'b', unit: 'lá cờ', iconA: '🔴', iconB: '🚩',
        hint: 'Lấy tổng 10 lá cờ trừ đi 4 lá cờ hình tròn.',
        explanation: ['Số lá cờ hình tam giác là: 10 − 4 = 6 lá cờ.'],
      }),
    ];
  }

  if (day === 2) {
    return [
      makeChartPropertyQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Một hình vuông có bao nhiêu cạnh bằng nhau?',
        title: 'Số cạnh của hình vuông',
        items: [
          { label: 'Hình tam giác', value: 3, color: '#F59E0B' },
          { label: 'Hình vuông', value: 4, color: '#0284C7', masked: true },
        ],
        targetValue: 4, unit: 'cạnh', icon: '🟦',
        actionPrompt: 'Đếm 4 cạnh đều bằng nhau xung quanh hình vuông.',
        interactiveRule: 'Hình vuông có 4 cạnh thẳng bằng nhau',
        guidedStep: '\\text{Số cạnh hình vuông} = ?',
        fullStep: '4\\text{ cạnh}',
        hint: 'Bé đếm 4 mép xung quanh chiếc khăn tay hình vuông nhé.',
        explanation: ['Hình vuông có 4 cạnh bằng nhau.'],
        distractors: [2, 3, 5],
      }),
      makeChartPropertyQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Một quyển sách hình chữ nhật có bao nhiêu đỉnh (góc)?',
        title: 'Số đỉnh của hình chữ nhật',
        items: [
          { label: 'Tam giác', value: 3, color: '#F59E0B' },
          { label: 'Chữ nhật', value: 4, color: '#10B981', masked: true },
        ],
        targetValue: 4, unit: 'đỉnh', icon: '📘',
        actionPrompt: 'Đếm 4 góc của bìa sách hình chữ nhật.',
        interactiveRule: 'Hình chữ nhật có 4 cạnh và 4 đỉnh',
        guidedStep: '\\text{Số đỉnh hình chữ nhật} = ?',
        fullStep: '4\\text{ đỉnh}',
        hint: 'Quyển sách hình chữ nhật có mấy góc nhỉ?',
        explanation: ['Hình chữ nhật có đúng 4 đỉnh.'],
        distractors: [2, 3, 6],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Một hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn. Hỏi hình chữ nhật có tất cả bao nhiêu cạnh?',
        labelA: 'Cạnh dài', labelB: 'Cạnh ngắn', wholeLabel: 'Tổng số cạnh',
        valA: 2, valB: 2, unit: 'cạnh', iconA: '➖', iconB: '▫️',
        hint: 'Gộp 2 cạnh dài với 2 cạnh ngắn.',
        explanation: ['2 + 2 = 4 cạnh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé xếp 2 hình vuông tách rời nhau bằng que tính. Hỏi bé cần dùng tất cả bao nhiêu que tính?',
        labelA: 'Hình vuông 1', labelB: 'Hình vuông 2', wholeLabel: 'Tổng que tính',
        valA: 4, valB: 4, unit: 'que tính', iconA: '🟦', iconB: '🟩',
        hint: 'Mỗi hình vuông cần 4 que tính. Tính 4 + 4.',
        explanation: ['2 hình vuông tách rời cần: 4 + 4 = 8 que tính.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bé vẽ 1 hình vuông và 1 hình tam giác tách rời nhau. Hỏi cả hai hình có tất cả bao nhiêu cạnh?',
        labelA: 'Hình vuông', labelB: 'Hình tam giác', wholeLabel: 'Tổng số cạnh',
        valA: 4, valB: 3, unit: 'cạnh', iconA: '🟦', iconB: '🔺',
        hint: 'Hình vuông có 4 cạnh, hình tam giác có 3 cạnh.',
        explanation: ['Tổng số cạnh của 2 hình là: 4 + 3 = 7 cạnh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trong lớp có 3 khung tranh hình vuông và 5 khung tranh hình chữ nhật. Hỏi có tất cả bao nhiêu khung tranh?',
        labelA: 'Khung vuông', labelB: 'Khung chữ nhật', wholeLabel: 'Tổng khung tranh',
        valA: 3, valB: 5, unit: 'khung tranh', iconA: '🖼️', iconB: '🪟',
        hint: 'Gộp 3 và 5 lại.',
        explanation: ['3 + 5 = 8 khung tranh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Cửa sổ hình chữ nhật có 4 đỉnh, tấm bảng hình chữ nhật cũng có 4 đỉnh. Hỏi cả hai vật đó có bao nhiêu đỉnh?',
        labelA: 'Cửa sổ', labelB: 'Tấm bảng', wholeLabel: 'Tổng số đỉnh',
        valA: 4, valB: 4, unit: 'đỉnh', iconA: '🪟', iconB: '📋',
        hint: 'Tính 4 + 4.',
        explanation: ['4 + 4 = 8 đỉnh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé cắt được 9 hình gồm hình vuông và hình chữ nhật, trong đó có 4 hình vuông. Hỏi có bao nhiêu hình chữ nhật?',
        labelA: 'Hình vuông', labelB: 'Hình chữ nhật', wholeLabel: 'Tổng số hình',
        valA: 4, valB: 5, unknown: 'b', unit: 'hình', iconA: '🟦', iconB: '▭',
        hint: 'Lấy tổng 9 trừ đi 4 hình vuông.',
        explanation: ['Số hình chữ nhật là: 9 − 4 = 5 hình.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Ngôi nhà bé vẽ gồm 1 thân nhà hình vuông và 1 mái nhà hình tam giác. Nếu đếm riêng số đỉnh của 2 hình rời nhau thì có bao nhiêu đỉnh?',
        labelA: 'Thân vuông', labelB: 'Mái tam giác', wholeLabel: 'Tổng số đỉnh',
        valA: 4, valB: 3, unit: 'đỉnh', iconA: '🟦', iconB: '🔺',
        hint: 'Hình vuông có 4 đỉnh, tam giác có 3 đỉnh.',
        explanation: ['4 + 3 = 7 đỉnh.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé có 1 hình vuông, 1 hình chữ nhật và 1 hình tam giác đặt rời nhau. Hỏi cả 3 hình có tất cả bao nhiêu cạnh?',
        labels: ['Hình vuông', 'Hình chữ nhật', 'Hình tam giác'],
        values: [4, 4, 3], icons: ['🟦', '▭', '🔺'],
        wholeLabel: 'Tổng số cạnh', unit: 'cạnh',
        hint: 'Cộng số cạnh từng hình: 4 + 4 + 3.',
        explanation: ['4 + 4 = 8, rồi 8 + 3 = 11 cạnh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé xếp 2 hình vuông cạnh nhau và dùng CHUNG 1 que tính ở giữa. Hỏi bé chỉ cần dùng tất cả bao nhiêu que tính?',
        labelA: 'Vuông đầu tiên', labelB: 'Thêm vuông thứ 2', wholeLabel: 'Tổng que tính',
        valA: 4, valB: 3, unit: 'que tính', iconA: '🟦', iconB: '➕',
        hint: 'Hình vuông đầu tiên cần 4 que, hình vuông thứ hai dùng chung 1 cạnh nên chỉ cần thêm 3 que thôi!',
        explanation: ['4 + 3 = 7 que tính (tiết kiệm 1 que tính dùng chung).'],
        distractors: [8, 6, 9],
      }),
    ];
  }

  if (day === 3) {
    return [
      makePartWholeGeoQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Bức tranh chiếc ô tô gồm 2 hình tròn làm bánh xe và 2 hình chữ nhật làm thân xe. Hỏi bức tranh có tất cả bao nhiêu hình?',
        labelA: 'Bánh xe tròn', labelB: 'Thân chữ nhật', wholeLabel: 'Tổng số hình',
        valA: 2, valB: 2, unit: 'hình', iconA: '⚫', iconB: '▭',
        hint: 'Gộp 2 hình tròn và 2 hình chữ nhật.',
        explanation: ['2 + 2 = 4 hình.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Chú người máy có 1 cái đầu hình vuông và 4 hình chữ nhật làm tay chân. Hỏi có tất cả bao nhiêu hình?',
        labelA: 'Đầu vuông', labelB: 'Tay chân', wholeLabel: 'Tổng số hình',
        valA: 1, valB: 4, unit: 'hình', iconA: '🤖', iconB: '▭',
        hint: '1 thêm 4 bằng mấy?',
        explanation: ['1 + 4 = 5 hình.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bức tranh ngôi nhà có 1 mái tam giác, 2 cửa sổ hình vuông và 1 cửa ra vào hình chữ nhật. Hỏi có tất cả bao nhiêu hình?',
        labels: ['Tam giác', 'Hình vuông', 'Chữ nhật'],
        values: [1, 2, 1], icons: ['🔺', '🟦', '🚪'],
        wholeLabel: 'Tổng số hình', unit: 'hình',
        hint: 'Cộng số lượng 3 loại hình: 1 + 2 + 1.',
        explanation: ['1 + 2 + 1 = 4 hình.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Bức tranh con tàu hỏa gồm 3 hình vuông làm toa tàu, 4 hình tròn làm bánh xe và 1 hình tam giác làm ống khói. Hỏi có tất cả bao nhiêu hình?',
        labels: ['Hình vuông', 'Hình tròn', 'Tam giác'],
        values: [3, 4, 1], icons: ['🟦', '⚪', '🔺'],
        wholeLabel: 'Tổng số hình', unit: 'hình',
        hint: 'Tính 3 + 4 + 1.',
        explanation: ['3 + 4 = 7, rồi 7 + 1 = 8 hình.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trong hộp đồ chơi có 3 hình tam giác, 2 hình vuông và 4 hình tròn. Hỏi trong hộp có tất cả bao nhiêu hình phẳng?',
        labels: ['Tam giác', 'Hình vuông', 'Hình tròn'],
        values: [3, 2, 4], icons: ['🔺', '🟦', '🔵'],
        wholeLabel: 'Tổng hình phẳng', unit: 'hình',
        hint: 'Cộng 3 + 2 rồi cộng tiếp 4.',
        explanation: ['3 + 2 = 5, rồi 5 + 4 = 9 hình.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bức tranh cây thông Noel gồm 3 hình tam giác làm tán lá và 1 hình chữ nhật làm thân cây. Hỏi cây thông có tất cả bao nhiêu hình?',
        labelA: 'Tán tam giác', labelB: 'Thân chữ nhật', wholeLabel: 'Tổng số hình',
        valA: 3, valB: 1, unit: 'hình', iconA: '🎄', iconB: '🟫',
        hint: 'Gộp 3 và 1.',
        explanation: ['3 + 1 = 4 hình.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé dán 5 hình tròn và 5 hình vuông lên tờ giấy. Hỏi bé đã dán tất cả bao nhiêu hình?',
        labelA: 'Hình tròn', labelB: 'Hình vuông', wholeLabel: 'Tổng số hình',
        valA: 5, valB: 5, unit: 'hình', iconA: '🔴', iconB: '🟦',
        hint: '5 + 5 bằng mấy?',
        explanation: ['5 + 5 = 10 hình.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bé có 10 miếng bìa hình học gồm 3 hình tròn, 4 hình vuông, còn lại là hình tam giác. Hỏi bé có bao nhiêu hình tam giác?',
        labels: ['Hình tròn', 'Hình vuông', 'Tam giác'],
        values: [3, 4, 3], icons: ['⚪', '🟦', '🔺'],
        wholeLabel: 'Tổng miếng bìa', unknown: 'c', unit: 'hình',
        hint: 'Lấy 10 trừ 3 rồi trừ tiếp 4.',
        explanation: ['10 − 3 = 7, rồi 7 − 4 = 3 hình tam giác.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Bức tranh bông hoa có 1 hình tròn làm nhụy hoa và 6 hình tròn làm cánh hoa. Hỏi bông hoa có tất cả bao nhiêu hình tròn?',
        labelA: 'Nhụy hoa', labelB: 'Cánh hoa', wholeLabel: 'Tổng hình tròn',
        valA: 1, valB: 6, unit: 'hình tròn', iconA: '🟡', iconB: '🌸',
        hint: '1 thêm 6 bằng mấy?',
        explanation: ['1 + 6 = 7 hình tròn.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé vẽ 1 hình vuông lớn và chia đôi ở giữa thành 2 hình chữ nhật nhỏ. Hỏi trong hình vẽ đó có tất cả bao nhiêu hình tứ giác (gồm cả hình nhỏ và hình lớn)?',
        labelA: '2 hình nhỏ', labelB: '1 hình lớn ngoài', wholeLabel: 'Tổng hình tứ giác',
        valA: 2, valB: 1, unit: 'hình', iconA: '▭', iconB: '🟦',
        hint: 'Đừng quên đếm cả hình vuông lớn bao bên ngoài nhé!',
        explanation: ['Có 2 hình chữ nhật nhỏ bên trong và 1 hình vuông lớn bao ngoài: 2 + 1 = 3 hình.'],
        distractors: [2, 4, 5],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Một hình tam giác lớn được kẻ 1 đường từ đỉnh xuống đáy chia thành 2 hình tam giác nhỏ. Hỏi có tất cả bao nhiêu hình tam giác?',
        labelA: '2 tam giác nhỏ', labelB: '1 tam giác lớn', wholeLabel: 'Tổng tam giác',
        valA: 2, valB: 1, unit: 'hình tam giác', iconA: '🔺', iconB: '📐',
        hint: 'Đếm 2 tam giác nhỏ và 1 tam giác lớn ghép lại.',
        explanation: ['2 tam giác nhỏ + 1 tam giác lớn = 3 hình tam giác.'],
        distractors: [2, 4, 5],
      }),
    ];
  }

  // Ngày 4
  return [
    makeGeoCompareQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Hình vuông có 4 cạnh, hình tam giác có 3 cạnh. Hỏi hình vuông có nhiều hơn hình tam giác bao nhiêu cạnh?',
      longerLabel: 'Hình vuông', shorterLabel: 'Hình tam giác',
      longerVal: 4, shorterVal: 3, unknown: 'diff', unit: 'cạnh',
      iconLonger: '🟦', iconShorter: '🔺',
      hint: 'Lấy số cạnh hình vuông trừ số cạnh hình tam giác.',
      explanation: ['4 − 3 = 1 cạnh.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Hình chữ nhật có 4 đỉnh, hình tam giác có 3 đỉnh. Hỏi hình tam giác có ít hơn hình chữ nhật bao nhiêu đỉnh?',
      longerLabel: 'Chữ nhật', shorterLabel: 'Tam giác',
      longerVal: 4, shorterVal: 3, unknown: 'diff', unit: 'đỉnh',
      iconLonger: '▭', iconShorter: '🔺',
      hint: 'Tính 4 − 3.',
      explanation: ['4 − 3 = 1 đỉnh.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Bé Lan cắt được 7 hình tròn và 4 hình vuông. Hỏi bé Lan cắt được nhiều hơn bao nhiêu hình tròn so với hình vuông?',
      longerLabel: 'Hình tròn', shorterLabel: 'Hình vuông',
      longerVal: 7, shorterVal: 4, unknown: 'diff', unit: 'hình',
      iconLonger: '🔴', iconShorter: '🟦',
      hint: 'Lấy 7 trừ 4.',
      explanation: ['7 − 4 = 3 hình.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Trên bảng có 8 hình tam giác và 5 hình chữ nhật. Hỏi số hình chữ nhật ít hơn số hình tam giác mấy hình?',
      longerLabel: 'Tam giác', shorterLabel: 'Chữ nhật',
      longerVal: 8, shorterVal: 5, unknown: 'diff', unit: 'hình',
      iconLonger: '🔺', iconShorter: '▭',
      hint: 'Lấy 8 − 5.',
      explanation: ['8 − 5 = 3 hình.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Bé Bi vẽ 6 hình vuông. Bé Na vẽ nhiều hơn bé Bi 2 hình vuông. Hỏi bé Na vẽ bao nhiêu hình vuông?',
      longerLabel: 'Bé Na', shorterLabel: 'Bé Bi',
      longerVal: 8, shorterVal: 6, unknown: 'longer', unit: 'hình vuông',
      iconLonger: '🟦', iconShorter: '🟩',
      hint: 'Nhiều hơn 2 nên ta lấy 6 + 2.',
      explanation: ['Bé Na vẽ: 6 + 2 = 8 hình vuông.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Nhóm 1 cắt được 9 hình tam giác. Nhóm 2 cắt ít hơn nhóm 1 là 3 hình tam giác. Hỏi nhóm 2 cắt được bao nhiêu hình tam giác?',
      longerLabel: 'Nhóm 1', shorterLabel: 'Nhóm 2',
      longerVal: 9, shorterVal: 6, unknown: 'shorter', unit: 'hình',
      iconLonger: '🔺', iconShorter: '📐',
      hint: 'Ít hơn 3 nên ta lấy 9 − 3.',
      explanation: ['Nhóm 2 cắt được: 9 − 3 = 6 hình tam giác.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Trong hộp có 10 hình tròn và 6 hình vuông. Hỏi số hình tròn nhiều hơn số hình vuông bao nhiêu hình?',
      longerLabel: 'Hình tròn', shorterLabel: 'Hình vuông',
      longerVal: 10, shorterVal: 6, unknown: 'diff', unit: 'hình',
      iconLonger: '⚪', iconShorter: '🟦',
      hint: 'Tính 10 − 6.',
      explanation: ['10 − 6 = 4 hình.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Bé xếp 2 hình vuông (8 cạnh) và 2 hình tam giác (6 cạnh). Hỏi tổng số cạnh của 2 hình vuông nhiều hơn 2 hình tam giác bao nhiêu cạnh?',
      longerLabel: '2 hình vuông', shorterLabel: '2 tam giác',
      longerVal: 8, shorterVal: 6, unknown: 'diff', unit: 'cạnh',
      iconLonger: '🟦', iconShorter: '🔺',
      hint: 'So sánh 8 cạnh và 6 cạnh: 8 − 6.',
      explanation: ['8 − 6 = 2 cạnh.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Bức tranh của Mai có 5 hình chữ nhật. Bức tranh của Hoa có nhiều hơn Mai 4 hình chữ nhật. Hỏi bức tranh của Hoa có bao nhiêu hình chữ nhật?',
      longerLabel: 'Hoa', shorterLabel: 'Mai',
      longerVal: 9, shorterVal: 5, unknown: 'longer', unit: 'hình',
      iconLonger: '▭', iconShorter: '📘',
      hint: 'Lấy 5 + 4.',
      explanation: ['5 + 4 = 9 hình chữ nhật.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Bé An có 10 miếng bìa hình chữ nhật. Bé Bình có ít hơn bé An 4 miếng. Hỏi bé Bình có bao nhiêu miếng bìa hình chữ nhật?',
      longerLabel: 'Bé An', shorterLabel: 'Bé Bình',
      longerVal: 10, shorterVal: 6, unknown: 'shorter', unit: 'miếng',
      iconLonger: '▭', iconShorter: '🟩',
      hint: 'Lấy 10 − 4.',
      explanation: ['10 − 4 = 6 miếng bìa.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Cả 2 bạn Minh và Tâm vẽ được 9 hình tròn. Minh vẽ 4 hình tròn. Hỏi Tâm vẽ bao nhiêu hình tròn?',
      labelA: 'Minh vẽ', labelB: 'Tâm vẽ', wholeLabel: 'Tổng hình tròn',
      valA: 4, valB: 5, unknown: 'b', unit: 'hình tròn', iconA: '🔵', iconB: '🔴',
      hint: 'Lấy tổng 9 trừ đi 4 hình của Minh.',
      explanation: ['9 − 4 = 5 hình tròn.'],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): KHỐI HÌNH 3D TRONG ĐỜI SỐNG ('measurement')
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Khối Lập Phương & Khối Hộp Chữ Nhật',
    topicTag: 'Lập phương & Hộp chữ nhật',
    goals: [
      'Nhận biết khối lập phương (xúc xắc, rubik) có 6 mặt vuông bằng nhau',
      'Nhận biết khối hộp chữ nhật (hộp sữa, viên gạch) có 6 mặt phẳng hình chữ nhật',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Khối Cầu & Khối Trụ Trong Đời Sống',
    topicTag: 'Khối cầu & Khối trụ',
    goals: [
      'Nhận biết khối cầu (quả bóng, viên bi) lăn được mọi hướng và không có mặt phẳng',
      'Nhận biết khối trụ (lon nước, cuộn giấy) có 2 mặt đáy hình tròn và lăn được khi nằm ngang',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Đếm Số Khối Hình 3D Trong Mô Hình Xếp Hình',
    topicTag: 'Đếm khối 3D',
    goals: [
      'Đếm chính xác tổng số khối 3D xếp thành tháp, tòa nhà, đoàn tàu',
      'Tách lớp trên – lớp dưới hoặc các phần của mô hình để đếm không sót khối',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: So Sánh & Thêm Bớt Khối Hình 3D',
    topicTag: 'So sánh khối 3D',
    goals: [
      'So sánh số lượng khối lập phương, khối hộp chữ nhật, khối trụ và khối cầu',
      'Giải bài toán xếp thêm hoặc lấy bớt khối gỗ từ mô hình',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const d = `g1-s4-d${day}`;

  if (day === 6) {
    return [
      makeChartPropertyQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Một viên xúc xắc dạng khối lập phương có tất cả bao nhiêu mặt vuông?',
        title: 'Số mặt của khối lập phương',
        items: [
          { label: 'Mặt hình vuông', value: 4, color: '#94A3B8' },
          { label: 'Khối lập phương', value: 6, color: '#0284C7', masked: true },
        ],
        targetValue: 6, unit: 'mặt', icon: '🎲',
        actionPrompt: 'Đếm 6 mặt của viên xúc xắc: trên, dưới, trái, phải, trước, sau.',
        interactiveRule: 'Mỗi khối lập phương có đúng 6 mặt vuông bằng nhau',
        guidedStep: '\\text{Số mặt khối lập phương} = ?',
        fullStep: '6\\text{ mặt}',
        hint: 'Xúc xắc có các mặt ghi số chấm từ 1 đến mấy nhỉ?',
        explanation: ['Khối lập phương có đúng 6 mặt hình vuông bằng nhau.'],
        distractors: [4, 5, 8],
      }),
      makeChartPropertyQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Một hộp sữa dạng khối hộp chữ nhật có tất cả bao nhiêu mặt?',
        title: 'Số mặt của khối hộp chữ nhật',
        items: [
          { label: 'Mặt xung quanh', value: 4, color: '#10B981' },
          { label: 'Tổng số mặt', value: 6, color: '#0284C7', masked: true },
        ],
        targetValue: 6, unit: 'mặt', icon: '🧃',
        actionPrompt: 'Đếm 4 mặt xung quanh cùng 2 mặt trên – dưới của hộp sữa.',
        interactiveRule: 'Khối hộp chữ nhật luôn có 6 mặt phẳng',
        guidedStep: '\\text{Số mặt khối hộp chữ nhật} = ?',
        fullStep: '6\\text{ mặt}',
        hint: 'Giống khối lập phương, khối hộp chữ nhật có 4 mặt bên và 2 mặt trên dưới.',
        explanation: ['Khối hộp chữ nhật có tất cả 6 mặt.'],
        distractors: [4, 5, 8],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Khối lập phương có 4 mặt xung quanh và 2 mặt trên – dưới. Hỏi khối lập phương có tất cả bao nhiêu mặt?',
        labelA: 'Mặt xung quanh', labelB: 'Mặt trên – dưới', wholeLabel: 'Tổng số mặt',
        valA: 4, valB: 2, unit: 'mặt', iconA: '🧊', iconB: '⬜',
        hint: 'Gộp 4 mặt xung quanh và 2 mặt trên dưới.',
        explanation: ['4 + 2 = 6 mặt.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Trên bàn có 3 khối rubik (lập phương) và 4 hộp bánh (hộp chữ nhật). Hỏi trên bàn có tất cả bao nhiêu khối?',
        labelA: 'Khối lập phương', labelB: 'Hộp chữ nhật', wholeLabel: 'Tổng số khối',
        valA: 3, valB: 4, unit: 'khối', iconA: '🧊', iconB: '📦',
        hint: 'Gộp 3 và 4.',
        explanation: ['3 + 4 = 7 khối.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé có 5 viên xúc xắc màu trắng và 3 viên xúc xắc màu đỏ. Hỏi bé có tất cả bao nhiêu khối lập phương?',
        labelA: 'Xúc xắc trắng', labelB: 'Xúc xắc đỏ', wholeLabel: 'Tổng lập phương',
        valA: 5, valB: 3, unit: 'khối', iconA: '🎲', iconB: '🟥',
        hint: 'Tính 5 + 3.',
        explanation: ['5 + 3 = 8 khối lập phương.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Trong thùng có 2 hộp sữa lớn và 6 hộp sữa nhỏ (đều là khối hộp chữ nhật). Hỏi có tất cả bao nhiêu khối hộp chữ nhật?',
        labelA: 'Hộp lớn', labelB: 'Hộp nhỏ', wholeLabel: 'Tổng hộp chữ nhật',
        valA: 2, valB: 6, unit: 'khối', iconA: '📦', iconB: '🧃',
        hint: 'Tính 2 + 6.',
        explanation: ['2 + 6 = 8 khối hộp chữ nhật.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bé có 9 khối gỗ gồm 4 khối lập phương, còn lại là khối hộp chữ nhật. Hỏi bé có bao nhiêu khối hộp chữ nhật?',
        labelA: 'Lập phương', labelB: 'Hộp chữ nhật', wholeLabel: 'Tổng khối gỗ',
        valA: 4, valB: 5, unknown: 'b', unit: 'khối', iconA: '🧊', iconB: '🧱',
        hint: 'Lấy tổng 9 trừ 4 khối lập phương.',
        explanation: ['9 − 4 = 5 khối hộp chữ nhật.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Một khối lập phương có 6 mặt. Bé đã tô màu đỏ cho 2 mặt. Hỏi còn lại bao nhiêu mặt chưa tô màu?',
        labelA: 'Đã tô màu', labelB: 'Chưa tô màu', wholeLabel: 'Tổng số mặt',
        valA: 2, valB: 4, unknown: 'b', unit: 'mặt', iconA: '🟥', iconB: '⬜',
        hint: 'Khối lập phương có 6 mặt, bớt 2 mặt đã tô.',
        explanation: ['6 − 2 = 4 mặt chưa tô màu.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Một hộp quà dạng khối hộp chữ nhật có 6 mặt. Mẹ dán giấy hoa lên 5 mặt, để trống mặt đáy. Hỏi còn mấy mặt chưa dán?',
        labelA: 'Đã dán', labelB: 'Chưa dán', wholeLabel: 'Tổng số mặt',
        valA: 5, valB: 1, unknown: 'b', unit: 'mặt', iconA: '🎁', iconB: '⬜',
        hint: '6 bớt 5 còn mấy?',
        explanation: ['6 − 5 = 1 mặt chưa dán.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Bé đặt 2 viên xúc xắc tách rời nhau trên bàn. Hỏi cả 2 viên xúc xắc có tất cả bao nhiêu mặt vuông?',
        labelA: 'Xúc xắc 1', labelB: 'Xúc xắc 2', wholeLabel: 'Tổng số mặt',
        valA: 6, valB: 6, unit: 'mặt', iconA: '🎲', iconB: '🎲',
        hint: 'Mỗi viên xúc xắc có 6 mặt. Cộng 6 + 6.',
        explanation: ['6 + 6 = 12 mặt vuông.'],
        distractors: [10, 8, 14],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Trên giá có 10 hộp quà gồm khối lập phương và khối hộp chữ nhật. Biết có 3 khối lập phương. Hỏi có bao nhiêu khối hộp chữ nhật?',
        labelA: 'Lập phương', labelB: 'Hộp chữ nhật', wholeLabel: 'Tổng hộp quà',
        valA: 3, valB: 7, unknown: 'b', unit: 'khối', iconA: '🧊', iconB: '🎁',
        hint: 'Lấy 10 trừ 3.',
        explanation: ['10 − 3 = 7 khối hộp chữ nhật.'],
      }),
    ];
  }

  if (day === 7) {
    return [
      makeZeroPropertyQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Một quả bóng đá dạng khối cầu có bao nhiêu mặt phẳng?',
        title: 'Mặt phẳng của khối cầu',
        refCount: 6, refLabel: 'Lập phương (6 mặt)', unit: 'mặt phẳng', icon: '⚽',
        actionPrompt: 'Khối cầu tròn đều mọi phía nên không có mặt phẳng nào.',
        interactiveRule: 'Khối cầu có 0 mặt phẳng nên lăn được mọi hướng',
        hint: 'Quả bóng tròn lăn mọi hướng, có mặt phẳng nào không?',
        explanation: ['Khối cầu có 0 mặt phẳng.'],
        distractors: [1, 2, 6],
      }),
      makeChartPropertyQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Một lon nước ngọt dạng khối trụ có bao nhiêu mặt đáy phẳng hình tròn?',
        title: 'Mặt đáy của khối trụ',
        items: [
          { label: 'Mặt đáy khối trụ', value: 2, color: '#0284C7', masked: true },
          { label: 'Mặt lập phương', value: 6, color: '#94A3B8' },
        ],
        targetValue: 2, unit: 'mặt đáy', icon: '🥫',
        actionPrompt: 'Quan sát 1 mặt tròn ở trên nắp và 1 mặt tròn ở dưới đáy lon nước.',
        interactiveRule: 'Mỗi khối trụ có đúng 2 mặt đáy phẳng hình tròn',
        guidedStep: '\\text{Số mặt đáy khối trụ} = ?',
        fullStep: '2\\text{ mặt đáy}',
        hint: 'Lon nước có 1 nắp tròn trên và 1 đáy tròn dưới.',
        explanation: ['Khối trụ có 2 mặt đáy phẳng hình tròn.'],
        distractors: [1, 3, 4],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Trong giỏ thể thao có 3 quả bóng đá và 4 quả bóng bàn (đều là khối cầu). Hỏi trong giỏ có tất cả bao nhiêu khối cầu?',
        labelA: 'Bóng đá', labelB: 'Bóng bàn', wholeLabel: 'Tổng khối cầu',
        valA: 3, valB: 4, unit: 'khối cầu', iconA: '⚽', iconB: '🏓',
        hint: 'Gộp 3 và 4.',
        explanation: ['3 + 4 = 7 khối cầu.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Trên kệ có 4 lon sữa bột và 2 hộp cầu lông (đều là khối trụ). Hỏi trên kệ có tất cả bao nhiêu khối trụ?',
        labelA: 'Lon sữa', labelB: 'Hộp cầu lông', wholeLabel: 'Tổng khối trụ',
        valA: 4, valB: 2, unit: 'khối trụ', iconA: '🥫', iconB: '🔋',
        hint: 'Tính 4 + 2.',
        explanation: ['4 + 2 = 6 khối trụ.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé xếp 2 lon nước ngọt dạng khối trụ lên bàn. Hỏi cả 2 khối trụ đó có tất cả bao nhiêu mặt đáy hình tròn?',
        labelA: 'Khối trụ 1', labelB: 'Khối trụ 2', wholeLabel: 'Tổng mặt đáy',
        valA: 2, valB: 2, unit: 'mặt đáy', iconA: '🥫', iconB: '🥫',
        hint: 'Mỗi khối trụ có 2 mặt đáy hình tròn. Tính 2 + 2.',
        explanation: ['2 + 2 = 4 mặt đáy hình tròn.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Trên bàn có 5 viên bi (khối cầu) và 4 viên pin (khối trụ). Hỏi có tất cả bao nhiêu đồ vật?',
        labelA: 'Khối cầu', labelB: 'Khối trụ', wholeLabel: 'Tổng đồ vật',
        valA: 5, valB: 4, unit: 'đồ vật', iconA: '🔮', iconB: '🔋',
        hint: 'Gộp 5 và 4.',
        explanation: ['5 + 4 = 9 đồ vật.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Có 3 khối trụ đặt rời nhau trên bàn. Hỏi cả 3 khối trụ đó có tất cả bao nhiêu mặt đáy phẳng hình tròn?',
        labels: ['Khối trụ 1', 'Khối trụ 2', 'Khối trụ 3'],
        values: [2, 2, 2], icons: ['🥫', '🥫', '🥫'],
        wholeLabel: 'Tổng mặt đáy', unit: 'mặt đáy',
        hint: 'Cộng 2 + 2 + 2.',
        explanation: ['2 + 2 = 4, rồi 4 + 2 = 6 mặt đáy hình tròn.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Trong túi có 8 đồ vật gồm khối cầu và khối trụ. Có 5 khối cầu. Hỏi có bao nhiêu khối trụ?',
        labelA: 'Khối cầu', labelB: 'Khối trụ', wholeLabel: 'Tổng đồ vật',
        valA: 5, valB: 3, unknown: 'b', unit: 'khối trụ', iconA: '⚽', iconB: '🥫',
        hint: 'Lấy 8 trừ 5.',
        explanation: ['8 − 5 = 3 khối trụ.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Đồ chơi lăn được của bé gồm 6 quả bóng (khối cầu) và 4 ống gỗ (khối trụ). Hỏi bé có tất cả bao nhiêu đồ chơi lăn được?',
        labelA: 'Khối cầu', labelB: 'Khối trụ', wholeLabel: 'Tổng đồ chơi',
        valA: 6, valB: 4, unit: 'đồ chơi', iconA: '🏀', iconB: '🪵',
        hint: '6 + 4 bằng mấy?',
        explanation: ['6 + 4 = 10 đồ chơi.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Trên bàn có 1 khối lập phương, 1 khối trụ và 2 khối cầu. Hỏi có tất cả bao nhiêu mặt phẳng trên các khối đó? (Biết lập phương 6 mặt, trụ 2 mặt, cầu 0 mặt)',
        labelA: 'Mặt lập phương', labelB: 'Mặt khối trụ', wholeLabel: 'Tổng mặt phẳng',
        valA: 6, valB: 2, unit: 'mặt phẳng', iconA: '🎲', iconB: '🥫',
        hint: 'Khối cầu có 0 mặt phẳng nên chỉ cộng 6 mặt của lập phương và 2 mặt của khối trụ.',
        explanation: ['6 + 2 + 0 = 8 mặt phẳng.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Trong rổ có 10 khối hình: 3 khối cầu, 3 khối trụ, còn lại là khối lập phương. Hỏi có bao nhiêu khối lập phương?',
        labels: ['Khối cầu', 'Khối trụ', 'Lập phương'],
        values: [3, 3, 4], icons: ['⚽', '🥫', '🧊'],
        wholeLabel: 'Tổng số khối', unknown: 'c', unit: 'khối',
        hint: 'Lấy 10 trừ 3 rồi trừ tiếp 3.',
        explanation: ['10 − 3 = 7, rồi 7 − 3 = 4 khối lập phương.'],
      }),
    ];
  }

  if (day === 8) {
    return [
      makePartWholeGeoQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé xếp một tòa tháp gồm 3 khối lập phương ở tầng dưới và 2 khối lập phương ở tầng trên. Hỏi tòa tháp có tất cả bao nhiêu khối?',
        labelA: 'Tầng dưới', labelB: 'Tầng trên', wholeLabel: 'Tổng số khối',
        valA: 3, valB: 2, unit: 'khối', iconA: '🧊', iconB: '🧊',
        hint: 'Gộp 3 khối tầng dưới và 2 khối tầng trên.',
        explanation: ['3 + 2 = 5 khối lập phương.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Chiếc xe tải đồ chơi được ghép từ 2 khối hộp chữ nhật làm thùng xe và 4 khối trụ làm bánh xe. Hỏi chiếc xe dùng tất cả bao nhiêu khối?',
        labelA: 'Thùng xe', labelB: 'Bánh xe', wholeLabel: 'Tổng số khối',
        valA: 2, valB: 4, unit: 'khối', iconA: '📦', iconB: '🥫',
        hint: 'Tính 2 + 4.',
        explanation: ['2 + 4 = 6 khối.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Một bậc thang gỗ có tầng 1 gồm 3 khối, tầng 2 gồm 2 khối và tầng 3 gồm 1 khối. Hỏi bậc thang có tất cả bao nhiêu khối lập phương?',
        labels: ['Tầng 1', 'Tầng 2', 'Tầng 3'],
        values: [3, 2, 1], icons: ['🧱', '🧱', '🧱'],
        wholeLabel: 'Tổng số khối', unit: 'khối',
        hint: 'Cộng từ dưới lên: 3 + 2 + 1.',
        explanation: ['3 + 2 = 5, rồi 5 + 1 = 6 khối lập phương.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé xếp cổng lâu đài gồm cột trái 3 khối, cột phải 3 khối và thanh ngang trên cùng 2 khối. Hỏi cổng lâu đài có tất cả bao nhiêu khối?',
        labels: ['Cột trái', 'Cột phải', 'Thanh ngang'],
        values: [3, 3, 2], icons: ['🧊', '🧊', '📦'],
        wholeLabel: 'Tổng số khối', unit: 'khối',
        hint: 'Cộng 3 + 3 + 2.',
        explanation: ['3 + 3 = 6, rồi 6 + 2 = 8 khối.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Một khối hộp lớn được xếp bởi 2 hàng khối lập phương, mỗi hàng có 4 khối. Hỏi có tất cả bao nhiêu khối lập phương?',
        labelA: 'Hàng trước', labelB: 'Hàng sau', wholeLabel: 'Tổng số khối',
        valA: 4, valB: 4, unit: 'khối', iconA: '🧊', iconB: '🧊',
        hint: 'Gộp 4 khối hàng trước và 4 khối hàng sau.',
        explanation: ['4 + 4 = 8 khối lập phương.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Chú rô-bốt bằng gỗ gồm 1 khối cầu làm đầu, 6 khối hộp chữ nhật làm thân và tay chân. Hỏi chú rô-bốt gồm tất cả bao nhiêu khối?',
        labelA: 'Đầu cầu', labelB: 'Thân & tay chân', wholeLabel: 'Tổng số khối',
        valA: 1, valB: 6, unit: 'khối', iconA: '⚽', iconB: '📦',
        hint: 'Tính 1 + 6.',
        explanation: ['1 + 6 = 7 khối.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Một kim tự tháp nhỏ xếp bằng khối gỗ có: tầng đáy 4 khối, tầng giữa 3 khối, tầng đỉnh 2 khối. Hỏi có tất cả bao nhiêu khối?',
        labels: ['Tầng đáy', 'Tầng giữa', 'Tầng đỉnh'],
        values: [4, 3, 2], icons: ['🧊', '🧊', '🧊'],
        wholeLabel: 'Tổng số khối', unit: 'khối',
        hint: 'Cộng 4 + 3 rồi cộng tiếp 2.',
        explanation: ['4 + 3 = 7, rồi 7 + 2 = 9 khối.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Một chiếc bàn đồ chơi gồm 4 khối trụ làm 4 chân bàn và 1 khối hộp chữ nhật làm mặt bàn. Hỏi có tất cả bao nhiêu khối?',
        labelA: '4 chân bàn', labelB: 'Mặt bàn', wholeLabel: 'Tổng số khối',
        valA: 4, valB: 1, unit: 'khối', iconA: '🥫', iconB: '📦',
        hint: '4 thêm 1 bằng mấy?',
        explanation: ['4 + 1 = 5 khối.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Bé xếp một bức tường có 2 hàng, mỗi hàng 5 khối lập phương. Hỏi bức tường có tất cả bao nhiêu khối lập phương?',
        labelA: 'Hàng dưới', labelB: 'Hàng trên', wholeLabel: 'Tổng số khối',
        valA: 5, valB: 5, unit: 'khối', iconA: '🧱', iconB: '🧱',
        hint: 'Tính 5 + 5.',
        explanation: ['5 + 5 = 10 khối lập phương.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Bé xếp một khối hình bậc thang: nhìn thấy 5 khối ở phía trước và biết có 2 khối bị che khuất đỡ ở phía sau. Hỏi mô hình có tất cả bao nhiêu khối?',
        labelA: 'Nhìn thấy', labelB: 'Bị che khuất', wholeLabel: 'Tổng số khối',
        valA: 5, valB: 2, unit: 'khối', iconA: '🧊', iconB: '🔍',
        hint: 'Đừng quên cộng cả 2 khối đỡ bị che khuất phía sau nhé!',
        explanation: ['5 + 2 = 7 khối lập phương.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Bé dùng 10 khối gỗ để xếp 3 tòa tháp: tháp 1 có 4 khối, tháp 2 có 3 khối. Hỏi tháp 3 có bao nhiêu khối?',
        labels: ['Tháp 1', 'Tháp 2', 'Tháp 3'],
        values: [4, 3, 3], icons: ['🏢', '🏢', '❓'],
        wholeLabel: 'Tổng 3 tháp', unknown: 'c', unit: 'khối',
        hint: 'Lấy 10 trừ 4 rồi trừ tiếp 3.',
        explanation: ['10 − 4 = 6, rồi 6 − 3 = 3 khối.'],
      }),
    ];
  }

  // Ngày 9
  return [
    makeGeoCompareQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Tháp A cao 6 khối lập phương, tháp B cao 4 khối lập phương. Hỏi tháp A nhiều hơn tháp B bao nhiêu khối?',
      longerLabel: 'Tháp A', shorterLabel: 'Tháp B',
      longerVal: 6, shorterVal: 4, unknown: 'diff', unit: 'khối',
      iconLonger: '🧊', iconShorter: '🟩',
      hint: 'Lấy 6 trừ 4.',
      explanation: ['6 − 4 = 2 khối.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Bé xếp tháp có 7 khối gỗ. Bé nhấc bớt 2 khối trên đỉnh xuống. Hỏi tháp còn lại bao nhiêu khối gỗ?',
      labelA: 'Nhấc bớt', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 2, valB: 5, unknown: 'b', unit: 'khối', iconA: '✋', iconB: '🧊',
      hint: '7 bớt 2 còn mấy?',
      explanation: ['7 − 2 = 5 khối gỗ.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Bé Bi có 8 khối lập phương và 5 khối trụ. Hỏi số khối lập phương nhiều hơn số khối trụ bao nhiêu khối?',
      longerLabel: 'Lập phương', shorterLabel: 'Khối trụ',
      longerVal: 8, shorterVal: 5, unknown: 'diff', unit: 'khối',
      iconLonger: '🧊', iconShorter: '🥫',
      hint: 'Lấy 8 − 5.',
      explanation: ['8 − 5 = 3 khối.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Bé An xếp được 5 khối hộp chữ nhật. Bé Mai xếp nhiều hơn bé An 4 khối. Hỏi bé Mai xếp được bao nhiêu khối hộp chữ nhật?',
      longerLabel: 'Bé Mai', shorterLabel: 'Bé An',
      longerVal: 9, shorterVal: 5, unknown: 'longer', unit: 'khối',
      iconLonger: '📦', iconShorter: '🧱',
      hint: 'Nhiều hơn 4 nên lấy 5 + 4.',
      explanation: ['5 + 4 = 9 khối hộp chữ nhật.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Hộp đồ chơi có 9 khối cầu. Số khối trụ ít hơn số khối cầu 3 khối. Hỏi có bao nhiêu khối trụ?',
      longerLabel: 'Khối cầu', shorterLabel: 'Khối trụ',
      longerVal: 9, shorterVal: 6, unknown: 'shorter', unit: 'khối',
      iconLonger: '⚽', iconShorter: '🥫',
      hint: 'Ít hơn 3 nên lấy 9 − 3.',
      explanation: ['9 − 3 = 6 khối trụ.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tòa nhà đồ chơi có 9 khối gỗ. Bé tháo bớt 4 khối. Hỏi tòa nhà còn lại bao nhiêu khối gỗ?',
      labelA: 'Tháo bớt', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 4, valB: 5, unknown: 'b', unit: 'khối', iconA: '🧱', iconB: '🏢',
      hint: 'Tính 9 − 4.',
      explanation: ['9 − 4 = 5 khối gỗ.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Bé đang có 4 khối lập phương. Bé cần xếp thêm bao nhiêu khối nữa để có đủ 10 khối lập phương?',
      labelA: 'Đang có', labelB: 'Cần thêm', wholeLabel: 'Mục tiêu 10',
      valA: 4, valB: 6, unknown: 'b', unit: 'khối', iconA: '🧊', iconB: '➕',
      hint: '4 và mấy là cặp Bạn thân của 10?',
      explanation: ['10 − 4 = 6 khối lập phương.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Kệ trên có 10 hộp sữa (khối hộp chữ nhật), kệ dưới có 7 hộp sữa. Hỏi kệ trên có nhiều hơn kệ dưới bao nhiêu hộp sữa?',
      longerLabel: 'Kệ trên', shorterLabel: 'Kệ dưới',
      longerVal: 10, shorterVal: 7, unknown: 'diff', unit: 'hộp sữa',
      iconLonger: '🧃', iconShorter: '🧃',
      hint: 'Lấy 10 − 7.',
      explanation: ['10 − 7 = 3 hộp sữa.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Một khối lập phương có 6 mặt phẳng, một khối trụ có 2 mặt phẳng. Hỏi khối lập phương nhiều hơn khối trụ bao nhiêu mặt phẳng?',
      longerLabel: 'Lập phương', shorterLabel: 'Khối trụ',
      longerVal: 6, shorterVal: 2, unknown: 'diff', unit: 'mặt phẳng',
      iconLonger: '🎲', iconShorter: '🥫',
      hint: 'Lấy 6 − 2.',
      explanation: ['6 − 2 = 4 mặt phẳng.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Tháp Xanh có 10 khối, tháp Vàng có ít hơn tháp Xanh 4 khối. Hỏi tháp Vàng có bao nhiêu khối?',
      longerLabel: 'Tháp Xanh', shorterLabel: 'Tháp Vàng',
      longerVal: 10, shorterVal: 6, unknown: 'shorter', unit: 'khối',
      iconLonger: '🟦', iconShorter: '🟨',
      hint: 'Lấy 10 − 4.',
      explanation: ['10 − 4 = 6 khối.'],
    }),
    makeThreePartGeoQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Bé có 10 khối lập phương. Bé dùng 3 khối xếp xe và 2 khối xếp nhà. Hỏi bé còn lại bao nhiêu khối lập phương?',
      labels: ['Xếp xe', 'Xếp nhà', 'Còn lại'],
      values: [3, 2, 5], icons: ['🚗', '🏠', '🧊'],
      wholeLabel: 'Ban đầu', unknown: 'c', unit: 'khối',
      hint: '10 bớt 3 còn 7, rồi bớt tiếp 2.',
      explanation: ['10 − 3 = 7, rồi 7 − 2 = 5 khối lập phương.'],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): GHÉP & CẮT HÌNH SÁNG TẠO ('bar_model')
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Ghép Hình Tam Giác Thành Hình Vuông & Chữ Nhật',
    topicTag: 'Ghép tam giác',
    goals: [
      'Hiểu 2 hình tam giác vuông bằng nhau ghép lại tạo thành 1 hình vuông hoặc 1 hình chữ nhật',
      'Tính số mảnh tam giác cần để ghép nhiều hình vuông hoặc hình chữ nhật',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Bộ Xếp Hình Tangram 7 Mảnh Sáng Tạo',
    topicTag: 'Xếp hình Tangram',
    goals: [
      'Làm quen bộ Tangram chuẩn gồm 7 mảnh (5 tam giác, 1 hình vuông, 1 hình bình hành)',
      'Đếm và tính số mảnh ghép khi tạo hình con cá, con mèo, ngôi nhà bằng Tangram',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Cắt & Chia Đều Hình Phẳng Thành Các Phần Bằng Nhau',
    topicTag: 'Cắt & Chia hình',
    goals: [
      'Hiểu khi cắt đôi 1 hình vuông hoặc hình tròn sẽ được 2 phần bằng nhau (một nửa)',
      'Đếm tổng số mảnh thu được khi cắt nhiều tờ giấy hoặc chia bánh thành các phần đều nhau',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Bài Toán Ghép Thêm & Bớt Mảnh Hình Sáng Tạo',
    topicTag: 'Ghép thêm & Bớt mảnh',
    goals: [
      'Vận dụng Sơ đồ thanh để giải bài toán ghép thêm mảnh, tìm mảnh còn thiếu',
      'Giải bài toán 2 bước với các mảnh ghép hình phẳng',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const d = `g1-s4-d${day}`;

  if (day === 11) {
    return [
      makeChartPropertyQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Cần ghép mấy hình tam giác vuông giống nhau để tạo thành 1 hình vuông?',
        title: 'Ghép tam giác thành hình vuông',
        items: [
          { label: 'Mảnh tam giác', value: 2, color: '#0284C7', masked: true },
          { label: 'Cạnh hình vuông', value: 4, color: '#94A3B8' },
        ],
        targetValue: 2, unit: 'hình tam giác', icon: '🔺',
        actionPrompt: 'Ghép 2 nửa tam giác dọc theo đường chéo để được 1 hình vuông.',
        interactiveRule: '2 hình tam giác vuông bằng nhau = 1 hình vuông',
        guidedStep: '\\text{Số mảnh tam giác} = ?',
        fullStep: '2\\text{ hình tam giác}',
        hint: 'Cắt chéo 1 hình vuông thành mấy hình tam giác nhỉ?',
        explanation: ['2 hình tam giác vuông bằng nhau ghép lại được 1 hình vuông.'],
        distractors: [1, 3, 4],
      }),
      makeChartPropertyQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Ghép 2 hình vuông giống nhau sát cạnh nhau sẽ tạo thành 1 hình chữ nhật. Hỏi cần mấy hình vuông nhỏ để ghép 1 hình chữ nhật như vậy?',
        title: 'Ghép hình vuông thành hình chữ nhật',
        items: [
          { label: 'Hình vuông nhỏ', value: 2, color: '#10B981', masked: true },
          { label: 'Hình vuông lớn (2×2)', value: 4, color: '#0284C7' },
        ],
        targetValue: 2, unit: 'hình vuông', icon: '🟦',
        actionPrompt: 'Đặt 2 hình vuông sát cạnh nhau để tạo thành 1 hình chữ nhật dài.',
        interactiveRule: '2 hình vuông sát cạnh = 1 hình chữ nhật',
        guidedStep: '\\text{Số hình vuông nhỏ} = ?',
        fullStep: '2\\text{ hình vuông}',
        hint: 'Đặt 2 viên gạch vuông cạnh nhau thành hình chữ nhật.',
        explanation: ['Cần 2 hình vuông nhỏ để ghép thành 1 hình chữ nhật.'],
        distractors: [1, 3, 4],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Mỗi hình vuông được ghép từ 2 mảnh tam giác. Hỏi để ghép 2 hình vuông thì cần tất cả bao nhiêu mảnh tam giác?',
        labelA: 'Hình vuông 1', labelB: 'Hình vuông 2', wholeLabel: 'Tổng mảnh tam giác',
        valA: 2, valB: 2, unit: 'mảnh', iconA: '🔺', iconB: '🔺',
        hint: 'Mỗi hình vuông cần 2 mảnh. Gộp 2 + 2.',
        explanation: ['2 + 2 = 4 mảnh tam giác.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé ghép 4 hình vuông nhỏ xếp thành 2 hàng (mỗi hàng 2 hình vuông) để tạo thành 1 hình vuông lớn. Hỏi hình vuông lớn gồm bao nhiêu hình vuông nhỏ?',
        labelA: 'Hàng trên', labelB: 'Hàng dưới', wholeLabel: 'Tổng vuông nhỏ',
        valA: 2, valB: 2, unit: 'hình vuông', iconA: '🟦', iconB: '🟩',
        hint: '2 hình hàng trên + 2 hình hàng dưới.',
        explanation: ['2 + 2 = 4 hình vuông nhỏ.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Mỗi hình chữ nhật được ghép từ 2 mảnh tam giác. Hỏi ghép 3 hình chữ nhật cần tất cả bao nhiêu mảnh tam giác?',
        labels: ['Chữ nhật 1', 'Chữ nhật 2', 'Chữ nhật 3'],
        values: [2, 2, 2], icons: ['🔺', '🔺', '🔺'],
        wholeLabel: 'Tổng mảnh tam giác', unit: 'mảnh',
        hint: 'Cộng 2 + 2 + 2.',
        explanation: ['2 + 2 = 4, rồi 4 + 2 = 6 mảnh tam giác.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé ghép một hình chữ nhật lớn gồm 2 hàng, mỗi hàng 3 hình vuông nhỏ. Hỏi cần tất cả bao nhiêu hình vuông nhỏ?',
        labelA: 'Hàng trên', labelB: 'Hàng dưới', wholeLabel: 'Tổng vuông nhỏ',
        valA: 3, valB: 3, unit: 'hình vuông', iconA: '🟦', iconB: '🟦',
        hint: 'Tính 3 + 3.',
        explanation: ['3 + 3 = 6 hình vuông nhỏ.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Một con thuyền giấy được ghép từ 3 mảnh tam giác làm cánh buồm và 2 mảnh hình vuông làm thân thuyền. Hỏi con thuyền gồm bao nhiêu mảnh ghép?',
        labelA: 'Cánh buồm', labelB: 'Thân thuyền', wholeLabel: 'Tổng mảnh ghép',
        valA: 3, valB: 2, unit: 'mảnh', iconA: '⛵', iconB: '🟦',
        hint: 'Gộp 3 và 2.',
        explanation: ['3 + 2 = 5 mảnh ghép.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé ghép hình chữ nhật lớn gồm 2 hàng, mỗi hàng 4 hình vuông nhỏ. Hỏi cần bao nhiêu hình vuông nhỏ?',
        labelA: 'Hàng 1', labelB: 'Hàng 2', wholeLabel: 'Tổng vuông nhỏ',
        valA: 4, valB: 4, unit: 'hình vuông', iconA: '🟩', iconB: '🟩',
        hint: 'Tính 4 + 4.',
        explanation: ['4 + 4 = 8 hình vuông nhỏ.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Để ghép 1 hình vuông lớn cần 4 mảnh tam giác. Bé mới có 1 mảnh. Hỏi bé cần thêm bao nhiêu mảnh tam giác nữa?',
        labelA: 'Đã có', labelB: 'Cần thêm', wholeLabel: 'Đủ hình vuông',
        valA: 1, valB: 3, unknown: 'b', unit: 'mảnh', iconA: '🔺', iconB: '❓',
        hint: '4 bớt 1 còn mấy?',
        explanation: ['4 − 1 = 3 mảnh tam giác.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé xếp một hình tam giác lớn từ 3 hàng tam giác nhỏ: hàng đỉnh 1 mảnh, hàng giữa 3 mảnh, hàng đáy 5 mảnh. Hỏi có tất cả bao nhiêu mảnh tam giác nhỏ?',
        labels: ['Hàng đỉnh', 'Hàng giữa', 'Hàng đáy'],
        values: [1, 3, 5], icons: ['🔺', '🔺', '🔺'],
        wholeLabel: 'Tổng tam giác nhỏ', unit: 'mảnh',
        hint: 'Cộng 1 + 3 + 5.',
        explanation: ['1 + 3 = 4, rồi 4 + 5 = 9 mảnh tam giác nhỏ.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé có 10 mảnh tam giác vuông. Bé dùng 4 mảnh để ghép 2 hình vuông. Hỏi bé còn thừa bao nhiêu mảnh tam giác?',
        labelA: 'Đã dùng', labelB: 'Còn thừa', wholeLabel: 'Ban đầu',
        valA: 4, valB: 6, unknown: 'b', unit: 'mảnh', iconA: '🟦', iconB: '🔺',
        hint: 'Lấy 10 trừ 4.',
        explanation: ['10 − 4 = 6 mảnh tam giác.'],
      }),
    ];
  }

  if (day === 12) {
    return [
      makeChartPropertyQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Một bộ xếp hình Tangram chuẩn (trí uẩn) có tất cả bao nhiêu mảnh ghép?',
        title: 'Số mảnh của bộ Tangram chuẩn',
        items: [
          { label: 'Mảnh tam giác', value: 5, color: '#10B981' },
          { label: 'Cả bộ Tangram', value: 7, color: '#0284C7', masked: true },
        ],
        targetValue: 7, unit: 'mảnh', icon: '🧩',
        actionPrompt: 'Bộ Tangram gồm 5 tam giác, 1 hình vuông và 1 hình bình hành.',
        interactiveRule: 'Bộ Tangram chuẩn luôn có 7 mảnh ghép',
        guidedStep: '\\text{Tổng số mảnh Tangram} = ?',
        fullStep: '5 + 1 + 1 = 7\\text{ mảnh}',
        hint: '5 tam giác + 1 vuông + 1 bình hành bằng mấy?',
        explanation: ['Bộ Tangram chuẩn có đúng 7 mảnh ghép.'],
        distractors: [5, 6, 8],
      }),
      makeChartPropertyQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Trong bộ Tangram 7 mảnh có bao nhiêu mảnh hình tam giác?',
        title: 'Số mảnh tam giác trong Tangram',
        items: [
          { label: 'Mảnh tam giác', value: 5, color: '#F59E0B', masked: true },
          { label: 'Tổng bộ Tangram', value: 7, color: '#0284C7' },
        ],
        targetValue: 5, unit: 'mảnh', icon: '🔺',
        actionPrompt: 'Gồm 2 tam giác lớn, 1 tam giác vừa và 2 tam giác nhỏ.',
        interactiveRule: '2 + 1 + 2 = 5 mảnh hình tam giác',
        guidedStep: '\\text{Số mảnh tam giác} = ?',
        fullStep: '2 + 1 + 2 = 5\\text{ mảnh}',
        hint: '2 lớn + 1 vừa + 2 nhỏ là mấy tam giác?',
        explanation: ['Bộ Tangram có 5 mảnh hình tam giác.'],
        distractors: [3, 4, 6],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bộ Tangram gồm 5 mảnh tam giác, 1 mảnh hình vuông và 1 mảnh hình bình hành. Hỏi bộ Tangram có tất cả bao nhiêu mảnh?',
        labels: ['Tam giác', 'Hình vuông', 'Bình hành'],
        values: [5, 1, 1], icons: ['🔺', '🟦', '🔷'],
        wholeLabel: 'Tổng bộ Tangram', unit: 'mảnh',
        hint: 'Tính 5 + 1 + 1.',
        explanation: ['5 + 1 + 1 = 7 mảnh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé lấy bộ Tangram 7 mảnh ra xếp hình con cá. Bé đã đặt 4 mảnh vào bức tranh. Hỏi bé còn bao nhiêu mảnh chưa đặt?',
        labelA: 'Đã đặt', labelB: 'Chưa đặt', wholeLabel: 'Bộ Tangram',
        valA: 4, valB: 3, unknown: 'b', unit: 'mảnh', iconA: '🐟', iconB: '🧩',
        hint: '7 bớt 4 còn mấy?',
        explanation: ['7 − 4 = 3 mảnh chưa đặt.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trong 5 mảnh tam giác của bộ Tangram có 2 tam giác lớn, còn lại là tam giác vừa và nhỏ. Hỏi có bao nhiêu tam giác vừa và nhỏ?',
        labelA: 'Tam giác lớn', labelB: 'Vừa và nhỏ', wholeLabel: '5 tam giác',
        valA: 2, valB: 3, unknown: 'b', unit: 'mảnh', iconA: '🔺', iconB: '📐',
        hint: '5 trừ 2 bằng mấy?',
        explanation: ['5 − 2 = 3 mảnh tam giác vừa và nhỏ.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé dùng 3 mảnh Tangram xếp đầu mèo và 4 mảnh xếp thân mèo. Hỏi hình chú mèo gồm bao nhiêu mảnh Tangram?',
        labelA: 'Đầu mèo', labelB: 'Thân mèo', wholeLabel: 'Chú mèo',
        valA: 3, valB: 4, unit: 'mảnh', iconA: '🐱', iconB: '🧩',
        hint: 'Gộp 3 và 4.',
        explanation: ['3 + 4 = 7 mảnh Tangram.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé dùng 2 mảnh Tangram xếp mái nhà và 5 mảnh xếp tường nhà. Hỏi ngôi nhà có tất cả bao nhiêu mảnh?',
        labelA: 'Mái nhà', labelB: 'Tường nhà', wholeLabel: 'Ngôi nhà',
        valA: 2, valB: 5, unit: 'mảnh', iconA: '🏠', iconB: '🧩',
        hint: 'Tính 2 + 5.',
        explanation: ['2 + 5 = 7 mảnh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bộ Tangram có 7 mảnh. Bé làm rơi mất 2 mảnh xuống bàn, trong hộp còn lại bao nhiêu mảnh?',
        labelA: 'Rơi ra ngoài', labelB: 'Còn trong hộp', wholeLabel: 'Bộ Tangram',
        valA: 2, valB: 5, unknown: 'b', unit: 'mảnh', iconA: '🧩', iconB: '📦',
        hint: '7 − 2 bằng mấy?',
        explanation: ['7 − 2 = 5 mảnh trong hộp.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé An có 1 bộ Tangram 7 mảnh và thêm 3 mảnh ghép rời. Hỏi bé An có tất cả bao nhiêu mảnh ghép?',
        labelA: 'Bộ Tangram', labelB: 'Mảnh rời', wholeLabel: 'Tổng mảnh ghép',
        valA: 7, valB: 3, unit: 'mảnh', iconA: '🧩', iconB: '🔺',
        hint: '7 + 3 bằng mấy?',
        explanation: ['7 + 3 = 10 mảnh ghép.'],
      }),
      makeGeoCompareQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Trong bộ Tangram có 5 mảnh tam giác và 2 mảnh tứ giác (vuông và bình hành). Hỏi số mảnh tam giác nhiều hơn số mảnh tứ giác bao nhiêu mảnh?',
        longerLabel: 'Tam giác', shorterLabel: 'Tứ giác',
        longerVal: 5, shorterVal: 2, unknown: 'diff', unit: 'mảnh',
        iconLonger: '🔺', iconShorter: '🟦',
        hint: 'Lấy 5 trừ 2.',
        explanation: ['5 − 2 = 3 mảnh.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé xếp hình con chim bằng 7 mảnh Tangram: đầu chim 2 mảnh, cánh chim 3 mảnh, còn lại là đuôi chim. Hỏi đuôi chim có bao nhiêu mảnh?',
        labels: ['Đầu chim', 'Cánh chim', 'Đuôi chim'],
        values: [2, 3, 2], icons: ['🐦', '🪽', '❓'],
        wholeLabel: 'Con chim', unknown: 'c', unit: 'mảnh',
        hint: '7 trừ 2 còn 5, rồi trừ tiếp 3.',
        explanation: ['7 − 2 = 5, rồi 5 − 3 = 2 mảnh ở đuôi chim.'],
      }),
    ];
  }

  if (day === 13) {
    return [
      makeChartPropertyQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Mẹ cắt đôi 1 chiếc bánh hình tròn bằng 1 nhát cắt thẳng qua tâm. Hỏi mẹ được mấy miếng bánh bằng nhau?',
        title: 'Cắt đôi hình tròn',
        items: [
          { label: '1 chiếc bánh', value: 1, color: '#94A3B8' },
          { label: 'Sau khi cắt đôi', value: 2, color: '#0284C7', masked: true },
        ],
        targetValue: 2, unit: 'miếng', icon: '🍕',
        actionPrompt: 'Cắt đôi qua chính giữa chia chiếc bánh thành 2 nửa bằng nhau.',
        interactiveRule: 'Cắt đôi 1 hình được 2 phần bằng nhau',
        guidedStep: '\\text{Số miếng bánh} = ?',
        fullStep: '1 + 1 = 2\\text{ miếng}',
        hint: 'Cắt đôi một chiếc bánh sẽ được mấy nửa?',
        explanation: ['Cắt đôi 1 chiếc bánh được 2 miếng bằng nhau.'],
        distractors: [1, 3, 4],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Bé gấp đôi tờ giấy hình vuông rồi gấp đôi thêm 1 lần nữa và cắt theo nếp gấp. Tờ giấy được chia thành 2 phần trên và 2 phần dưới. Hỏi có tất cả bao nhiêu mảnh nhỏ?',
        labelA: 'Phần trên', labelB: 'Phần dưới', wholeLabel: 'Tổng mảnh giấy',
        valA: 2, valB: 2, unit: 'mảnh', iconA: '📄', iconB: '📄',
        hint: 'Gộp 2 mảnh trên và 2 mảnh dưới.',
        explanation: ['2 + 2 = 4 mảnh giấy nhỏ bằng nhau.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Có 2 chiếc bánh pizza hình tròn. Mẹ cắt đôi mỗi chiếc bánh thành 2 nửa. Hỏi có tất cả bao nhiêu nửa chiếc bánh?',
        labelA: 'Bánh thứ 1', labelB: 'Bánh thứ 2', wholeLabel: 'Tổng nửa bánh',
        valA: 2, valB: 2, unit: 'nửa bánh', iconA: '🍕', iconB: '🍕',
        hint: 'Mỗi chiếc cắt thành 2 nửa: 2 + 2.',
        explanation: ['2 + 2 = 4 nửa chiếc bánh.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé có 3 tờ giấy hình vuông. Bé cắt đôi mỗi tờ giấy thành 2 hình chữ nhật. Hỏi bé thu được tất cả bao nhiêu hình chữ nhật?',
        labels: ['Tờ giấy 1', 'Tờ giấy 2', 'Tờ giấy 3'],
        values: [2, 2, 2], icons: ['📄', '📄', '📄'],
        wholeLabel: 'Tổng chữ nhật', unit: 'hình',
        hint: 'Mỗi tờ cho 2 hình chữ nhật: 2 + 2 + 2.',
        explanation: ['2 + 2 + 2 = 6 hình chữ nhật.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Một thanh sô-cô-la hình chữ nhật có 8 ô vuông nhỏ. Bé bẻ đôi thanh sô-cô-la chia đều cho 2 anh em, anh nhận 4 ô. Hỏi em nhận bao nhiêu ô vuông?',
        labelA: 'Phần của anh', labelB: 'Phần của em', wholeLabel: 'Thanh sô-cô-la',
        valA: 4, valB: 4, unknown: 'b', unit: 'ô vuông', iconA: '🍫', iconB: '🍫',
        hint: '8 chia đều làm 2 phần bằng nhau, mỗi phần 4 ô.',
        explanation: ['8 − 4 = 4 ô vuông.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Mẹ cắt 1 chiếc bánh hình tròn thành 4 miếng bằng nhau, rồi cắt thêm 1 chiếc bánh nữa cũng thành 4 miếng bằng nhau. Hỏi có tất cả bao nhiêu miếng bánh?',
        labelA: 'Bánh thứ 1', labelB: 'Bánh thứ 2', wholeLabel: 'Tổng miếng bánh',
        valA: 4, valB: 4, unit: 'miếng', iconA: '🍰', iconB: '🍰',
        hint: 'Tính 4 + 4.',
        explanation: ['4 + 4 = 8 miếng bánh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Một chiếc bánh hình chữ nhật được cắt thành 6 miếng bằng nhau. Bé ăn 2 miếng. Hỏi còn lại bao nhiêu miếng bánh?',
        labelA: 'Đã ăn', labelB: 'Còn lại', wholeLabel: 'Cả chiếc bánh',
        valA: 2, valB: 4, unknown: 'b', unit: 'miếng', iconA: '🍰', iconB: '🍰',
        hint: '6 bớt 2 còn mấy?',
        explanation: ['6 − 2 = 4 miếng bánh.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Một tờ giấy hình chữ nhật được chia thành 10 ô vuông bằng nhau. Bé tô màu 5 ô vuông (một nửa tờ giấy). Hỏi còn lại bao nhiêu ô vuông chưa tô?',
        labelA: 'Đã tô màu', labelB: 'Chưa tô màu', wholeLabel: '10 ô vuông',
        valA: 5, valB: 5, unknown: 'b', unit: 'ô vuông', iconA: '🟦', iconB: '⬜',
        hint: 'Một nửa của 10 là 5.',
        explanation: ['10 − 5 = 5 ô vuông chưa tô.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Bé cắt 1 băng giấy thành 3 đoạn đều nhau, mỗi đoạn có 3 ô vuông. Hỏi cả băng giấy có bao nhiêu ô vuông?',
        labels: ['Đoạn 1', 'Đoạn 2', 'Đoạn 3'],
        values: [3, 3, 3], icons: ['📏', '📏', '📏'],
        wholeLabel: 'Cả băng giấy', unit: 'ô vuông',
        hint: 'Cộng 3 + 3 + 3.',
        explanation: ['3 + 3 = 6, rồi 6 + 3 = 9 ô vuông.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Bé có 1 tờ giấy hình vuông. Bé cắt 1 nhát thẳng chéo góc được 2 tam giác, rồi cắt đôi 1 trong 2 tam giác đó thành 2 tam giác nhỏ hơn. Hỏi cuối cùng bé có tất cả bao nhiêu mảnh tam giác?',
        labelA: '1 tam giác nguyên', labelB: '2 tam giác nhỏ', wholeLabel: 'Tổng mảnh tam giác',
        valA: 1, valB: 2, unit: 'mảnh', iconA: '🔺', iconB: '📐',
        hint: '1 mảnh giữ nguyên và 1 mảnh cắt thành 2 mảnh nhỏ.',
        explanation: ['1 + 2 = 3 mảnh tam giác.'],
        distractors: [2, 4, 5],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Một chiếc bánh hình vuông được cắt thành 8 miếng tam giác bằng nhau. Bé chia cho 3 bạn, mỗi bạn 1 miếng. Hỏi trên đĩa còn lại bao nhiêu miếng bánh?',
        labelA: 'Chia 3 bạn', labelB: 'Còn lại', wholeLabel: 'Cả chiếc bánh',
        valA: 3, valB: 5, unknown: 'b', unit: 'miếng', iconA: '🍰', iconB: '🍽️',
        hint: 'Lấy 8 trừ 3.',
        explanation: ['8 − 3 = 5 miếng bánh.'],
      }),
    ];
  }

  // Ngày 14
  return [
    makePartWholeGeoQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Bé xếp bức tranh từ 4 mảnh vuông và 3 mảnh tam giác. Hỏi bức tranh có tất cả bao nhiêu mảnh?',
      labelA: 'Mảnh vuông', labelB: 'Mảnh tam giác', wholeLabel: 'Tổng mảnh ghép',
      valA: 4, valB: 3, unit: 'mảnh', iconA: '🟦', iconB: '🔺',
      hint: 'Tính 4 + 3.',
      explanation: ['4 + 3 = 7 mảnh ghép.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Bức tranh ghép hình cần 8 mảnh. Bé đã ghép xong 5 mảnh. Hỏi bé cần ghép thêm bao nhiêu mảnh nữa?',
      labelA: 'Đã ghép', labelB: 'Cần thêm', wholeLabel: 'Cả bức tranh',
      valA: 5, valB: 3, unknown: 'b', unit: 'mảnh', iconA: '🧩', iconB: '❓',
      hint: 'Lấy 8 trừ 5.',
      explanation: ['8 − 5 = 3 mảnh nữa.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bé Mai ghép tranh dùng 9 mảnh hình học, bé Na dùng 6 mảnh. Hỏi bé Mai dùng nhiều hơn bé Na bao nhiêu mảnh?',
      longerLabel: 'Bé Mai', shorterLabel: 'Bé Na',
      longerVal: 9, shorterVal: 6, unknown: 'diff', unit: 'mảnh',
      iconLonger: '🧩', iconShorter: '🧩',
      hint: 'Lấy 9 − 6.',
      explanation: ['9 − 6 = 3 mảnh.'],
    }),
    makeThreePartGeoQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Bé ghép bức tranh khu vườn gồm 2 mảnh làm mặt trời, 3 mảnh làm ngôi nhà và 4 mảnh làm hàng cây. Hỏi bức tranh dùng tất cả bao nhiêu mảnh?',
      labels: ['Mặt trời', 'Ngôi nhà', 'Hàng cây'],
      values: [2, 3, 4], icons: ['☀️', '🏠', '🌳'],
      wholeLabel: 'Tổng mảnh ghép', unit: 'mảnh',
      hint: 'Cộng 2 + 3 + 4.',
      explanation: ['2 + 3 = 5, rồi 5 + 4 = 9 mảnh.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Hộp ghép hình có 10 mảnh. Bé lấy ra một số mảnh để xếp xe, trong hộp còn lại 4 mảnh. Hỏi bé đã lấy ra bao nhiêu mảnh?',
      labelA: 'Đã lấy ra', labelB: 'Còn trong hộp', wholeLabel: 'Hộp 10 mảnh',
      valA: 6, valB: 4, unknown: 'a', unit: 'mảnh', iconA: '❓', iconB: '📦',
      hint: '10 trừ 4 bằng mấy?',
      explanation: ['10 − 4 = 6 mảnh đã lấy ra.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Tranh con tàu dùng 6 mảnh ghép. Tranh lâu đài dùng nhiều hơn tranh con tàu 4 mảnh. Hỏi tranh lâu đài dùng bao nhiêu mảnh?',
      longerLabel: 'Lâu đài', shorterLabel: 'Con tàu',
      longerVal: 10, shorterVal: 6, unknown: 'longer', unit: 'mảnh',
      iconLonger: '🏰', iconShorter: '🚢',
      hint: '6 thêm 4 bằng mấy?',
      explanation: ['6 + 4 = 10 mảnh ghép.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé An có 8 mảnh ghép. Bé Bình có ít hơn bé An 3 mảnh ghép. Hỏi bé Bình có bao nhiêu mảnh ghép?',
      longerLabel: 'Bé An', shorterLabel: 'Bé Bình',
      longerVal: 8, shorterVal: 5, unknown: 'shorter', unit: 'mảnh',
      iconLonger: '🧩', iconShorter: '🧩',
      hint: 'Lấy 8 − 3.',
      explanation: ['8 − 3 = 5 mảnh ghép.'],
    }),
    makeThreePartGeoQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Bé có 9 mảnh ghép. Bé xếp hình con bướm hết 4 mảnh và hình bông hoa hết 3 mảnh. Hỏi bé còn thừa bao nhiêu mảnh?',
      labels: ['Con bướm', 'Bông hoa', 'Còn thừa'],
      values: [4, 3, 2], icons: ['🦋', '🌸', '🧩'],
      wholeLabel: '9 mảnh ghép', unknown: 'c', unit: 'mảnh',
      hint: '9 trừ 4 còn 5, rồi trừ tiếp 3.',
      explanation: ['9 − 4 = 5, rồi 5 − 3 = 2 mảnh.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Sau khi bé ghép thêm 3 mảnh vào mô hình thì mô hình có đúng 9 mảnh. Hỏi lúc đầu mô hình có bao nhiêu mảnh?',
      labelA: 'Lúc đầu', labelB: 'Ghép thêm', wholeLabel: 'Sau khi ghép',
      valA: 6, valB: 3, unknown: 'a', unit: 'mảnh', iconA: '❓', iconB: '➕',
      hint: 'Lấy 9 trừ đi 3 mảnh ghép thêm.',
      explanation: ['9 − 3 = 6 mảnh lúc đầu.'],
    }),
    makeThreePartGeoQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Bé có 10 mảnh ghép. Bé dùng 2 mảnh làm bánh xe, 5 mảnh làm thân tàu. Hỏi bé còn lại bao nhiêu mảnh để làm ống khói?',
      labels: ['Bánh xe', 'Thân tàu', 'Ống khói'],
      values: [2, 5, 3], icons: ['⚫', '🚂', '❓'],
      wholeLabel: '10 mảnh ghép', unknown: 'c', unit: 'mảnh',
      hint: '10 trừ 2 còn 8, rồi trừ tiếp 5.',
      explanation: ['10 − 2 = 8, rồi 8 − 5 = 3 mảnh.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Bé Lan xếp 2 hình vuông (mỗi hình 2 mảnh tam giác) và 1 ngôi nhà (4 mảnh). Hỏi bé Lan dùng tất cả bao nhiêu mảnh?',
      labelA: '2 hình vuông', labelB: 'Ngôi nhà', wholeLabel: 'Tổng mảnh ghép',
      valA: 4, valB: 4, unit: 'mảnh', iconA: '🟦', iconB: '🏠',
      hint: '2 hình vuông cần 4 mảnh, cộng thêm 4 mảnh ngôi nhà.',
      explanation: ['4 + 4 = 8 mảnh ghép.'],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): QUY LUẬT HÌNH HỌC & TỔNG ÔN CHẶNG 4 ('remainder')
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Quy Luật Lặp ABAB & Đếm Hình Theo Chu Kỳ',
    topicTag: 'Quy luật ABAB',
    goals: [
      'Nhận ra quy luật lặp lại theo cặp ABAB (ví dụ: Tròn – Vuông – Tròn – Vuông)',
      'Đếm số hình sau 2, 3, 4 chu kỳ lặp lại của dãy ABAB',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Quy Luật Lặp AAB & ABC Trong Chuỗi Hình',
    topicTag: 'Quy luật AAB & ABC',
    goals: [
      'Nhận ra nhóm lặp 3 hình dạng AAB (Tròn–Tròn–Vuông) và ABC (Tròn–Vuông–Tam giác)',
      'Đếm tổng số hình hoặc số lượng từng loại hình theo chu kỳ 3 hình',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Quy Luật Dãy Hình Tăng Đều (Số Cạnh & Số Khối)',
    topicTag: 'Dãy hình tăng đều',
    goals: [
      'Tìm quy luật tăng đều +1, +2, +3, +4 trong các dãy hình, số cạnh và bậc thang khối 3D',
      'Dự đoán chính xác số lượng ở bước tiếp theo của quy luật hình học',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn 4 Trụ Cột Chặng 4 (Sẵn Sàng Thi Toàn Chặng)',
    topicTag: 'Tổng ôn Chặng 4',
    goals: [
      'Ôn tập tổng hợp: Hình 2D, Khối 3D, Ghép & Cắt hình, Quy luật không gian',
      'Rèn sự tự tin và tốc độ đọc hiểu trước Ngày 20 Kiểm tra Toàn Chặng 4',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const d = `g1-s4-d${day}`;

  if (day === 16) {
    return [
      makeGeoSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Dãy hình lặp theo cặp ABAB (🔴 🟦 | 🔴 🟦 | ...). Mỗi chu kỳ có 2 hình. Quan sát tổng số hình sau 1, 2, 3, 4 chu kỳ: 2, 4, 6, ? Hỏi sau 4 chu kỳ có bao nhiêu hình?',
        title: 'Đếm hình theo chu kỳ ABAB (+2)',
        terms: [2, 4, 6, 8], missingIndex: 3,
        ruleHint: 'Mỗi chu kỳ AB thêm 2 hình (+2)',
        unit: 'hình', icon: '🔴',
        hint: 'Mỗi cặp thêm 2 hình: 6 + 2 bằng mấy?',
        explanation: ['Sau 4 chu kỳ AB có: 6 + 2 = 8 hình.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Trong dãy lặp ABAB (🔺 ⚪ | 🔺 ⚪ | ...), mỗi chu kỳ có 1 hình tam giác. Quan sát số hình tam giác sau 1, 2, 3, 4 chu kỳ: 1, 2, 3, ? Hỏi sau 4 chu kỳ có bao nhiêu hình tam giác?',
        title: 'Đếm tam giác trong dãy ABAB (+1)',
        terms: [1, 2, 3, 4], missingIndex: 3,
        ruleHint: 'Mỗi chu kỳ thêm 1 tam giác (+1)',
        unit: 'hình tam giác', icon: '🔺',
        hint: 'Mỗi chu kỳ thêm 1 tam giác: 3 + 1.',
        explanation: ['Sau 4 chu kỳ có: 3 + 1 = 4 hình tam giác.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Chuỗi vòng tay xếp theo quy luật ABAB: 2, 4, 6, 8, ? Hỏi sau 5 chu kỳ AB có tất cả bao nhiêu hạt vòng?',
        title: 'Chuỗi vòng tay ABAB (+2)',
        terms: [2, 4, 6, 8, 10], missingIndex: 4,
        ruleHint: 'Mỗi chu kỳ AB thêm 2 hạt (+2)',
        unit: 'hạt', icon: '📿',
        hint: 'Lấy 8 + 2.',
        explanation: ['8 + 2 = 10 hạt vòng.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Một dãy cờ lặp ABAB (Đỏ – Vàng) có 3 lá cờ đỏ và 3 lá cờ vàng. Hỏi dãy cờ có tất cả bao nhiêu lá cờ?',
        labelA: 'Cờ đỏ', labelB: 'Cờ vàng', wholeLabel: 'Tổng lá cờ',
        valA: 3, valB: 3, unit: 'lá cờ', iconA: '🚩', iconB: '🏳️',
        hint: '3 + 3 bằng mấy?',
        explanation: ['3 + 3 = 6 lá cờ.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Dãy đèn lồng lặp ABAB gồm 4 đèn tròn và 4 đèn vuông. Hỏi dãy đèn lồng có tất cả bao nhiêu chiếc?',
        labelA: 'Đèn tròn', labelB: 'Đèn vuông', wholeLabel: 'Tổng đèn lồng',
        valA: 4, valB: 4, unit: 'chiếc', iconA: '🏮', iconB: '🟦',
        hint: 'Tính 4 + 4.',
        explanation: ['4 + 4 = 8 chiếc đèn lồng.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bé xếp dãy khối lặp: Lập phương – Trụ – Lập phương – Trụ... Đếm số khối theo từng chu kỳ: 2, 4, ?, 8. Số cần điền là mấy?',
        title: 'Tìm số khối ở chu kỳ thứ 3',
        terms: [2, 4, 6, 8], missingIndex: 2,
        ruleHint: 'Mỗi chu kỳ thêm 2 khối (+2)',
        unit: 'khối', icon: '🧊',
        hint: '4 thêm 2 bằng mấy?',
        explanation: ['4 + 2 = 6 khối.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Trong dãy ABAB (Vuông – Tròn), vị trí của các hình tròn là các số chẵn: 2, 4, 6, ? Hỏi hình tròn thứ 4 nằm ở vị trí số mấy?',
        title: 'Vị trí hình tròn trong dãy ABAB',
        terms: [2, 4, 6, 8], missingIndex: 3,
        ruleHint: 'Các vị trí hình tròn tăng thêm 2 (+2)',
        unit: '', icon: '⚪',
        hint: '6 cộng 2 bằng mấy?',
        explanation: ['Hình tròn thứ 4 ở vị trí số 8.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Trong dãy ABAB (Tam giác – Vuông), vị trí của các hình tam giác là các số lẻ: 1, 3, 5, ? Hỏi hình tam giác thứ 4 nằm ở vị trí số mấy?',
        title: 'Vị trí tam giác trong dãy ABAB',
        terms: [1, 3, 5, 7], missingIndex: 3,
        ruleHint: 'Các vị trí tam giác tăng thêm 2 (+2)',
        unit: '', icon: '🔺',
        hint: '5 cộng 2 bằng mấy?',
        explanation: ['Hình tam giác thứ 4 ở vị trí số 7.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Một hàng rào lặp ABAB có tổng cộng 10 thanh gỗ gồm 5 thanh màu xanh, còn lại là thanh màu trắng. Hỏi có bao nhiêu thanh màu trắng?',
        labelA: 'Thanh xanh', labelB: 'Thanh trắng', wholeLabel: 'Tổng hàng rào',
        valA: 5, valB: 5, unknown: 'b', unit: 'thanh', iconA: '🟦', iconB: '⬜',
        hint: '10 − 5 bằng mấy?',
        explanation: ['10 − 5 = 5 thanh màu trắng.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Trong dãy lặp ABAB (Tam giác – Hình tròn), vị trí của các hình tam giác là 1, 3, 5, 7, ? Hỏi hình tam giác thứ 5 nằm ở vị trí số mấy?',
        title: 'Vị trí tam giác thứ 5 (+2)',
        terms: [1, 3, 5, 7, 9], missingIndex: 4,
        ruleHint: 'Mỗi bước tăng thêm 2 (+2)',
        unit: '', icon: '🔺',
        hint: '7 cộng thêm 2.',
        explanation: ['7 + 2 = 9. Vậy hình tam giác thứ 5 ở vị trí số 9.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Bé xếp dãy ABAB gồm 4 cặp (🔴 🟦) rồi xếp thêm 1 hình 🔴 ở cuối. Hỏi dãy có tất cả bao nhiêu hình?',
        labelA: '4 cặp (8 hình)', labelB: 'Thêm 1 hình cuối', wholeLabel: 'Tổng số hình',
        valA: 8, valB: 1, unit: 'hình', iconA: '🔴', iconB: '➕',
        hint: '4 cặp là 8 hình, thêm 1 hình ở cuối.',
        explanation: ['8 + 1 = 9 hình.'],
      }),
    ];
  }

  if (day === 17) {
    return [
      makeGeoSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Dãy hình lặp theo nhóm 3 hình ABC (🔴 🟦 🔺 | 🔴 🟦 🔺 | ...). Tổng số hình sau 1, 2, 3, 4 nhóm là: 3, 6, 9, ? Hỏi sau 4 nhóm có bao nhiêu hình?',
        title: 'Đếm hình theo chu kỳ ABC (+3)',
        terms: [3, 6, 9, 12], missingIndex: 3,
        ruleHint: 'Mỗi chu kỳ ABC thêm 3 hình (+3)',
        unit: 'hình', icon: '🔺',
        hint: 'Lấy 9 + 3.',
        explanation: ['9 + 3 = 12 hình.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Trong dãy lặp AAB (🔴 🔴 🟦 | 🔴 🔴 🟦 | ...), mỗi chu kỳ có 2 hình tròn đỏ. Số hình tròn đỏ sau 1, 2, 3, 4 chu kỳ là: 2, 4, 6, ? Hỏi sau 4 chu kỳ có bao nhiêu hình tròn đỏ?',
        title: 'Đếm hình A trong chu kỳ AAB (+2)',
        terms: [2, 4, 6, 8], missingIndex: 3,
        ruleHint: 'Mỗi chu kỳ AAB thêm 2 hình tròn đỏ (+2)',
        unit: 'hình tròn', icon: '🔴',
        hint: 'Lấy 6 + 2.',
        explanation: ['6 + 2 = 8 hình tròn đỏ.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bé xếp 3 chu kỳ lặp ABC (Tròn – Vuông – Tam giác). Hỏi có tất cả bao nhiêu hình? (Mỗi chu kỳ 3 hình)',
        labels: ['Chu kỳ 1', 'Chu kỳ 2', 'Chu kỳ 3'],
        values: [3, 3, 3], icons: ['🔴', '🟦', '🔺'],
        wholeLabel: 'Tổng 3 chu kỳ', unit: 'hình',
        hint: 'Cộng 3 + 3 + 3.',
        explanation: ['3 + 3 = 6, rồi 6 + 3 = 9 hình.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bé xếp 2 chu kỳ lặp AAB (🔺 🔺 🟦 | 🔺 🔺 🟦). Có 4 hình tam giác và 2 hình vuông. Hỏi có tất cả bao nhiêu hình?',
        labelA: 'Hình tam giác', labelB: 'Hình vuông', wholeLabel: 'Tổng số hình',
        valA: 4, valB: 2, unit: 'hình', iconA: '🔺', iconB: '🟦',
        hint: 'Gộp 4 và 2.',
        explanation: ['4 + 2 = 6 hình.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Trong dãy lặp ABC (Tròn – Vuông – Tam giác), vị trí của các hình tam giác là: 3, 6, 9, ? Hỏi hình tam giác thứ 4 ở vị trí số mấy?',
        title: 'Vị trí hình C trong chu kỳ ABC (+3)',
        terms: [3, 6, 9, 12], missingIndex: 3,
        ruleHint: 'Mỗi chu kỳ ABC dài 3 vị trí (+3)',
        unit: '', icon: '🔺',
        hint: '9 cộng thêm 3.',
        explanation: ['9 + 3 = 12.'],
      }),
      makeThreePartGeoQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Một chuỗi đèn trang trí lặp ABC gồm 3 đèn đỏ, 3 đèn vàng và 3 đèn xanh. Hỏi chuỗi đèn có tất cả bao nhiêu bóng?',
        labels: ['Đèn đỏ', 'Đèn vàng', 'Đèn xanh'],
        values: [3, 3, 3], icons: ['🔴', '🟡', '🟢'],
        wholeLabel: 'Tổng bóng đèn', unit: 'bóng',
        hint: 'Tính 3 + 3 + 3.',
        explanation: ['3 + 3 + 3 = 9 bóng đèn.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Trong 3 chu kỳ lặp AAB (⚪ ⚪ 🟦) có 6 hình tròn và 3 hình vuông. Hỏi có tất cả bao nhiêu hình?',
        labelA: 'Hình tròn', labelB: 'Hình vuông', wholeLabel: 'Tổng số hình',
        valA: 6, valB: 3, unit: 'hình', iconA: '⚪', iconB: '🟦',
        hint: 'Tính 6 + 3.',
        explanation: ['6 + 3 = 9 hình.'],
      }),
      makeGeoCompareQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Trong 3 chu kỳ lặp AAB có 6 hình tròn và 3 hình vuông. Hỏi số hình tròn nhiều hơn số hình vuông bao nhiêu hình?',
        longerLabel: 'Hình tròn', shorterLabel: 'Hình vuông',
        longerVal: 6, shorterVal: 3, unknown: 'diff', unit: 'hình',
        iconLonger: '⚪', iconShorter: '🟦',
        hint: 'Lấy 6 trừ 3.',
        explanation: ['6 − 3 = 3 hình.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Dãy khối 3D lặp AAB (Lập phương – Lập phương – Cầu). Tổng số khối sau 1, 2, 3, 4 chu kỳ là: 3, ?, 9, 12. Số còn thiếu là mấy?',
        title: 'Điền số khối ở chu kỳ thứ 2',
        terms: [3, 6, 9, 12], missingIndex: 1,
        ruleHint: 'Mỗi chu kỳ AAB thêm 3 khối (+3)',
        unit: 'khối', icon: '🧊',
        hint: '3 thêm 3 bằng mấy?',
        explanation: ['3 + 3 = 6 khối.'],
      }),
      makePartWholeGeoQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Bé xếp 3 chu kỳ ABC (9 hình) rồi xếp thêm 1 hình A ở cuối nữa. Hỏi cả dãy có bao nhiêu hình?',
        labelA: '3 chu kỳ ABC', labelB: 'Thêm 1 hình A', wholeLabel: 'Tổng số hình',
        valA: 9, valB: 1, unit: 'hình', iconA: '🧩', iconB: '➕',
        hint: '9 thêm 1 bằng mấy?',
        explanation: ['9 + 1 = 10 hình.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Trong dãy lặp ABC (Tròn – Vuông – Tam giác), vị trí của các hình tròn là: 1, 4, 7, ? Hỏi hình tròn thứ 4 ở vị trí số mấy?',
        title: 'Vị trí hình A trong chu kỳ ABC (+3)',
        terms: [1, 4, 7, 10], missingIndex: 3,
        ruleHint: 'Mỗi chu kỳ thêm 3 vị trí (+3)',
        unit: '', icon: '🔴',
        hint: 'Lấy 7 cộng thêm 3.',
        explanation: ['7 + 3 = 10.'],
      }),
    ];
  }

  if (day === 18) {
    return [
      makeGeoSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Các cột khối gỗ xếp cao dần theo quy luật: 1, 2, 3, 4, ? Hỏi cột tiếp theo có bao nhiêu khối gỗ?',
        title: 'Cột khối gỗ tăng đều (+1)',
        terms: [1, 2, 3, 4, 5], missingIndex: 4,
        ruleHint: 'Mỗi cột tăng thêm 1 khối (+1)',
        unit: 'khối', icon: '🧊',
        hint: '4 thêm 1 bằng mấy?',
        explanation: ['4 + 1 = 5 khối gỗ.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Số hình vuông ở mỗi hàng tăng đều: 2, 4, 6, ? Hỏi hàng thứ 4 có bao nhiêu hình vuông?',
        title: 'Số hình vuông tăng đều (+2)',
        terms: [2, 4, 6, 8], missingIndex: 3,
        ruleHint: 'Mỗi hàng thêm 2 hình vuông (+2)',
        unit: 'hình vuông', icon: '🟦',
        hint: '6 + 2 bằng mấy?',
        explanation: ['6 + 2 = 8 hình vuông.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Mỗi hình tam giác rời có 3 cạnh. Tổng số cạnh của 1, 2, 3, 4 hình tam giác là: 3, 6, 9, ? Hỏi 4 hình tam giác có bao nhiêu cạnh?',
        title: 'Số cạnh các hình tam giác (+3)',
        terms: [3, 6, 9, 12], missingIndex: 3,
        ruleHint: 'Mỗi hình tam giác thêm 3 cạnh (+3)',
        unit: 'cạnh', icon: '🔺',
        hint: '9 cộng thêm 3.',
        explanation: ['9 + 3 = 12 cạnh.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Mỗi hình vuông rời có 4 cạnh. Tổng số cạnh của 1, 2, 3, 4 hình vuông là: 4, 8, 12, ? Hỏi 4 hình vuông có bao nhiêu cạnh?',
        title: 'Số cạnh các hình vuông (+4)',
        terms: [4, 8, 12, 16], missingIndex: 3,
        ruleHint: 'Mỗi hình vuông thêm 4 cạnh (+4)',
        unit: 'cạnh', icon: '🟦',
        hint: '12 cộng thêm 4.',
        explanation: ['12 + 4 = 16 cạnh.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Bậc thang khối lập phương giảm dần từ trái sang phải: 8, 6, 4, ? Hỏi bậc cuối cùng có bao nhiêu khối?',
        title: 'Bậc thang khối giảm đều (−2)',
        terms: [8, 6, 4, 2], missingIndex: 3,
        ruleHint: 'Mỗi bậc giảm đi 2 khối (−2)',
        unit: 'khối', icon: '🧱',
        hint: '4 bớt đi 2 còn mấy?',
        explanation: ['4 − 2 = 2 khối.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Số hình tròn trong các hình vẽ tăng đều: 1, 3, 5, 7, ? Hỏi hình thứ 5 có bao nhiêu hình tròn?',
        title: 'Dãy hình tròn tăng thêm 2 (+2)',
        terms: [1, 3, 5, 7, 9], missingIndex: 4,
        ruleHint: 'Mỗi bước tăng thêm 2 hình tròn (+2)',
        unit: 'hình tròn', icon: '🔴',
        hint: '7 + 2 bằng mấy?',
        explanation: ['7 + 2 = 9 hình tròn.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Số mặt đáy hình tròn của 1, 2, 3, 4, 5 khối trụ là: 2, 4, 6, 8, ? Hỏi 5 khối trụ có bao nhiêu mặt đáy hình tròn?',
        title: 'Số mặt đáy các khối trụ (+2)',
        terms: [2, 4, 6, 8, 10], missingIndex: 4,
        ruleHint: 'Mỗi khối trụ thêm 2 mặt đáy (+2)',
        unit: 'mặt đáy', icon: '🥫',
        hint: '8 + 2 bằng mấy?',
        explanation: ['8 + 2 = 10 mặt đáy hình tròn.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Tòa tháp khối gỗ giảm đều từng tầng từ dưới lên: 10, 8, 6, ? Hỏi tầng thứ 4 có bao nhiêu khối?',
        title: 'Tháp khối gỗ giảm đều (−2)',
        terms: [10, 8, 6, 4], missingIndex: 3,
        ruleHint: 'Mỗi tầng lên trên giảm 2 khối (−2)',
        unit: 'khối', icon: '🧊',
        hint: '6 trừ 2 bằng mấy?',
        explanation: ['6 − 2 = 4 khối.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Bé ghép các hình vuông nối liền dùng chung cạnh. Số que tính cần cho 1, 2, 3, 4 hình vuông là: 4, 7, 10, ? Hỏi 4 hình vuông nối liền cần bao nhiêu que tính?',
        title: 'Que tính xếp hình vuông nối liền (+3)',
        terms: [4, 7, 10, 13], missingIndex: 3,
        ruleHint: 'Mỗi hình vuông nối thêm cần 3 que tính (+3)',
        unit: 'que tính', icon: '🟦',
        hint: '10 cộng thêm 3.',
        explanation: ['10 + 3 = 13 que tính.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Bé ghép các hình tam giác nối liền dùng chung cạnh. Số que tính cần cho 1, 2, 3, 4 hình tam giác là: 3, 5, 7, ? Hỏi 4 hình tam giác nối liền cần bao nhiêu que tính?',
        title: 'Que tính xếp tam giác nối liền (+2)',
        terms: [3, 5, 7, 9], missingIndex: 3,
        ruleHint: 'Mỗi tam giác nối thêm chỉ cần 2 que tính (+2)',
        unit: 'que tính', icon: '🔺',
        hint: '7 cộng thêm 2.',
        explanation: ['7 + 2 = 9 que tính.'],
      }),
      makeGeoSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Một dãy tháp khối lập phương tăng dần: 2, 5, 8, ? Hỏi tháp thứ 4 có bao nhiêu khối lập phương?',
        title: 'Dãy tháp tăng thêm 3 (+3)',
        terms: [2, 5, 8, 11], missingIndex: 3,
        ruleHint: 'Mỗi tháp tiếp theo tăng thêm 3 khối (+3)',
        unit: 'khối', icon: '🏢',
        hint: '8 cộng thêm 3.',
        explanation: ['8 + 3 = 11 khối lập phương.'],
      }),
    ];
  }

  // Ngày 19: Tổng ôn 4 trụ cột Chặng 4
  return [
    makeChartPropertyQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Ôn Hình 2D: Một hình vuông có bao nhiêu cạnh thẳng bằng nhau?',
      title: 'Ôn số cạnh hình vuông',
      items: [
        { label: 'Tam giác', value: 3, color: '#F59E0B' },
        { label: 'Hình vuông', value: 4, color: '#0284C7', masked: true },
      ],
      targetValue: 4, unit: 'cạnh', icon: '🟦',
      actionPrompt: 'Nhớ lại đặc điểm hình vuông.',
      interactiveRule: 'Hình vuông có 4 cạnh bằng nhau và 4 đỉnh',
      guidedStep: '\\text{Số cạnh hình vuông} = ?',
      fullStep: '4\\text{ cạnh}',
      hint: 'Hình vuông có mấy cạnh?',
      explanation: ['Hình vuông có 4 cạnh bằng nhau.'],
      distractors: [3, 5, 6],
    }),
    makeChartPropertyQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Ôn Khối 3D: Một khối lập phương có tất cả bao nhiêu mặt hình vuông?',
      title: 'Ôn số mặt khối lập phương',
      items: [
        { label: 'Mặt đáy trụ', value: 2, color: '#10B981' },
        { label: 'Mặt lập phương', value: 6, color: '#0284C7', masked: true },
      ],
      targetValue: 6, unit: 'mặt', icon: '🎲',
      actionPrompt: 'Nhớ lại số mặt của viên xúc xắc.',
      interactiveRule: 'Khối lập phương có 6 mặt vuông bằng nhau',
      guidedStep: '\\text{Số mặt lập phương} = ?',
      fullStep: '6\\text{ mặt}',
      hint: 'Xúc xắc có mấy mặt?',
      explanation: ['Khối lập phương có 6 mặt hình vuông.'],
      distractors: [4, 5, 8],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Ôn Hình 2D: Bé vẽ 1 hình vuông và 1 hình tam giác rời nhau. Hỏi cả 2 hình có tất cả bao nhiêu đỉnh?',
      labelA: 'Hình vuông', labelB: 'Hình tam giác', wholeLabel: 'Tổng số đỉnh',
      valA: 4, valB: 3, unit: 'đỉnh', iconA: '🟦', iconB: '🔺',
      hint: '4 đỉnh + 3 đỉnh.',
      explanation: ['4 + 3 = 7 đỉnh.'],
    }),
    makeThreePartGeoQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Ôn Khối 3D: Mô hình cầu thang gỗ có tầng 1 gồm 4 khối, tầng 2 gồm 3 khối và tầng 3 gồm 2 khối. Hỏi có tất cả bao nhiêu khối?',
      labels: ['Tầng 1', 'Tầng 2', 'Tầng 3'],
      values: [4, 3, 2], icons: ['🧊', '🧊', '🧊'],
      wholeLabel: 'Tổng số khối', unit: 'khối',
      hint: 'Cộng 4 + 3 + 2.',
      explanation: ['4 + 3 = 7, rồi 7 + 2 = 9 khối.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Ôn Ghép hình: Bộ Tangram có 7 mảnh. Bé đã ghép 5 mảnh để xếp hình con thỏ. Hỏi bé còn bao nhiêu mảnh chưa dùng?',
      labelA: 'Đã dùng', labelB: 'Chưa dùng', wholeLabel: 'Bộ Tangram',
      valA: 5, valB: 2, unknown: 'b', unit: 'mảnh', iconA: '🐰', iconB: '🧩',
      hint: '7 bớt 5 còn mấy?',
      explanation: ['7 − 5 = 2 mảnh chưa dùng.'],
    }),
    makeGeoSequenceQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Ôn Quy luật: Dãy hình lặp ABAB có tổng số hình sau 1, 2, 3, 4 chu kỳ là: 2, 4, 6, ? Hỏi sau 4 chu kỳ có bao nhiêu hình?',
      title: 'Ôn chu kỳ ABAB (+2)',
      terms: [2, 4, 6, 8], missingIndex: 3,
      ruleHint: 'Mỗi chu kỳ AB thêm 2 hình (+2)',
      unit: 'hình', icon: '🔴',
      hint: '6 + 2 bằng mấy?',
      explanation: ['6 + 2 = 8 hình.'],
    }),
    makePartWholeGeoQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Ôn Cắt hình: Bé có 3 chiếc bánh hình tròn. Bé cắt đôi mỗi chiếc thành 2 nửa. Hỏi bé được tất cả bao nhiêu nửa chiếc bánh?',
      labelA: '2 bánh đầu (4 nửa)', labelB: 'Bánh thứ 3 (2 nửa)', wholeLabel: 'Tổng nửa bánh',
      valA: 4, valB: 2, unit: 'nửa bánh', iconA: '🍕', iconB: '🍕',
      hint: '2 + 2 + 2 bằng mấy?',
      explanation: ['2 + 2 + 2 = 6 nửa chiếc bánh.'],
    }),
    makeGeoCompareQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Ôn So sánh 3D: Trên bàn có 9 khối lập phương và 5 khối trụ. Hỏi khối lập phương nhiều hơn khối trụ bao nhiêu khối?',
      longerLabel: 'Lập phương', shorterLabel: 'Khối trụ',
      longerVal: 9, shorterVal: 5, unknown: 'diff', unit: 'khối',
      iconLonger: '🧊', iconShorter: '🥫',
      hint: 'Lấy 9 − 5.',
      explanation: ['9 − 5 = 4 khối.'],
    }),
    makeZeroPropertyQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Ôn Đặc điểm hình: Một quả bóng rổ dạng khối cầu có bao nhiêu mặt phẳng?',
      title: 'Ôn mặt phẳng khối cầu',
      refCount: 6, refLabel: 'Lập phương (6 mặt)', unit: 'mặt phẳng', icon: '🏀',
      actionPrompt: 'Khối cầu chỉ có mặt cong tròn đều, không có mặt phẳng.',
      interactiveRule: 'Khối cầu có 0 mặt phẳng',
      hint: 'Khối cầu có mặt phẳng nào không?',
      explanation: ['Khối cầu có 0 mặt phẳng.'],
      distractors: [1, 2, 6],
    }),
    makeGeoSequenceQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Ôn Quy luật ABC: Tổng số hình sau 1, 2, 3, 4 chu kỳ ABC là: 3, 6, 9, ? Hỏi sau 4 chu kỳ có bao nhiêu hình?',
      title: 'Ôn chu kỳ ABC (+3)',
      terms: [3, 6, 9, 12], missingIndex: 3,
      ruleHint: 'Mỗi chu kỳ ABC thêm 3 hình (+3)',
      unit: 'hình', icon: '🔺',
      hint: '9 + 3 bằng mấy?',
      explanation: ['9 + 3 = 12 hình.'],
    }),
    makeThreePartGeoQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Ôn Tổng hợp: Bé có 10 mảnh ghép. Bé xếp ngôi nhà hết 4 mảnh và xếp cây thông hết 3 mảnh. Hỏi bé còn thừa bao nhiêu mảnh ghép?',
      labels: ['Ngôi nhà', 'Cây thông', 'Còn thừa'],
      values: [4, 3, 3], icons: ['🏠', '🎄', '🧩'],
      wholeLabel: '10 mảnh ghép', unknown: 'c', unit: 'mảnh',
      hint: '10 − 4 = 6, rồi 6 − 3.',
      explanation: ['10 − 4 = 6, rồi 6 − 3 = 3 mảnh ghép.'],
    }),
  ];
}

// ============================================================================
// XUẤT TOÀN BỘ 20 NGÀY HỌC CHẶNG 4 — LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA)
// ============================================================================

export const GRADE1_STAGE4_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s4-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Hình Phẳng 2D & Phân Loại',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'interval' as const,
    estimatedMinutes: 25,
    planetIcon: '🔺',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s4-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Hình Phẳng 2D & Phân Loại',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'interval',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá khả năng nhận biết, đếm số cạnh, số đỉnh các hình phẳng 2D',
      'Kiểm tra kỹ năng phân loại và so sánh số lượng hình phẳng 2D',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s4-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Khối Hình 3D Trong Đời Sống',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '🧊',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s4-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Khối Hình 3D Trong Đời Sống',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra nhận biết khối lập phương, hộp chữ nhật, khối cầu và khối trụ',
      'Đánh giá kỹ năng đếm và so sánh số khối 3D trong mô hình xếp hình',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s4-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · Ghép & Cắt Hình Sáng Tạo',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '🧩',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s4-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · Ghép & Cắt Hình Sáng Tạo',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra kỹ năng ghép tam giác, xếp hình Tangram 7 mảnh và cắt chia đều hình',
      'Vận dụng Sơ đồ thanh giải bài toán ghép thêm & bớt mảnh hình học',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 4
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s4-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Quy Luật Hình Học & Tổng Ôn Chặng 4',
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
    id: 'g1-s4-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Quy Luật Hình Học & Tổng Ôn Chặng 4',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 4 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Vận dụng + 2 Trình bày (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 4',
    skillDomain: 'remainder',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột Chặng 4: Hình 2D, Khối 3D, Ghép–Cắt hình và Quy luật không gian',
      'Cấp huy hiệu hoàn thành Chặng 4 và mở lối chinh phục Chặng 5',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
