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
// CHƯƠNG TRÌNH TOÁN LỚP 1 CHUẨN QUỐC TẾ (SINGAPORE CPA) — CHẶNG 8
// CHỦ ĐỀ: SỐ PHẠM VI 100, BẢNG TRĂM & ĐẾM NHẢY 2–5–10
// KHUNG CHUẨN 20 NGÀY HỌC (4 CHU KỲ × 5 NGÀY):
//   • 16 Ngày học chính khóa (Ngày 1–4, 6–9, 11–14, 16–19) × 11 câu = 176 câu
//   • 3 Ngày Kiểm tra Ôn tập (Ngày 5, Ngày 10, Ngày 15) × 4 câu = 12 câu
//   • 1 Ngày Kiểm tra Toàn bộ Chặng 8 (Ngày 20) × 10 câu = 10 câu
//   • TỔNG CỘNG: 198 CÂU HỎI CHUẨN SINGAPORE CPA PHÙ HỢP LỨA TUỔI 6–7 TUỔI
// ============================================================================
// Phân bổ 4 trụ cột năng lực Chặng 8 trên InMonthSkillDomain:
//   - 'measurement' -> Tuần 1 (Ngày 1–4 + Ngày 5 KT Ôn tập 1): Số Tròn Chục & Đếm Theo Nhóm 10
//   - 'bar_model'   -> Tuần 2 (Ngày 6–9 + Ngày 10 KT Ôn tập 2): Cấu Tạo Số Đến 100 (Chục & Đơn Vị)
//   - 'interval'    -> Tuần 3 (Ngày 11–14 + Ngày 15 KT Ôn tập 3): So Sánh & Sắp Xếp Số Trên Bảng Trăm
//   - 'remainder'   -> Tuần 4 (Ngày 16–19 + Ngày 20 KT Toàn Chặng): Đếm Nhảy Cách 2, 5, 10 & Tổng Ôn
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
 * Helper 1: Đếm nhóm 10 / Quy đổi Chục ↔ Đơn vị (Place Value Chart).
 * - mode = 'to_value': tens chục = tens * 10 (đếm bó 10).
 * - mode = 'to_tens': value = tens chục (tìm số chục / số bó 10).
 */
function makeTensBundleQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  tens: number; // 1..10
  mode: 'to_value' | 'to_tens';
  unit: string;
  itemName: string;
  icon: string;
  color?: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    tens,
    mode,
    unit,
    itemName,
    icon,
    color = '#0284C7',
    hint,
    explanation,
  } = params;

  const value = tens * 10;
  const ans = mode === 'to_value' ? value : tens;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const defaultDistractors =
    mode === 'to_value'
      ? [Math.max(10, value - 10), Math.min(100, value + 10), tens]
      : [Math.max(1, tens - 1), tens + 1, value];
  const rawDistractors = params.distractors ?? defaultDistractors;
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const guidedLatexSteps =
    mode === 'to_value'
      ? [`\\text{${tens} nhóm 10} = ?`]
      : [`\\text{Số chục của } ${value} = ?`];

  const fullLatexSteps =
    mode === 'to_value'
      ? [`${tens} \\times 10 = ${value}\\text{${unitSuffix}}`]
      : [`${value} = ${tens}\\text{ chục}`];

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
      mode === 'to_value' ? `Đếm ${tens} nhóm 10` : `Tìm số chục của ${value}`,
      {
        itemName,
        unitLabel: itemName,
        actionPrompt:
          mode === 'to_value'
            ? `Đếm từng nhóm 10: 10, 20, ... cho đủ ${tens} nhóm.`
            : `Chia ${value} thành các nhóm 10 để xem có mấy chục.`,
        interactiveRule: '1 chục = 10 đơn vị',
        groups: [
          makeGroup('gTens', `${tens} nhóm 10`, icon, tens, 10, color, {
            displayMode: 'groups',
            showUnitValueBeforeSolve: true,
            isUnknown: mode === 'to_tens',
            hideCountBeforeSolve: mode === 'to_tens',
          }),
        ],
      },
      {
        kind: 'place_value_chart',
        mode: 'decompose',
        primaryNumber: value,
        highlightPlace: mode === 'to_tens' ? 'tens' : undefined,
        expectedResult: ans,
        hideResultBeforeSolve: true,
        chartHint: 'Mỗi bó gồm 10 đơn vị (1 chục)',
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
 * Helper 2: Ghép – Tách số tròn chục (Bar Model Part-Whole với unitValue = 10).
 * a và b đều là bội của 10 (>= 10).
 */
function makeTensBarQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  labelA: string;
  labelB: string;
  wholeLabel: string;
  valA: number; // multiple of 10 >= 10
  valB: number; // multiple of 10 >= 10
  unknown: 'whole' | 'b' | 'a';
  unit: string;
  iconA: string;
  iconB: string;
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
    hint,
    explanation,
  } = params;

  const whole = valA + valB;
  const ans = unknown === 'whole' ? whole : unknown === 'b' ? valB : valA;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    Math.max(10, ans - 10),
    ans + 10,
    Math.max(10, ans + 20),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const barA = makeBarSpec({
    id: 'pA',
    label: labelA,
    units: valA / 10,
    unitValue: 10,
    displayValue: unknown === 'a' ? '?' : `${valA}${unitSuffix}`,
    isUnknown: unknown === 'a',
    color: '#0284C7',
  });

  const barB = makeBarSpec({
    id: 'pB',
    label: labelB,
    units: valB / 10,
    unitValue: 10,
    displayValue: unknown === 'b' ? '?' : `${valB}${unitSuffix}`,
    isUnknown: unknown === 'b',
    color: '#10B981',
  });

  const guidedLatexSteps =
    unknown === 'whole'
      ? [`\\text{${wholeLabel}} = ${valA} \\;?\\; ${valB}`, `\\text{Kết quả} = ?`]
      : unknown === 'b'
      ? [`\\text{${labelB}} = ${whole} \\;?\\; ${valA}`, `\\text{Kết quả} = ?`]
      : [`\\text{${labelA}} = ${whole} \\;?\\; ${valB}`, `\\text{Kết quả} = ?`];

  const fullLatexSteps =
    unknown === 'whole'
      ? [`${valA} + ${valB} = ${whole}\\text{${unitSuffix}}`]
      : unknown === 'b'
      ? [`${whole} - ${valA} = ${valB}\\text{${unitSuffix}}`]
      : [`${whole} - ${valB} = ${valA}\\text{${unitSuffix}}`];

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
      `Số tròn chục: ${wholeLabel}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'Ghép hoặc tách các bó 10 để tính nhanh số tròn chục.',
        interactiveRule: 'Tính theo số chục rồi viết thêm chữ số 0',
        groups: [
          makeGroup('gA', labelA, iconA, valA / 10, 10, '#0284C7', {
            displayMode: 'groups',
            isUnknown: unknown === 'a',
            hideCountBeforeSolve: unknown === 'a',
          }),
          makeGroup('gB', labelB, iconB, valB / 10, 10, '#10B981', {
            displayMode: 'groups',
            isUnknown: unknown === 'b',
            hideCountBeforeSolve: unknown === 'b',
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
          targetBarIds: ['pA', 'pB'],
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
 * Helper 3: Cấu tạo số đến 100 (Chục & Đơn vị) bằng Place Value Chart.
 * - mode = 'build': Từ tens chục & ones đơn vị -> số num.
 * - mode = 'tens_digit': Hỏi chữ số hàng chục (hoặc số chục) của num.
 * - mode = 'ones_digit': Hỏi chữ số hàng đơn vị (hoặc số đơn vị) của num.
 */
function makePlaceValueQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  tens: number; // 1..9
  ones: number; // 0..9
  mode: 'build' | 'tens_digit' | 'ones_digit';
  unit?: string;
  iconTens?: string;
  iconOnes?: string;
  hint: string;
  explanation: string[];
  distractors?: number[];
}): InMonthQuestion {
  const {
    id,
    stage,
    skillDomain,
    prompt,
    tens,
    ones,
    mode,
    unit = '',
    iconTens = '📦',
    iconOnes = '🧱',
    hint,
    explanation,
  } = params;

  const num = tens * 10 + ones;
  const ans = mode === 'build' ? num : mode === 'tens_digit' ? tens : ones;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const swapped = ones * 10 + tens;
  const defaultDistractors =
    mode === 'build'
      ? [swapped !== num && swapped > 0 ? swapped : num + 10, num + 1, Math.max(10, num - 1)]
      : mode === 'tens_digit'
      ? [ones > 0 && ones !== tens ? ones : tens + 1, Math.max(1, tens - 1), tens * 10]
      : [tens !== ones ? tens : ones + 1, ones + 1, Math.max(0, ones - 1)];
  const rawDistractors = params.distractors ?? defaultDistractors;
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const groups: CPAConcreteGroup[] = [
    makeGroup('gTens', `${tens} chục`, iconTens, tens, 10, '#0284C7', {
      displayMode: 'groups',
      showUnitValueBeforeSolve: true,
    }),
  ];
  if (ones > 0) {
    groups.push(
      makeGroup('gOnes', `${ones} đơn vị`, iconOnes, ones, 1, '#F59E0B', {
        displayMode: 'units',
      })
    );
  }

  const guidedLatexSteps =
    mode === 'build'
      ? [`\\text{${tens} chục và ${ones} đơn vị} = ?`]
      : mode === 'tens_digit'
      ? [`\\text{Hàng chục của } ${num} = ?`]
      : [`\\text{Hàng đơn vị của } ${num} = ?`];

  const fullLatexSteps =
    mode === 'build'
      ? [`${tens * 10} + ${ones} = ${num}\\text{${unitSuffix}}`]
      : mode === 'tens_digit'
      ? [`${num} = ${tens}\\text{ chục và } ${ones}\\text{ đơn vị} \\Rightarrow ${tens}`]
      : [`${num} = ${tens}\\text{ chục và } ${ones}\\text{ đơn vị} \\Rightarrow ${ones}`];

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
      mode === 'build' ? `Ghép số từ ${tens} chục và ${ones} đơn vị` : `Cấu tạo số ${num}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          mode === 'build'
            ? `Ghép ${tens} thanh chục và ${ones} khối đơn vị thành số có 2 chữ số.`
            : `Quan sát cột Chục và cột Đơn vị của số ${num}.`,
        interactiveRule: 'Số có 2 chữ số = Chữ số hàng chục ghép với chữ số hàng đơn vị',
        groups,
      },
      {
        kind: 'place_value_chart',
        mode: mode === 'build' ? 'build_number' : 'decompose',
        primaryNumber: num,
        highlightPlace: mode === 'tens_digit' ? 'tens' : mode === 'ones_digit' ? 'ones' : undefined,
        digitCards: mode === 'build' ? [tens, ones] : undefined,
        expectedResult: ans,
        hideResultBeforeSolve: true,
        chartHint: 'Cột bên trái là Chục, cột bên phải là Đơn vị',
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
 * Helper 4: Cộng / Trừ theo cấu tạo số (a0 + b = ab, ab - b = a0, ab - a0 = b, hoặc +10/-10/+20/-20).
 * Sử dụng place_value_chart mode 'add_sub'.
 */
function makePlaceValueAddSubQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  primaryNumber: number;
  secondaryNumber: number;
  operation: 'add' | 'subtract';
  unit?: string;
  iconA?: string;
  iconB?: string;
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
    unit = '',
    iconA = '📦',
    iconB = '🧱',
    hint,
    explanation,
  } = params;

  const ans = operation === 'add' ? primaryNumber + secondaryNumber : primaryNumber - secondaryNumber;
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const rawDistractors = params.distractors ?? [
    ans + 1,
    Math.max(1, ans - 1),
    ans + 10 <= 100 ? ans + 10 : Math.max(1, ans - 10),
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n >= 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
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
      operation === 'add' ? `Ghép số: ${primaryNumber} và ${secondaryNumber}` : `Tách số từ ${primaryNumber}`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt:
          operation === 'add'
            ? `Gộp ${primaryNumber} và ${secondaryNumber} theo hàng Chục – Đơn vị.`
            : `Từ ${primaryNumber}, tách bớt ${secondaryNumber} theo hàng Chục – Đơn vị.`,
        interactiveRule: 'Tính riêng hàng Chục và hàng Đơn vị',
        groups: [
          makeGroup('gP', 'Số ban đầu', iconA, Math.max(1, primaryNumber), 1, '#0284C7', {
            displayMode: 'measurement',
            beforeSolveBadge: `${primaryNumber}`,
          }),
          makeGroup('gS', operation === 'add' ? 'Thêm vào' : 'Bớt đi', iconB, Math.max(1, secondaryNumber), 1, '#F59E0B', {
            displayMode: 'measurement',
            beforeSolveBadge: `${secondaryNumber}`,
          }),
        ],
      },
      {
        kind: 'place_value_chart',
        mode: 'add_sub',
        primaryNumber,
        secondaryNumber,
        operation,
        expectedResult: ans,
        hideResultBeforeSolve: true,
      },
      {
        unknownSymbol: '?',
        guidedLatexSteps: [
          `\\text{Kết quả} = ${primaryNumber} \\;?\\; ${secondaryNumber}`,
          `\\text{Số cần tìm} = ?`,
        ],
        fullLatexSteps: [`${primaryNumber} ${opSymbol} ${secondaryNumber} = ${ans}\\text{${unitSuffix}}`],
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

/**
 * Helper 5: So sánh số & Tìm chênh lệch trên Bảng trăm (Measurement Lab length_chart).
 * Hỗ trợ:
 *  - operation = 'chart_target_value': tìm số lớn nhất, bé nhất, hoặc đứng thứ 2 trong nhóm 2..4 số.
 *  - operation = 'chart_extremes_diff': tìm hiệu giữa số lớn nhất và bé nhất.
 */
function makeCompareChartQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  items: { label: string; value: number; color: string; masked?: boolean }[];
  operation: 'chart_target_value' | 'chart_extremes_diff';
  expectedValue: number;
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
    items,
    operation,
    expectedValue,
    unit = '',
    icon = '📊',
    hint,
    explanation,
  } = params;

  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${expectedValue}${unitSuffix}`;

  const itemValues = items.map((i) => i.value);
  const defaultDistractors =
    operation === 'chart_target_value'
      ? [...itemValues.filter((v) => v !== expectedValue), expectedValue + 10, Math.max(1, expectedValue - 1)]
      : [expectedValue + 10, Math.max(1, expectedValue - 10), expectedValue + 2];
  const rawDistractors = params.distractors ?? defaultDistractors;
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== expectedValue).map((n) => `${n}${unitSuffix}`)
  );

  const maxV = Math.max(...itemValues);
  const minV = Math.min(...itemValues);

  const guidedLatexSteps =
    operation === 'chart_extremes_diff'
      ? [`\\text{Chênh lệch} = ${maxV} \\;?\\; ${minV}`, `\\text{Kết quả} = ?`]
      : [`\\text{So sánh các số: } ${itemValues.join(',\\; ')} \\rightarrow ?`, `\\text{Số cần tìm} = ?`];

  const fullLatexSteps =
    operation === 'chart_extremes_diff'
      ? [`${maxV} - ${minV} = ${expectedValue}\\text{${unitSuffix}}`]
      : [`\\text{Đáp án đúng là } ${expectedValue}\\text{${unitSuffix}}`];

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
      operation === 'chart_extremes_diff' ? 'So sánh & tìm chênh lệch' : 'So sánh các số phạm vi 100',
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: 'So sánh hàng Chục trước; nếu hàng Chục bằng nhau thì so sánh tiếp hàng Đơn vị.',
        interactiveRule: 'Số có hàng chục lớn hơn thì lớn hơn',
        groups: items.slice(0, 2).map((it, idx) =>
          makeGroup(`gCmp${idx + 1}`, it.label, icon, Math.max(1, it.value), 1, it.color, {
            displayMode: 'measurement',
            beforeSolveBadge: `${it.value}`,
          })
        ),
      },
      {
        kind: 'measurement_lab',
        subtype: 'length_chart',
        operation,
        operands: itemValues,
        expectedNumericResult: expectedValue,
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
        finalAnswerLatex: `${expectedValue}\\text{${unitSuffix}}`,
        finalNumericValue: expectedValue,
      }
    ),
  };
}

/**
 * Helper 6: Dãy số cách đều (Liền trước/liền sau ±1, Bảng trăm ±10, Đếm nhảy ±2, ±5, ±10).
 * Đảm bảo terms.length >= 4 và terms[missingIndex] === expectedValue.
 */
function makeSequenceQuestion(params: {
  id: string;
  stage: InMonthQuestion['stage'];
  skillDomain: InMonthSkillDomain;
  prompt: string;
  terms: number[]; // >= 4 arithmetic terms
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
    icon = '🐇',
    hint,
    explanation,
  } = params;

  const ans = terms[missingIndex];
  const diff = terms[1] - terms[0];
  const stepLabel = diff >= 0 ? `+${diff}` : `${diff}`;
  const stepLabels = terms.slice(0, -1).map(() => stepLabel);
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctAnswer = `${ans}${unitSuffix}`;

  const absDiff = Math.abs(diff);
  const rawDistractors = params.distractors ?? [
    ans + absDiff,
    Math.max(1, ans - absDiff),
    ans + 1,
  ];
  const options = makeOptions(
    correctAnswer,
    rawDistractors.filter((n) => n > 0 && n !== ans).map((n) => `${n}${unitSuffix}`)
  );

  const prevTerm = missingIndex > 0 ? terms[missingIndex - 1] : terms[missingIndex + 1];
  const guidedLatexSteps = [
    `\\text{Quy luật dãy số từ } ${prevTerm} \\text{ là gì?}`,
    `\\text{Số cần điền} = ?`,
  ];

  const fullLatexSteps =
    missingIndex > 0
      ? [
          diff >= 0
            ? `${prevTerm} + ${absDiff} = ${ans}\\text{${unitSuffix}}`
            : `${prevTerm} - ${absDiff} = ${ans}\\text{${unitSuffix}}`,
        ]
      : [
          diff >= 0
            ? `${prevTerm} - ${absDiff} = ${ans}\\text{${unitSuffix}}`
            : `${prevTerm} + ${absDiff} = ${ans}\\text{${unitSuffix}}`,
        ];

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
      `Dãy số cách đều (${stepLabel})`,
      {
        itemName: unit || 'đơn vị',
        unitLabel: unit || 'đơn vị',
        actionPrompt: `Quan sát bước nhảy giữa hai số liên tiếp để tìm số ở dấu ?.`,
        interactiveRule: ruleHint,
        groups: [
          makeGroup('gStart', 'Số bắt đầu', icon, Math.max(1, terms[0]), 1, '#0284C7', {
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
        guidedLatexSteps,
        fullLatexSteps,
        finalAnswerLatex: `${ans}\\text{${unitSuffix}}`,
        finalNumericValue: ans,
      }
    ),
  };
}

// ============================================================================
// TUẦN 1 (NGÀY 1–4): SỐ TRÒN CHỤC & ĐẾM THEO NHÓM 10 ('measurement')
// ============================================================================

const WEEK1_THEMES = [
  {
    day: 1,
    title: 'Ngày 1: Làm Quen Các Số Tròn Chục (10, 20, 30, 40, 50)',
    topicTag: 'Số tròn chục 10–50',
    goals: [
      'Nhận biết các số tròn chục từ 10 đến 50 bằng cách gom thành bó 10',
      'Đọc, viết và đếm tiến theo nhóm 10: 10, 20, 30, 40, 50',
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Mở Rộng Số Tròn Chục Đến 100 (60, 70, 80, 90, 100)',
    topicTag: 'Số tròn chục 60–100',
    goals: [
      'Nhận biết và đếm thành thạo các số tròn chục 60, 70, 80, 90 và 100',
      'Hiểu 10 chục bằng 100 (một trăm) và so sánh hai số tròn chục',
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Quy Đổi Chục – Đơn Vị & Đếm Bó 10',
    topicTag: 'Quy đổi Chục & Nhóm 10',
    goals: [
      'Quy đổi nhanh giữa số chục và giá trị (ví dụ: 7 chục = 70, 80 = 8 chục)',
      'Vận dụng đếm theo nhóm 10 để giải toán thực tế (hộp bút, túi kẹo, khay trứng)',
    ],
  },
  {
    day: 4,
    title: 'Ngày 4: Ghép & Tách Các Số Tròn Chục',
    topicTag: 'Cộng – Trừ tròn chục',
    goals: [
      'Tính nhẩm phép cộng, trừ các số tròn chục trong phạm vi 100 (30 + 20, 80 − 30)',
      'Tìm số tròn chục còn thiếu bằng Sơ đồ thanh Phần – Tổng',
    ],
  },
];

function buildWeek1Questions(day: number): InMonthQuestion[] {
  const d = `g1-s8-d${day}`;
  if (day === 1) {
    return [
      makeTensBundleQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Trên bàn có 1 bó gồm 10 que tính. Hỏi có tất cả bao nhiêu que tính?',
        tens: 1, mode: 'to_value', unit: 'que tính', itemName: 'que tính', icon: '🥢',
        hint: '1 bó là 1 chục, bằng 10 que tính.', explanation: ['1 chục = 10 que tính.'],
        distractors: [20, 30, 5],
      }),
      makeTensBundleQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé xếp 2 bó que tính, mỗi bó có 10 que. Hỏi bé có tất cả bao nhiêu que tính?',
        tens: 2, mode: 'to_value', unit: 'que tính', itemName: 'que tính', icon: '🥢',
        hint: 'Đếm theo chục: 10, 20.', explanation: ['2 bó 10 là 2 chục = 20 que tính.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Có 3 hộp bút màu, mỗi hộp có 10 chiếc bút. Hỏi có tất cả bao nhiêu chiếc bút màu?',
        tens: 3, mode: 'to_value', unit: 'chiếc bút', itemName: 'chiếc bút', icon: '🖍️',
        hint: 'Đếm 3 lần mười: 10, 20, 30.', explanation: ['3 chục = 30 chiếc bút màu.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Cô giáo chia 4 túi kẹo, mỗi túi có 10 viên kẹo. Hỏi có tất cả bao nhiêu viên kẹo?',
        tens: 4, mode: 'to_value', unit: 'viên kẹo', itemName: 'viên kẹo', icon: '🍬',
        hint: '4 chục bằng bao nhiêu?', explanation: ['4 chục = 40 viên kẹo.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Trong khay có 5 vỉ trứng, mỗi vỉ có 10 quả trứng. Hỏi có tất cả bao nhiêu quả trứng?',
        tens: 5, mode: 'to_value', unit: 'quả trứng', itemName: 'quả trứng', icon: '🥚',
        hint: 'Đếm 5 nhóm 10: 10, 20, 30, 40, 50.', explanation: ['5 chục = 50 quả trứng.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Điền số tròn chục còn thiếu vào dãy: 10, 20, 30, ?',
        terms: [10, 20, 30, 40], missingIndex: 3, ruleHint: 'Mỗi số tăng thêm 10 (1 chục)',
        hint: 'Sau 30 là số tròn chục nào?', explanation: ['30 + 10 = 40.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Điền số tròn chục còn thiếu vào dãy: 20, 30, 40, ?',
        terms: [20, 30, 40, 50], missingIndex: 3, ruleHint: 'Đếm thêm 10 mỗi bước',
        hint: '40 thêm 10 bằng mấy?', explanation: ['40 + 10 = 50.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Số 30 gồm mấy chục?',
        tens: 3, mode: 'to_tens', unit: 'chục', itemName: 'que tính', icon: '📦',
        hint: '30 gồm mấy nhóm 10?', explanation: ['30 = 3 chục.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Số 50 gồm mấy chục?',
        tens: 5, mode: 'to_tens', unit: 'chục', itemName: 'que tính', icon: '📦',
        hint: 'Đếm 10, 20, 30, 40, 50 xem có mấy chục.', explanation: ['50 = 5 chục.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Điền số tròn chục còn thiếu ở giữa dãy: 10, 20, ?, 40, 50',
        terms: [10, 20, 30, 40, 50], missingIndex: 2, ruleHint: 'Mỗi số tăng thêm 10',
        hint: 'Số tròn chục đứng giữa 20 và 40 là số nào?', explanation: ['20 + 10 = 30.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Giỏ A có 30 quả cam, giỏ B có 50 quả cam, giỏ C có 20 quả cam. Hỏi giỏ nào có nhiều cam nhất (nhiều nhất là bao nhiêu quả)?',
        items: [
          { label: 'Giỏ A', value: 30, color: '#0284C7' },
          { label: 'Giỏ B', value: 50, color: '#10B981' },
          { label: 'Giỏ C', value: 20, color: '#F59E0B' },
        ],
        operation: 'chart_target_value', expectedValue: 50, unit: 'quả cam', icon: '🍊',
        hint: 'So sánh 3 chục, 5 chục và 2 chục.', explanation: ['50 > 30 > 20 nên nhiều nhất là 50 quả cam.'],
      }),
    ];
  }

  if (day === 2) {
    return [
      makeTensBundleQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Có 6 bó hoa, mỗi bó có 10 bông hoa. Hỏi có tất cả bao nhiêu bông hoa?',
        tens: 6, mode: 'to_value', unit: 'bông hoa', itemName: 'bông hoa', icon: '🌼',
        hint: '6 chục bằng bao nhiêu?', explanation: ['6 chục = 60 bông hoa.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: 'Bé có 7 túi bi, mỗi túi có 10 viên bi. Hỏi bé có tất cả bao nhiêu viên bi?',
        tens: 7, mode: 'to_value', unit: 'viên bi', itemName: 'viên bi', icon: '🔵',
        hint: '7 chục bằng bao nhiêu?', explanation: ['7 chục = 70 viên bi.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Thư viện xếp 8 chồng sách, mỗi chồng có 10 quyển. Hỏi có tất cả bao nhiêu quyển sách?',
        tens: 8, mode: 'to_value', unit: 'quyển sách', itemName: 'quyển sách', icon: '📚',
        hint: '8 chục bằng 80.', explanation: ['8 chục = 80 quyển sách.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Cửa hàng có 9 hộp bánh, mỗi hộp có 10 cái bánh. Hỏi có tất cả bao nhiêu cái bánh?',
        tens: 9, mode: 'to_value', unit: 'cái bánh', itemName: 'cái bánh', icon: '🍪',
        hint: '9 chục bằng 90.', explanation: ['9 chục = 90 cái bánh.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Có 10 bó que tính, mỗi bó 10 que. Hỏi có tất cả bao nhiêu que tính?',
        tens: 10, mode: 'to_value', unit: 'que tính', itemName: 'que tính', icon: '🥢',
        hint: '10 chục bằng một trăm!', explanation: ['10 chục = 100 que tính.'],
        distractors: [90, 80, 10],
      }),
      makeSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Điền số tròn chục còn thiếu: 50, 60, 70, ?',
        terms: [50, 60, 70, 80], missingIndex: 3, ruleHint: 'Mỗi số tăng thêm 10',
        hint: 'Sau 70 là số tròn chục nào?', explanation: ['70 + 10 = 80.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Điền số tròn chục còn thiếu: 70, 80, 90, ?',
        terms: [70, 80, 90, 100], missingIndex: 3, ruleHint: 'Mỗi số tăng thêm 10',
        hint: '90 thêm 10 bằng bao nhiêu?', explanation: ['90 + 10 = 100.'],
        distractors: [91, 80, 95],
      }),
      makeSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Đếm lùi số tròn chục: 100, 90, 80, ?',
        terms: [100, 90, 80, 70], missingIndex: 3, ruleHint: 'Mỗi số giảm đi 10',
        hint: '80 bớt 10 còn bao nhiêu?', explanation: ['80 − 10 = 70.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Số 100 gồm mấy chục?',
        tens: 10, mode: 'to_tens', unit: 'chục', itemName: 'đơn vị', icon: '💯',
        hint: 'Đếm 10, 20, ..., 100 có mấy chục?', explanation: ['100 gồm 10 chục.'],
        distractors: [9, 1, 100],
      }),
      makeCompareChartQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Trong các số tròn chục 60, 90, 70, số nào lớn nhất?',
        items: [
          { label: 'Số 60', value: 60, color: '#0284C7' },
          { label: 'Số 90', value: 90, color: '#10B981' },
          { label: 'Số 70', value: 70, color: '#F59E0B' },
        ],
        operation: 'chart_target_value', expectedValue: 90, icon: '⭐',
        hint: '9 chục lớn hơn 7 chục và 6 chục.', explanation: ['90 > 70 > 60 nên số lớn nhất là 90.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Trong các số 100, 80, 60, 70, số nào bé nhất?',
        items: [
          { label: '100', value: 100, color: '#7C3AED' },
          { label: '80', value: 80, color: '#0284C7' },
          { label: '60', value: 60, color: '#10B981' },
          { label: '70', value: 70, color: '#F59E0B' },
        ],
        operation: 'chart_target_value', expectedValue: 60, icon: '⭐',
        hint: '6 chục là ít nhất.', explanation: ['60 < 70 < 80 < 100 nên số bé nhất là 60.'],
      }),
    ];
  }

  if (day === 3) {
    return [
      makeTensBundleQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
        prompt: '4 chục bằng bao nhiêu?',
        tens: 4, mode: 'to_value', unit: '', itemName: 'đơn vị', icon: '📦',
        hint: '4 chục là 4 nhóm 10.', explanation: ['4 chục = 40.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
        prompt: '7 chục bằng bao nhiêu?',
        tens: 7, mode: 'to_value', unit: '', itemName: 'đơn vị', icon: '📦',
        hint: '7 chục viết là 70.', explanation: ['7 chục = 70.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Cô Mai có 60 bông hoa, cô bó thành các bó 10 bông. Hỏi cô bó được mấy bó hoa?',
        tens: 6, mode: 'to_tens', unit: 'bó hoa', itemName: 'bông hoa', icon: '💐',
        hint: '60 gồm mấy chục?', explanation: ['60 = 6 chục nên cô bó được 6 bó hoa.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bé xếp 80 chiếc bút chì vào các hộp, mỗi hộp 10 chiếc. Hỏi cần mấy hộp bút?',
        tens: 8, mode: 'to_tens', unit: 'hộp bút', itemName: 'chiếc bút', icon: '✏️',
        hint: '80 bằng mấy chục?', explanation: ['80 = 8 chục nên cần 8 hộp bút.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
        prompt: 'Bác nông dân thu hoạch 90 quả trứng và xếp vào các vỉ 10 quả. Hỏi xếp được mấy vỉ trứng?',
        tens: 9, mode: 'to_tens', unit: 'vỉ trứng', itemName: 'quả trứng', icon: '🥚',
        hint: '90 gồm 9 chục.', explanation: ['90 = 9 chục nên xếp được 9 vỉ trứng.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Số 20 gồm mấy chục?',
        tens: 2, mode: 'to_tens', unit: 'chục', itemName: 'đơn vị', icon: '📦',
        hint: '20 gồm 2 nhóm 10.', explanation: ['20 = 2 chục.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
        prompt: '9 chục bằng số nào?',
        tens: 9, mode: 'to_value', unit: '', itemName: 'đơn vị', icon: '📦',
        hint: '9 chục viết chữ số 9 và 0.', explanation: ['9 chục = 90.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Lớp 1A có 40 học sinh, mỗi hàng xếp 10 bạn. Hỏi lớp 1A xếp được mấy hàng?',
        tens: 4, mode: 'to_tens', unit: 'hàng', itemName: 'học sinh', icon: '👧',
        hint: '40 gồm mấy chục?', explanation: ['40 = 4 chục nên xếp được 4 hàng.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
        prompt: 'Một hộp có 10 chiếc bánh. Mẹ mua 5 hộp bánh. Hỏi mẹ mua tất cả bao nhiêu chiếc bánh?',
        tens: 5, mode: 'to_value', unit: 'chiếc bánh', itemName: 'chiếc bánh', icon: '🧁',
        hint: '5 hộp là 5 chục chiếc bánh.', explanation: ['5 chục = 50 chiếc bánh.'],
      }),
      makeTensBundleQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Một túi đựng 10 quả táo. Bác Hoa bán được 100 quả táo. Hỏi bác Hoa đã bán bao nhiêu túi táo?',
        tens: 10, mode: 'to_tens', unit: 'túi táo', itemName: 'quả táo', icon: '🍎',
        hint: '100 gồm mấy chục?', explanation: ['100 = 10 chục nên bác đã bán 10 túi táo.'],
        distractors: [9, 8, 100],
      }),
      makeSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
        prompt: 'Tìm số tròn chục còn thiếu trong dãy đếm lùi: 70, 60, ?, 40, 30',
        terms: [70, 60, 50, 40, 30], missingIndex: 2, ruleHint: 'Mỗi bước giảm 1 chục (−10)',
        hint: '60 bớt 10 bằng mấy?', explanation: ['60 − 10 = 50.'],
      }),
    ];
  }

  // Day 4: Ghép & tách số tròn chục
  return [
    makeTensBarQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Tính nhẩm: 20 + 10 = ?',
      labelA: 'Phần 1', labelB: 'Phần 2', wholeLabel: 'Tổng',
      valA: 20, valB: 10, unknown: 'whole', unit: '', iconA: '📦', iconB: '📦',
      hint: '2 chục + 1 chục = 3 chục.', explanation: ['20 + 10 = 30.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'measurement',
      prompt: 'Tính nhẩm: 30 + 20 = ?',
      labelA: 'Phần 1', labelB: 'Phần 2', wholeLabel: 'Tổng',
      valA: 30, valB: 20, unknown: 'whole', unit: '', iconA: '📦', iconB: '📦',
      hint: '3 chục + 2 chục = 5 chục.', explanation: ['30 + 20 = 50.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Bé An có 40 viên bi, bé Bình có 30 viên bi. Hỏi cả hai bạn có tất cả bao nhiêu viên bi?',
      labelA: 'Bé An', labelB: 'Bé Bình', wholeLabel: 'Cả hai bạn',
      valA: 40, valB: 30, unknown: 'whole', unit: 'viên bi', iconA: '🔵', iconB: '🟢',
      hint: '4 chục + 3 chục = 7 chục.', explanation: ['40 + 30 = 70 viên bi.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Trong hộp có 60 cây bút màu. Cô giáo phát cho lớp 20 cây. Hỏi trong hộp còn lại bao nhiêu cây bút màu?',
      labelA: 'Đã phát', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 20, valB: 40, unknown: 'b', unit: 'cây bút', iconA: '🖍️', iconB: '🖍️',
      hint: '6 chục − 2 chục = 4 chục.', explanation: ['60 − 20 = 40 cây bút.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'measurement',
      prompt: 'Tủ sách có 80 quyển truyện. Các bạn mượn đi 30 quyển. Hỏi trên tủ còn lại bao nhiêu quyển truyện?',
      labelA: 'Đã mượn', labelB: 'Còn lại', wholeLabel: 'Ban đầu',
      valA: 30, valB: 50, unknown: 'b', unit: 'quyển truyện', iconA: '📘', iconB: '📗',
      hint: '8 chục − 3 chục = 5 chục.', explanation: ['80 − 30 = 50 quyển truyện.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tính nhẩm: 50 + 40 = ?',
      labelA: '50', labelB: '40', wholeLabel: 'Tổng',
      valA: 50, valB: 40, unknown: 'whole', unit: '', iconA: '📦', iconB: '📦',
      hint: '5 chục + 4 chục = 9 chục.', explanation: ['50 + 40 = 90.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tính nhẩm: 60 + 40 = ?',
      labelA: '60', labelB: '40', wholeLabel: 'Tổng',
      valA: 60, valB: 40, unknown: 'whole', unit: '', iconA: '📦', iconB: '📦',
      hint: '6 chục + 4 chục = 10 chục = 100.', explanation: ['60 + 40 = 100.'],
      distractors: [90, 80, 70],
    }),
    makeTensBarQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tính nhẩm: 90 − 40 = ?',
      labelA: 'Bớt 40', labelB: 'Còn lại', wholeLabel: 'Ban đầu 90',
      valA: 40, valB: 50, unknown: 'b', unit: '', iconA: '📦', iconB: '📦',
      hint: '9 chục − 4 chục = 5 chục.', explanation: ['90 − 40 = 50.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'measurement',
      prompt: 'Tính nhẩm: 100 − 30 = ?',
      labelA: 'Bớt 30', labelB: 'Còn lại', wholeLabel: 'Ban đầu 100',
      valA: 30, valB: 70, unknown: 'b', unit: '', iconA: '📦', iconB: '📦',
      hint: '10 chục − 3 chục = 7 chục.', explanation: ['100 − 30 = 70.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Tìm số tròn chục còn thiếu: ? + 20 = 60',
      labelA: 'Số cần tìm', labelB: 'Thêm 20', wholeLabel: 'Tổng 60',
      valA: 40, valB: 20, unknown: 'a', unit: '', iconA: '❓', iconB: '📦',
      hint: '6 chục − 2 chục = 4 chục.', explanation: ['60 − 20 = 40. Vậy số cần tìm là 40.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'measurement',
      prompt: 'Tìm số tròn chục còn thiếu: 80 − ? = 30',
      labelA: 'Số cần tìm', labelB: 'Còn 30', wholeLabel: 'Ban đầu 80',
      valA: 50, valB: 30, unknown: 'a', unit: '', iconA: '❓', iconB: '📦',
      hint: '8 chục − 3 chục = 5 chục.', explanation: ['80 − 30 = 50. Vậy số cần tìm là 50.'],
    }),
  ];
}

// ============================================================================
// TUẦN 2 (NGÀY 6–9): CẤU TẠO SỐ ĐẾN 100 — CHỤC & ĐƠN VỊ ('bar_model')
// ============================================================================

const WEEK2_THEMES = [
  {
    day: 6,
    title: 'Ngày 6: Cấu Tạo Số Từ 21 Đến 50 (Chục & Đơn Vị)',
    topicTag: 'Chục & Đơn vị 21–50',
    goals: [
      'Đọc và viết số từ 21 đến 50 dựa vào số thanh chục và khối đơn vị',
      'Phân tích số thành chục và đơn vị (ví dụ: 34 gồm 3 chục và 4 đơn vị)',
    ],
  },
  {
    day: 7,
    title: 'Ngày 7: Cấu Tạo Số Từ 51 Đến 99 (Chục & Đơn Vị)',
    topicTag: 'Chục & Đơn vị 51–99',
    goals: [
      'Mở rộng đọc, viết và phân tích cấu tạo số từ 51 đến 99',
      'Tránh nhầm lẫn thứ tự hàng chục và hàng đơn vị (ví dụ: 57 và 75)',
    ],
  },
  {
    day: 8,
    title: 'Ngày 8: Viết Số Thành Tổng Chục & Đơn Vị (a0 + b)',
    topicTag: 'Tổng chục & đơn vị',
    goals: [
      'Thực hiện phép cộng số tròn chục với số có 1 chữ số (40 + 7 = 47)',
      'Tách ngược hàng đơn vị hoặc hàng chục (65 − 5 = 60, 65 − 60 = 5)',
    ],
  },
  {
    day: 9,
    title: 'Ngày 9: Tìm Chữ Số Hàng Chục, Hàng Đơn Vị & Giải Đố Số',
    topicTag: 'Giải đố Chục – Đơn vị',
    goals: [
      'Xác định chính xác chữ số hàng chục và chữ số hàng đơn vị của số có 2 chữ số',
      'Giải các bài toán đố vui tìm số có 2 chữ số theo điều kiện chục – đơn vị',
    ],
  },
];

function buildWeek2Questions(day: number): InMonthQuestion[] {
  const d = `g1-s8-d${day}`;
  if (day === 6) {
    return [
      makePlaceValueQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Số gồm 2 chục và 3 đơn vị được viết là số nào?',
        tens: 2, ones: 3, mode: 'build',
        hint: 'Viết chữ số 2 ở hàng chục, chữ số 3 ở hàng đơn vị.', explanation: ['2 chục và 3 đơn vị là số 23.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Số gồm 3 chục và 4 đơn vị được viết là số nào?',
        tens: 3, ones: 4, mode: 'build',
        hint: '3 chục là 30, thêm 4 đơn vị là 34.', explanation: ['3 chục và 4 đơn vị là số 34.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trên bàn có 2 bó 10 que tính và 6 que tính lẻ. Hỏi có tất cả bao nhiêu que tính?',
        tens: 2, ones: 6, mode: 'build', unit: 'que tính', iconTens: '🥢', iconOnes: '📍',
        hint: '2 chục và 6 đơn vị bằng 26.', explanation: ['20 + 6 = 26 que tính.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé Mai có 3 hộp 10 cây bút màu và 7 cây bút lẻ. Hỏi bé Mai có tất cả bao nhiêu cây bút màu?',
        tens: 3, ones: 7, mode: 'build', unit: 'cây bút', iconTens: '🖍️', iconOnes: '✏️',
        hint: '3 chục và 7 đơn vị là 37.', explanation: ['30 + 7 = 37 cây bút.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trong giỏ có 4 túi 10 viên bi và 5 viên bi lẻ. Hỏi có tất cả bao nhiêu viên bi?',
        tens: 4, ones: 5, mode: 'build', unit: 'viên bi', iconTens: '🔵', iconOnes: '🔮',
        hint: '4 chục và 5 đơn vị là 45.', explanation: ['40 + 5 = 45 viên bi.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Số 29 gồm mấy chục và 9 đơn vị?',
        tens: 2, ones: 9, mode: 'tens_digit', unit: 'chục',
        hint: 'Chữ số đứng trước là hàng chục.', explanation: ['Số 29 gồm 2 chục và 9 đơn vị.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Số 38 gồm 3 chục và mấy đơn vị?',
        tens: 3, ones: 8, mode: 'ones_digit', unit: 'đơn vị',
        hint: 'Chữ số đứng sau là hàng đơn vị.', explanation: ['Số 38 gồm 3 chục và 8 đơn vị.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Số 42 gồm mấy chục và 2 đơn vị?',
        tens: 4, ones: 2, mode: 'tens_digit', unit: 'chục',
        hint: 'Xem chữ số bên trái của số 42.', explanation: ['Số 42 gồm 4 chục và 2 đơn vị.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Số gồm 4 chục và 9 đơn vị là số nào?',
        tens: 4, ones: 9, mode: 'build',
        hint: '40 + 9 = 49.', explanation: ['4 chục và 9 đơn vị viết là 49.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Cửa hàng có 4 khay bánh, mỗi khay 10 chiếc và thêm 8 chiếc bánh ở ngoài. Hỏi có tất cả bao nhiêu chiếc bánh?',
        tens: 4, ones: 8, mode: 'build', unit: 'chiếc bánh', iconTens: '🧁', iconOnes: '🍪',
        hint: '4 khay là 40 chiếc, thêm 8 chiếc là 48.', explanation: ['40 + 8 = 48 chiếc bánh.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Một số có hàng đơn vị là 1 và hàng chục là 3. Hỏi đó là số nào?',
        tens: 3, ones: 1, mode: 'build',
        hint: 'Chú ý: hàng chục đứng trước (3), hàng đơn vị đứng sau (1).', explanation: ['3 chục và 1 đơn vị là số 31 (không phải 13).'],
      }),
    ];
  }

  if (day === 7) {
    return [
      makePlaceValueQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Số gồm 5 chục và 2 đơn vị là số nào?',
        tens: 5, ones: 2, mode: 'build',
        hint: '5 chục và 2 đơn vị viết là 52.', explanation: ['50 + 2 = 52.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Số gồm 6 chục và 5 đơn vị là số nào?',
        tens: 6, ones: 5, mode: 'build',
        hint: '6 chục là 60, thêm 5 đơn vị là 65.', explanation: ['60 + 5 = 65.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Có 7 bó 10 bông hoa và 4 bông hoa lẻ. Hỏi có tất cả bao nhiêu bông hoa?',
        tens: 7, ones: 4, mode: 'build', unit: 'bông hoa', iconTens: '💐', iconOnes: '🌹',
        hint: '7 chục và 4 đơn vị là 74.', explanation: ['70 + 4 = 74 bông hoa.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé Bi có 8 túi 10 viên bi và 6 viên bi lẻ. Hỏi bé Bi có tất cả bao nhiêu viên bi?',
        tens: 8, ones: 6, mode: 'build', unit: 'viên bi', iconTens: '🔵', iconOnes: '🔮',
        hint: '8 chục và 6 đơn vị là 86.', explanation: ['80 + 6 = 86 viên bi.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trong kho có 9 thùng 10 hộp sữa và 3 hộp sữa lẻ. Hỏi có tất cả bao nhiêu hộp sữa?',
        tens: 9, ones: 3, mode: 'build', unit: 'hộp sữa', iconTens: '🥛', iconOnes: '🧃',
        hint: '9 chục và 3 đơn vị là 93.', explanation: ['90 + 3 = 93 hộp sữa.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Số 57 gồm mấy chục và 7 đơn vị?',
        tens: 5, ones: 7, mode: 'tens_digit', unit: 'chục',
        hint: 'Chữ số hàng chục của 57 là 5.', explanation: ['Số 57 gồm 5 chục và 7 đơn vị.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Số 75 gồm 7 chục và mấy đơn vị?',
        tens: 7, ones: 5, mode: 'ones_digit', unit: 'đơn vị',
        hint: 'Chữ số hàng đơn vị của 75 là 5.', explanation: ['Số 75 gồm 7 chục và 5 đơn vị.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Số 89 gồm mấy chục và 9 đơn vị?',
        tens: 8, ones: 9, mode: 'tens_digit', unit: 'chục',
        hint: 'Chữ số đứng trước là 8.', explanation: ['Số 89 gồm 8 chục và 9 đơn vị.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Số 94 gồm 9 chục và mấy đơn vị?',
        tens: 9, ones: 4, mode: 'ones_digit', unit: 'đơn vị',
        hint: 'Chữ số đứng sau là 4.', explanation: ['Số 94 gồm 9 chục và 4 đơn vị.'],
      }),
      makePlaceValueQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Số gồm 9 chục và 9 đơn vị là số lớn nhất có hai chữ số. Đó là số nào?',
        tens: 9, ones: 9, mode: 'build',
        hint: '9 chục và 9 đơn vị viết là 99.', explanation: ['90 + 9 = 99.'],
        distractors: [90, 98, 100],
      }),
      makePlaceValueQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Số gồm 2 đơn vị và 6 chục được viết là số nào?',
        tens: 6, ones: 2, mode: 'build',
        hint: 'Hàng chục viết trước (6), hàng đơn vị viết sau (2).', explanation: ['6 chục và 2 đơn vị là số 62 (không phải 26).'],
      }),
    ];
  }

  if (day === 8) {
    return [
      makePlaceValueAddSubQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm theo cấu tạo số: 30 + 5 = ?',
        primaryNumber: 30, secondaryNumber: 5, operation: 'add',
        hint: '3 chục thêm 5 đơn vị là 35.', explanation: ['30 + 5 = 35.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm theo cấu tạo số: 40 + 7 = ?',
        primaryNumber: 40, secondaryNumber: 7, operation: 'add',
        hint: '4 chục thêm 7 đơn vị là 47.', explanation: ['40 + 7 = 47.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Bé có 50 viên kẹo trong túi và 8 viên kẹo ở ngoài. Hỏi bé có tất cả bao nhiêu viên kẹo?',
        primaryNumber: 50, secondaryNumber: 8, operation: 'add', unit: 'viên kẹo', iconA: '🍬', iconB: '🍭',
        hint: '50 + 8 = 58.', explanation: ['50 + 8 = 58 viên kẹo.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Trên giá có 64 quyển vở. Bé lấy bớt 4 quyển vở lẻ. Hỏi trên giá còn lại bao nhiêu quyển vở?',
        primaryNumber: 64, secondaryNumber: 4, operation: 'subtract', unit: 'quyển vở', iconA: '📘', iconB: '📓',
        hint: '64 gồm 60 và 4, bớt 4 còn 60.', explanation: ['64 − 4 = 60 quyển vở.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
        prompt: 'Có 76 quả cam trong rổ. Mẹ lấy đi 70 quả mang đi biếu. Hỏi còn lại bao nhiêu quả cam?',
        primaryNumber: 76, secondaryNumber: 70, operation: 'subtract', unit: 'quả cam', iconA: '🍊', iconB: '🍊',
        hint: '76 gồm 70 và 6, bớt 70 còn 6.', explanation: ['76 − 70 = 6 quả cam.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 70 + 9 = ?',
        primaryNumber: 70, secondaryNumber: 9, operation: 'add',
        hint: '7 chục và 9 đơn vị là 79.', explanation: ['70 + 9 = 79.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 80 + 3 = ?',
        primaryNumber: 80, secondaryNumber: 3, operation: 'add',
        hint: '8 chục và 3 đơn vị là 83.', explanation: ['80 + 3 = 83.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 48 − 8 = ?',
        primaryNumber: 48, secondaryNumber: 8, operation: 'subtract',
        hint: '48 bớt 8 đơn vị còn 4 chục.', explanation: ['48 − 8 = 40.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
        prompt: 'Tính nhẩm: 95 − 90 = ?',
        primaryNumber: 95, secondaryNumber: 90, operation: 'subtract',
        hint: '95 bớt 9 chục còn 5 đơn vị.', explanation: ['95 − 90 = 5.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tìm số còn thiếu: 60 + ? = 67',
        primaryNumber: 67, secondaryNumber: 60, operation: 'subtract',
        hint: '67 gồm 60 và mấy?', explanation: ['67 − 60 = 7. Vậy số cần tìm là 7.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
        prompt: 'Tìm số còn thiếu: ? + 6 = 86',
        primaryNumber: 86, secondaryNumber: 6, operation: 'subtract',
        hint: '86 gồm mấy chục và 6 đơn vị?', explanation: ['86 − 6 = 80. Vậy số cần tìm là 80.'],
      }),
    ];
  }

  // Day 9: Tìm chữ số hàng chục, hàng đơn vị & giải đố
  return [
    makePlaceValueQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Chữ số hàng chục của số 64 là số nào?',
      tens: 6, ones: 4, mode: 'tens_digit',
      hint: 'Chữ số bên trái của 64 là hàng chục.', explanation: ['Chữ số hàng chục của 64 là 6.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'bar_model',
      prompt: 'Chữ số hàng đơn vị của số 59 là số nào?',
      tens: 5, ones: 9, mode: 'ones_digit',
      hint: 'Chữ số bên phải của 59 là hàng đơn vị.', explanation: ['Chữ số hàng đơn vị của 59 là 9.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Số có chữ số hàng chục là 7 và chữ số hàng đơn vị là 0 là số nào?',
      tens: 7, ones: 0, mode: 'build',
      hint: '7 chục và 0 đơn vị là 70.', explanation: ['7 chục và 0 đơn vị viết là 70.'],
      distractors: [7, 71, 60],
    }),
    makePlaceValueQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Tìm số có hai chữ số giống nhau, biết chữ số hàng chục là 5.',
      tens: 5, ones: 5, mode: 'build',
      hint: 'Hàng chục là 5, hàng đơn vị cũng là 5.', explanation: ['Số đó là 55.'],
      distractors: [50, 54, 56],
    }),
    makePlaceValueQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'bar_model',
      prompt: 'Tìm số có chữ số hàng chục là 4 và chữ số hàng đơn vị nhiều hơn hàng chục 3 đơn vị.',
      tens: 4, ones: 7, mode: 'build',
      hint: 'Hàng đơn vị = 4 + 3 = 7.', explanation: ['Hàng chục là 4, hàng đơn vị là 4 + 3 = 7 nên số đó là 47.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Chữ số hàng chục của số 83 là số nào?',
      tens: 8, ones: 3, mode: 'tens_digit',
      hint: 'Xem chữ số bên trái của 83.', explanation: ['Chữ số hàng chục của 83 là 8.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Chữ số hàng đơn vị của số 91 là số nào?',
      tens: 9, ones: 1, mode: 'ones_digit',
      hint: 'Xem chữ số bên phải của 91.', explanation: ['Chữ số hàng đơn vị của 91 là 1.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Nếu thêm 1 chục (10) vào số 43 thì được số nào?',
      primaryNumber: 43, secondaryNumber: 10, operation: 'add',
      hint: '4 chục thêm 1 chục thành 5 chục, giữ nguyên 3 đơn vị.', explanation: ['43 + 10 = 53.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'bar_model',
      prompt: 'Nếu bớt 2 chục (20) từ số 75 thì còn lại số nào?',
      primaryNumber: 75, secondaryNumber: 20, operation: 'subtract',
      hint: '7 chục bớt 2 chục còn 5 chục, giữ nguyên 5 đơn vị.', explanation: ['75 − 20 = 55.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Tìm số có hai chữ số biết chữ số hàng chục là 8 và chữ số hàng đơn vị ít hơn hàng chục 5 đơn vị.',
      tens: 8, ones: 3, mode: 'build',
      hint: 'Hàng đơn vị = 8 − 5 = 3.', explanation: ['Hàng chục là 8, hàng đơn vị là 3 nên số đó là 83.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'bar_model',
      prompt: 'Từ hai thẻ số 3 và 7, bé ghép được số có hai chữ số lớn nhất là số nào?',
      tens: 7, ones: 3, mode: 'build',
      hint: 'Để số lớn nhất, đặt thẻ số lớn hơn (7) ở hàng chục.', explanation: ['Đặt 7 ở hàng chục, 3 ở hàng đơn vị ta được số 73.'],
    }),
  ];
}

// ============================================================================
// TUẦN 3 (NGÀY 11–14): SO SÁNH & SẮP XẾP SỐ TRÊN BẢNG TRĂM ('interval')
// ============================================================================

const WEEK3_THEMES = [
  {
    day: 11,
    title: 'Ngày 11: Số Liền Trước & Số Liền Sau Trong Phạm Vi 100',
    topicTag: 'Liền trước – Liền sau',
    goals: [
      'Tìm đúng số liền trước (−1) và số liền sau (+1) của mọi số từ 1 đến 100',
      'Xử lý tự tin các mốc chuyển chục (29 → 30, 50 → 49, 99 → 100)',
    ],
  },
  {
    day: 12,
    title: 'Ngày 12: Di Chuyển Trên Bảng Trăm (+1, −1, +10, −10)',
    topicTag: 'Di chuyển Bảng trăm',
    goals: [
      'Hiểu quy luật Bảng trăm: đi sang phải +1, sang trái −1, đi xuống +10, đi lên −10',
      'Tìm nhanh số ở ô liền trên, liền dưới trên Bảng trăm',
    ],
  },
  {
    day: 13,
    title: 'Ngày 13: So Sánh Hai Số Có Hai Chữ Số',
    topicTag: 'So sánh số đến 100',
    goals: [
      'So sánh hàng chục trước; nếu hàng chục bằng nhau thì so sánh tiếp hàng đơn vị',
      'Tìm số lớn hơn, bé hơn, lớn nhất và bé nhất trong phạm vi 100',
    ],
  },
  {
    day: 14,
    title: 'Ngày 14: Sắp Xếp Dãy Số & Tìm Chênh Lệch Trên Bảng Trăm',
    topicTag: 'Sắp xếp & Chênh lệch',
    goals: [
      'Sắp xếp nhóm 3–4 số theo thứ tự tăng dần hoặc giảm dần',
      'Tính chênh lệch giữa hai số trên cùng hàng hoặc cùng cột Bảng trăm',
    ],
  },
];

function buildWeek3Questions(day: number): InMonthQuestion[] {
  const d = `g1-s8-d${day}`;
  if (day === 11) {
    return [
      makeSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tìm số liền sau của số 24.',
        terms: [22, 23, 24, 25], missingIndex: 3, ruleHint: 'Số liền sau = thêm 1 (+1)',
        hint: '24 thêm 1 bằng mấy?', explanation: ['Số liền sau của 24 là 25.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Tìm số liền trước của số 36.',
        terms: [38, 37, 36, 35], missingIndex: 3, ruleHint: 'Số liền trước = bớt 1 (−1)',
        hint: '36 bớt 1 bằng mấy?', explanation: ['Số liền trước của 36 là 35.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tìm số liền sau của số 29 trên Bảng trăm.',
        terms: [27, 28, 29, 30], missingIndex: 3, ruleHint: 'Đếm thêm 1 qua mốc chục',
        hint: 'Sau 29 là số tròn chục nào?', explanation: ['29 + 1 = 30.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Tìm số liền trước của số 50 trên Bảng trăm.',
        terms: [52, 51, 50, 49], missingIndex: 3, ruleHint: 'Đếm lùi 1 từ số tròn chục',
        hint: 'Trước 50 là số nào?', explanation: ['50 − 1 = 49.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Số nào đứng ngay giữa số 58 và số 60?',
        terms: [57, 58, 59, 60], missingIndex: 2, ruleHint: 'Đếm liên tiếp +1',
        hint: '58, ..., 60.', explanation: ['Số đứng giữa 58 và 60 là 59.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tìm số liền sau của số 79.',
        terms: [77, 78, 79, 80], missingIndex: 3, ruleHint: 'Số liền sau = thêm 1',
        hint: '79 + 1 = 80.', explanation: ['Số liền sau của 79 là 80.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tìm số liền trước của số 70.',
        terms: [72, 71, 70, 69], missingIndex: 3, ruleHint: 'Số liền trước = bớt 1',
        hint: '70 bớt 1 là 69.', explanation: ['Số liền trước của 70 là 69.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tìm số liền sau của số 99.',
        terms: [97, 98, 99, 100], missingIndex: 3, ruleHint: 'Số liền sau = thêm 1',
        hint: '99 thêm 1 là một trăm!', explanation: ['99 + 1 = 100.'],
        distractors: [98, 90, 91],
      }),
      makeSequenceQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Tìm số liền trước của số 100.',
        terms: [100, 99, 98, 97], missingIndex: 1, ruleHint: 'Đếm lùi 1 từ 100',
        hint: '100 bớt 1 bằng 99.', explanation: ['Số liền trước của 100 là 99.'],
        distractors: [90, 98, 101],
      }),
      makeSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Số nhà của bé An là số liền sau của 68. Hỏi số nhà của bé An là bao nhiêu?',
        terms: [66, 67, 68, 69], missingIndex: 3, ruleHint: 'Số liền sau = +1',
        hint: '68 + 1 = 69.', explanation: ['Số nhà của bé An là 69.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Điền số còn thiếu vào dãy liên tiếp giảm dần: 83, 82, 81, ?, 79',
        terms: [83, 82, 81, 80, 79], missingIndex: 3, ruleHint: 'Mỗi bước giảm 1 (−1)',
        hint: '81 bớt 1 bằng 80.', explanation: ['81 − 1 = 80.'],
      }),
    ];
  }

  if (day === 12) {
    return [
      makeSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trên Bảng trăm, ô nằm ngay dưới số 14 là số nào (tăng thêm 10)?',
        terms: [4, 14, 24, 34], missingIndex: 2, ruleHint: 'Đi xuống 1 ô trên Bảng trăm: +10',
        hint: '14 + 10 = 24.', explanation: ['Ô ngay dưới 14 là 14 + 10 = 24.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trên Bảng trăm, ô nằm ngay dưới số 25 là số nào?',
        terms: [15, 25, 35, 45], missingIndex: 2, ruleHint: 'Đi xuống 1 ô: +10',
        hint: '25 + 10 = 35.', explanation: ['Ô ngay dưới 25 là 35.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trên Bảng trăm, ô nằm ngay trên số 47 là số nào (giảm đi 10)?',
        terms: [67, 57, 47, 37], missingIndex: 3, ruleHint: 'Đi lên 1 ô trên Bảng trăm: −10',
        hint: '47 − 10 = 37.', explanation: ['Ô ngay trên 47 là 47 − 10 = 37.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trên Bảng trăm, ô nằm ngay dưới số 58 là số nào?',
        terms: [38, 48, 58, 68], missingIndex: 3, ruleHint: 'Đi xuống 1 ô: +10',
        hint: '58 + 10 = 68.', explanation: ['Ô ngay dưới 58 là 68.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trên Bảng trăm, ô nằm ngay trên số 83 là số nào?',
        terms: [93, 83, 73, 63], missingIndex: 2, ruleHint: 'Đi lên 1 ô: −10',
        hint: '83 − 10 = 73.', explanation: ['Ô ngay trên 83 là 73.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Từ ô số 35 trên Bảng trăm, chú kiến đi sang phải 2 ô. Chú kiến đến ô số nào?',
        primaryNumber: 35, secondaryNumber: 2, operation: 'add', iconA: '🐜', iconB: '➡️',
        hint: 'Đi sang phải 2 ô là cộng thêm 2.', explanation: ['35 + 2 = 37.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Từ ô số 64 trên Bảng trăm, chú bọ rùa đi sang trái 3 ô. Chú bọ rùa đến ô số nào?',
        primaryNumber: 64, secondaryNumber: 3, operation: 'subtract', iconA: '🐞', iconB: '⬅️',
        hint: 'Đi sang trái 3 ô là trừ đi 3.', explanation: ['64 − 3 = 61.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trên Bảng trăm, từ ô số 26 đi xuống 2 hàng (tăng 20) sẽ gặp số nào?',
        terms: [16, 26, 36, 46], missingIndex: 3, ruleHint: 'Mỗi hàng xuống tăng +10',
        hint: '26 → 36 → 46.', explanation: ['26 + 20 = 46.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trên Bảng trăm, từ ô số 72 đi lên 2 hàng (giảm 20) sẽ gặp số nào?',
        terms: [82, 72, 62, 52], missingIndex: 3, ruleHint: 'Mỗi hàng lên giảm −10',
        hint: '72 → 62 → 52.', explanation: ['72 − 20 = 52.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Chú ếch ở ô số 44, nhảy xuống 1 hàng rồi nhảy sang phải 1 ô (tăng 11). Chú ếch đến ô số nào?',
        primaryNumber: 44, secondaryNumber: 11, operation: 'add', iconA: '🐸', iconB: '↘️',
        hint: 'Xuống 1 hàng: 44 + 10 = 54. Sang phải 1 ô: 54 + 1 = 55.', explanation: ['44 + 10 + 1 = 55.'],
      }),
      makePlaceValueAddSubQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Bé robot ở ô số 89, đi lên 1 hàng rồi đi sang trái 1 ô (giảm 11). Bé robot đến ô số nào?',
        primaryNumber: 89, secondaryNumber: 11, operation: 'subtract', iconA: '🤖', iconB: '↖️',
        hint: 'Đi lên 1 hàng: 89 − 10 = 79. Sang trái 1 ô: 79 − 1 = 78.', explanation: ['89 − 10 − 1 = 78.'],
      }),
    ];
  }

  if (day === 13) {
    return [
      makeCompareChartQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trong hai số 38 và 42, số nào lớn hơn?',
        items: [
          { label: 'Số 38', value: 38, color: '#0284C7' },
          { label: 'Số 42', value: 42, color: '#10B981' },
        ],
        operation: 'chart_target_value', expectedValue: 42,
        hint: 'So sánh hàng chục: 4 chục > 3 chục.', explanation: ['42 > 38 nên số lớn hơn là 42.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
        prompt: 'Trong hai số 56 và 52, số nào lớn hơn?',
        items: [
          { label: 'Số 56', value: 56, color: '#0284C7' },
          { label: 'Số 52', value: 52, color: '#F59E0B' },
        ],
        operation: 'chart_target_value', expectedValue: 56,
        hint: 'Hàng chục đều là 5, so sánh hàng đơn vị: 6 > 2.', explanation: ['56 > 52 nên số lớn hơn là 56.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trong hai số 74 và 47, số nào lớn hơn?',
        items: [
          { label: 'Số 74', value: 74, color: '#10B981' },
          { label: 'Số 47', value: 47, color: '#F59E0B' },
        ],
        operation: 'chart_target_value', expectedValue: 74,
        hint: '7 chục lớn hơn 4 chục.', explanation: ['74 > 47 nên số lớn hơn là 74.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Trong hai số 63 và 36, số nào bé hơn?',
        items: [
          { label: 'Số 63', value: 63, color: '#0284C7' },
          { label: 'Số 36', value: 36, color: '#EC4899' },
        ],
        operation: 'chart_target_value', expectedValue: 36,
        hint: '3 chục bé hơn 6 chục.', explanation: ['36 < 63 nên số bé hơn là 36.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
        prompt: 'Lớp 1A góp 45 quyển truyện, lớp 1B góp 54 quyển truyện. Hỏi lớp góp nhiều hơn có bao nhiêu quyển truyện?',
        items: [
          { label: 'Lớp 1A', value: 45, color: '#0284C7' },
          { label: 'Lớp 1B', value: 54, color: '#10B981' },
        ],
        operation: 'chart_target_value', expectedValue: 54, unit: 'quyển truyện', icon: '📚',
        hint: 'So sánh 45 và 54: 5 chục > 4 chục.', explanation: ['54 > 45 nên lớp góp nhiều hơn có 54 quyển truyện.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trong hai số 81 và 79, số nào lớn hơn?',
        items: [
          { label: 'Số 81', value: 81, color: '#10B981' },
          { label: 'Số 79', value: 79, color: '#F59E0B' },
        ],
        operation: 'chart_target_value', expectedValue: 81,
        hint: '8 chục lớn hơn 7 chục.', explanation: ['81 > 79 nên số lớn hơn là 81.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trong hai số 92 và 98, số nào bé hơn?',
        items: [
          { label: 'Số 92', value: 92, color: '#0284C7' },
          { label: 'Số 98', value: 98, color: '#7C3AED' },
        ],
        operation: 'chart_target_value', expectedValue: 92,
        hint: 'Cùng 9 chục, 2 đơn vị < 8 đơn vị.', explanation: ['92 < 98 nên số bé hơn là 92.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trong ba số 27, 54, 45, số nào lớn nhất?',
        items: [
          { label: '27', value: 27, color: '#F59E0B' },
          { label: '54', value: 54, color: '#10B981' },
          { label: '45', value: 45, color: '#0284C7' },
        ],
        operation: 'chart_target_value', expectedValue: 54,
        hint: 'So sánh hàng chục: 5 > 4 > 2.', explanation: ['54 > 45 > 27 nên số lớn nhất là 54.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
        prompt: 'Trong ba số 68, 86, 62, số nào bé nhất?',
        items: [
          { label: '68', value: 68, color: '#0284C7' },
          { label: '86', value: 86, color: '#7C3AED' },
          { label: '62', value: 62, color: '#10B981' },
        ],
        operation: 'chart_target_value', expectedValue: 62,
        hint: '68 và 62 có hàng chục là 6; 62 < 68.', explanation: ['62 < 68 < 86 nên số bé nhất là 62.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Trong bốn số 39, 93, 88, 90, số nào lớn nhất?',
        items: [
          { label: '39', value: 39, color: '#94A3B8' },
          { label: '93', value: 93, color: '#10B981' },
          { label: '88', value: 88, color: '#0284C7' },
          { label: '90', value: 90, color: '#F59E0B' },
        ],
        operation: 'chart_target_value', expectedValue: 93,
        hint: '93 và 90 đều có 9 chục, nhưng 93 > 90.', explanation: ['Số lớn nhất là 93.'],
      }),
      makeCompareChartQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
        prompt: 'Trong bốn số 41, 19, 25, 14, số nào bé nhất?',
        items: [
          { label: '41', value: 41, color: '#0284C7' },
          { label: '19', value: 19, color: '#F59E0B' },
          { label: '25', value: 25, color: '#7C3AED' },
          { label: '14', value: 14, color: '#10B981' },
        ],
        operation: 'chart_target_value', expectedValue: 14,
        hint: '14 và 19 có 1 chục; 14 < 19.', explanation: ['Số bé nhất là 14.'],
      }),
    ];
  }

  // Day 14: Sắp xếp dãy số & tìm chênh lệch trên Bảng trăm
  return [
    makeCompareChartQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Xếp các số 25, 18, 32 theo thứ tự từ bé đến lớn. Số đứng ở giữa là số nào?',
      items: [
        { label: '18', value: 18, color: '#0284C7' },
        { label: '25', value: 25, color: '#10B981' },
        { label: '32', value: 32, color: '#F59E0B' },
      ],
      operation: 'chart_target_value', expectedValue: 25,
      hint: 'Thứ tự tăng dần: 18, 25, 32.', explanation: ['18 < 25 < 32 nên số ở giữa là 25.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'interval',
      prompt: 'Xếp các số 61, 49, 75 theo thứ tự từ lớn đến bé. Số đứng ở giữa là số nào?',
      items: [
        { label: '75', value: 75, color: '#7C3AED' },
        { label: '61', value: 61, color: '#10B981' },
        { label: '49', value: 49, color: '#0284C7' },
      ],
      operation: 'chart_target_value', expectedValue: 61,
      hint: 'Thứ tự giảm dần: 75, 61, 49.', explanation: ['75 > 61 > 49 nên số ở giữa là 61.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Rổ táo có 50 quả, rổ lê có 30 quả. Hỏi rổ táo nhiều hơn rổ lê bao nhiêu quả?',
      items: [
        { label: 'Rổ táo', value: 50, color: '#EF4444' },
        { label: 'Rổ lê', value: 30, color: '#10B981' },
      ],
      operation: 'chart_extremes_diff', expectedValue: 20, unit: 'quả', icon: '🍎',
      hint: '50 − 30 = 20.', explanation: ['50 − 30 = 20 quả.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Trên Bảng trăm, số 58 nhiều hơn số 52 bao nhiêu đơn vị?',
      items: [
        { label: 'Số 58', value: 58, color: '#0284C7' },
        { label: 'Số 52', value: 52, color: '#F59E0B' },
      ],
      operation: 'chart_extremes_diff', expectedValue: 6, unit: 'đơn vị',
      hint: 'Cùng 5 chục, lấy 8 − 2 = 6.', explanation: ['58 − 52 = 6 đơn vị.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'interval',
      prompt: 'Trên Bảng trăm, số 74 lớn hơn số 64 bao nhiêu đơn vị?',
      items: [
        { label: 'Số 74', value: 74, color: '#7C3AED' },
        { label: 'Số 64', value: 64, color: '#0284C7' },
      ],
      operation: 'chart_extremes_diff', expectedValue: 10, unit: 'đơn vị',
      hint: '74 nằm ngay dưới 64 trên Bảng trăm (hơn 1 chục).', explanation: ['74 − 64 = 10 đơn vị.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Xếp các số 34, 43, 29, 51 từ bé đến lớn. Số đứng thứ hai là số nào?',
      items: [
        { label: '29', value: 29, color: '#94A3B8' },
        { label: '34', value: 34, color: '#10B981' },
        { label: '43', value: 43, color: '#0284C7' },
        { label: '51', value: 51, color: '#7C3AED' },
      ],
      operation: 'chart_target_value', expectedValue: 34,
      hint: '29 < 34 < 43 < 51.', explanation: ['Số đứng thứ hai từ bé đến lớn là 34.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Xếp các số 82, 78, 91, 85 từ lớn đến bé. Số đứng thứ hai là số nào?',
      items: [
        { label: '91', value: 91, color: '#7C3AED' },
        { label: '85', value: 85, color: '#10B981' },
        { label: '82', value: 82, color: '#0284C7' },
        { label: '78', value: 78, color: '#F59E0B' },
      ],
      operation: 'chart_target_value', expectedValue: 85,
      hint: '91 > 85 > 82 > 78.', explanation: ['Số đứng thứ hai từ lớn đến bé là 85.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Tính hiệu giữa số lớn nhất và số bé nhất trong hai số 65 và 25.',
      items: [
        { label: '65', value: 65, color: '#0284C7' },
        { label: '25', value: 25, color: '#F59E0B' },
      ],
      operation: 'chart_extremes_diff', expectedValue: 40,
      hint: 'Cùng có 5 đơn vị; 6 chục − 2 chục = 4 chục.', explanation: ['65 − 25 = 40.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'interval',
      prompt: 'Bé Nam cao 90 cm, cái ghế cao 40 cm. Hỏi bé Nam cao hơn cái ghế bao nhiêu xăng-ti-mét?',
      items: [
        { label: 'Bé Nam', value: 90, color: '#0284C7' },
        { label: 'Cái ghế', value: 40, color: '#10B981' },
      ],
      operation: 'chart_extremes_diff', expectedValue: 50, unit: 'cm', icon: '📏',
      hint: '90 − 40 = 50.', explanation: ['90 − 40 = 50 cm.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Trong ba số 30, 50, 80, hiệu giữa số lớn nhất và số bé nhất bằng bao nhiêu?',
      items: [
        { label: '30', value: 30, color: '#F59E0B' },
        { label: '50', value: 50, color: '#0284C7' },
        { label: '80', value: 80, color: '#10B981' },
      ],
      operation: 'chart_extremes_diff', expectedValue: 50,
      hint: 'Số lớn nhất là 80, số bé nhất là 30.', explanation: ['80 − 30 = 50.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'interval',
      prompt: 'Trong ba số 47, 67, 87, hiệu giữa số lớn nhất và số bé nhất bằng bao nhiêu?',
      items: [
        { label: '47', value: 47, color: '#F59E0B' },
        { label: '67', value: 67, color: '#0284C7' },
        { label: '87', value: 87, color: '#10B981' },
      ],
      operation: 'chart_extremes_diff', expectedValue: 40,
      hint: '87 − 47 = 4 chục = 40.', explanation: ['Số lớn nhất là 87, số bé nhất là 47. 87 − 47 = 40.'],
    }),
  ];
}

// ============================================================================
// TUẦN 4 (NGÀY 16–19): ĐẾM NHẢY CÁCH 2, 5, 10 & TỔNG ÔN ('remainder')
// ============================================================================

const WEEK4_THEMES = [
  {
    day: 16,
    title: 'Ngày 16: Đếm Nhảy Cách 2 (2, 4, 6, ... & Đếm Đôi)',
    topicTag: 'Đếm nhảy cách 2',
    goals: [
      'Đếm tiến và đếm lùi cách 2 đơn vị trong phạm vi 100',
      'Vận dụng đếm nhảy cách 2 để đếm nhanh theo đôi (giày, tất, đũa)',
    ],
  },
  {
    day: 17,
    title: 'Ngày 17: Đếm Nhảy Cách 5 (5, 10, 15, ..., 100)',
    topicTag: 'Đếm nhảy cách 5',
    goals: [
      'Đếm tiến và đếm lùi cách 5 đơn vị đến 100 (tận cùng là 0 hoặc 5)',
      'Vận dụng đếm cách 5 để đếm ngón tay, cánh hoa, gói 5 cái',
    ],
  },
  {
    day: 18,
    title: 'Ngày 18: Đếm Nhảy Cách 10 & Quy Luật Tăng – Giảm Đều',
    topicTag: 'Đếm nhảy cách 10',
    goals: [
      'Đếm nhảy cách 10 bắt đầu từ một số bất kỳ (13, 23, 33, ...)',
      'Nhận diện quy luật cộng/trừ đều 2, 5, 10 để điền số còn thiếu',
    ],
  },
  {
    day: 19,
    title: 'Ngày 19: Tổng Ôn Toàn Diện Chặng 8',
    topicTag: 'Tổng ôn Chặng 8',
    goals: [
      'Ôn tập tổng hợp 4 trụ cột: Số tròn chục, Chục – Đơn vị, Bảng trăm & Đếm nhảy 2–5–10',
      'Chuẩn bị sẵn sàng tâm thế tự tin cho Ngày 20 Kiểm tra Toàn bộ Chặng 8',
    ],
  },
];

function buildWeek4Questions(day: number): InMonthQuestion[] {
  const d = `g1-s8-d${day}`;
  if (day === 16) {
    return [
      makeSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Đếm nhảy cách 2 để điền số tiếp theo: 2, 4, 6, ?',
        terms: [2, 4, 6, 8], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 2 (+2)',
        hint: '6 + 2 = 8.', explanation: ['6 + 2 = 8.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Đếm nhảy cách 2 để điền số tiếp theo: 10, 12, 14, ?',
        terms: [10, 12, 14, 16], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 2 (+2)',
        hint: '14 + 2 = 16.', explanation: ['14 + 2 = 16.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Mỗi đôi giày có 2 chiếc. Đếm nhảy cách 2 xem 5 đôi giày có tất cả bao nhiêu chiếc giày?',
        terms: [2, 4, 6, 8, 10], missingIndex: 4, ruleHint: 'Đếm 5 bước cách 2: 2, 4, 6, 8, 10',
        unit: 'chiếc giày', icon: '👟',
        hint: '2, 4, 6, 8, 10.', explanation: ['5 đôi giày có 10 chiếc giày.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Mỗi đôi tất có 2 chiếc. Đếm nhảy cách 2 xem 6 đôi tất có tất cả bao nhiêu chiếc tất?',
        terms: [2, 4, 6, 8, 10, 12], missingIndex: 5, ruleHint: 'Đếm 6 bước cách 2',
        unit: 'chiếc tất', icon: '🧦',
        hint: '2, 4, 6, 8, 10, 12.', explanation: ['6 đôi tất có 12 chiếc tất.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Điền số còn thiếu ở giữa dãy đếm cách 2: 22, 24, ?, 28, 30',
        terms: [22, 24, 26, 28, 30], missingIndex: 2, ruleHint: 'Mỗi số tăng thêm 2 (+2)',
        hint: '24 + 2 = 26.', explanation: ['24 + 2 = 26.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số tiếp theo: 34, 36, 38, ?',
        terms: [34, 36, 38, 40], missingIndex: 3, ruleHint: 'Đếm thêm 2 (+2)',
        hint: '38 + 2 = 40.', explanation: ['38 + 2 = 40.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số tiếp theo: 52, 54, 56, ?',
        terms: [52, 54, 56, 58], missingIndex: 3, ruleHint: 'Đếm thêm 2 (+2)',
        hint: '56 + 2 = 58.', explanation: ['56 + 2 = 58.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Đếm lùi cách 2: 20, 18, 16, ?',
        terms: [20, 18, 16, 14], missingIndex: 3, ruleHint: 'Mỗi bước giảm 2 (−2)',
        hint: '16 − 2 = 14.', explanation: ['16 − 2 = 14.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Đếm lùi cách 2: 50, 48, 46, ?',
        terms: [50, 48, 46, 44], missingIndex: 3, ruleHint: 'Mỗi bước giảm 2 (−2)',
        hint: '46 − 2 = 44.', explanation: ['46 − 2 = 44.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Trên bàn ăn có 7 đôi đũa (mỗi đôi 2 chiếc). Hỏi có tất cả bao nhiêu chiếc đũa?',
        terms: [2, 4, 6, 8, 10, 12, 14], missingIndex: 6, ruleHint: 'Đếm 7 bước cách 2',
        unit: 'chiếc đũa', icon: '🥢',
        hint: '2, 4, 6, 8, 10, 12, 14.', explanation: ['7 đôi đũa có 14 chiếc đũa.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Điền số lẻ tiếp theo trong dãy cách 2: 41, 43, 45, ?',
        terms: [41, 43, 45, 47], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 2 (+2)',
        hint: '45 + 2 = 47.', explanation: ['45 + 2 = 47.'],
      }),
    ];
  }

  if (day === 17) {
    return [
      makeSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Đếm nhảy cách 5 để điền số tiếp theo: 5, 10, 15, ?',
        terms: [5, 10, 15, 20], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 5 (+5)',
        hint: '15 + 5 = 20.', explanation: ['15 + 5 = 20.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Đếm nhảy cách 5 để điền số tiếp theo: 20, 25, 30, ?',
        terms: [20, 25, 30, 35], missingIndex: 3, ruleHint: 'Mỗi bước tăng thêm 5 (+5)',
        hint: '30 + 5 = 35.', explanation: ['30 + 5 = 35.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Mỗi bàn tay có 5 ngón tay. Đếm nhảy cách 5 xem 4 bàn tay có tất cả bao nhiêu ngón tay?',
        terms: [5, 10, 15, 20], missingIndex: 3, ruleHint: 'Đếm 4 bước cách 5: 5, 10, 15, 20',
        unit: 'ngón tay', icon: '🖐️',
        hint: '5, 10, 15, 20.', explanation: ['4 bàn tay có 20 ngón tay.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Mỗi bông hoa mai có 5 cánh hoa. Hỏi 6 bông hoa mai có tất cả bao nhiêu cánh hoa?',
        terms: [5, 10, 15, 20, 25, 30], missingIndex: 5, ruleHint: 'Đếm 6 bước cách 5',
        unit: 'cánh hoa', icon: '🌼',
        hint: '5, 10, 15, 20, 25, 30.', explanation: ['6 bông hoa mai có 30 cánh hoa.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Điền số còn thiếu ở giữa dãy đếm cách 5: 40, 45, ?, 55, 60',
        terms: [40, 45, 50, 55, 60], missingIndex: 2, ruleHint: 'Mỗi số tăng thêm 5 (+5)',
        hint: '45 + 5 = 50.', explanation: ['45 + 5 = 50.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số tiếp theo: 60, 65, 70, ?',
        terms: [60, 65, 70, 75], missingIndex: 3, ruleHint: 'Đếm thêm 5 (+5)',
        hint: '70 + 5 = 75.', explanation: ['70 + 5 = 75.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số tiếp theo: 85, 90, 95, ?',
        terms: [85, 90, 95, 100], missingIndex: 3, ruleHint: 'Đếm thêm 5 (+5)',
        hint: '95 + 5 = 100.', explanation: ['95 + 5 = 100.'],
        distractors: [96, 90, 99],
      }),
      makeSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Đếm lùi cách 5: 50, 45, 40, ?',
        terms: [50, 45, 40, 35], missingIndex: 3, ruleHint: 'Mỗi bước giảm 5 (−5)',
        hint: '40 − 5 = 35.', explanation: ['40 − 5 = 35.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Đếm lùi cách 5: 80, 75, 70, ?',
        terms: [80, 75, 70, 65], missingIndex: 3, ruleHint: 'Mỗi bước giảm 5 (−5)',
        hint: '70 − 5 = 65.', explanation: ['70 − 5 = 65.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Mỗi gói có 5 chiếc bánh quy. Bé mua 8 gói bánh quy. Hỏi bé có tất cả bao nhiêu chiếc bánh quy?',
        terms: [5, 10, 15, 20, 25, 30, 35, 40], missingIndex: 7, ruleHint: 'Đếm 8 bước cách 5',
        unit: 'chiếc bánh', icon: '🍪',
        hint: '5, 10, 15, 20, 25, 30, 35, 40.', explanation: ['8 gói có 40 chiếc bánh quy.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Điền số đầu tiên còn thiếu trong dãy đếm cách 5: ?, 35, 40, 45',
        terms: [30, 35, 40, 45], missingIndex: 0, ruleHint: 'Mỗi bước tăng thêm 5 (+5)',
        hint: 'Số đứng trước 35 khi đếm cách 5 là 35 − 5 = 30.', explanation: ['35 − 5 = 30.'],
      }),
    ];
  }

  if (day === 18) {
    return [
      makeSequenceQuestion({
        id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Đếm nhảy cách 10: 13, 23, 33, ?',
        terms: [13, 23, 33, 43], missingIndex: 3, ruleHint: 'Mỗi bước tăng 1 chục (+10)',
        hint: 'Hàng chục tăng 1, giữ nguyên 3 đơn vị.', explanation: ['33 + 10 = 43.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
        prompt: 'Đếm nhảy cách 10: 27, 37, 47, ?',
        terms: [27, 37, 47, 57], missingIndex: 3, ruleHint: 'Mỗi bước tăng 1 chục (+10)',
        hint: '47 + 10 = 57.', explanation: ['47 + 10 = 57.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Điền số còn thiếu ở giữa dãy cách 10: 34, 44, ?, 64, 74',
        terms: [34, 44, 54, 64, 74], missingIndex: 2, ruleHint: 'Mỗi bước tăng 10 (+10)',
        hint: '44 + 10 = 54.', explanation: ['44 + 10 = 54.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Đếm nhảy cách 10: 58, 68, 78, ?',
        terms: [58, 68, 78, 88], missingIndex: 3, ruleHint: 'Mỗi bước tăng 10 (+10)',
        hint: '78 + 10 = 88.', explanation: ['78 + 10 = 88.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
        prompt: 'Đếm lùi cách 10: 95, 85, 75, ?',
        terms: [95, 85, 75, 65], missingIndex: 3, ruleHint: 'Mỗi bước giảm 10 (−10)',
        hint: '75 − 10 = 65.', explanation: ['75 − 10 = 65.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Đếm lùi cách 10: 81, 71, 61, ?',
        terms: [81, 71, 61, 51], missingIndex: 3, ruleHint: 'Mỗi bước giảm 10 (−10)',
        hint: '61 − 10 = 51.', explanation: ['61 − 10 = 51.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số còn thiếu: 62, 72, 82, ?',
        terms: [62, 72, 82, 92], missingIndex: 3, ruleHint: 'Mỗi bước tăng 10 (+10)',
        hint: '82 + 10 = 92.', explanation: ['82 + 10 = 92.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Điền số còn thiếu ở giữa dãy lùi cách 10: 76, 66, ?, 46, 36',
        terms: [76, 66, 56, 46, 36], missingIndex: 2, ruleHint: 'Mỗi bước giảm 10 (−10)',
        hint: '66 − 10 = 56.', explanation: ['66 − 10 = 56.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
        prompt: 'Mỗi ngày bé tiết kiệm thêm 10 ngôi sao. Ban đầu bé có 15 ngôi sao. Sau 3 ngày bé có bao nhiêu ngôi sao?',
        terms: [15, 25, 35, 45], missingIndex: 3, ruleHint: 'Mỗi ngày +10: 15 → 25 → 35 → 45',
        unit: 'ngôi sao', icon: '⭐',
        hint: '15, 25, 35, 45.', explanation: ['Sau 3 ngày bé có 45 ngôi sao.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Tìm quy luật rồi điền số tiếp theo: 19, 29, 39, 49, ?',
        terms: [19, 29, 39, 49, 59], missingIndex: 4, ruleHint: 'Mỗi bước tăng 10 (+10)',
        hint: '49 + 10 = 59.', explanation: ['49 + 10 = 59.'],
      }),
      makeSequenceQuestion({
        id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
        prompt: 'Điền số đầu tiên của dãy đếm tăng cách 10: ?, 28, 38, 48',
        terms: [18, 28, 38, 48], missingIndex: 0, ruleHint: 'Mỗi bước tăng 10 (+10)',
        hint: '28 − 10 = 18.', explanation: ['Số đầu tiên là 28 − 10 = 18.'],
      }),
    ];
  }

  // Day 19: Tổng ôn toàn diện Chặng 8
  return [
    makeTensBundleQuestion({
      id: `${d}-q1`, stage: 'warmup', skillDomain: 'remainder',
      prompt: '8 chục bằng bao nhiêu?',
      tens: 8, mode: 'to_value', unit: '', itemName: 'đơn vị', icon: '📦',
      hint: '8 chục = 80.', explanation: ['8 chục = 80.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q2`, stage: 'warmup', skillDomain: 'remainder',
      prompt: 'Số gồm 6 chục và 7 đơn vị là số nào?',
      tens: 6, ones: 7, mode: 'build',
      hint: '6 chục và 7 đơn vị là 67.', explanation: ['60 + 7 = 67.'],
    }),
    makeTensBarQuestion({
      id: `${d}-q3`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Bé An có 40 nhãn vở, bé Lan có 50 nhãn vở. Hỏi cả hai bạn có tất cả bao nhiêu nhãn vở?',
      labelA: 'Bé An', labelB: 'Bé Lan', wholeLabel: 'Cả hai bạn',
      valA: 40, valB: 50, unknown: 'whole', unit: 'nhãn vở', iconA: '🏷️', iconB: '🏷️',
      hint: '4 chục + 5 chục = 9 chục.', explanation: ['40 + 50 = 90 nhãn vở.'],
    }),
    makePlaceValueAddSubQuestion({
      id: `${d}-q4`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Tính nhanh theo cấu tạo số: 85 − 5 = ?',
      primaryNumber: 85, secondaryNumber: 5, operation: 'subtract',
      hint: '85 gồm 80 và 5, bớt 5 còn 80.', explanation: ['85 − 5 = 80.'],
    }),
    makeSequenceQuestion({
      id: `${d}-q5`, stage: 'visualModel', skillDomain: 'remainder',
      prompt: 'Tìm số liền trước của số 60 trên Bảng trăm.',
      terms: [62, 61, 60, 59], missingIndex: 3, ruleHint: 'Số liền trước = bớt 1 (−1)',
      hint: '60 − 1 = 59.', explanation: ['Số liền trước của 60 là 59.'],
    }),
    makeSequenceQuestion({
      id: `${d}-q6`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Trên Bảng trăm, ô nằm ngay dưới số 73 là số nào?',
      terms: [53, 63, 73, 83], missingIndex: 3, ruleHint: 'Đi xuống 1 ô: +10',
      hint: '73 + 10 = 83.', explanation: ['73 + 10 = 83.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q7`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Trong các số 48, 84, 79, 81, số nào lớn nhất?',
      items: [
        { label: '48', value: 48, color: '#94A3B8' },
        { label: '84', value: 84, color: '#10B981' },
        { label: '79', value: 79, color: '#F59E0B' },
        { label: '81', value: 81, color: '#0284C7' },
      ],
      operation: 'chart_target_value', expectedValue: 84,
      hint: '84 > 81 > 79 > 48.', explanation: ['Số lớn nhất là 84.'],
    }),
    makeSequenceQuestion({
      id: `${d}-q8`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Đếm nhảy cách 2: 64, 66, 68, ?',
      terms: [64, 66, 68, 70], missingIndex: 3, ruleHint: 'Mỗi bước +2',
      hint: '68 + 2 = 70.', explanation: ['68 + 2 = 70.'],
    }),
    makeSequenceQuestion({
      id: `${d}-q9`, stage: 'practice', skillDomain: 'remainder',
      prompt: 'Đếm nhảy cách 5: 55, 60, 65, ?',
      terms: [55, 60, 65, 70], missingIndex: 3, ruleHint: 'Mỗi bước +5',
      hint: '65 + 5 = 70.', explanation: ['65 + 5 = 70.'],
    }),
    makeCompareChartQuestion({
      id: `${d}-q10`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Trong ba số 25, 55, 75, hiệu giữa số lớn nhất và số bé nhất là bao nhiêu?',
      items: [
        { label: '25', value: 25, color: '#F59E0B' },
        { label: '55', value: 55, color: '#0284C7' },
        { label: '75', value: 75, color: '#10B981' },
      ],
      operation: 'chart_extremes_diff', expectedValue: 50,
      hint: '75 − 25 = 50.', explanation: ['Số lớn nhất là 75, số bé nhất là 25. Hiệu là 75 − 25 = 50.'],
    }),
    makePlaceValueQuestion({
      id: `${d}-q11`, stage: 'challenge', skillDomain: 'remainder',
      prompt: 'Tìm số có hai chữ số biết chữ số hàng chục là 7 và chữ số hàng đơn vị bé hơn hàng chục 2 đơn vị.',
      tens: 7, ones: 5, mode: 'build',
      hint: 'Hàng đơn vị = 7 − 2 = 5.', explanation: ['Hàng chục là 7, hàng đơn vị là 5 nên số đó là 75.'],
    }),
  ];
}

