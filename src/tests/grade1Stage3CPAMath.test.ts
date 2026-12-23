import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { GRADE1_STAGE3_DAYS } from '../data/grade1Stage3Data';
import {
  GRADE1_STAGE3_FINAL_EXAM,
  GRADE1_STAGE3_REVIEW_TESTS,
} from '../data/grade1Stage3TestsData';
import { GRADE_1_IN_MONTH_PROGRAMS } from '../data/inMonthGrade1Catalog';
import { evaluateWeeklyReasoningText } from '../data/inMonthWeeklyTestsData';
import {
  getInMonthQuestionInputSpec,
  isInMonthAnswerCorrect,
} from '../utils/inMonthAnswerUtils';
import { verifySingaporeCPASpec } from '../utils/singaporeCPAVerifier';

describe('Lớp 1 Chuẩn Quốc Tế — Chặng 3 (20 Ngày: 16 Ngày Học CPA + 3 Ngày KT Ôn Tập + 1 Ngày Thi Toàn Chặng = 198 Câu)', () => {
  const lessonDays = GRADE1_STAGE3_DAYS.filter((d) => d.dayType === 'lesson');
  const reviewTestDays = GRADE1_STAGE3_DAYS.filter((d) => d.dayType === 'review_test');
  const stageExamDays = GRADE1_STAGE3_DAYS.filter((d) => d.dayType === 'stage_exam');

  const allDailyQuestions = lessonDays.flatMap((d) => d.questions);
  const allReviewQuestions = GRADE1_STAGE3_REVIEW_TESTS.flatMap((w) => w.questions);
  const allExamQuestions = GRADE1_STAGE3_FINAL_EXAM.questions;
  const allQuestions = [
    ...allDailyQuestions,
    ...allReviewQuestions,
    ...allExamQuestions,
  ];

  it('Chặng 3 được gắn đúng vào danh mục Lớp 1 (index 2, monthNumber = 3) và không chứa nhãn Olympic', () => {
    expect(GRADE_1_IN_MONTH_PROGRAMS.length).toBe(10);
    const stage3 = GRADE_1_IN_MONTH_PROGRAMS[2];
    expect(stage3.id).toBe('inmonth-g1-s3');
    expect(stage3.grade).toBe(1);
    expect(stage3.monthNumber).toBe(3);
    expect(stage3.label).toBe('Chặng 3');
    expect(stage3.days).toBe(GRADE1_STAGE3_DAYS);
    expect(stage3.weeklyTests).toBe(GRADE1_STAGE3_REVIEW_TESTS);
    expect(stage3.finalExam).toBe(GRADE1_STAGE3_FINAL_EXAM);

    for (const q of allQuestions) {
      expect(q.prompt.toLowerCase()).not.toContain('olympic');
    }
  });

  it('Chặng 3 có đúng 16 ngày học × 11 câu (176) + 3 đề Ôn tập × 4 câu (12) + Đề Toàn Chặng 10 câu = 198 câu chuẩn CPA', () => {
    expect(GRADE1_STAGE3_DAYS.length).toBe(20);
    expect(lessonDays.length).toBe(16);
    expect(reviewTestDays.map((d) => d.dayNumber)).toEqual([5, 10, 15]);
    expect(stageExamDays.map((d) => d.dayNumber)).toEqual([20]);

    expect(allDailyQuestions.length).toBe(176);
    expect(allReviewQuestions.length).toBe(12);
    expect(allExamQuestions.length).toBe(10);
    expect(allQuestions.length).toBe(198);
    expect(new Set(allQuestions.map((q) => q.id)).size).toBe(198);

    for (const d of lessonDays) {
      expect(d.questions.length).toBe(11);
      const stages = d.questions.map((q) => q.stage);
      expect(stages.filter((s) => s === 'warmup').length).toBe(2);
      expect(stages.filter((s) => s === 'visualModel').length).toBe(3);
      expect(stages.filter((s) => s === 'practice').length).toBe(4);
      expect(stages.filter((s) => s === 'challenge').length).toBe(2);
    }

    for (const rt of GRADE1_STAGE3_REVIEW_TESTS) {
      expect(rt.durationMinutes).toBe(15);
      expect(rt.questions.length).toBe(4);
      expect(rt.questions.filter((q) => q.section === 'reasoning').length).toBe(0);
      expect(rt.questions.reduce((s, q) => s + q.points, 0)).toBe(100);
    }

    expect(allExamQuestions.filter((q) => q.part === 'A').length).toBe(5);
    expect(allExamQuestions.filter((q) => q.part === 'B').length).toBe(5);
    expect(allExamQuestions.filter((q) => q.part === 'C').length).toBe(0);
    expect(allExamQuestions.reduce((s, q) => s + q.points, 0)).toBe(100);
    expect(new Set(allExamQuestions.map((q) => q.skillDomain))).toEqual(
      new Set(['bar_model', 'interval', 'remainder', 'measurement'])
    );
  });

  it('100% (198/198) câu hỏi Chặng 3 vượt qua bộ kiểm chứng bất biến Toán học Singapore CPA', () => {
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

  it('Toàn bộ biểu thức LaTeX trong bước Abstract của 198 câu Chặng 3 render KaTeX không lỗi & không lộ dấu/đáp án', () => {
    const errors: string[] = [];
    for (const q of allQuestions) {
      const cpa = q.visualModel.cpaSpec!;
      for (const f of [...cpa.abstract.guidedLatexSteps, ...cpa.abstract.fullLatexSteps, cpa.abstract.finalAnswerLatex]) {
        try {
          const html = katex.renderToString(f, { throwOnError: true, displayMode: false, strict: false });
          if (!html || !html.includes('katex')) errors.push(`[${q.id}] KaTeX rỗng: ${f}`);
        } catch (err: unknown) {
          errors.push(`[${q.id}] Lỗi LaTeX (${f}): ${err instanceof Error ? err.message : String(err)}`);
        }
      }
      for (const step of cpa.abstract.guidedLatexSteps) {
        const mathOnly = step.replace(/\\text\{[^}]*\}/g, ' ').trim();
        if (/\\times|\\div|[+\-]/.test(mathOnly)) errors.push(`[${q.id}] Lộ dấu: ${step}`);
        if (cpa.abstract.finalNumericValue > 0 && new RegExp(`=\\s*${cpa.abstract.finalNumericValue}(?:\\s*$|\\s*\\))`).test(mathOnly)) {
          errors.push(`[${q.id}] Lộ đáp án: ${step}`);
        }
      }
    }
    expect(errors).toEqual([]);
  });

  it('Tất cả 198 câu Chặng 3 có 4 phương án duy nhất, khớp bộ chấm điểm tự động & chấm nghị luận 5/5đ', () => {
    const issues: string[] = [];
    for (const q of allQuestions) {
      if (q.options.length !== 4 || new Set(q.options.map((o) => o.trim())).size !== 4) {
        issues.push(`[${q.id}] Options không hợp lệ`);
      }
      if (!q.options.includes(q.correctAnswer)) {
        issues.push(`[${q.id}] correctAnswer không nằm trong options`);
      }
      const isReasoning = ('section' in q && q.section === 'reasoning') || ('part' in q && q.part === 'C');
      const ansNum = q.visualModel.cpaSpec!.abstract.finalNumericValue;
      if (!isReasoning) {
        const spec = getInMonthQuestionInputSpec(q.correctAnswer);
        if (spec.mode !== 'text_number' || spec.expectedNumber !== ansNum) {
          issues.push(`[${q.id}] inputSpec không khớp`);
        }
        if (!isInMonthAnswerCorrect(String(ansNum), q.correctAnswer)) {
          issues.push(`[${q.id}] từ chối số nguyên ${ansNum}`);
        }
      } else {
        const rq = q as { reasoningSampleAnswer?: string; reasoningKeywords?: string[] };
        const evalRes = evaluateWeeklyReasoningText(rq.reasoningSampleAnswer, rq.reasoningKeywords);
        if (evalRes.points !== 5 || evalRes.matchedKeywords.length < 2) {
          issues.push(`[${q.id}] Đáp án mẫu chỉ đạt ${evalRes.points}/5đ`);
        }
      }
    }
    expect(issues).toEqual([]);
  });
});
