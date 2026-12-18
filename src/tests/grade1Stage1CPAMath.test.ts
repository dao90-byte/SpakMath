import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { GRADE1_STAGE1_DAYS } from '../data/grade1Stage1Data';
import {
  GRADE1_STAGE1_FINAL_EXAM,
  GRADE1_STAGE1_REVIEW_TESTS,
} from '../data/grade1Stage1TestsData';
import { GRADE_1_IN_MONTH_PROGRAMS } from '../data/inMonthGrade1Catalog';
import { getMonthStorageKeys } from '../data/inMonthGrade3Catalog';
import { evaluateWeeklyReasoningText } from '../data/inMonthWeeklyTestsData';
import {
  getInMonthQuestionInputSpec,
  isInMonthAnswerCorrect,
} from '../utils/inMonthAnswerUtils';
import { verifySingaporeCPASpec } from '../utils/singaporeCPAVerifier';

describe('Lớp 1 Chuẩn Quốc Tế — Chặng 1 (20 Ngày: 16 Ngày Học CPA + 3 Ngày KT Ôn Tập + 1 Ngày Thi Toàn Chặng = 198 Câu)', () => {
  const lessonDays = GRADE1_STAGE1_DAYS.filter((d) => d.dayType === 'lesson');
  const reviewTestDays = GRADE1_STAGE1_DAYS.filter((d) => d.dayType === 'review_test');
  const stageExamDays = GRADE1_STAGE1_DAYS.filter((d) => d.dayType === 'stage_exam');

  const allDailyQuestions = lessonDays.flatMap((d) => d.questions);
  const allReviewQuestions = GRADE1_STAGE1_REVIEW_TESTS.flatMap((w) => w.questions);
  const allExamQuestions = GRADE1_STAGE1_FINAL_EXAM.questions;
  const allQuestions = [
    ...allDailyQuestions,
    ...allReviewQuestions,
    ...allExamQuestions,
  ];

  it('Chương trình Lớp 1 gồm đúng 10 Chặng, mỗi chặng 20 ngày (16 ngày học + 3 ngày kiểm tra ôn tập ở Ngày 5, 10, 15 + 1 ngày thi toàn chặng ở Ngày 20)', () => {
    expect(GRADE_1_IN_MONTH_PROGRAMS.length).toBe(10);

    for (let i = 0; i < 10; i++) {
      const stage = GRADE_1_IN_MONTH_PROGRAMS[i];
      expect(stage.grade).toBe(1);
      expect(stage.programKind).toBe('stage');
      expect(stage.monthNumber).toBe(i + 1);
      expect(stage.label).toBe(`Chặng ${i + 1}`);
      expect(stage.unitLabel).toBe('Ngày');
      expect(stage.days.length).toBe(20);

      const sLessons = stage.days.filter((d) => d.dayType === 'lesson');
      const sReviews = stage.days.filter((d) => d.dayType === 'review_test');
      const sExams = stage.days.filter((d) => d.dayType === 'stage_exam');

      expect(sLessons.length).toBe(16);
      expect(sReviews.map((d) => d.dayNumber)).toEqual([5, 10, 15]);
      expect(sExams.map((d) => d.dayNumber)).toEqual([20]);
      expect(stage.weeklyTests?.length).toBe(3);
      expect(stage.weeksMeta.map((w) => w.daysRange)).toEqual([
        [1, 5],
        [6, 10],
        [11, 15],
        [16, 20],
      ]);
    }

    // Kiểm tra tách biệt khóa lưu trữ localStorage giữa Lớp 1 và Lớp 3
    const g1Keys = getMonthStorageKeys(1, 1);
    const g3Keys = getMonthStorageKeys(1, 3);
    expect(g1Keys.completedDaysKey).not.toBe(g3Keys.completedDaysKey);
    expect(g1Keys.examResultKey).not.toBe(g3Keys.examResultKey);
    expect(g1Keys.weeklyTestsResultKey).not.toBe(g3Keys.weeklyTestsResultKey);
    expect(g1Keys.dayProgressKey(1)).not.toBe(g3Keys.dayProgressKey(1));
  });

  it('Chặng 1 có đúng 16 ngày học × 11 câu (176 câu) + 3 đề Kiểm tra Ôn tập × 4 câu (12 câu) + Đề Thi Toàn Chặng 10 câu = 198 câu chuẩn CPA', () => {
    expect(GRADE1_STAGE1_DAYS.length).toBe(20);
    expect(lessonDays.length).toBe(16);
    expect(reviewTestDays.map((d) => d.dayNumber)).toEqual([5, 10, 15]);
    expect(stageExamDays.map((d) => d.dayNumber)).toEqual([20]);

    expect(allDailyQuestions.length).toBe(176);
    expect(allReviewQuestions.length).toBe(12);
    expect(allExamQuestions.length).toBe(10);
    expect(allQuestions.length).toBe(198);

    for (const d of lessonDays) {
      expect(d.questions.length).toBe(11);
      const stages = d.questions.map((q) => q.stage);
      expect(stages.filter((s) => s === 'warmup').length).toBe(2);
      expect(stages.filter((s) => s === 'visualModel').length).toBe(3);
      expect(stages.filter((s) => s === 'practice').length).toBe(4);
      expect(stages.filter((s) => s === 'challenge').length).toBe(2);
    }

    // 3 đề Kiểm tra Ôn tập (Ngày 5, 10, 15)
    expect(GRADE1_STAGE1_REVIEW_TESTS.map((t) => t.triggerAfterDayNumber)).toEqual([4, 9, 14]);
    expect(GRADE1_STAGE1_REVIEW_TESTS.map((t) => t.unlocksDayNumber)).toEqual([6, 11, 16]);
    for (const rt of GRADE1_STAGE1_REVIEW_TESTS) {
      expect(rt.durationMinutes).toBe(15);
      expect(rt.questions.length).toBe(4);
      const calcQs = rt.questions.filter((q) => q.section === 'calculation');
      const reasonQs = rt.questions.filter((q) => q.section === 'reasoning');
      expect(calcQs.length).toBe(3);
      expect(reasonQs.length).toBe(1);
      expect(calcQs.reduce((s, q) => s + q.points, 0)).toBe(60);
      expect(reasonQs.reduce((s, q) => s + q.points, 0)).toBe(40);
      expect(rt.questions.reduce((s, q) => s + q.points, 0)).toBe(100);
    }

    // Đề Kiểm tra Toàn bộ Chặng 1 (Ngày 20)
    expect(GRADE1_STAGE1_FINAL_EXAM.durationMinutes).toBeGreaterThanOrEqual(30);
    expect(GRADE1_STAGE1_FINAL_EXAM.durationMinutes).toBeLessThanOrEqual(40);
    const partA = allExamQuestions.filter((q) => q.part === 'A');
    const partB = allExamQuestions.filter((q) => q.part === 'B');
    const partC = allExamQuestions.filter((q) => q.part === 'C');
    expect(partA.length).toBe(5);
    expect(partB.length).toBe(3);
    expect(partC.length).toBe(2);
    expect(allExamQuestions.reduce((s, q) => s + q.points, 0)).toBe(100);
    expect(new Set(allExamQuestions.map((q) => q.skillDomain))).toEqual(
      new Set(['measurement', 'bar_model', 'remainder', 'interval'])
    );
  });

  it('100% (198/198) câu hỏi Chặng 1 đều có cpaSpec hợp lệ và vượt qua bộ kiểm chứng bất biến Toán học Singapore CPA', () => {
    const failures: string[] = [];

    for (const q of allQuestions) {
      const cpa = q.visualModel.cpaSpec;
      if (!cpa) {
        failures.push(`[${q.id}] Thiếu cpaSpec`);
        continue;
      }
      const report = verifySingaporeCPASpec(cpa, q.correctAnswer, q.options);
      if (!report.valid) {
        failures.push(`[${q.id}] ${report.errors.join(' | ')}`);
      }
    }

    expect(failures).toEqual([]);
  });

  it('Toàn bộ biểu thức LaTeX trong bước Abstract của 198 câu Chặng 1 đều render KaTeX không lỗi', () => {
    const latexErrors: string[] = [];

    for (const q of allQuestions) {
      const cpa = q.visualModel.cpaSpec!;
      const formulas = [
        ...cpa.abstract.guidedLatexSteps,
        ...cpa.abstract.fullLatexSteps,
        cpa.abstract.finalAnswerLatex,
      ];

      for (const f of formulas) {
        try {
          const html = katex.renderToString(f, {
            throwOnError: true,
            displayMode: false,
            strict: false,
          });
          if (!html || !html.includes('katex')) {
            latexErrors.push(`[${q.id}] KaTeX rỗng: ${f}`);
          }
        } catch (err: unknown) {
          latexErrors.push(`[${q.id}] Lỗi LaTeX (${f}): ${err instanceof Error ? err.message : String(err)}`);
        }
      }
    }

    expect(latexErrors).toEqual([]);
  });

  it('Tất cả 198 câu hỏi Chặng 1 đều ẩn dấu phép tính và đáp án trong guidedLatexSteps', () => {
    const leaks: string[] = [];

    for (const q of allQuestions) {
      const cpa = q.visualModel.cpaSpec!;
      const guided = cpa.abstract.guidedLatexSteps;

      if (!guided || guided.length === 0) {
        leaks.push(`[${q.id}] guidedLatexSteps rỗng`);
        continue;
      }
      if (!guided.some((s) => s.includes('?'))) {
        leaks.push(`[${q.id}] guidedLatexSteps thiếu dấu ?`);
      }

      for (const step of guided) {
        const mathOnly = step.replace(/\\text\{[^}]*\}/g, ' ').trim();
        if (/\\times|\\div|[+\-]/.test(mathOnly)) {
          leaks.push(`[${q.id}] Lộ dấu phép tính trong hướng dẫn: ${step}`);
        }
        if (step.includes('?') && /=\s*\d+(?:\s*$|\s*\))/.test(mathOnly)) {
          leaks.push(`[${q.id}] Lộ kết quả số đã giải ở bước tính: ${step}`);
        }
        if (
          cpa.abstract.finalNumericValue > 0 &&
          new RegExp(`=\\s*${cpa.abstract.finalNumericValue}(?:\\s*$|\\s*\\))`).test(mathOnly)
        ) {
          leaks.push(`[${q.id}] Lộ đáp án cuối (${cpa.abstract.finalNumericValue}): ${step}`);
        }
      }
    }

    expect(leaks).toEqual([]);
  });

  it('Tất cả 198 câu Chặng 1 có 4 phương án duy nhất, không âm, khớp bộ chấm điểm tự động & chấm nghị luận 5/5đ', () => {
    const issues: string[] = [];

    for (const q of allQuestions) {
      if (q.options.length !== 4) {
        issues.push(`[${q.id}] Số phương án phải là 4, thực tế ${q.options.length}`);
      }
      const unique = new Set(q.options.map((o) => o.trim()));
      if (unique.size !== q.options.length) {
        issues.push(`[${q.id}] Phương án trùng lặp: ${JSON.stringify(q.options)}`);
      }
      if (!q.options.includes(q.correctAnswer)) {
        issues.push(`[${q.id}] correctAnswer "${q.correctAnswer}" không thuộc options`);
      }

      const isReasoning =
        ('section' in q && q.section === 'reasoning') ||
        ('part' in q && q.part === 'C');
      const ansNum = q.visualModel.cpaSpec!.abstract.finalNumericValue;

      if (!isReasoning) {
        const spec = getInMonthQuestionInputSpec(q.correctAnswer);
        if (spec.mode !== 'text_number' || spec.expectedNumber !== ansNum) {
          issues.push(`[${q.id}] inputSpec không khớp: mode=${spec.mode}, ansNum=${ansNum}`);
        }
        if (!isInMonthAnswerCorrect(q.correctAnswer, q.correctAnswer)) {
          issues.push(`[${q.id}] từ chối correctAnswer`);
        }
        if (!isInMonthAnswerCorrect(String(ansNum), q.correctAnswer)) {
          issues.push(`[${q.id}] từ chối số nguyên ${ansNum}`);
        }
        for (const opt of q.options) {
          if (opt !== q.correctAnswer && isInMonthAnswerCorrect(opt, q.correctAnswer)) {
            issues.push(`[${q.id}] phương án nhiễu "${opt}" bị chấm nhầm là đúng`);
          }
        }
      } else {
        const rq = q as {
          reasoningSampleAnswer?: string;
          reasoningKeywords?: string[];
        };
        const evalRes = evaluateWeeklyReasoningText(rq.reasoningSampleAnswer, rq.reasoningKeywords);
        if (evalRes.points !== 5 || evalRes.matchedKeywords.length < 2) {
          issues.push(
            `[${q.id}] Đáp án mẫu nghị luận chỉ đạt ${evalRes.points}/5đ (${evalRes.matchedKeywords.length} từ khóa)`
          );
        }
      }
    }

    expect(issues).toEqual([]);
  });
});