// ============================================================================
// XUẤT DANH SÁCH 20 NGÀY HỌC CHẶNG 8 (16 NGÀY HỌC + 3 KT ÔN TẬP + 1 THI CHẶNG)
// ============================================================================

export const GRADE1_STAGE8_DAYS: InMonthDayPlan[] = [
  // TUẦN 1: Ngày 1–4 học + Ngày 5 Kiểm tra Ôn tập 1
  ...WEEK1_THEMES.map((t) => ({
    id: `g1-s8-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 1 as const,
    weekTitle: 'Tuần 1 · Số Tròn Chục & Đếm Theo Nhóm 10',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'measurement' as const,
    estimatedMinutes: 25,
    planetIcon: '🧺',
    accentColor: '#0284C7',
    learningGoals: t.goals,
    questions: buildWeek1Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s8-day-5',
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: 'Tuần 1 · Số Tròn Chục & Đếm Theo Nhóm 10',
    title: 'Ngày 5: Kiểm Tra Ôn Tập 1 (Kiến Thức Ngày 1–4)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 1',
    skillDomain: 'measurement',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Đánh giá kỹ năng đọc, viết, quy đổi số tròn chục từ 10 đến 100',
      'Kiểm tra kỹ năng đếm theo nhóm 10 và cộng – trừ nhẩm số tròn chục',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 1,
  },

  // TUẦN 2: Ngày 6–9 học + Ngày 10 Kiểm tra Ôn tập 2
  ...WEEK2_THEMES.map((t) => ({
    id: `g1-s8-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 2 as const,
    weekTitle: 'Tuần 2 · Cấu Tạo Số Đến 100 (Chục & Đơn Vị)',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'bar_model' as const,
    estimatedMinutes: 25,
    planetIcon: '🧱',
    accentColor: '#0D9488',
    learningGoals: t.goals,
    questions: buildWeek2Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s8-day-10',
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: 'Tuần 2 · Cấu Tạo Số Đến 100 (Chục & Đơn Vị)',
    title: 'Ngày 10: Kiểm Tra Ôn Tập 2 (Kiến Thức Ngày 1–9)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 2',
    skillDomain: 'bar_model',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra cấu tạo số có hai chữ số gồm hàng Chục và hàng Đơn vị',
      'Vận dụng viết số thành tổng chục – đơn vị và giải đố số đến 100',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 2,
  },

  // TUẦN 3: Ngày 11–14 học + Ngày 15 Kiểm tra Ôn tập 3
  ...WEEK3_THEMES.map((t) => ({
    id: `g1-s8-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 3 as const,
    weekTitle: 'Tuần 3 · So Sánh & Sắp Xếp Số Trên Bảng Trăm',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'interval' as const,
    estimatedMinutes: 25,
    planetIcon: '🗺️',
    accentColor: '#7C3AED',
    learningGoals: t.goals,
    questions: buildWeek3Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s8-day-15',
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: 'Tuần 3 · So Sánh & Sắp Xếp Số Trên Bảng Trăm',
    title: 'Ngày 15: Kiểm Tra Ôn Tập 3 (Kiến Thức Ngày 1–14)',
    subtitle: 'Đề kiểm tra 15 phút · 3 câu Tính toán + 1 câu Trình bày (100đ)',
    topicTag: 'Kiểm tra Ôn tập 3',
    skillDomain: 'interval',
    estimatedMinutes: 15,
    planetIcon: '📝',
    accentColor: '#F59E0B',
    learningGoals: [
      'Kiểm tra kỹ năng tìm số liền trước, liền sau và di chuyển trên Bảng trăm',
      'Đánh giá khả năng so sánh, sắp xếp và tìm chênh lệch số đến 100',
    ],
    questions: [],
    dayType: 'review_test',
    linkedWeeklyTestWeek: 3,
  },

  // TUẦN 4: Ngày 16–19 học + Ngày 20 Kiểm tra Toàn bộ Chặng 8
  ...WEEK4_THEMES.map((t) => ({
    id: `g1-s8-day-${t.day}`,
    dayNumber: t.day,
    weekNumber: 4 as const,
    weekTitle: 'Tuần 4 · Đếm Nhảy Cách 2, 5, 10 & Tổng Ôn Chặng 8',
    title: t.title,
    subtitle: 'Chuẩn Toán Quốc Tế Singapore CPA · 4 bước · ~20–25 phút',
    topicTag: t.topicTag,
    skillDomain: 'remainder' as const,
    estimatedMinutes: 25,
    planetIcon: '🐇',
    accentColor: '#EA580C',
    learningGoals: t.goals,
    questions: buildWeek4Questions(t.day),
    dayType: 'lesson' as const,
  })),
  {
    id: 'g1-s8-day-20',
    dayNumber: 20,
    weekNumber: 4,
    weekTitle: 'Tuần 4 · Đếm Nhảy Cách 2, 5, 10 & Tổng Ôn Chặng 8',
    title: 'Ngày 20: Kiểm Tra Toàn Bộ Chặng 8 (Tổng Kết 4 Trụ Cột)',
    subtitle: 'Đề thi tổng kết 30–40 phút · 5 Cơ bản + 3 Vận dụng + 2 Trình bày (100đ)',
    topicTag: 'Kiểm tra Toàn Chặng 8',
    skillDomain: 'remainder',
    estimatedMinutes: 35,
    planetIcon: '🏆',
    accentColor: '#EC4899',
    learningGoals: [
      'Đánh giá toàn diện cả 4 trụ cột Chặng 8: Số tròn chục, Chục – Đơn vị, Bảng trăm và Đếm nhảy 2–5–10',
      'Cấp huy hiệu hoàn thành Chặng 8 và mở lối chinh phục Chặng 9',
    ],
    questions: [],
    dayType: 'stage_exam',
  },
];
