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
// CHƯƠNG TRÌNH TOÁN LỚP 2 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 1
// CHỦ ĐỀ: ÔN TẬP & LÀM CHỦ PHÉP CỘNG – TRỪ CÓ NHỚ TRONG PHẠM VI 100
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 1 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA PHÙ HỢP LỨA TUỔI 7–8 TUỔI
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 1 trên InMonthSkillDomain:
//   - 'measurement' -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Số Phạm Vi 100 — Cấu Tạo Chục & Đơn Vị, So Sánh, Số Liền Trước/Sau, Trục Số & Số Hạng – Tổng, Số Bị Trừ – Số Trừ – Hiệu
//   - 'bar_model'   -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Phép Cộng Có Nhớ Qua 10 (Make 10) & Cộng Số Có 2 Chữ Số Có Nhớ Phạm Vi 100
//   - 'remainder'   -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): Phép Trừ Có Nhớ Qua 10 & Trừ Số Có 2 Chữ Số Có Nhớ Phạm Vi 100
//   - 'interval'    -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Toán Lời Văn Nhiều Hơn – Ít Hơn, Tìm Thành Phần Chưa Biết (Tìm x) & Toán Đố 2 Bước Phạm Vi 100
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
 * Helper 1: Cấu tạo số Chục & Đơn vị / Giá trị chữ số / So sánh số phạm vi 100.
 */
function makePlaceValueInfoQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  mode: 'decompose' | 'compare' | 'build_number';
  primaryNumber: number;
  secondaryNumber?: number;
  highlightPlace?: 'tens' | 'ones';
  digitCards?: number[];
  expectedResult: number;
  unit?: string;
  chartTitle: string;
  chartHint: string;
  actionPrompt: string;
  interactiveRule: string;
  guidedLatexSteps: string[];
  fullLatexSteps: string[];
  hint: string;
  explanation: string[];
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
    highlightPlace,
    digitCards,
    expectedResult,
    unit = '',
    chartTitle,
    chartHint,
    actionPrompt,
    interactiveRule,
    guidedLatexSteps,
    fullLatexSteps,
    hint,
    explanation,
  } = params;

  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${expectedResult}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [
    expectedResult + 1 <= 100 ? expectedResult + 1 : Math.max(1, expectedResult - 2),
    Math.max(1, expectedResult - 1),
    expectedResult + 10 <= 100 ? expectedResult + 10 : Math.max(1, expectedResult - 10),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== expectedResult).map((n) => `${n}${unitSuffix}`)
  );

  const tens = Math.floor(primaryNumber / 10);
  const ones = primaryNumber % 10;
  const groups: CPAConcreteGroup[] = [];
  if (mode === 'compare' && secondaryNumber !== undefined) {
    groups.push(
      makeGroup('g1', `Số ${primaryNumber}`, '🟦', 1, primaryNumber, '#0284C7', {
        displayMode: 'measurement',
        beforeSolveBadge: `${primaryNumber}`,
      }),
      makeGroup('g2', `Số ${secondaryNumber}`, '🟨', 1, secondaryNumber, '#F59E0B', {
        displayMode: 'measurement',
        beforeSolveBadge: `${secondaryNumber}`,
      })
    );
  } else if (mode === 'build_number') {
    groups.push(
      makeGroup('g1', 'Số cần ghép', '🔢', 1, expectedResult, '#0284C7', {
        displayMode: 'measurement',
        isUnknown: true,
        hideCountBeforeSolve: true,
        beforeSolveBadge: '?',
      })
    );
  } else {
    if (tens > 0) {
      groups.push(
        makeGroup('gT', 'Hàng chục', '🟦', tens, 10, '#0284C7', {
          showUnitValueBeforeSolve: true,
        })
      );
    }
    if (ones > 0) {
      groups.push(
        makeGroup('gO', 'Hàng đơn vị', '🟨', ones, 1, '#F59E0B', {
          showUnitValueBeforeSolve: true,
        })
      );
    }
    if (groups.length === 0) {
      groups.push(
        makeGroup('g0', 'Số đã cho', '🟦', 1, Math.max(1, expectedResult), '#0284C7', {
          displayMode: 'measurement',
        })
      );
    }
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
      chartTitle,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt,
        interactiveRule,
        groups,
      },
      {
        kind: 'place_value_chart',
        mode,
        primaryNumber,
        secondaryNumber,
        highlightPlace,
        digitCards,
        expectedResult,
        hideResultBeforeSolve: true,
        chartHint,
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
 * Helper 2: Phép cộng / trừ trên Bảng Chục – Đơn Vị (place_value_chart mode 'add_sub').
 * Dùng cho Số hạng – Tổng, Số bị trừ – Số trừ – Hiệu, Cộng có nhớ & Trừ có nhớ phạm vi 100.
 */
function makePlaceValueAddSubQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  a: number;
  b: number;
  operation: 'add' | 'subtract';
  labelA?: string;
  labelB?: string;
  iconA?: string;
  iconB?: string;
  unit?: string;
  highlightPlace?: 'tens' | 'ones';
  chartTitle?: string;
  chartHint?: string;
  actionPrompt?: string;
  interactiveRule?: string;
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
    labelA = `Số ${a}`,
    labelB = `Số ${b}`,
    iconA = '🟦',
    iconB = '🟨',
    unit = '',
    highlightPlace = 'ones',
    hint,
    explanation,
  } = params;

  const ans = operation === 'add' ? a + b : a - b;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1 <= 100 ? ans + 1 : Math.max(1, ans - 2),
    Math.max(1, ans - 1),
    ans + 10 <= 100 ? ans + 10 : Math.max(1, ans - 10),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const isCarry = operation === 'add' && (a % 10) + (b % 10) >= 10;
  const isBorrow = operation === 'subtract' && (a % 10) < (b % 10);
  const opWord = operation === 'add' ? 'Cộng' : 'Trừ';
  const signLatex = operation === 'add' ? '+' : '-';

  const defaultTitle = isCarry
    ? `Cộng có nhớ: ${a} + ${b}`
    : isBorrow
    ? `Trừ có nhớ: ${a} − ${b}`
    : `Bảng Chục – Đơn vị: ${opWord} trong phạm vi 100`;

  const defaultHint = isCarry
    ? 'Cộng hàng đơn vị trước, đủ 10 nhớ 1 sang hàng chục'
    : isBorrow
    ? 'Hàng đơn vị không đủ trừ -> mượn 1 chục thành 10 đơn vị'
    : `${opWord} thẳng cột: hàng đơn vị trước, hàng chục sau`;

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
      params.chartTitle ?? defaultTitle,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          params.actionPrompt ??
          (isCarry
            ? 'Gộp hàng đơn vị trước, gom 10 đơn vị thành 1 chục rồi cộng hàng chục.'
            : isBorrow
            ? 'Tách 1 chục thành 10 đơn vị để trừ hàng đơn vị, rồi trừ hàng chục.'
            : `${opWord} thẳng cột hàng đơn vị trước, hàng chục sau.`),
        interactiveRule:
          params.interactiveRule ??
          (isCarry
            ? 'Cộng có nhớ: Nhớ 1 sang hàng chục'
            : isBorrow
            ? 'Trừ có nhớ: Mượn 1 chục đổi thành 10 đơn vị'
            : 'Đặt tính thẳng cột: Đơn vị thẳng đơn vị, Chục thẳng chục'),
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
        chartHint: params.chartHint ?? defaultHint,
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
 * Helper 3: Sơ đồ Thanh Phần – Tổng phạm vi 100 (dùng cho Make 10, toán đố cộng/trừ & tìm x).
 */
function makePartWholeQuestion(params: {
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
  title?: string;
  actionPrompt?: string;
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
    ans + 1 <= 100 ? ans + 1 : Math.max(1, ans - 2),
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
      params.title ?? `Sơ đồ Phần – Tổng: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          params.actionPrompt ??
          'Quan sát phần đã biết và toàn thể để chọn phép cộng hoặc phép trừ.',
        interactiveRule:
          unknown === 'total'
            ? 'Toàn thể = Phần 1 + Phần 2'
            : 'Một phần = Toàn thể − Phần kia',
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
          displayLabel:
            unknown === 'total'
              ? `${wholeLabel}: ?`
              : `${wholeLabel}: ${total}${unitSuffix}`,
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
 * Helper 4: Sơ đồ So Sánh Nhiều Hơn – Ít Hơn (Comparison Bar Model).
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

  const rawDistractors = params.distractors ?? [
    ans + 1 <= 100 ? ans + 1 : Math.max(1, ans - 2),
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
        actionPrompt: 'So sánh hai thanh độ dài để tìm phần nhiều hơn – ít hơn.',
        interactiveRule:
          unknown === 'diff'
            ? 'Phần nhiều hơn = Số lớn − Số bé'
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
 * Helper 5: Bài toán 2 bước (3 thanh Part-Whole: cộng 3 phần hoặc trừ liên tiếp).
 */
function makeTwoStepQuestion(params: {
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
  const {
    id,
    stage,
    skillDomain,
    prompt,
    labels,
    values,
    unknown,
    icons,
    wholeLabel,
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
      `Toán 2 bước: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Thực hiện lần lượt 2 bước tính để tìm đáp số.',
        interactiveRule:
          unknown === 'total'
            ? 'Gộp lần lượt 3 phần'
            : 'Lấy ban đầu bớt phần 1 rồi bớt tiếp phần 2',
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
          displayLabel:
            unknown === 'total'
              ? `${wholeLabel}: ?`
              : `${wholeLabel}: ${total}${unitSuffix}`,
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
 * Helper 6: Dãy số / Trục số quy luật cộng trừ (Sequence Pattern).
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
  } = params;

  const ans = terms[missingIndex];
  const correctAnswer = `${ans}`;
  const diff = terms[1] - terms[0];
  const absDiff = Math.abs(diff);
  const rawDistractors = params.distractors ?? [
    ans + absDiff <= 100 ? ans + absDiff : Math.max(1, ans - 2),
    Math.max(1, ans - 1),
    ans + 1 <= 100 ? ans + 1 : Math.max(1, ans - 3),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}`)
  );

  const prevVal = missingIndex > 0 ? terms[missingIndex - 1] : terms[missingIndex + 1];
  const stepSign = missingIndex > 0 ? (diff >= 0 ? '+' : '-') : diff >= 0 ? '-' : '+';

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
      'Trục số & Dãy số quy luật',
      {
        itemName: 'số',
        unitLabel: 'đơn vị',
        actionPrompt: 'Quan sát khoảng cách đều giữa hai số liên tiếp trên trục số.',
        interactiveRule: ruleHint,
        groups: [
          makeGroup('seqPrev', 'Số liền kề', '🔵', 1, Math.max(1, prevVal), '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${prevVal}`,
          }),
          makeGroup('seqStep', 'Bước nhảy', '➡️', 1, Math.max(1, absDiff), '#F59E0B', {
            displayMode: 'measurement',
            beforeSolveBadge: `${absDiff}`,
          }),
        ],
      },
      {
        kind: 'sequence_pattern',
        patternKind: 'arithmetic',
        terms,
        missingIndex,
        stepLabels: terms.slice(1).map(() => stepLabel),
        ruleHint,
        expectedValue: ans,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Số cần tìm} = ${prevVal} \\;?\\; ${absDiff}`,
          `\\text{Kết quả} = ?`,
        ],
        fullLatexSteps: [`${prevVal} ${stepSign} ${absDiff} = ${ans}`],
        finalAnswerLatex: `${ans}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 7: Biểu đồ độ dài / số lượng (Measurement Lab `length_chart`).
 */
function makeLengthChartQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  title: string;
  items: { label: string; value: number; color: string; masked?: boolean }[];
  unit: string;
  operation: 'chart_target_value' | 'chart_extremes_diff';
  operands: number[];
  expectedNumericResult: number;
  guidedLatexSteps: string[];
  fullLatexSteps: string[];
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
    items,
    unit,
    operation,
    operands,
    expectedNumericResult,
    guidedLatexSteps,
    fullLatexSteps,
    actionPrompt,
    interactiveRule,
    hint,
    explanation,
  } = params;

  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${expectedNumericResult}${unitSuffix}`;
  const rawDistractors = params.distractors ?? [
    expectedNumericResult + 2 <= 100 ? expectedNumericResult + 2 : Math.max(1, expectedNumericResult - 2),
    Math.max(1, expectedNumericResult - 1),
    expectedNumericResult + 10 <= 100 ? expectedNumericResult + 10 : Math.max(1, expectedNumericResult - 10),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors
      .filter((n) => n > 0 && n !== expectedNumericResult)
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
    visualModel: buildMeasurementVisual(
      title,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt,
        interactiveRule,
        groups: items.map((it, idx) =>
          makeGroup(`ch${idx}`, it.label, '📏', 1, it.value, it.color, {
            displayMode: 'measurement',
            isUnknown: it.masked,
            hideCountBeforeSolve: it.masked,
            beforeSolveBadge: it.masked ? '?' : `${it.value}`,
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
        guidedLatexSteps,
        fullLatexSteps,
        finalAnswerLatex: `${expectedNumericResult}\\text{${unitSuffix}}`,
        finalNumericValue: expectedNumericResult,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1–4): SỐ PHẠM VI 100 — CẤU TẠO CHỤC & ĐƠN VỊ, SO SÁNH,
// SỐ LIỀN TRƯỚC/SAU, TRỤC SỐ & SỐ HẠNG – TỔNG, SỐ BỊ TRỪ – SỐ TRỪ – HIỆU
// ============================================================================

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const domain: InMonthSkillDomain = 'measurement';
  const qid = (n: number) => `g2s1-d${day}-q${n}`;

  if (day === 1) {
    // NGÀY 1: Cấu tạo số có 2 chữ số (Chục & Đơn vị, giá trị chữ số)
    return [
      makePlaceValueInfoQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Số gồm 4 chục và 7 đơn vị là số nào?',
        mode: 'decompose',
        primaryNumber: 47,
        highlightPlace: 'tens',
        expectedResult: 47,
        chartTitle: 'Cấu tạo số: 4 chục và 7 đơn vị',
        chartHint: 'Ghép 4 bó chục với 7 đơn vị lẻ',
        actionPrompt: 'Đếm 4 thanh chục và 7 khối đơn vị để ghép thành số có 2 chữ số.',
        interactiveRule: '4 chục và 7 đơn vị = 40 + 7',
        guidedLatexSteps: ['\\text{Số cần tìm} = 40 \\;?\\; 7', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['40 + 7 = 47'],
        hint: '4 chục là 40, thêm 7 đơn vị được 47.',
        explanation: ['4 chục = 40.', '40 + 7 = 47.'],
        distractors: [74, 40, 57],
      }),
      makePlaceValueInfoQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Trong số 63, chữ số hàng chục là chữ số nào?',
        mode: 'decompose',
        primaryNumber: 63,
        highlightPlace: 'tens',
        expectedResult: 6,
        chartTitle: 'Xác định chữ số hàng chục của 63',
        chartHint: 'Nhìn vào cột Hàng chục của số 63',
        actionPrompt: 'Quan sát cột Hàng chục và cột Hàng đơn vị của số 63.',
        interactiveRule: 'Số có 2 chữ số: chữ số bên trái là hàng chục',
        guidedLatexSteps: ['\\text{Hàng chục của } 63 = ?'],
        fullLatexSteps: ['63 = 6\\text{ chục } + 3\\text{ đơn vị} \\Rightarrow 6'],
        hint: 'Chữ số đứng bên trái trong số có 2 chữ số là chữ số hàng chục.',
        explanation: ['Số 63 gồm 6 chục và 3 đơn vị.', 'Vậy chữ số hàng chục là 6.'],
        distractors: [3, 60, 9],
      }),
      makePlaceValueInfoQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Trong số 85, chữ số 8 có giá trị là bao nhiêu?',
        mode: 'decompose',
        primaryNumber: 85,
        highlightPlace: 'tens',
        expectedResult: 80,
        chartTitle: 'Giá trị của chữ số 8 trong số 85',
        chartHint: '8 ở hàng chục nên có giá trị bằng 8 chục',
        actionPrompt: 'Quan sát 8 bó chục trong bảng Chục – Đơn vị.',
        interactiveRule: '8 chục = 80 đơn vị',
        guidedLatexSteps: ['\\text{Giá trị chữ số } 8 = ?'],
        fullLatexSteps: ['8\\text{ chục} = 80'],
        hint: 'Chữ số 8 đứng ở hàng chục nên có giá trị là 8 chục (80).',
        explanation: ['85 = 80 + 5.', 'Chữ số 8 ở hàng chục nên có giá trị là 80.'],
        distractors: [8, 5, 50],
      }),
      makePlaceValueInfoQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Số gồm 9 chục và 2 đơn vị là số nào?',
        mode: 'decompose',
        primaryNumber: 92,
        highlightPlace: 'ones',
        expectedResult: 92,
        chartTitle: 'Cấu tạo số: 9 chục và 2 đơn vị',
        chartHint: '9 chục viết ở cột chục, 2 đơn vị viết ở cột đơn vị',
        actionPrompt: 'Gộp 9 bó chục với 2 đơn vị.',
        interactiveRule: '9 chục + 2 đơn vị = 92',
        guidedLatexSteps: ['\\text{Số cần tìm} = 90 \\;?\\; 2', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['90 + 2 = 92'],
        hint: '9 chục là 90, cộng thêm 2 đơn vị là 92.',
        explanation: ['90 + 2 = 92.'],
        distractors: [29, 90, 82],
      }),
      makePlaceValueInfoQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Viết số 58 thành tổng của chục và đơn vị: 58 = 50 + ? Số cần điền là:',
        mode: 'decompose',
        primaryNumber: 58,
        highlightPlace: 'ones',
        expectedResult: 8,
        chartTitle: 'Tách số 58 thành chục và đơn vị',
        chartHint: '58 gồm 50 và mấy đơn vị?',
        actionPrompt: 'Tách 58 thành 5 bó chục (50) và phần đơn vị lẻ.',
        interactiveRule: '58 = 50 + phần đơn vị',
        guidedLatexSteps: ['58 = 50 \\;?\\; ?'],
        fullLatexSteps: ['58 = 50 + 8'],
        hint: 'Chữ số hàng đơn vị của 58 là 8.',
        explanation: ['58 gồm 5 chục (50) và 8 đơn vị.', 'Vậy số cần điền là 8.'],
        distractors: [5, 18, 50],
      }),
      makePlaceValueInfoQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Số nào có chữ số hàng chục là 7 và chữ số hàng đơn vị là 0?',
        mode: 'decompose',
        primaryNumber: 70,
        highlightPlace: 'tens',
        expectedResult: 70,
        chartTitle: 'Số tròn chục: 7 chục và 0 đơn vị',
        chartHint: '7 chục và 0 đơn vị là số tròn chục',
        actionPrompt: 'Đếm 7 bó chục và không có đơn vị lẻ.',
        interactiveRule: '7 chục = 70',
        guidedLatexSteps: ['\\text{Số cần tìm} = ?'],
        fullLatexSteps: ['7\\text{ chục} = 70'],
        hint: '7 chục và 0 đơn vị viết là 70.',
        explanation: ['Hàng chục là 7, hàng đơn vị là 0 -> số 70.'],
        distractors: [7, 71, 77],
      }),
      makePlaceValueInfoQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Điền số thích hợp: 30 + 9 = ?',
        mode: 'decompose',
        primaryNumber: 39,
        highlightPlace: 'ones',
        expectedResult: 39,
        chartTitle: 'Ghép 30 và 9',
        chartHint: '3 chục thêm 9 đơn vị',
        actionPrompt: 'Gộp 3 bó chục với 9 đơn vị.',
        interactiveRule: '30 + 9 = 39',
        guidedLatexSteps: ['\\text{Kết quả} = 30 \\;?\\; 9', '\\text{Đáp số} = ?'],
        fullLatexSteps: ['30 + 9 = 39'],
        hint: '3 chục và 9 đơn vị là 39.',
        explanation: ['30 + 9 = 39.'],
        distractors: [93, 29, 49],
      }),
      makePlaceValueInfoQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Số 100 gồm bao nhiêu chục?',
        mode: 'decompose',
        primaryNumber: 100,
        highlightPlace: 'tens',
        expectedResult: 10,
        unit: 'chục',
        chartTitle: 'Cấu tạo số 100',
        chartHint: 'Đếm số bó chục để được 100',
        actionPrompt: 'Xếp đủ các bó 10 để tạo thành 100.',
        interactiveRule: '10 bó chục = 100',
        guidedLatexSteps: ['100 = ? \\text{ chục}'],
        fullLatexSteps: ['100 = 10\\text{ chục}'],
        hint: '10 chục bằng 1 trăm (100).',
        explanation: ['Mỗi chục bằng 10, 10 chục bằng 100.'],
        distractors: [1, 100, 9],
      }),
      makePlaceValueInfoQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Một hộp có 6 chục viên phấn và 4 viên phấn lẻ. Hỏi trong hộp có tất cả bao nhiêu viên phấn?',
        mode: 'decompose',
        primaryNumber: 64,
        highlightPlace: 'ones',
        expectedResult: 64,
        unit: 'viên phấn',
        chartTitle: 'Đếm số viên phấn trong hộp',
        chartHint: '6 chục = 60, thêm 4 viên lẻ',
        actionPrompt: 'Gộp 6 bó chục viên phấn và 4 viên phấn lẻ.',
        interactiveRule: '60 + 4 = 64',
        guidedLatexSteps: ['\\text{Số viên phấn} = 60 \\;?\\; 4', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['60 + 4 = 64\\text{ viên phấn}'],
        hint: '6 chục là 60, cộng thêm 4 viên lẻ.',
        explanation: ['6 chục = 60 viên phấn.', '60 + 4 = 64 viên phấn.'],
        distractors: [46, 60, 74],
      }),
      makePlaceValueInfoQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Từ hai thẻ số 3 và 8, hãy lập số lớn nhất có 2 chữ số khác nhau.',
        mode: 'build_number',
        primaryNumber: 83,
        digitCards: [3, 8],
        highlightPlace: 'tens',
        expectedResult: 83,
        chartTitle: 'Lập số lớn nhất từ thẻ 3 và 8',
        chartHint: 'Đặt chữ số lớn hơn ở hàng chục',
        actionPrompt: 'Chọn thẻ lớn hơn đặt vào cột Hàng chục để được số lớn nhất.',
        interactiveRule: 'Chữ số hàng chục càng lớn thì số càng lớn',
        guidedLatexSteps: ['\\text{Số lớn nhất từ } 3, 8 = ?'],
        fullLatexSteps: ['8 > 3 \\Rightarrow \\text{Số lớn nhất là } 83'],
        hint: 'So sánh 3 và 8: vì 8 > 3 nên đặt 8 ở hàng chục.',
        explanation: ['Hai số lập được là 38 và 83.', 'Vì 83 > 38 nên số lớn nhất là 83.'],
        distractors: [38, 88, 33],
      }),
      makePlaceValueInfoQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tìm số có 2 chữ số, biết chữ số hàng chục là 5 và chữ số hàng đơn vị lớn hơn chữ số hàng chục 3 đơn vị.',
        mode: 'build_number',
        primaryNumber: 58,
        digitCards: [5, 8],
        highlightPlace: 'ones',
        expectedResult: 58,
        chartTitle: 'Tìm số có 2 chữ số theo điều kiện',
        chartHint: 'Hàng chục là 5, hàng đơn vị lớn hơn 5 là 3',
        actionPrompt: 'Tìm chữ số hàng đơn vị trước, rồi ghép với hàng chục 5.',
        interactiveRule: 'Hàng đơn vị = 5 + 3',
        guidedLatexSteps: ['\\text{Hàng đơn vị} = 5 \\;?\\; 3', '\\text{Số cần tìm} = ?'],
        fullLatexSteps: ['5 + 3 = 8', '\\text{Số cần tìm là } 58'],
        hint: 'Chữ số hàng đơn vị là 5 + 3 = 8.',
        explanation: ['Chữ số hàng chục là 5.', 'Chữ số hàng đơn vị là 5 + 3 = 8.', 'Số cần tìm là 58.'],
        distractors: [53, 85, 52],
      }),
    ];
  }

  if (day === 2) {
    // NGÀY 2: So sánh số, thứ tự trên trục số & Số liền trước – Số liền sau phạm vi 100
    return [
      makeSequenceQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Số liền sau của số 49 là số nào?',
        terms: [47, 48, 49, 50, 51],
        missingIndex: 3,
        stepLabel: '+1',
        ruleHint: 'Số liền sau hơn số đã cho 1 đơn vị',
        hint: 'Đếm tiếp 1 đơn vị sau 49 là 50.',
        explanation: ['Số liền sau của 49 là 49 + 1 = 50.'],
        distractors: [48, 51, 40],
      }),
      makeSequenceQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Số liền trước của số 70 là số nào?',
        terms: [68, 69, 70, 71, 72],
        missingIndex: 1,
        stepLabel: '+1',
        ruleHint: 'Số liền trước kém số đã cho 1 đơn vị',
        hint: 'Lùi lại 1 đơn vị từ 70 được 69.',
        explanation: ['Số liền trước của 70 là 70 − 1 = 69.'],
        distractors: [71, 60, 68],
      }),
      makePlaceValueInfoQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Trong hai số 67 và 76, số nào lớn hơn?',
        mode: 'compare',
        primaryNumber: 67,
        secondaryNumber: 76,
        highlightPlace: 'tens',
        expectedResult: 76,
        chartTitle: 'So sánh 67 và 76 trên bảng Chục – Đơn vị',
        chartHint: 'So sánh hàng chục trước: 6 chục và 7 chục',
        actionPrompt: 'So sánh chữ số hàng chục của 67 và 76.',
        interactiveRule: '7 chục > 6 chục nên 76 > 67',
        guidedLatexSteps: ['\\text{So sánh } 67 \\text{ và } 76 \\Rightarrow \\text{Số lớn hơn} = ?'],
        fullLatexSteps: ['7\\text{ chục} > 6\\text{ chục} \\Rightarrow 76 > 67'],
        hint: 'So sánh hàng chục: 7 > 6 nên 76 lớn hơn 67.',
        explanation: ['Số 67 có 6 chục, số 76 có 7 chục.', 'Vì 7 > 6 nên 76 lớn hơn 67.'],
        distractors: [67, 70, 60],
      }),
      makeSequenceQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Điền số còn thiếu trên trục số đếm cách 5: 35, 40, 45, ?, 55',
        terms: [35, 40, 45, 50, 55],
        missingIndex: 3,
        stepLabel: '+5',
        ruleHint: 'Mỗi vạch trên trục số tăng thêm 5 đơn vị',
        hint: 'Từ 45 cộng thêm 5 để tìm số tiếp theo.',
        explanation: ['Quy luật: cộng thêm 5.', '45 + 5 = 50.'],
        distractors: [46, 51, 60],
      }),
      makeLengthChartQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Bốn bạn Lan, Minh, Hoa, Nam lần lượt có 54, 62, 48, 59 nhãn vở. Hỏi bạn có nhiều nhãn vở nhất có bao nhiêu nhãn vở?',
        title: 'So sánh số nhãn vở của 4 bạn',
        items: [
          { label: 'Lan', value: 54, color: '#0284C7' },
          { label: 'Minh', value: 62, color: '#10B981' },
          { label: 'Hoa', value: 48, color: '#F59E0B' },
          { label: 'Nam', value: 59, color: '#8B5CF6' },
        ],
        unit: 'nhãn vở',
        operation: 'chart_target_value',
        operands: [54, 62, 48, 59],
        expectedNumericResult: 62,
        guidedLatexSteps: ['\\text{Số lớn nhất trong } 54, 62, 48, 59 = ?'],
        fullLatexSteps: ['62 > 59 > 54 > 48 \\Rightarrow 62\\text{ nhãn vở}'],
        actionPrompt: 'Quan sát cột cao nhất trên biểu đồ so sánh.',
        interactiveRule: 'Cột có hàng chục lớn nhất là 62',
        hint: 'So sánh chữ số hàng chục: 6 chục (62) lớn hơn 5 chục và 4 chục.',
        explanation: ['62 > 59 > 54 > 48.', 'Bạn Minh có nhiều nhất: 62 nhãn vở.'],
        distractors: [59, 54, 48],
      }),
      makeSequenceQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Số liền trước của số 100 là số nào?',
        terms: [97, 98, 99, 100],
        missingIndex: 2,
        stepLabel: '+1',
        ruleHint: 'Lùi 1 đơn vị từ 100',
        hint: '100 bớt đi 1 đơn vị còn 99.',
        explanation: ['Số liền trước của 100 là 100 − 1 = 99.'],
        distractors: [90, 98, 101],
      }),
      makeSequenceQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Điền số thích hợp vào chỗ trống trên trục số: 82, 84, 86, ?, 90',
        terms: [82, 84, 86, 88, 90],
        missingIndex: 3,
        stepLabel: '+2',
        ruleHint: 'Dãy số chẵn tăng dần thêm 2 đơn vị',
        hint: '86 cộng thêm 2 bằng bao nhiêu?',
        explanation: ['Mỗi số hơn số trước 2 đơn vị.', '86 + 2 = 88.'],
        distractors: [87, 89, 85],
      }),
      makePlaceValueInfoQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Trong các số 83, 89, 81, 86, số bé nhất là số nào?',
        mode: 'compare',
        primaryNumber: 81,
        secondaryNumber: 83,
        highlightPlace: 'ones',
        expectedResult: 81,
        chartTitle: 'So sánh các số cùng có 8 chục',
        chartHint: 'Cùng 8 chục -> so sánh chữ số hàng đơn vị',
        actionPrompt: 'Khi hàng chục bằng nhau (đều là 8), so sánh hàng đơn vị.',
        interactiveRule: '1 < 3 < 6 < 9 nên 81 bé nhất',
        guidedLatexSteps: ['\\text{Số bé nhất trong } 83, 89, 81, 86 = ?'],
        fullLatexSteps: ['81 < 83 < 86 < 89 \\Rightarrow 81'],
        hint: 'Cả bốn số đều có 8 chục, chọn số có chữ số hàng đơn vị bé nhất.',
        explanation: ['So sánh hàng đơn vị: 1 < 3 < 6 < 9.', 'Vậy số bé nhất là 81.'],
        distractors: [83, 86, 89],
      }),
      makeSequenceQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Điền số còn thiếu vào dãy số giảm dần: 90, 80, ?, 60, 50',
        terms: [90, 80, 70, 60, 50],
        missingIndex: 2,
        stepLabel: '-10',
        ruleHint: 'Mỗi bước giảm đi 1 chục (10 đơn vị)',
        hint: '80 bớt đi 1 chục còn bao nhiêu?',
        explanation: ['Quy luật: giảm 10 mỗi bước.', '80 − 10 = 70.'],
        distractors: [75, 65, 85],
      }),
      makeSequenceQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Số liền sau của số bé nhất có 2 chữ số giống nhau là số nào?',
        terms: [10, 11, 12, 13],
        missingIndex: 2,
        stepLabel: '+1',
        ruleHint: 'Tìm số bé nhất có 2 chữ số giống nhau rồi cộng 1',
        hint: 'Số bé nhất có 2 chữ số giống nhau là 11.',
        explanation: ['Số bé nhất có 2 chữ số giống nhau là 11.', 'Số liền sau của 11 là 11 + 1 = 12.'],
        distractors: [11, 10, 22],
      }),
      makeSequenceQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Số tròn chục liền sau của số 54 là số nào?',
        terms: [40, 50, 60, 70],
        missingIndex: 2,
        stepLabel: '+10',
        ruleHint: '54 nằm giữa 50 và 60 trên trục số',
        hint: 'Các số tròn chục liên tiếp quanh 54 là 50 và 60.',
        explanation: ['50 < 54 < 60.', 'Số tròn chục liền sau của 54 là 60.'],
        distractors: [50, 55, 70],
      }),
    ];
  }

  if (day === 3) {
    // NGÀY 3: Số hạng – Tổng & Tính chất giao hoán, cộng không nhớ mở rộng
    return [
      makePlaceValueAddSubQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính tổng khi biết hai số hạng là 24 và 35.',
        a: 24,
        b: 35,
        operation: 'add',
        labelA: 'Số hạng 1',
        labelB: 'Số hạng 2',
        hint: 'Tổng = Số hạng + Số hạng. Cộng đơn vị 4 + 5 = 9, chục 2 + 3 = 5.',
        explanation: ['4 + 5 = 9 (đơn vị).', '2 + 3 = 5 (chục).', 'Tổng là 24 + 35 = 59.'],
        distractors: [49, 69, 58],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính tổng của hai số hạng 42 và 30.',
        a: 42,
        b: 30,
        operation: 'add',
        labelA: 'Số hạng 1',
        labelB: 'Số hạng 2',
        highlightPlace: 'tens',
        hint: '30 là 3 chục, cộng vào 4 chục được 7 chục, giữ nguyên 2 đơn vị.',
        explanation: ['42 + 30 = 72.'],
        distractors: [45, 62, 82],
      }),
      makePartWholeQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Hai số hạng lần lượt là 31 và 46. Hỏi tổng của chúng bằng bao nhiêu?',
        labelA: 'Số hạng 1',
        labelB: 'Số hạng 2',
        wholeLabel: 'Tổng',
        valA: 31,
        valB: 46,
        unknown: 'total',
        unit: '',
        iconA: '🟦',
        iconB: '🟨',
        hint: 'Gộp hai thanh số hạng 31 và 46 lại để tìm Tổng.',
        explanation: ['Tổng = 31 + 46 = 77.'],
        distractors: [67, 87, 76],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Biết 34 + 25 = 59. Theo tính chất giao hoán, 25 + 34 bằng bao nhiêu?',
        a: 25,
        b: 34,
        operation: 'add',
        labelA: 'Số hạng 1',
        labelB: 'Số hạng 2',
        chartTitle: 'Tính chất giao hoán của phép cộng',
        chartHint: 'Đổi chỗ các số hạng trong một tổng thì tổng không thay đổi',
        hint: 'Khi đổi chỗ hai số hạng, tổng vẫn giữ nguyên.',
        explanation: ['Vì 34 + 25 = 59 nên 25 + 34 = 59.'],
        distractors: [49, 69, 58],
      }),
      makePartWholeQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tổ 1 trồng được 23 cây xanh, tổ 2 trồng được 35 cây xanh. Hỏi cả hai tổ trồng được tổng cộng bao nhiêu cây xanh?',
        labelA: 'Tổ 1',
        labelB: 'Tổ 2',
        wholeLabel: 'Cả hai tổ',
        valA: 23,
        valB: 35,
        unknown: 'total',
        unit: 'cây',
        iconA: '🌱',
        iconB: '🌳',
        hint: 'Cả hai tổ là tổng của 23 cây và 35 cây.',
        explanation: ['Số cây cả hai tổ trồng được: 23 + 35 = 58 cây.'],
        distractors: [48, 68, 57],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính tổng của 53 và 46.',
        a: 53,
        b: 46,
        operation: 'add',
        hint: '3 + 6 = 9; 5 + 4 = 9.',
        explanation: ['53 + 46 = 99.'],
        distractors: [89, 98, 96],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính tổng khi biết số hạng thứ nhất là 61 và số hạng thứ hai là 28.',
        a: 61,
        b: 28,
        operation: 'add',
        hint: '1 + 8 = 9; 6 + 2 = 8.',
        explanation: ['61 + 28 = 89.'],
        distractors: [79, 99, 88],
      }),
      makePartWholeQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Bác Hùng thu hoạch được 42 kg cam buổi sáng và 37 kg cam buổi chiều. Hỏi cả ngày bác Hùng thu hoạch được bao nhiêu kg cam?',
        labelA: 'Buổi sáng',
        labelB: 'Buổi chiều',
        wholeLabel: 'Cả ngày',
        valA: 42,
        valB: 37,
        unknown: 'total',
        unit: 'kg',
        iconA: '🍊',
        iconB: '🧺',
        hint: 'Lấy số cam buổi sáng cộng với số cam buổi chiều.',
        explanation: ['42 + 37 = 79 kg cam.'],
        distractors: [69, 89, 78],
      }),
      makeTwoStepQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính tổng của ba số hạng: 20 + 34 + 15 = ?',
        labels: ['Số hạng 1', 'Số hạng 2', 'Số hạng 3'],
        values: [20, 34, 15],
        unknown: 'total',
        icons: ['🟦', '🟨', '🟩'],
        wholeLabel: 'Tổng 3 số',
        unit: '',
        hint: 'Cộng lần lượt: 20 + 34 = 54, rồi 54 + 15.',
        explanation: ['20 + 34 = 54.', '54 + 15 = 69.'],
        distractors: [59, 79, 68],
      }),
      makePartWholeQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tổng của hai số là 87. Biết một số hạng là 32, tìm số hạng còn lại.',
        labelA: 'Đã biết',
        labelB: 'Còn lại',
        wholeLabel: 'Tổng',
        valA: 32,
        valB: 55,
        unknown: 'partB',
        unit: '',
        iconA: '🟦',
        iconB: '❓',
        hint: 'Muốn tìm số hạng chưa biết, lấy Tổng trừ đi số hạng đã biết.',
        explanation: ['Số hạng còn lại = 87 − 32 = 55.'],
        distractors: [45, 65, 54],
      }),
      makePartWholeQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tìm tổng của số lớn nhất có 1 chữ số và số tròn chục lớn thứ hai trong phạm vi 100 (số 80).',
        labelA: 'Số lớn nhất 1 chữ số',
        labelB: 'Số 80',
        wholeLabel: 'Tổng',
        valA: 9,
        valB: 80,
        unknown: 'total',
        unit: '',
        iconA: '9️⃣',
        iconB: '🟦',
        hint: 'Số lớn nhất có 1 chữ số là 9. Tính 9 + 80.',
        explanation: ['Số lớn nhất có 1 chữ số là 9.', 'Tổng = 9 + 80 = 89.'],
        distractors: [90, 98, 79],
      }),
    ];
  }

  // NGÀY 4: Số bị trừ – Số trừ – Hiệu & Mối quan hệ cộng – trừ
  return [
    makePlaceValueAddSubQuestion({
      id: qid(1),
      stage: 'warmup',
      skillDomain: domain,
      prompt: 'Tính hiệu khi biết số bị trừ là 68 và số trừ là 23.',
      a: 68,
      b: 23,
      operation: 'subtract',
      labelA: 'Số bị trừ',
      labelB: 'Số trừ',
      hint: 'Hiệu = Số bị trừ − Số trừ. Trừ đơn vị 8 − 3 = 5, chục 6 − 2 = 4.',
      explanation: ['68 − 23 = 45.'],
      distractors: [35, 55, 44],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(2),
      stage: 'warmup',
      skillDomain: domain,
      prompt: 'Tính hiệu của 79 và 40.',
      a: 79,
      b: 40,
      operation: 'subtract',
      labelA: 'Số bị trừ',
      labelB: 'Số trừ',
      highlightPlace: 'tens',
      hint: '7 chục trừ 4 chục còn 3 chục, giữ nguyên 9 đơn vị.',
      explanation: ['79 − 40 = 39.'],
      distractors: [29, 49, 30],
    }),
    makePartWholeQuestion({
      id: qid(3),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Trong phép trừ 85 − 32 = ?, số bị trừ là 85, số trừ là 32. Hiệu bằng bao nhiêu?',
      labelA: 'Số trừ',
      labelB: 'Hiệu',
      wholeLabel: 'Số bị trừ',
      valA: 32,
      valB: 53,
      unknown: 'partB',
      unit: '',
      iconA: '🟨',
      iconB: '❓',
      hint: 'Lấy toàn thể (Số bị trừ 85) bớt đi phần đã biết (Số trừ 32).',
      explanation: ['85 − 32 = 53.'],
      distractors: [43, 63, 52],
    }),
    makePartWholeQuestion({
      id: qid(4),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Từ phép cộng 34 + 45 = 79, hãy suy ra ngay kết quả của phép trừ 79 − 34.',
      labelA: 'Số hạng 1',
      labelB: 'Số hạng 2',
      wholeLabel: 'Tổng',
      valA: 34,
      valB: 45,
      unknown: 'partB',
      unit: '',
      iconA: '🟦',
      iconB: '❓',
      hint: 'Lấy Tổng trừ đi một số hạng thì được số hạng kia.',
      explanation: ['Vì 34 + 45 = 79 nên 79 − 34 = 45.'],
      distractors: [35, 55, 44],
    }),
    makePartWholeQuestion({
      id: qid(5),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Bãi đỗ xe có 67 ô tô. Có 25 ô tô rời bãi. Hỏi trong bãi còn lại bao nhiêu ô tô?',
      labelA: 'Rời bãi',
      labelB: 'Còn lại',
      wholeLabel: 'Ban đầu',
      valA: 25,
      valB: 42,
      unknown: 'partB',
      unit: 'ô tô',
      iconA: '🚗',
      iconB: '🚙',
      hint: 'Số ô tô còn lại = Ban đầu − Số ô tô rời bãi.',
      explanation: ['67 − 25 = 42 ô tô.'],
      distractors: [32, 52, 41],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(6),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tìm hiệu khi biết số bị trừ là 96 và số trừ là 54.',
      a: 96,
      b: 54,
      operation: 'subtract',
      hint: '6 − 4 = 2; 9 − 5 = 4.',
      explanation: ['96 − 54 = 42.'],
      distractors: [32, 52, 44],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(7),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 88 − 62 = ?',
      a: 88,
      b: 62,
      operation: 'subtract',
      hint: '8 − 2 = 6; 8 − 6 = 2.',
      explanation: ['88 − 62 = 26.'],
      distractors: [16, 36, 24],
    }),
    makePartWholeQuestion({
      id: qid(8),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Hiệu của hai số là 35, số trừ là 24. Hỏi số bị trừ bằng bao nhiêu?',
      labelA: 'Số trừ',
      labelB: 'Hiệu',
      wholeLabel: 'Số bị trừ',
      valA: 24,
      valB: 35,
      unknown: 'total',
      unit: '',
      iconA: '🟨',
      iconB: '🟦',
      hint: 'Số bị trừ là toàn thể, bằng Hiệu cộng với Số trừ.',
      explanation: ['Số bị trừ = 35 + 24 = 59.'],
      distractors: [11, 49, 69],
    }),
    makeTwoStepQuestion({
      id: qid(9),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 98 − 32 − 24 = ?',
      labels: ['Trừ lần 1', 'Trừ lần 2', 'Còn lại'],
      values: [32, 24, 42],
      unknown: 'third',
      icons: ['🟨', '🟧', '🟦'],
      wholeLabel: 'Ban đầu',
      unit: '',
      hint: '98 − 32 = 66, rồi lấy 66 − 24.',
      explanation: ['98 − 32 = 66.', '66 − 24 = 42.'],
      distractors: [32, 52, 44],
    }),
    makePartWholeQuestion({
      id: qid(10),
      stage: 'challenge',
      skillDomain: domain,
      prompt: 'Biết số bị trừ là 78 và hiệu là 43. Tìm số trừ.',
      labelA: 'Số trừ',
      labelB: 'Hiệu',
      wholeLabel: 'Số bị trừ',
      valA: 35,
      valB: 43,
      unknown: 'partA',
      unit: '',
      iconA: '❓',
      iconB: '🟦',
      hint: 'Số trừ = Số bị trừ − Hiệu.',
      explanation: ['Số trừ = 78 − 43 = 35.'],
      distractors: [25, 45, 34],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(11),
      stage: 'challenge',
      skillDomain: domain,
      prompt: 'Tính hiệu của số lớn nhất có 2 chữ số và số bé nhất có 2 chữ số.',
      a: 99,
      b: 10,
      operation: 'subtract',
      labelA: 'Số lớn nhất 2 chữ số',
      labelB: 'Số bé nhất 2 chữ số',
      hint: 'Số lớn nhất có 2 chữ số là 99, số bé nhất có 2 chữ số là 10.',
      explanation: ['99 − 10 = 89.'],
      distractors: [88, 90, 79],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): PHÉP CỘNG CÓ NHỚ QUA 10 (MAKE 10)
// & CỘNG SỐ CÓ 2 CHỮ SỐ CÓ NHỚ TRONG PHẠM VI 100
// ============================================================================

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const domain: InMonthSkillDomain = 'bar_model';
  const qid = (n: number) => `g2s1-d${day}-q${n}`;

  if (day === 6) {
    // NGÀY 6: Phép cộng qua 10 — Chiến lược Make 10 (9+, 8+)
    return [
      makePartWholeQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính nhẩm theo cách gộp cho đủ 10: 9 + 4 = ?',
        labelA: '9',
        labelB: '4',
        wholeLabel: 'Tổng',
        valA: 9,
        valB: 4,
        unknown: 'total',
        unit: '',
        iconA: '🔵',
        iconB: '🟡',
        title: 'Chiến lược Make 10: 9 + 4',
        actionPrompt: 'Tách 4 thành 1 và 3 -> 9 + 1 = 10, 10 + 3 = 13.',
        hint: '9 cần thêm 1 để tròn 10. Tách 4 = 1 + 3.',
        explanation: ['9 + 1 = 10.', '10 + 3 = 13. Vậy 9 + 4 = 13.'],
        distractors: [12, 14, 15],
      }),
      makePartWholeQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính nhẩm theo cách gộp cho đủ 10: 8 + 5 = ?',
        labelA: '8',
        labelB: '5',
        wholeLabel: 'Tổng',
        valA: 8,
        valB: 5,
        unknown: 'total',
        unit: '',
        iconA: '🔵',
        iconB: '🟡',
        title: 'Chiến lược Make 10: 8 + 5',
        actionPrompt: 'Tách 5 thành 2 và 3 -> 8 + 2 = 10, 10 + 3 = 13.',
        hint: '8 cần thêm 2 để tròn 10. Tách 5 = 2 + 3.',
        explanation: ['8 + 2 = 10.', '10 + 3 = 13. Vậy 8 + 5 = 13.'],
        distractors: [12, 14, 11],
      }),
      makePartWholeQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Trên cành có 9 con chim, có thêm 7 con chim bay tới. Hỏi trên cành có tất cả bao nhiêu con chim?',
        labelA: 'Ban đầu',
        labelB: 'Bay tới',
        wholeLabel: 'Tất cả',
        valA: 9,
        valB: 7,
        unknown: 'total',
        unit: 'con chim',
        iconA: '🐦',
        iconB: '🐤',
        title: 'Make 10 trong bài toán: 9 + 7',
        actionPrompt: 'Tách 7 = 1 + 6 để gộp 9 + 1 = 10, rồi cộng 6.',
        hint: '9 + 1 = 10, còn lại 6 -> 10 + 6 = 16.',
        explanation: ['9 + 7 = 9 + 1 + 6 = 10 + 6 = 16 con chim.'],
        distractors: [15, 17, 14],
      }),
      makePartWholeQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Khay trên có 8 quả trứng, khay dưới có 7 quả trứng. Hỏi cả hai khay có tất cả bao nhiêu quả trứng?',
        labelA: 'Khay trên',
        labelB: 'Khay dưới',
        wholeLabel: 'Cả hai khay',
        valA: 8,
        valB: 7,
        unknown: 'total',
        unit: 'quả trứng',
        iconA: '🥚',
        iconB: '🧺',
        title: 'Make 10 trong bài toán: 8 + 7',
        actionPrompt: 'Tách 7 = 2 + 5 để gộp 8 + 2 = 10, rồi cộng 5.',
        hint: '8 + 2 = 10, 10 + 5 = 15.',
        explanation: ['8 + 7 = 8 + 2 + 5 = 15 quả trứng.'],
        distractors: [14, 16, 13],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính nhẩm: 9 + 8 = ?',
        a: 9,
        b: 8,
        operation: 'add',
        hint: '9 + 1 = 10, 10 + 7 = 17.',
        explanation: ['9 + 8 = 9 + 1 + 7 = 17.'],
        distractors: [16, 18, 15],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 9 + 6 = ?',
        a: 9,
        b: 6,
        operation: 'add',
        hint: 'Tách 6 = 1 + 5 -> 9 + 1 + 5 = 15.',
        explanation: ['9 + 6 = 15.'],
        distractors: [14, 16, 13],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 8 + 6 = ?',
        a: 8,
        b: 6,
        operation: 'add',
        hint: 'Tách 6 = 2 + 4 -> 8 + 2 + 4 = 14.',
        explanation: ['8 + 6 = 14.'],
        distractors: [13, 15, 12],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 8 + 9 = ?',
        a: 8,
        b: 9,
        operation: 'add',
        hint: '8 + 2 = 10, 10 + 7 = 17.',
        explanation: ['8 + 9 = 17.'],
        distractors: [16, 18, 15],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 9 + 9 = ?',
        a: 9,
        b: 9,
        operation: 'add',
        hint: '9 + 1 = 10, 10 + 8 = 18.',
        explanation: ['9 + 9 = 18.'],
        distractors: [17, 19, 16],
      }),
      makeTwoStepQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tính nhanh: 9 + 5 + 1 = ?',
        labels: ['Số 1', 'Số 2', 'Số 3'],
        values: [9, 5, 1],
        unknown: 'total',
        icons: ['9️⃣', '5️⃣', '1️⃣'],
        wholeLabel: 'Tổng',
        unit: '',
        hint: 'Gộp 9 + 1 = 10 trước, rồi cộng thêm 5.',
        explanation: ['9 + 1 = 10.', '10 + 5 = 15.'],
        distractors: [14, 16, 13],
      }),
      makeTwoStepQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tính nhanh: 8 + 7 + 2 = ?',
        labels: ['Số 1', 'Số 2', 'Số 3'],
        values: [8, 7, 2],
        unknown: 'total',
        icons: ['8️⃣', '7️⃣', '2️⃣'],
        wholeLabel: 'Tổng',
        unit: '',
        hint: 'Gộp 8 + 2 = 10 trước, rồi cộng 7.',
        explanation: ['8 + 2 = 10.', '10 + 7 = 17.'],
        distractors: [16, 18, 15],
      }),
    ];
  }

  if (day === 7) {
    // NGÀY 7: Make 10 mở rộng (7+, 6+, 5+) & Cộng số 2 chữ số với số 1 chữ số có nhớ
    return [
      makePartWholeQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính nhẩm bằng cách gộp cho đủ 10: 7 + 5 = ?',
        labelA: '7',
        labelB: '5',
        wholeLabel: 'Tổng',
        valA: 7,
        valB: 5,
        unknown: 'total',
        unit: '',
        iconA: '🔵',
        iconB: '🟡',
        title: 'Chiến lược Make 10: 7 + 5',
        actionPrompt: 'Tách 5 = 3 + 2 -> 7 + 3 = 10, 10 + 2 = 12.',
        hint: '7 cần thêm 3 để tròn 10.',
        explanation: ['7 + 3 = 10.', '10 + 2 = 12.'],
        distractors: [11, 13, 14],
      }),
      makePartWholeQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính nhẩm: 6 + 7 = ?',
        labelA: '6',
        labelB: '7',
        wholeLabel: 'Tổng',
        valA: 6,
        valB: 7,
        unknown: 'total',
        unit: '',
        iconA: '🔵',
        iconB: '🟡',
        title: 'Chiến lược Make 10: 6 + 7',
        actionPrompt: 'Tách 7 = 4 + 3 -> 6 + 4 = 10, 10 + 3 = 13.',
        hint: '6 + 4 = 10, còn 3 -> 10 + 3 = 13.',
        explanation: ['6 + 7 = 6 + 4 + 3 = 13.'],
        distractors: [12, 14, 15],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính nhẩm qua chục tròn: 28 + 5 = ?',
        a: 28,
        b: 5,
        operation: 'add',
        hint: 'Tách 5 = 2 + 3. 28 + 2 = 30, rồi 30 + 3 = 33.',
        explanation: ['28 + 2 = 30.', '30 + 3 = 33.'],
        distractors: [32, 34, 23],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính: 47 + 6 = ?',
        a: 47,
        b: 6,
        operation: 'add',
        hint: '7 + 6 = 13, viết 3 nhớ 1 sang hàng chục: 4 + 1 = 5.',
        explanation: ['47 + 3 = 50.', '50 + 3 = 53.'],
        distractors: [43, 52, 54],
      }),
      makePartWholeQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Lọ hoa có 39 bông hoa hồng, mẹ cắm thêm 8 bông nữa. Hỏi lọ hoa có tất cả bao nhiêu bông hoa?',
        labelA: 'Ban đầu',
        labelB: 'Cắm thêm',
        wholeLabel: 'Tất cả',
        valA: 39,
        valB: 8,
        unknown: 'total',
        unit: 'bông hoa',
        iconA: '🌹',
        iconB: '🌷',
        hint: '39 + 1 = 40, còn 7 -> 40 + 7 = 47.',
        explanation: ['39 + 8 = 47 bông hoa.'],
        distractors: [46, 48, 37],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 56 + 8 = ?',
        a: 56,
        b: 8,
        operation: 'add',
        hint: '6 + 8 = 14, viết 4 nhớ 1: 5 + 1 = 6.',
        explanation: ['56 + 8 = 64.'],
        distractors: [54, 63, 65],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 65 + 7 = ?',
        a: 65,
        b: 7,
        operation: 'add',
        hint: '65 + 5 = 70, 70 + 2 = 72.',
        explanation: ['65 + 7 = 72.'],
        distractors: [62, 71, 73],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 74 + 9 = ?',
        a: 74,
        b: 9,
        operation: 'add',
        hint: '4 + 9 = 13, viết 3 nhớ 1: 7 + 1 = 8.',
        explanation: ['74 + 9 = 83.'],
        distractors: [73, 82, 84],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 86 + 7 = ?',
        a: 86,
        b: 7,
        operation: 'add',
        hint: '86 + 4 = 90, 90 + 3 = 93.',
        explanation: ['86 + 7 = 93.'],
        distractors: [83, 92, 94],
      }),
      makeSequenceQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Điền số tiếp theo vào dãy số cộng thêm 7: 16, 23, 30, ?, 44',
        terms: [16, 23, 30, 37, 44],
        missingIndex: 3,
        stepLabel: '+7',
        ruleHint: 'Mỗi số tăng thêm 7 đơn vị',
        hint: '30 + 7 = 37.',
        explanation: ['Quy luật: cộng thêm 7.', '30 + 7 = 37.'],
        distractors: [36, 38, 35],
      }),
      makeTwoStepQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tính nhanh: 27 + 8 + 3 = ?',
        labels: ['Số 1', 'Số 2', 'Số 3'],
        values: [27, 8, 3],
        unknown: 'total',
        icons: ['🟦', '🟨', '🟩'],
        wholeLabel: 'Tổng',
        unit: '',
        hint: 'Gộp 27 + 3 = 30 trước, rồi cộng 8.',
        explanation: ['27 + 3 = 30.', '30 + 8 = 38.'],
        distractors: [37, 39, 28],
      }),
    ];
  }

  if (day === 8) {
    // NGÀY 8: Cộng số có 2 chữ số có nhớ trong phạm vi 100 (đặt tính thẳng cột)
    return [
      makePlaceValueAddSubQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Đặt tính rồi tính: 28 + 15 = ?',
        a: 28,
        b: 15,
        operation: 'add',
        hint: 'Đơn vị: 8 + 5 = 13, viết 3 nhớ 1. Chục: 2 + 1 = 3, thêm 1 bằng 4.',
        explanation: ['8 + 5 = 13 (viết 3 nhớ 1).', '2 + 1 + 1 = 4.', 'Vậy 28 + 15 = 43.'],
        distractors: [33, 42, 53],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Đặt tính rồi tính: 37 + 26 = ?',
        a: 37,
        b: 26,
        operation: 'add',
        hint: '7 + 6 = 13, viết 3 nhớ 1. Chục: 3 + 2 + 1 = 6.',
        explanation: ['7 + 6 = 13 (viết 3 nhớ 1).', '3 + 2 + 1 = 6.', 'Vậy 37 + 26 = 63.'],
        distractors: [53, 62, 73],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính: 49 + 35 = ?',
        a: 49,
        b: 35,
        operation: 'add',
        hint: '9 + 5 = 14, viết 4 nhớ 1. Chục: 4 + 3 + 1 = 8.',
        explanation: ['49 + 35 = 84.'],
        distractors: [74, 83, 85],
      }),
      makePartWholeQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Thư viện tầng 1 có 38 quyển truyện, tầng 2 có 27 quyển truyện. Hỏi cả hai tầng có bao nhiêu quyển truyện?',
        labelA: 'Tầng 1',
        labelB: 'Tầng 2',
        wholeLabel: 'Cả hai tầng',
        valA: 38,
        valB: 27,
        unknown: 'total',
        unit: 'quyển',
        iconA: '📚',
        iconB: '📖',
        hint: '8 + 7 = 15, viết 5 nhớ 1. 3 + 2 + 1 = 6.',
        explanation: ['38 + 27 = 65 quyển truyện.'],
        distractors: [55, 64, 75],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính: 56 + 28 = ?',
        a: 56,
        b: 28,
        operation: 'add',
        hint: '6 + 8 = 14, viết 4 nhớ 1. 5 + 2 + 1 = 8.',
        explanation: ['56 + 28 = 84.'],
        distractors: [74, 83, 94],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 45 + 37 = ?',
        a: 45,
        b: 37,
        operation: 'add',
        hint: '5 + 7 = 12, viết 2 nhớ 1. 4 + 3 + 1 = 8.',
        explanation: ['45 + 37 = 82.'],
        distractors: [72, 81, 92],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 29 + 48 = ?',
        a: 29,
        b: 48,
        operation: 'add',
        hint: '9 + 8 = 17, viết 7 nhớ 1. 2 + 4 + 1 = 7.',
        explanation: ['29 + 48 = 77.'],
        distractors: [67, 76, 87],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 64 + 29 = ?',
        a: 64,
        b: 29,
        operation: 'add',
        hint: '4 + 9 = 13, viết 3 nhớ 1. 6 + 2 + 1 = 9.',
        explanation: ['64 + 29 = 93.'],
        distractors: [83, 92, 94],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 36 + 58 = ?',
        a: 36,
        b: 58,
        operation: 'add',
        hint: '6 + 8 = 14, viết 4 nhớ 1. 3 + 5 + 1 = 9.',
        explanation: ['36 + 58 = 94.'],
        distractors: [84, 93, 95],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tính tổng có kết quả tròn trăm: 64 + 36 = ?',
        a: 64,
        b: 36,
        operation: 'add',
        hint: '4 + 6 = 10, viết 0 nhớ 1. 6 + 3 + 1 = 10.',
        explanation: ['64 + 36 = 100.'],
        distractors: [90, 99, 80],
      }),
      makePartWholeQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Một cửa hàng bán 47 kg gạo tẻ và 38 kg gạo nếp. Hỏi cửa hàng đã bán tất cả bao nhiêu kg gạo?',
        labelA: 'Gạo tẻ',
        labelB: 'Gạo nếp',
        wholeLabel: 'Tổng số gạo',
        valA: 47,
        valB: 38,
        unknown: 'total',
        unit: 'kg',
        iconA: '🍚',
        iconB: '🌾',
        hint: '7 + 8 = 15 (viết 5 nhớ 1); 4 + 3 + 1 = 8.',
        explanation: ['47 + 38 = 85 kg gạo.'],
        distractors: [75, 84, 95],
      }),
    ];
  }

  // NGÀY 9: Luyện tập tổng hợp phép cộng có nhớ & cộng đến 100
  return [
    makePlaceValueAddSubQuestion({
      id: qid(1),
      stage: 'warmup',
      skillDomain: domain,
      prompt: 'Tính nhanh: 48 + 12 = ?',
      a: 48,
      b: 12,
      operation: 'add',
      hint: '8 + 2 = 10, viết 0 nhớ 1. 4 + 1 + 1 = 6.',
      explanation: ['48 + 12 = 60.'],
      distractors: [50, 70, 58],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(2),
      stage: 'warmup',
      skillDomain: domain,
      prompt: 'Tính nhanh: 55 + 25 = ?',
      a: 55,
      b: 25,
      operation: 'add',
      hint: '5 + 5 = 10, viết 0 nhớ 1. 5 + 2 + 1 = 8.',
      explanation: ['55 + 25 = 80.'],
      distractors: [70, 90, 75],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(3),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Tính tổng: 73 + 27 = ?',
      a: 73,
      b: 27,
      operation: 'add',
      hint: '3 + 7 = 10, viết 0 nhớ 1. 7 + 2 + 1 = 10.',
      explanation: ['73 + 27 = 100.'],
      distractors: [90, 99, 80],
    }),
    makePartWholeQuestion({
      id: qid(4),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Xe buýt thứ nhất chở 46 hành khách, xe buýt thứ hai chở 39 hành khách. Hỏi cả hai xe chở bao nhiêu hành khách?',
      labelA: 'Xe 1',
      labelB: 'Xe 2',
      wholeLabel: 'Cả hai xe',
      valA: 46,
      valB: 39,
      unknown: 'total',
      unit: 'hành khách',
      iconA: '🚌',
      iconB: '🚐',
      hint: '6 + 9 = 15, viết 5 nhớ 1. 4 + 3 + 1 = 8.',
      explanation: ['46 + 39 = 85 hành khách.'],
      distractors: [75, 84, 95],
    }),
    makeLengthChartQuestion({
      id: qid(5),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Đoạn đường từ nhà đến trường gồm đoạn thẳng dài 58 m và đoạn rẽ dài 26 m. Hỏi tổng độ dài đoạn đường là bao nhiêu mét?',
      title: 'Tổng độ dài đoạn đường đến trường',
      items: [
        { label: 'Đoạn thẳng', value: 58, color: '#0284C7' },
        { label: 'Đoạn rẽ', value: 26, color: '#F59E0B' },
        { label: 'Tổng cộng', value: 84, color: '#10B981', masked: true },
      ],
      unit: 'm',
      operation: 'chart_target_value',
      operands: [58, 26],
      expectedNumericResult: 84,
      guidedLatexSteps: ['\\text{Tổng độ dài} = 58 \\;?\\; 26', '\\text{Kết quả} = ?'],
      fullLatexSteps: ['58 + 26 = 84\\text{ m}'],
      actionPrompt: 'Cộng độ dài hai đoạn đường 58 m và 26 m.',
      interactiveRule: '58 + 26 = 84 m',
      hint: '8 + 6 = 14 (viết 4 nhớ 1), 5 + 2 + 1 = 8.',
      explanation: ['58 + 26 = 84 m.'],
      distractors: [74, 83, 94],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(6),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 19 + 67 = ?',
      a: 19,
      b: 67,
      operation: 'add',
      hint: '9 + 7 = 16, viết 6 nhớ 1. 1 + 6 + 1 = 8.',
      explanation: ['19 + 67 = 86.'],
      distractors: [76, 85, 96],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(7),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 58 + 39 = ?',
      a: 58,
      b: 39,
      operation: 'add',
      hint: '8 + 9 = 17, viết 7 nhớ 1. 5 + 3 + 1 = 9.',
      explanation: ['58 + 39 = 97.'],
      distractors: [87, 96, 98],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(8),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 28 + 72 = ?',
      a: 28,
      b: 72,
      operation: 'add',
      hint: '8 + 2 = 10, viết 0 nhớ 1. 2 + 7 + 1 = 10.',
      explanation: ['28 + 72 = 100.'],
      distractors: [90, 99, 80],
    }),
    makeTwoStepQuestion({
      id: qid(9),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 28 + 15 + 22 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'],
      values: [28, 15, 22],
      unknown: 'total',
      icons: ['🟦', '🟨', '🟩'],
      wholeLabel: 'Tổng 3 số',
      unit: '',
      hint: 'Gộp 28 + 22 = 50 trước, rồi 50 + 15 = 65.',
      explanation: ['28 + 22 = 50.', '50 + 15 = 65.'],
      distractors: [55, 75, 64],
    }),
    makeTwoStepQuestion({
      id: qid(10),
      stage: 'challenge',
      skillDomain: domain,
      prompt: 'Tính nhanh bằng cách ghép cặp tròn chục: 36 + 29 + 14 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'],
      values: [36, 29, 14],
      unknown: 'total',
      icons: ['🟦', '🟨', '🟩'],
      wholeLabel: 'Tổng',
      unit: '',
      hint: 'Ghép 36 + 14 = 50, rồi lấy 50 + 29.',
      explanation: ['36 + 14 = 50.', '50 + 29 = 79.'],
      distractors: [69, 89, 78],
    }),
    makePartWholeQuestion({
      id: qid(11),
      stage: 'challenge',
      skillDomain: domain,
      prompt: 'Một lớp học có 18 bạn nữ và số bạn nam nhiều hơn số bạn nữ là 5 bạn (tức 23 bạn nam). Hỏi lớp học có tất cả bao nhiêu học sinh?',
      labelA: 'Bạn nữ',
      labelB: 'Bạn nam',
      wholeLabel: 'Cả lớp',
      valA: 18,
      valB: 23,
      unknown: 'total',
      unit: 'học sinh',
      iconA: '👧',
      iconB: '👦',
      hint: 'Cộng 18 bạn nữ và 23 bạn nam.',
      explanation: ['18 + 23 = 41 học sinh.'],
      distractors: [31, 40, 42],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): PHÉP TRỪ CÓ NHỚ QUA 10 (11− .. 18−)
// & TRỪ SỐ CÓ 2 CHỮ SỐ CÓ NHỚ TRONG PHẠM VI 100
// ============================================================================

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const domain: InMonthSkillDomain = 'remainder';
  const qid = (n: number) => `g2s1-d${day}-q${n}`;

  if (day === 11) {
    // NGÀY 11: Phép trừ qua 10 — Tách 10 để trừ (11−, 12−, 13−, 14−)
    return [
      makePartWholeQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính nhẩm bằng cách tách 10: 11 − 4 = ?',
        labelA: 'Bớt đi',
        labelB: 'Còn lại',
        wholeLabel: 'Ban đầu',
        valA: 4,
        valB: 7,
        unknown: 'partB',
        unit: '',
        iconA: '🟨',
        iconB: '🟦',
        title: 'Trừ qua 10: 11 − 4',
        actionPrompt: 'Trừ về 10 trước: 11 − 1 = 10, rồi 10 − 3 = 7.',
        hint: 'Tách 4 = 1 + 3. Lấy 11 − 1 = 10, 10 − 3 = 7.',
        explanation: ['11 − 1 = 10.', '10 − 3 = 7. Vậy 11 − 4 = 7.'],
        distractors: [6, 8, 9],
      }),
      makePartWholeQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính nhẩm: 12 − 5 = ?',
        labelA: 'Bớt đi',
        labelB: 'Còn lại',
        wholeLabel: 'Ban đầu',
        valA: 5,
        valB: 7,
        unknown: 'partB',
        unit: '',
        iconA: '🟨',
        iconB: '🟦',
        title: 'Trừ qua 10: 12 − 5',
        actionPrompt: '12 − 2 = 10, rồi 10 − 3 = 7.',
        hint: 'Tách 5 = 2 + 3. 12 − 2 = 10, 10 − 3 = 7.',
        explanation: ['12 − 5 = 7.'],
        distractors: [6, 8, 9],
      }),
      makePartWholeQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Mẹ mua 13 quả táo, cả nhà ăn hết 6 quả. Hỏi còn lại bao nhiêu quả táo?',
        labelA: 'Đã ăn',
        labelB: 'Còn lại',
        wholeLabel: 'Ban đầu',
        valA: 6,
        valB: 7,
        unknown: 'partB',
        unit: 'quả táo',
        iconA: '🍎',
        iconB: '🍏',
        title: 'Trừ qua 10 trong bài toán: 13 − 6',
        actionPrompt: '13 − 3 = 10, rồi 10 − 3 = 7.',
        hint: 'Tách 6 = 3 + 3 -> 13 − 3 − 3 = 7.',
        explanation: ['13 − 6 = 7 quả táo.'],
        distractors: [6, 8, 9],
      }),
      makePartWholeQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Trên bàn có 14 quyển vở, bạn Lan cất đi 8 quyển. Hỏi trên bàn còn lại bao nhiêu quyển vở?',
        labelA: 'Cất đi',
        labelB: 'Còn lại',
        wholeLabel: 'Ban đầu',
        valA: 8,
        valB: 6,
        unknown: 'partB',
        unit: 'quyển vở',
        iconA: '📘',
        iconB: '📗',
        title: 'Trừ qua 10: 14 − 8',
        actionPrompt: '14 − 4 = 10, rồi 10 − 4 = 6.',
        hint: 'Tách 8 = 4 + 4 -> 14 − 4 − 4 = 6.',
        explanation: ['14 − 8 = 6 quyển vở.'],
        distractors: [5, 7, 4],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính: 12 − 7 = ?',
        a: 12,
        b: 7,
        operation: 'subtract',
        hint: '12 − 2 = 10, 10 − 5 = 5.',
        explanation: ['12 − 7 = 5.'],
        distractors: [4, 6, 7],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 11 − 6 = ?',
        a: 11,
        b: 6,
        operation: 'subtract',
        hint: '11 − 1 = 10, 10 − 5 = 5.',
        explanation: ['11 − 6 = 5.'],
        distractors: [4, 6, 7],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 13 − 8 = ?',
        a: 13,
        b: 8,
        operation: 'subtract',
        hint: '13 − 3 = 10, 10 − 5 = 5.',
        explanation: ['13 − 8 = 5.'],
        distractors: [4, 6, 7],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 14 − 9 = ?',
        a: 14,
        b: 9,
        operation: 'subtract',
        hint: '14 − 4 = 10, 10 − 5 = 5.',
        explanation: ['14 − 9 = 5.'],
        distractors: [4, 6, 7],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 13 − 5 = ?',
        a: 13,
        b: 5,
        operation: 'subtract',
        hint: '13 − 3 = 10, 10 − 2 = 8.',
        explanation: ['13 − 5 = 8.'],
        distractors: [7, 9, 6],
      }),
      makeTwoStepQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tính: 14 − 5 − 3 = ?',
        labels: ['Bớt lần 1', 'Bớt lần 2', 'Còn lại'],
        values: [5, 3, 6],
        unknown: 'third',
        icons: ['🟨', '🟧', '🟦'],
        wholeLabel: 'Ban đầu',
        unit: '',
        hint: '14 − 5 = 9, rồi 9 − 3 = 6.',
        explanation: ['14 − 5 = 9.', '9 − 3 = 6.'],
        distractors: [5, 7, 8],
      }),
      makePartWholeQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tìm số còn thiếu: 12 − ? = 4',
        labelA: 'Cần tìm',
        labelB: 'Còn lại',
        wholeLabel: 'Ban đầu',
        valA: 8,
        valB: 4,
        unknown: 'partA',
        unit: '',
        iconA: '❓',
        iconB: '🟦',
        hint: 'Lấy 12 − 4 để tìm số trừ.',
        explanation: ['12 − 4 = 8. Vậy 12 − 8 = 4.'],
        distractors: [7, 9, 6],
      }),
    ];
  }

  if (day === 12) {
    // NGÀY 12: Trừ qua 10 (15−, 16−, 17−, 18−) & Trừ số 2 chữ số cho số 1 chữ số có nhớ
    return [
      makePlaceValueAddSubQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính nhẩm: 15 − 7 = ?',
        a: 15,
        b: 7,
        operation: 'subtract',
        hint: '15 − 5 = 10, 10 − 2 = 8.',
        explanation: ['15 − 7 = 8.'],
        distractors: [7, 9, 6],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tính nhẩm: 16 − 9 = ?',
        a: 16,
        b: 9,
        operation: 'subtract',
        hint: '16 − 6 = 10, 10 − 3 = 7.',
        explanation: ['16 − 9 = 7.'],
        distractors: [6, 8, 5],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính có nhớ: 32 − 7 = ?',
        a: 32,
        b: 7,
        operation: 'subtract',
        hint: '2 không trừ được 7, lấy 12 − 7 = 5, viết 5 nhớ 1. 3 − 1 = 2.',
        explanation: ['32 − 2 = 30.', '30 − 5 = 25.'],
        distractors: [35, 24, 26],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính có nhớ: 54 − 8 = ?',
        a: 54,
        b: 8,
        operation: 'subtract',
        hint: '14 − 8 = 6, viết 6 nhớ 1. 5 − 1 = 4.',
        explanation: ['54 − 4 = 50.', '50 − 4 = 46.'],
        distractors: [56, 45, 47],
      }),
      makePartWholeQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Cửa hàng có 41 quả bóng bay, đã bán đi 6 quả. Hỏi cửa hàng còn lại bao nhiêu quả bóng bay?',
        labelA: 'Đã bán',
        labelB: 'Còn lại',
        wholeLabel: 'Ban đầu',
        valA: 6,
        valB: 35,
        unknown: 'partB',
        unit: 'quả bóng',
        iconA: '🎈',
        iconB: '🎀',
        hint: '41 − 1 = 40, 40 − 5 = 35.',
        explanation: ['41 − 6 = 35 quả bóng bay.'],
        distractors: [34, 36, 45],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 17 − 8 = ?',
        a: 17,
        b: 8,
        operation: 'subtract',
        hint: '17 − 7 = 10, 10 − 1 = 9.',
        explanation: ['17 − 8 = 9.'],
        distractors: [8, 7, 10],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 63 − 9 = ?',
        a: 63,
        b: 9,
        operation: 'subtract',
        hint: '13 − 9 = 4, viết 4 nhớ 1. 6 − 1 = 5.',
        explanation: ['63 − 9 = 54.'],
        distractors: [64, 53, 55],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 75 − 8 = ?',
        a: 75,
        b: 8,
        operation: 'subtract',
        hint: '15 − 8 = 7, viết 7 nhớ 1. 7 − 1 = 6.',
        explanation: ['75 − 8 = 67.'],
        distractors: [77, 66, 68],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 82 − 6 = ?',
        a: 82,
        b: 6,
        operation: 'subtract',
        hint: '12 − 6 = 6, viết 6 nhớ 1. 8 − 1 = 7.',
        explanation: ['82 − 6 = 76.'],
        distractors: [86, 75, 77],
      }),
      makeSequenceQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Điền số tiếp theo vào dãy số giảm đều 8 đơn vị: 62, 54, 46, ?, 30',
        terms: [62, 54, 46, 38, 30],
        missingIndex: 3,
        stepLabel: '-8',
        ruleHint: 'Mỗi số giảm đi 8 đơn vị',
        hint: '46 − 8 = 38.',
        explanation: ['46 − 6 = 40, 40 − 2 = 38.'],
        distractors: [37, 39, 40],
      }),
      makeTwoStepQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tính: 53 − 8 − 5 = ?',
        labels: ['Bớt lần 1', 'Bớt lần 2', 'Còn lại'],
        values: [8, 5, 40],
        unknown: 'third',
        icons: ['🟨', '🟧', '🟦'],
        wholeLabel: 'Ban đầu',
        unit: '',
        hint: '53 − 8 = 45, rồi 45 − 5 = 40.',
        explanation: ['53 − 8 = 45.', '45 − 5 = 40.'],
        distractors: [39, 41, 42],
      }),
    ];
  }

  if (day === 13) {
    // NGÀY 13: Trừ số có 2 chữ số có nhớ trong phạm vi 100 (đặt tính thẳng cột)
    return [
      makePlaceValueAddSubQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Đặt tính rồi tính: 52 − 18 = ?',
        a: 52,
        b: 18,
        operation: 'subtract',
        hint: '12 − 8 = 4, viết 4 nhớ 1. 1 thêm 1 bằng 2, 5 − 2 = 3.',
        explanation: ['12 − 8 = 4 (viết 4 nhớ 1).', '5 − 1 − 1 = 3.', 'Vậy 52 − 18 = 34.'],
        distractors: [44, 33, 24],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Đặt tính rồi tính: 74 − 29 = ?',
        a: 74,
        b: 29,
        operation: 'subtract',
        hint: '14 − 9 = 5, viết 5 nhớ 1. 7 − 2 − 1 = 4.',
        explanation: ['14 − 9 = 5 (viết 5 nhớ 1).', '7 − 3 = 4.', 'Vậy 74 − 29 = 45.'],
        distractors: [55, 44, 35],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính: 63 − 27 = ?',
        a: 63,
        b: 27,
        operation: 'subtract',
        hint: '13 − 7 = 6, viết 6 nhớ 1. 6 − 2 − 1 = 3.',
        explanation: ['63 − 27 = 36.'],
        distractors: [46, 35, 26],
      }),
      makePartWholeQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Vườn nhà bác Tư có 61 cây cam, bác đã thu hoạch được 28 cây. Hỏi còn lại bao nhiêu cây cam chưa thu hoạch?',
        labelA: 'Đã thu hoạch',
        labelB: 'Chưa thu hoạch',
        wholeLabel: 'Tổng số cây',
        valA: 28,
        valB: 33,
        unknown: 'partB',
        unit: 'cây cam',
        iconA: '🍊',
        iconB: '🌳',
        hint: '11 − 8 = 3, viết 3 nhớ 1. 6 − 2 − 1 = 3.',
        explanation: ['61 − 28 = 33 cây cam.'],
        distractors: [43, 32, 34],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tính: 85 − 38 = ?',
        a: 85,
        b: 38,
        operation: 'subtract',
        hint: '15 − 8 = 7, viết 7 nhớ 1. 8 − 3 − 1 = 4.',
        explanation: ['85 − 38 = 47.'],
        distractors: [57, 46, 37],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 91 − 46 = ?',
        a: 91,
        b: 46,
        operation: 'subtract',
        hint: '11 − 6 = 5, viết 5 nhớ 1. 9 − 4 − 1 = 4.',
        explanation: ['91 − 46 = 45.'],
        distractors: [55, 44, 35],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 72 − 35 = ?',
        a: 72,
        b: 35,
        operation: 'subtract',
        hint: '12 − 5 = 7, viết 7 nhớ 1. 7 − 3 − 1 = 3.',
        explanation: ['72 − 35 = 37.'],
        distractors: [47, 36, 27],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 84 − 57 = ?',
        a: 84,
        b: 57,
        operation: 'subtract',
        hint: '14 − 7 = 7, viết 7 nhớ 1. 8 − 5 − 1 = 2.',
        explanation: ['84 − 57 = 27.'],
        distractors: [37, 26, 28],
      }),
      makePlaceValueAddSubQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tính: 93 − 68 = ?',
        a: 93,
        b: 68,
        operation: 'subtract',
        hint: '13 − 8 = 5, viết 5 nhớ 1. 9 − 6 − 1 = 2.',
        explanation: ['93 − 68 = 25.'],
        distractors: [35, 24, 26],
      }),
      makePartWholeQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Cuộn dây điện dài 82 m, chú thợ đã cắt dùng 37 m. Hỏi cuộn dây còn lại dài bao nhiêu mét?',
        labelA: 'Đã dùng',
        labelB: 'Còn lại',
        wholeLabel: 'Cuộn dây ban đầu',
        valA: 37,
        valB: 45,
        unknown: 'partB',
        unit: 'm',
        iconA: '✂️',
        iconB: '🧵',
        hint: '12 − 7 = 5, viết 5 nhớ 1. 8 − 3 − 1 = 4.',
        explanation: ['82 − 37 = 45 m.'],
        distractors: [55, 44, 35],
      }),
      makeTwoStepQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tính: 92 − 28 − 16 = ?',
        labels: ['Trừ lần 1', 'Trừ lần 2', 'Còn lại'],
        values: [28, 16, 48],
        unknown: 'third',
        icons: ['🟨', '🟧', '🟦'],
        wholeLabel: 'Ban đầu',
        unit: '',
        hint: '92 − 28 = 64, rồi 64 − 16 = 48.',
        explanation: ['92 − 28 = 64.', '64 − 16 = 48.'],
        distractors: [38, 58, 46],
      }),
    ];
  }

  // NGÀY 14: Trừ từ số tròn chục & từ 100 (80 − 36, 70 − 24, 100 − 45...)
  return [
    makePlaceValueAddSubQuestion({
      id: qid(1),
      stage: 'warmup',
      skillDomain: domain,
      prompt: 'Đặt tính rồi tính: 80 − 36 = ?',
      a: 80,
      b: 36,
      operation: 'subtract',
      hint: '0 không trừ được 6, lấy 10 − 6 = 4, viết 4 nhớ 1. 8 − 3 − 1 = 4.',
      explanation: ['10 − 6 = 4 (viết 4 nhớ 1).', '8 − 3 − 1 = 4.', 'Vậy 80 − 36 = 44.'],
      distractors: [54, 46, 34],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(2),
      stage: 'warmup',
      skillDomain: domain,
      prompt: 'Đặt tính rồi tính: 70 − 24 = ?',
      a: 70,
      b: 24,
      operation: 'subtract',
      hint: '10 − 4 = 6, viết 6 nhớ 1. 7 − 2 − 1 = 4.',
      explanation: ['70 − 24 = 46.'],
      distractors: [56, 44, 36],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(3),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Tính: 100 − 45 = ?',
      a: 100,
      b: 45,
      operation: 'subtract',
      hint: '10 − 5 = 5, viết 5 nhớ 1. 10 − 4 − 1 = 5.',
      explanation: ['100 − 45 = 55.'],
      distractors: [65, 45, 54],
    }),
    makePartWholeQuestion({
      id: qid(4),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Cửa hàng nhập về 100 hộp sữa, buổi sáng đã bán 38 hộp. Hỏi cửa hàng còn lại bao nhiêu hộp sữa?',
      labelA: 'Đã bán',
      labelB: 'Còn lại',
      wholeLabel: 'Nhập về',
      valA: 38,
      valB: 62,
      unknown: 'partB',
      unit: 'hộp sữa',
      iconA: '🥛',
      iconB: '📦',
      hint: '100 − 30 = 70, rồi 70 − 8 = 62.',
      explanation: ['100 − 38 = 62 hộp sữa.'],
      distractors: [72, 68, 52],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(5),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Tính: 60 − 17 = ?',
      a: 60,
      b: 17,
      operation: 'subtract',
      hint: '10 − 7 = 3, viết 3 nhớ 1. 6 − 1 − 1 = 4.',
      explanation: ['60 − 17 = 43.'],
      distractors: [53, 47, 33],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(6),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 90 − 53 = ?',
      a: 90,
      b: 53,
      operation: 'subtract',
      hint: '10 − 3 = 7, viết 7 nhớ 1. 9 − 5 − 1 = 3.',
      explanation: ['90 − 53 = 37.'],
      distractors: [47, 33, 27],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(7),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 100 − 64 = ?',
      a: 100,
      b: 64,
      operation: 'subtract',
      hint: '100 − 60 = 40, 40 − 4 = 36.',
      explanation: ['100 − 64 = 36.'],
      distractors: [46, 34, 26],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(8),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 50 − 28 = ?',
      a: 50,
      b: 28,
      operation: 'subtract',
      hint: '10 − 8 = 2, viết 2 nhớ 1. 5 − 2 − 1 = 2.',
      explanation: ['50 − 28 = 22.'],
      distractors: [32, 28, 12],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(9),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính: 100 − 27 = ?',
      a: 100,
      b: 27,
      operation: 'subtract',
      hint: '100 − 20 = 80, 80 − 7 = 73.',
      explanation: ['100 − 27 = 73.'],
      distractors: [83, 77, 63],
    }),
    makeTwoStepQuestion({
      id: qid(10),
      stage: 'challenge',
      skillDomain: domain,
      prompt: 'Bác Mai có 100 nghìn đồng, bác mua rau hết 25 nghìn đồng và mua cá hết 37 nghìn đồng. Hỏi bác Mai còn lại bao nhiêu nghìn đồng?',
      labels: ['Mua rau', 'Mua cá', 'Còn lại'],
      values: [25, 37, 38],
      unknown: 'third',
      icons: ['🥬', '🐟', '💵'],
      wholeLabel: 'Ban đầu',
      unit: 'nghìn đồng',
      hint: '100 − 25 = 75, rồi 75 − 37 = 38.',
      explanation: ['100 − 25 = 75 (nghìn đồng).', '75 − 37 = 38 (nghìn đồng).'],
      distractors: [48, 28, 36],
    }),
    makePartWholeQuestion({
      id: qid(11),
      stage: 'challenge',
      skillDomain: domain,
      prompt: 'Tìm số còn thiếu: 100 − ? = 54',
      labelA: 'Cần tìm',
      labelB: 'Hiệu',
      wholeLabel: 'Số bị trừ',
      valA: 46,
      valB: 54,
      unknown: 'partA',
      unit: '',
      iconA: '❓',
      iconB: '🟦',
      hint: 'Số cần tìm = 100 − 54.',
      explanation: ['100 − 54 = 46.'],
      distractors: [56, 44, 36],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): TOÁN LỜI VĂN NHIỀU HƠN – ÍT HƠN, TÌM THÀNH PHẦN
// CHƯA BIẾT (TÌM x ĐƠN GIẢN) & TOÁN ĐỐ 2 BƯỚC PHẠM VI 100
// ============================================================================

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const domain: InMonthSkillDomain = 'interval';
  const qid = (n: number) => `g2s1-d${day}-q${n}`;

  if (day === 16) {
    // NGÀY 16: Toán lời văn "Nhiều hơn – Ít hơn" với sơ đồ so sánh (Comparison Bar Model)
    return [
      makeComparisonQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Ngăn trên có 28 quyển sách. Ngăn dưới có nhiều hơn ngăn trên 15 quyển sách. Hỏi ngăn dưới có bao nhiêu quyển sách?',
        longerLabel: 'Ngăn dưới',
        shorterLabel: 'Ngăn trên',
        longerVal: 43,
        shorterVal: 28,
        unknown: 'longer',
        unit: 'quyển sách',
        iconLonger: '📚',
        iconShorter: '📖',
        hint: 'Ngăn dưới nhiều hơn nên ta làm phép cộng: 28 + 15.',
        explanation: ['Số sách ngăn dưới: 28 + 15 = 43 quyển sách.'],
        distractors: [33, 13, 42],
      }),
      makeComparisonQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Bao gạo thứ nhất nặng 52 kg. Bao gạo thứ hai nhẹ hơn bao thứ nhất 16 kg. Hỏi bao gạo thứ hai nặng bao nhiêu kg?',
        longerLabel: 'Bao 1',
        shorterLabel: 'Bao 2',
        longerVal: 52,
        shorterVal: 36,
        unknown: 'shorter',
        unit: 'kg',
        iconLonger: '🌾',
        iconShorter: '🍚',
        hint: 'Bao thứ hai nhẹ hơn nên ta làm phép trừ: 52 − 16.',
        explanation: ['Bao thứ hai nặng: 52 − 16 = 36 kg.'],
        distractors: [46, 68, 34],
      }),
      makeComparisonQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Lớp 2A trồng được 47 cây hoa, lớp 2B trồng được 29 cây hoa. Hỏi lớp 2A trồng nhiều hơn lớp 2B bao nhiêu cây hoa?',
        longerLabel: 'Lớp 2A',
        shorterLabel: 'Lớp 2B',
        longerVal: 47,
        shorterVal: 29,
        unknown: 'diff',
        unit: 'cây hoa',
        iconLonger: '🌻',
        iconShorter: '🌼',
        hint: 'Muốn biết nhiều hơn bao nhiêu, lấy số lớn trừ số bé: 47 − 29.',
        explanation: ['47 − 29 = 18 cây hoa.'],
        distractors: [28, 17, 19],
      }),
      makeComparisonQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Đoạn dây xanh dài 39 cm. Đoạn dây đỏ dài hơn đoạn dây xanh 27 cm. Hỏi đoạn dây đỏ dài bao nhiêu cm?',
        longerLabel: 'Dây đỏ',
        shorterLabel: 'Dây xanh',
        longerVal: 66,
        shorterVal: 39,
        unknown: 'longer',
        unit: 'cm',
        iconLonger: '🔴',
        iconShorter: '🔵',
        hint: 'Dây đỏ dài hơn -> cộng 39 + 27.',
        explanation: ['39 + 27 = 66 cm.'],
        distractors: [56, 65, 12],
      }),
      makeLengthChartQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Quan sát biểu đồ chiều cao 3 cây: Cây cau 82 dm, cây xoài 56 dm, cây ổi 34 dm. Hỏi cây cao nhất cao hơn cây thấp nhất bao nhiêu dm?',
        title: 'So sánh chiều cao 3 cây',
        items: [
          { label: 'Cây cau', value: 82, color: '#0284C7' },
          { label: 'Cây xoài', value: 56, color: '#10B981' },
          { label: 'Cây ổi', value: 34, color: '#F59E0B' },
        ],
        unit: 'dm',
        operation: 'chart_extremes_diff',
        operands: [82, 34],
        expectedNumericResult: 48,
        guidedLatexSteps: ['\\text{Hơn kém} = 82 \\;?\\; 34', '\\text{Kết quả} = ?'],
        fullLatexSteps: ['82 - 34 = 48\\text{ dm}'],
        actionPrompt: 'Lấy chiều cao cây cao nhất (82 dm) trừ cây thấp nhất (34 dm).',
        interactiveRule: 'Hiệu = Cao nhất − Thấp nhất',
        hint: '82 − 34 = 48 dm.',
        explanation: ['Cây cao nhất là 82 dm, thấp nhất là 34 dm.', '82 − 34 = 48 dm.'],
        distractors: [58, 46, 26],
      }),
      makeComparisonQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Bạn Minh có 64 viên bi. Bạn Tuấn có ít hơn bạn Minh 19 viên bi. Hỏi bạn Tuấn có bao nhiêu viên bi?',
        longerLabel: 'Bạn Minh',
        shorterLabel: 'Bạn Tuấn',
        longerVal: 64,
        shorterVal: 45,
        unknown: 'shorter',
        unit: 'viên bi',
        iconLonger: '🔮',
        iconShorter: '🔵',
        hint: 'Tuấn ít hơn Minh -> 64 − 19.',
        explanation: ['64 − 19 = 45 viên bi.'],
        distractors: [55, 44, 83],
      }),
      makeComparisonQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Trang trại có 46 con gà mái và có nhiều hơn gà mái 28 con gà trống. Hỏi trang trại có bao nhiêu con gà trống?',
        longerLabel: 'Gà trống',
        shorterLabel: 'Gà mái',
        longerVal: 74,
        shorterVal: 46,
        unknown: 'longer',
        unit: 'con',
        iconLonger: '🐓',
        iconShorter: '🐔',
        hint: '46 + 28 = 74.',
        explanation: ['46 + 28 = 74 con gà trống.'],
        distractors: [64, 73, 18],
      }),
      makeComparisonQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Bể thứ nhất chứa 70 lít nước, bể thứ hai chứa 45 lít nước. Hỏi bể thứ hai chứa ít hơn bể thứ nhất bao nhiêu lít nước?',
        longerLabel: 'Bể 1',
        shorterLabel: 'Bể 2',
        longerVal: 70,
        shorterVal: 45,
        unknown: 'diff',
        unit: 'lít',
        iconLonger: '🪣',
        iconShorter: '💧',
        hint: '70 − 45 = 25 lít.',
        explanation: ['70 − 45 = 25 lít nước.'],
        distractors: [35, 24, 15],
      }),
      makeComparisonQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Chị Hà hái được 53 quả mận. Em Nam hái ít hơn chị Hà 17 quả. Hỏi em Nam hái được bao nhiêu quả mận?',
        longerLabel: 'Chị Hà',
        shorterLabel: 'Em Nam',
        longerVal: 53,
        shorterVal: 36,
        unknown: 'shorter',
        unit: 'quả mận',
        iconLonger: '🍑',
        iconShorter: '🧺',
        hint: '53 − 17 = 36.',
        explanation: ['53 − 17 = 36 quả mận.'],
        distractors: [46, 35, 70],
      }),
      makeComparisonQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Bó hoa hồng có 35 bông, ít hơn bó hoa cúc 18 bông. Hỏi bó hoa cúc có bao nhiêu bông?',
        longerLabel: 'Hoa cúc',
        shorterLabel: 'Hoa hồng',
        longerVal: 53,
        shorterVal: 35,
        unknown: 'longer',
        unit: 'bông',
        iconLonger: '🌼',
        iconShorter: '🌹',
        hint: 'Hoa hồng ít hơn hoa cúc 18 bông nghĩa là hoa cúc nhiều hơn hoa hồng 18 bông!',
        explanation: ['Hoa cúc nhiều hơn hoa hồng 18 bông.', '35 + 18 = 53 bông.'],
        distractors: [17, 43, 52],
      }),
      makeComparisonQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Thùng xanh đựng 81 kg táo, nhiều hơn thùng đỏ 26 kg táo. Hỏi thùng đỏ đựng bao nhiêu kg táo?',
        longerLabel: 'Thùng xanh',
        shorterLabel: 'Thùng đỏ',
        longerVal: 81,
        shorterVal: 55,
        unknown: 'shorter',
        unit: 'kg',
        iconLonger: '🍏',
        iconShorter: '🍎',
        hint: 'Thùng xanh nhiều hơn thùng đỏ 26 kg nghĩa là thùng đỏ ít hơn thùng xanh 26 kg!',
        explanation: ['Thùng đỏ đựng: 81 − 26 = 55 kg táo.'],
        distractors: [65, 54, 45],
      }),
    ];
  }

  if (day === 17) {
    // NGÀY 17: Tìm thành phần chưa biết (Tìm x đơn giản: x + a = b, x − a = b, a − x = b)
    return [
      makePartWholeQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tìm x biết: x + 18 = 45',
        labelA: 'x',
        labelB: '18',
        wholeLabel: 'Tổng 45',
        valA: 27,
        valB: 18,
        unknown: 'partA',
        unit: '',
        iconA: '❓',
        iconB: '🟦',
        title: 'Tìm số hạng chưa biết: x + 18 = 45',
        hint: 'Muốn tìm số hạng chưa biết, lấy tổng trừ số hạng đã biết: 45 − 18.',
        explanation: ['x = 45 − 18 = 27.'],
        distractors: [37, 26, 63],
      }),
      makePartWholeQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Tìm x biết: 26 + x = 62',
        labelA: '26',
        labelB: 'x',
        wholeLabel: 'Tổng 62',
        valA: 26,
        valB: 36,
        unknown: 'partB',
        unit: '',
        iconA: '🟦',
        iconB: '❓',
        title: 'Tìm số hạng chưa biết: 26 + x = 62',
        hint: 'x = 62 − 26.',
        explanation: ['x = 62 − 26 = 36.'],
        distractors: [46, 34, 88],
      }),
      makePartWholeQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tìm x biết: x − 29 = 35',
        labelA: 'Đã bớt 29',
        labelB: 'Còn lại 35',
        wholeLabel: 'Số bị trừ x',
        valA: 29,
        valB: 35,
        unknown: 'total',
        unit: '',
        iconA: '🟨',
        iconB: '🟦',
        title: 'Tìm số bị trừ: x − 29 = 35',
        hint: 'Muốn tìm số bị trừ, lấy hiệu cộng với số trừ: 35 + 29.',
        explanation: ['x = 35 + 29 = 64.'],
        distractors: [54, 63, 6],
      }),
      makePartWholeQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tìm x biết: 71 − x = 28',
        labelA: 'Số trừ x',
        labelB: 'Hiệu 28',
        wholeLabel: 'Số bị trừ 71',
        valA: 43,
        valB: 28,
        unknown: 'partA',
        unit: '',
        iconA: '❓',
        iconB: '🟦',
        title: 'Tìm số trừ: 71 − x = 28',
        hint: 'Muốn tìm số trừ, lấy số bị trừ trừ đi hiệu: 71 − 28.',
        explanation: ['x = 71 − 28 = 43.'],
        distractors: [53, 42, 99],
      }),
      makePartWholeQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Một hộp có một số chiếc kẹo. Sau khi lấy ra 19 chiếc kẹo thì trong hộp còn lại 36 chiếc. Hỏi ban đầu hộp có bao nhiêu chiếc kẹo?',
        labelA: 'Lấy ra',
        labelB: 'Còn lại',
        wholeLabel: 'Ban đầu',
        valA: 19,
        valB: 36,
        unknown: 'total',
        unit: 'chiếc kẹo',
        iconA: '🍬',
        iconB: '🍭',
        hint: 'Số kẹo ban đầu = 36 + 19.',
        explanation: ['36 + 19 = 55 chiếc kẹo.'],
        distractors: [45, 54, 17],
      }),
      makePartWholeQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tìm x biết: x + 37 = 83',
        labelA: 'x',
        labelB: '37',
        wholeLabel: 'Tổng 83',
        valA: 46,
        valB: 37,
        unknown: 'partA',
        unit: '',
        iconA: '❓',
        iconB: '🟦',
        hint: 'x = 83 − 37.',
        explanation: ['x = 83 − 37 = 46.'],
        distractors: [56, 45, 36],
      }),
      makePartWholeQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tìm x biết: x − 44 = 38',
        labelA: '44',
        labelB: '38',
        wholeLabel: 'x',
        valA: 44,
        valB: 38,
        unknown: 'total',
        unit: '',
        iconA: '🟨',
        iconB: '🟦',
        hint: 'x = 38 + 44.',
        explanation: ['x = 38 + 44 = 82.'],
        distractors: [72, 81, 6],
      }),
      makePartWholeQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tìm x biết: 90 − x = 47',
        labelA: 'x',
        labelB: '47',
        wholeLabel: '90',
        valA: 43,
        valB: 47,
        unknown: 'partA',
        unit: '',
        iconA: '❓',
        iconB: '🟦',
        hint: 'x = 90 − 47.',
        explanation: ['x = 90 − 47 = 43.'],
        distractors: [53, 47, 33],
      }),
      makePartWholeQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Tìm x biết: 54 + x = 100',
        labelA: '54',
        labelB: 'x',
        wholeLabel: '100',
        valA: 54,
        valB: 46,
        unknown: 'partB',
        unit: '',
        iconA: '🟦',
        iconB: '❓',
        hint: 'x = 100 − 54.',
        explanation: ['x = 100 − 54 = 46.'],
        distractors: [56, 44, 36],
      }),
      makePartWholeQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tìm x biết: x + 25 = 48 + 16',
        labelA: 'x',
        labelB: '25',
        wholeLabel: 'Tổng 64',
        valA: 39,
        valB: 25,
        unknown: 'partA',
        unit: '',
        iconA: '❓',
        iconB: '🟦',
        hint: 'Tính vế phải trước: 48 + 16 = 64. Sau đó tìm x = 64 − 25.',
        explanation: ['48 + 16 = 64.', 'x = 64 − 25 = 39.'],
        distractors: [49, 29, 38],
      }),
      makePartWholeQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Tìm x biết: x − 19 = 72 − 35',
        labelA: '19',
        labelB: 'Hiệu 37',
        wholeLabel: 'x',
        valA: 19,
        valB: 37,
        unknown: 'total',
        unit: '',
        iconA: '🟨',
        iconB: '🟦',
        hint: 'Tính vế phải trước: 72 − 35 = 37. Sau đó tìm x = 37 + 19.',
        explanation: ['72 − 35 = 37.', 'x = 37 + 19 = 56.'],
        distractors: [46, 55, 18],
      }),
    ];
  }

  if (day === 18) {
    // NGÀY 18: Toán đố 2 bước phạm vi 100
    return [
      makeTwoStepQuestion({
        id: qid(1),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Cửa hàng có 75 quyển vở. Buổi sáng bán 18 quyển, buổi chiều bán 24 quyển. Hỏi cửa hàng còn lại bao nhiêu quyển vở?',
        labels: ['Bán sáng', 'Bán chiều', 'Còn lại'],
        values: [18, 24, 33],
        unknown: 'third',
        icons: ['📘', '📗', '📦'],
        wholeLabel: 'Ban đầu',
        unit: 'quyển vở',
        hint: 'Bước 1: 75 − 18 = 57. Bước 2: 57 − 24 = 33.',
        explanation: ['Sau buổi sáng còn: 75 − 18 = 57 quyển.', 'Sau buổi chiều còn: 57 − 24 = 33 quyển.'],
        distractors: [43, 23, 32],
      }),
      makeTwoStepQuestion({
        id: qid(2),
        stage: 'warmup',
        skillDomain: domain,
        prompt: 'Ba bạn An, Bình, Chi lần lượt gấp được 24, 19 và 28 ngôi sao giấy. Hỏi cả ba bạn gấp được tất cả bao nhiêu ngôi sao giấy?',
        labels: ['Bạn An', 'Bạn Bình', 'Bạn Chi'],
        values: [24, 19, 28],
        unknown: 'total',
        icons: ['⭐', '🌟', '✨'],
        wholeLabel: 'Cả ba bạn',
        unit: 'ngôi sao',
        hint: 'Bước 1: 24 + 19 = 43. Bước 2: 43 + 28 = 71.',
        explanation: ['24 + 19 = 43.', '43 + 28 = 71 ngôi sao.'],
        distractors: [61, 81, 70],
      }),
      makeTwoStepQuestion({
        id: qid(3),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Trên xe buýt có 42 hành khách. Đến trạm thứ nhất có 15 người xuống xe, đến trạm thứ hai có 18 người lên xe. Hỏi lúc này trên xe có bao nhiêu hành khách?',
        labels: ['Còn sau trạm 1', 'Lên trạm 2', 'Phụ trợ'],
        values: [27, 17, 1],
        unknown: 'total',
        icons: ['🚌', '🧑', '➕'],
        wholeLabel: 'Trên xe lúc sau',
        unit: 'hành khách',
        hint: 'Bước 1: 42 − 15 = 27 người. Bước 2: 27 + 18 = 45 người.',
        explanation: ['Sau trạm 1 còn: 42 − 15 = 27 hành khách.', 'Sau trạm 2 có: 27 + 18 = 45 hành khách.'],
        distractors: [35, 55, 44],
      }),
      makePartWholeQuestion({
        id: qid(4),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Tổ 1 hái được 26 kg chè, tổ 2 hái nhiều hơn tổ 1 là 9 kg (tức 35 kg). Hỏi cả hai tổ hái được bao nhiêu kg chè?',
        labelA: 'Tổ 1',
        labelB: 'Tổ 2',
        wholeLabel: 'Cả hai tổ',
        valA: 26,
        valB: 35,
        unknown: 'total',
        unit: 'kg',
        iconA: '🍃',
        iconB: '🧺',
        hint: 'Tổ 2 hái được 26 + 9 = 35 kg. Cả hai tổ: 26 + 35.',
        explanation: ['Tổ 2 hái được: 26 + 9 = 35 kg.', 'Cả hai tổ hái được: 26 + 35 = 61 kg.'],
        distractors: [51, 71, 60],
      }),
      makeTwoStepQuestion({
        id: qid(5),
        stage: 'visualModel',
        skillDomain: domain,
        prompt: 'Cuộn vải dài 90 m. Lần đầu cắt 27 m, lần sau cắt 35 m. Hỏi cuộn vải còn lại dài bao nhiêu mét?',
        labels: ['Cắt lần 1', 'Cắt lần 2', 'Còn lại'],
        values: [27, 35, 28],
        unknown: 'third',
        icons: ['✂️', '🧵', '📏'],
        wholeLabel: 'Cuộn vải ban đầu',
        unit: 'm',
        hint: '90 − 27 = 63, rồi 63 − 35 = 28.',
        explanation: ['Cả hai lần cắt: 27 + 35 = 62 m.', 'Còn lại: 90 − 62 = 28 m.'],
        distractors: [38, 18, 26],
      }),
      makePartWholeQuestion({
        id: qid(6),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Hộp 1 có 34 bút chì. Hộp 2 có ít hơn hộp 1 là 8 bút chì. Hỏi cả hai hộp có tất cả bao nhiêu bút chì?',
        labelA: 'Hộp 1',
        labelB: 'Hộp 2',
        wholeLabel: 'Cả hai hộp',
        valA: 34,
        valB: 26,
        unknown: 'total',
        unit: 'bút chì',
        iconA: '✏️',
        iconB: '🖍️',
        hint: 'Bước 1: Hộp 2 có 34 − 8 = 26 bút. Bước 2: 34 + 26 = 60.',
        explanation: ['Hộp 2 có: 34 − 8 = 26 bút chì.', 'Cả hai hộp có: 34 + 26 = 60 bút chì.'],
        distractors: [50, 70, 58],
      }),
      makeTwoStepQuestion({
        id: qid(7),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Mẹ có 100 quả cam, mẹ biếu bà 28 quả và bán đi 36 quả. Hỏi mẹ còn lại bao nhiêu quả cam?',
        labels: ['Biếu bà', 'Bán đi', 'Còn lại'],
        values: [28, 36, 36],
        unknown: 'third',
        icons: ['🎁', '🍊', '🧺'],
        wholeLabel: 'Ban đầu',
        unit: 'quả cam',
        hint: '28 + 36 = 64. Sau đó lấy 100 − 64.',
        explanation: ['Số cam biếu và bán: 28 + 36 = 64 quả.', 'Còn lại: 100 − 64 = 36 quả cam.'],
        distractors: [46, 26, 34],
      }),
      makePartWholeQuestion({
        id: qid(8),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Đội bóng nhí có 19 bạn lớp 2A. Số bạn lớp 2B nhiều hơn lớp 2A là 7 bạn. Hỏi cả hai lớp có bao nhiêu bạn tham gia đội bóng?',
        labelA: 'Lớp 2A',
        labelB: 'Lớp 2B',
        wholeLabel: 'Cả hai lớp',
        valA: 19,
        valB: 26,
        unknown: 'total',
        unit: 'bạn',
        iconA: '⚽',
        iconB: '👟',
        hint: 'Lớp 2B có 19 + 7 = 26 bạn. Tổng: 19 + 26.',
        explanation: ['Lớp 2B có: 19 + 7 = 26 bạn.', 'Cả hai lớp có: 19 + 26 = 45 bạn.'],
        distractors: [35, 55, 44],
      }),
      makeTwoStepQuestion({
        id: qid(9),
        stage: 'practice',
        skillDomain: domain,
        prompt: 'Ba rổ trứng có lần lượt 28 quả, 25 quả và 32 quả. Hỏi cả ba rổ có tất cả bao nhiêu quả trứng?',
        labels: ['Rổ 1', 'Rổ 2', 'Rổ 3'],
        values: [28, 25, 32],
        unknown: 'total',
        icons: ['🥚', '🧺', '🪺'],
        wholeLabel: 'Cả ba rổ',
        unit: 'quả trứng',
        hint: 'Ghép 28 + 32 = 60, rồi 60 + 25 = 85.',
        explanation: ['28 + 32 = 60.', '60 + 25 = 85 quả trứng.'],
        distractors: [75, 95, 84],
      }),
      makePartWholeQuestion({
        id: qid(10),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Bao thứ nhất có 45 kg gạo. Nếu chuyển 8 kg từ bao thứ nhất sang bao thứ hai thì bao thứ hai có 40 kg. Hỏi ban đầu bao thứ hai có bao nhiêu kg gạo?',
        labelA: 'Chuyển sang',
        labelB: 'Ban đầu bao 2',
        wholeLabel: 'Bao 2 lúc sau',
        valA: 8,
        valB: 32,
        unknown: 'partB',
        unit: 'kg',
        iconA: '➡️',
        iconB: '🌾',
        hint: 'Sau khi nhận thêm 8 kg thì bao 2 có 40 kg -> ban đầu bao 2 có 40 − 8.',
        explanation: ['Ban đầu bao thứ hai có: 40 − 8 = 32 kg gạo.'],
        distractors: [48, 37, 28],
      }),
      makeTwoStepQuestion({
        id: qid(11),
        stage: 'challenge',
        skillDomain: domain,
        prompt: 'Một quyển truyện dày 84 trang. Ngày đầu An đọc 26 trang, ngày thứ hai An đọc nhiều hơn ngày đầu 5 trang (tức 31 trang). Hỏi An còn phải đọc bao nhiêu trang nữa thì hết quyển truyện?',
        labels: ['Ngày 1', 'Ngày 2', 'Còn lại'],
        values: [26, 31, 27],
        unknown: 'third',
        icons: ['📖', '📚', '🔖'],
        wholeLabel: 'Cả quyển truyện',
        unit: 'trang',
        hint: 'Hai ngày đọc: 26 + 31 = 57 trang. Còn lại: 84 − 57.',
        explanation: ['Ngày 2 đọc: 26 + 5 = 31 trang.', 'Hai ngày đọc: 26 + 31 = 57 trang.', 'Còn lại: 84 − 57 = 27 trang.'],
        distractors: [37, 17, 26],
      }),
    ];
  }

  // NGÀY 19: Tổng ôn 4 trụ cột Chặng 1 Lớp 2
  return [
    makePlaceValueInfoQuestion({
      id: qid(1),
      stage: 'warmup',
      skillDomain: domain,
      prompt: 'Số gồm 8 chục và 6 đơn vị là số nào?',
      mode: 'decompose',
      primaryNumber: 86,
      highlightPlace: 'tens',
      expectedResult: 86,
      chartTitle: 'Ôn tập cấu tạo số có 2 chữ số',
      chartHint: '8 chục = 80, thêm 6 đơn vị',
      actionPrompt: 'Gộp 8 bó chục và 6 đơn vị.',
      interactiveRule: '80 + 6 = 86',
      guidedLatexSteps: ['\\text{Số cần tìm} = 80 \\;?\\; 6', '\\text{Kết quả} = ?'],
      fullLatexSteps: ['80 + 6 = 86'],
      hint: '8 chục và 6 đơn vị là 86.',
      explanation: ['80 + 6 = 86.'],
      distractors: [68, 80, 76],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(2),
      stage: 'warmup',
      skillDomain: domain,
      prompt: 'Tính nhanh: 39 + 46 = ?',
      a: 39,
      b: 46,
      operation: 'add',
      hint: '9 + 6 = 15, viết 5 nhớ 1. 3 + 4 + 1 = 8.',
      explanation: ['39 + 46 = 85.'],
      distractors: [75, 84, 95],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(3),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Tính nhanh: 83 − 47 = ?',
      a: 83,
      b: 47,
      operation: 'subtract',
      hint: '13 − 7 = 6, viết 6 nhớ 1. 8 − 4 − 1 = 3.',
      explanation: ['83 − 47 = 36.'],
      distractors: [46, 35, 26],
    }),
    makePlaceValueAddSubQuestion({
      id: qid(4),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Tính: 100 − 58 = ?',
      a: 100,
      b: 58,
      operation: 'subtract',
      hint: '100 − 50 = 50, 50 − 8 = 42.',
      explanation: ['100 − 58 = 42.'],
      distractors: [52, 48, 32],
    }),
    makeComparisonQuestion({
      id: qid(5),
      stage: 'visualModel',
      skillDomain: domain,
      prompt: 'Thùng A có 48 quả cam, thùng B có nhiều hơn thùng A 17 quả cam. Hỏi thùng B có bao nhiêu quả cam?',
      longerLabel: 'Thùng B',
      shorterLabel: 'Thùng A',
      longerVal: 65,
      shorterVal: 48,
      unknown: 'longer',
      unit: 'quả cam',
      iconLonger: '🍊',
      iconShorter: '🧺',
      hint: 'Thùng B nhiều hơn -> 48 + 17.',
      explanation: ['48 + 17 = 65 quả cam.'],
      distractors: [55, 64, 31],
    }),
    makePartWholeQuestion({
      id: qid(6),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tìm x biết: x + 28 = 74',
      labelA: 'x',
      labelB: '28',
      wholeLabel: '74',
      valA: 46,
      valB: 28,
      unknown: 'partA',
      unit: '',
      iconA: '❓',
      iconB: '🟦',
      hint: 'x = 74 − 28.',
      explanation: ['x = 74 − 28 = 46.'],
      distractors: [56, 44, 36],
    }),
    makePartWholeQuestion({
      id: qid(7),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tìm x biết: x − 36 = 49',
      labelA: '36',
      labelB: '49',
      wholeLabel: 'x',
      valA: 36,
      valB: 49,
      unknown: 'total',
      unit: '',
      iconA: '🟨',
      iconB: '🟦',
      hint: 'x = 49 + 36.',
      explanation: ['x = 49 + 36 = 85.'],
      distractors: [75, 84, 13],
    }),
    makePartWholeQuestion({
      id: qid(8),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tìm x biết: 80 − x = 23',
      labelA: 'x',
      labelB: '23',
      wholeLabel: '80',
      valA: 57,
      valB: 23,
      unknown: 'partA',
      unit: '',
      iconA: '❓',
      iconB: '🟦',
      hint: 'x = 80 − 23.',
      explanation: ['x = 80 − 23 = 57.'],
      distractors: [67, 53, 47],
    }),
    makeTwoStepQuestion({
      id: qid(9),
      stage: 'practice',
      skillDomain: domain,
      prompt: 'Tính nhanh: 37 + 29 + 13 = ?',
      labels: ['Số 1', 'Số 2', 'Số 3'],
      values: [37, 29, 13],
      unknown: 'total',
      icons: ['🟦', '🟨', '🟩'],
      wholeLabel: 'Tổng',
      unit: '',
      hint: 'Ghép 37 + 13 = 50, rồi 50 + 29 = 79.',
      explanation: ['37 + 13 = 50.', '50 + 29 = 79.'],
      distractors: [69, 89, 78],
    }),
    makeComparisonQuestion({
      id: qid(10),
      stage: 'challenge',
      skillDomain: domain,
      prompt: 'Lan gấp được 43 con hạc giấy, ít hơn Mai 19 con. Hỏi Mai gấp được bao nhiêu con hạc giấy?',
      longerLabel: 'Bạn Mai',
      shorterLabel: 'Bạn Lan',
      longerVal: 62,
      shorterVal: 43,
      unknown: 'longer',
      unit: 'con hạc',
      iconLonger: '🦢',
      iconShorter: '📄',
      hint: 'Lan ít hơn Mai 19 con -> Mai nhiều hơn Lan 19 con -> 43 + 19.',
      explanation: ['Mai gấp được: 43 + 19 = 62 con hạc giấy.'],
      distractors: [24, 52, 61],
    }),
    makeTwoStepQuestion({
      id: qid(11),
      stage: 'challenge',
      skillDomain: domain,
      prompt: 'Cửa hàng có 95 quả bưởi. Buổi sáng bán 38 quả, buổi chiều bán 29 quả. Hỏi cửa hàng còn lại bao nhiêu quả bưởi?',
      labels: ['Bán sáng', 'Bán chiều', 'Còn lại'],
      values: [38, 29, 28],
      unknown: 'third',
      icons: ['🍈', '🧺', '📦'],
      wholeLabel: 'Ban đầu',
      unit: 'quả bưởi',
      hint: 'Tổng bán: 38 + 29 = 67. Còn lại: 95 − 67 = 28.',
      explanation: ['Cả hai buổi bán: 38 + 29 = 67 quả.', 'Còn lại: 95 − 67 = 28 quả bưởi.'],
      distractors: [38, 18, 26],
    }),
  ];
}

// ============================================================================
// DANH SÁCH CHỦ ĐỀ 16 NGÀY HỌC CHÍNH KHÓA — LỚP 2 CHẶNG 1
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Cấu Tạo Số Phạm Vi 100 — Chục & Đơn Vị',
    topicTag: 'Chục & Đơn vị',
    goals: [
      'Phân tích và ghép số có 2 chữ số theo hàng chục và hàng đơn vị',
      'Xác định đúng giá trị chữ số theo vị trí trong phạm vi 100',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: So Sánh Số, Trục Số & Số Liền Trước – Liền Sau',
    topicTag: 'So sánh & Trục số',
    goals: [
      'So sánh, sắp xếp thứ tự các số trong phạm vi 100 bằng bảng Chục – Đơn vị',
      'Tìm nhanh số liền trước, số liền sau và điền số trên trục số quy luật',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Số Hạng – Tổng & Tính Chất Giao Hoán',
    topicTag: 'Số hạng – Tổng',
    goals: [
      'Nhận biết đúng tên gọi Số hạng – Tổng và vận dụng tính chất giao hoán',
      'Tính thành thạo tổng các số trong phạm vi 100 và giải toán lời văn',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: Số Bị Trừ – Số Trừ – Hiệu & Quan Hệ Cộng – Trừ',
    topicTag: 'Số bị trừ – Hiệu',
    goals: [
      'Phân biệt rõ Số bị trừ, Số trừ và Hiệu qua sơ đồ Phần – Tổng',
      'Vận dụng mối quan hệ giữa phép cộng và phép trừ để tìm số chưa biết',
    ],
  },
];

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Phép Cộng Qua 10 — Chiến Lược Make 10 (9+, 8+)',
    topicTag: 'Make 10 (9+, 8+)',
    goals: [
      'Làm chủ kỹ thuật tách số gộp cho đủ 10 (Make 10) với bảng cộng 9+ và 8+',
      'Vận dụng tính nhẩm nhanh qua 10 trong bài toán lời văn thực tế',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Phép Cộng Qua 10 (7+, 6+) & Cộng Nhẩm Qua Chục Tròn',
    topicTag: 'Make 10 mở rộng',
    goals: [
      'Thành thạo bảng cộng qua 10 (7+, 6+, 5+) không cần đếm ngón tay',
      'Cộng số có 2 chữ số với số có 1 chữ số có nhớ (28 + 5, 47 + 6...)',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Cộng Số Có 2 Chữ Số Có Nhớ Trong Phạm Vi 100',
    topicTag: 'Cộng có nhớ 2 chữ số',
    goals: [
      'Đặt tính thẳng cột và thực hiện phép cộng có nhớ sang hàng chục chính xác',
      'Tránh lỗi quên cộng số nhớ 1 khi tính hàng chục',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Luyện Tập Cộng Có Nhớ & Cộng Đến 100',
    topicTag: 'Cộng đến 100',
    goals: [
      'Thành thạo các phép cộng có nhớ có tổng tròn chục và tổng bằng 100',
      'Áp dụng chiến lược ghép cặp tròn chục khi cộng 3 số',
    ],
  },
];

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Phép Trừ Qua 10 — Tách 10 Để Trừ (11−, 12−, 13−, 14−)',
    topicTag: 'Trừ qua 10 (11−..14−)',
    goals: [
      'Thực hiện phép trừ qua 10 bằng cách trừ về 10 rồi trừ phần còn lại',
      'Làm chủ bảng trừ 11−, 12−, 13−, 14− trong tính nhẩm và toán đố',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Trừ Qua 10 (15−..18−) & Trừ Số 2 Chữ Số Cho 1 Chữ Số Có Nhớ',
    topicTag: 'Trừ qua 10 mở rộng',
    goals: [
      'Hoàn thiện bảng trừ qua 10 (15−, 16−, 17−, 18−)',
      'Tính chính xác phép trừ có nhớ dạng 32 − 7, 54 − 8, 63 − 9',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: Trừ Số Có 2 Chữ Số Có Nhớ Trong Phạm Vi 100',
    topicTag: 'Trừ có nhớ 2 chữ số',
    goals: [
      'Đặt tính thẳng cột và thực hiện mượn 1 chục thành 10 đơn vị khi trừ',
      'Giải thành thạo các phép trừ có nhớ dạng 52 − 18, 74 − 29, 63 − 27',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Trừ Từ Số Tròn Chục & Trừ Từ 100 (80 − 36, 100 − 45)',
    topicTag: 'Trừ từ tròn chục & 100',
    goals: [
      'Làm chủ phép trừ có nhớ khi chữ số hàng đơn vị của số bị trừ là 0',
      'Tính nhanh hiệu từ 100 và biết kiểm tra lại bằng phép cộng',
    ],
  },
];

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Toán Lời Văn Nhiều Hơn – Ít Hơn (Sơ Đồ So Sánh)',
    topicTag: 'Nhiều hơn – Ít hơn',
    goals: [
      'Vẽ và đọc sơ đồ thanh so sánh (Comparison Bar Model) cho bài toán hơn – kém',
      'Không bị nhầm dấu phép tính trong bài toán diễn đạt ngược',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Tìm Thành Phần Chưa Biết (Tìm x Đơn Giản)',
    topicTag: 'Tìm x đơn giản',
    goals: [
      'Tìm đúng số hạng chưa biết, số bị trừ và số trừ trong phạm vi 100',
      'Kết hợp tính vế phải trước rồi tìm x ở các bài toán thử thách',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Toán Đố 2 Bước Trong Phạm Vi 100',
    topicTag: 'Toán đố 2 bước',
    goals: [
      'Phân tích đề toán 2 bước (cộng rồi trừ, trừ liên tiếp, nhiều hơn rồi tính tổng)',
      'Trình bày mạch lạc từng bước tính trung gian trên sơ đồ Phần – Tổng',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn 4 Trụ Cột Chặng 1 — Sẵn Sàng Về Đích',
    topicTag: 'Tổng ôn Chặng 1',
    goals: [
      'Tổng hợp toàn diện 4 mảng kiến thức: Cấu tạo số, Cộng có nhớ, Trừ có nhớ, Toán đố & Tìm x',
      'Tự tin hoàn thành đề thi tổng kết Chặng 1 đạt điểm cao',
    ],
  },
];

export const GRADE2_STAGE1_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g2-s1-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Số Phạm Vi 100, So Sánh & Thành Phần Phép Tính',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '🔢',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g2-s1-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Số Phạm Vi 100, So Sánh & Thành Phần Phép Tính',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 4 câu Thực hành (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra cấu tạo số chục – đơn vị, số liền trước – liền sau trong phạm vi 100',
      'Đánh giá khả năng nhận diện Số hạng – Tổng và Số bị trừ – Số trừ – Hiệu',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g2-s1-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Phép Cộng Có Nhớ Qua 10 & Trong Phạm Vi 100',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '➕',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g2-s1-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Phép Cộng Có Nhớ Qua 10 & Trong Phạm Vi 100',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 4 câu Thực hành (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra chiến lược Make 10 và phép cộng số có 2 chữ số có nhớ phạm vi 100',
      'Đánh giá kỹ năng giải toán lời văn phép cộng có nhớ',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g2-s1-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · Phép Trừ Có Nhớ Qua 10 & Trong Phạm Vi 100',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'remainder' as const,
    estimatedMinutes: 25,
    planetIcon: '➖',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g2-s1-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · Phép Trừ Có Nhớ Qua 10 & Trong Phạm Vi 100',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 4 câu Thực hành (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'remainder',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra phép trừ qua 10 và trừ số có 2 chữ số có nhớ trong phạm vi 100',
      'Đánh giá kỹ năng trừ từ số tròn chục và trừ từ 100',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 1
  ...WEEK4_THEMES.map((t) => ({
    id: `g2-s1-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Toán Nhiều Hơn – Ít Hơn, Tìm x & Toán Đố 2 Bước',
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
    id: 'g2-s1-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Toán Nhiều Hơn – Ít Hơn, Tìm x & Toán Đố 2 Bước',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 1 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 5 Vận dụng thực tế (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 1',
    skillDomain: 'interval',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột Chặng 1 Lớp 2: Số phạm vi 100, Cộng có nhớ, Trừ có nhớ, Toán đố & Tìm x',
      'Cấp huy hiệu hoàn thành Chặng 1 và mở lối chinh phục Chặng 2',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
