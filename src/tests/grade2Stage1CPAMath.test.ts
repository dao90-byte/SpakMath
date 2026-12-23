import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { GRADE2_STAGE1_DAYS } from '../data/grade2Stage1Data';
import {
  GRADE2_STAGE1_FINAL_EXAM,
  GRADE2_STAGE1_REVIEW_TESTS,
} from '../data/grade2Stage1TestsData';
import {
  getInMonthQuestionInputSpec,
  isInMonthAnswerCorrect,
} from '../utils/inMonthAnswerUtils';
import { verifySingaporeCPASpec } from '../utils/singaporeCPAVerifier';

describe('Lớp 2 Chuẩn Quốc Tế — Chặng 1 (20 Ngày: 16 Ngày Học CPA + 3 Ngày KT Ôn Tập + 1 Ngày Thi Toàn Chặng = 198 Câu)', () => {
  const lessonDays = GRADE2_STAGE1_DAYS.filter((d) => d.dayType === 'lesson');
  const reviewTestDays = GRADE2_STAGE1_DAYS.filter((d) => d.dayType === 'review_test');
  const stageExamDays = GRADE2_STAGE1_DAYS.filter((d) => d.dayType === 'stage_exam');

  const allDailyQuestions = lessonDays.flatMap((d) => d.questions);
  const allReviewQuestions = GRADE2_STAGE1_REVIEW_TESTS.flatMap((w) => w.questions);
  const allExamQuestions = GRADE2_STAGE1_FINAL_EXAM.questions;
  const allQuestions = [
    ...allDailyQuestions,
    ...allReviewQuestions,
    ...allExamQuestions,
  ];

  it('Cấu trúc 20 ngày & 198 câu hỏi duy nhất, không chứa Nghị luận / Phần C / Olympic', () => {
    expect(GRADE2_STAGE1_DAYS.length).toBe(20);
    expect(lessonDays.length).toBe(16);
    expect(reviewTestDays.map((d) => d.dayNumber)).toEqual([5, 10, 15]);
    expect(stageExamDays.map((d) => d.dayNumber)).toEqual([20]);

    for (const d of reviewTestDays) {
      expect(d.questions.length).toBe(0);
      expect(d.subtitle).toBe('Đề kiểm tra 15 phút · 4 câu Thực hành (100đ)');
    }
    for (const d of stageExamDays) {
      expect(d.questions.length).toBe(0);
      expect(d.subtitle).toBe('Đề thi tổng kết 30–40 phút · 5 Cơ bản + 5 Vận dụng thực tế (100đ)');
    }

    expect(allDailyQuestions.length).toBe(176);
    expect(allReviewQuestions.length).toBe(12);
    expect(allExamQuestions.length).toBe(10);
    expect(allQuestions.length).toBe(198);
    expect(new Set(allQuestions.map((q) => q.id)).size).toBe(198);

    for (const d of lessonDays) {
      expect(d.questions.length).toBe(11);
      expect(d.title.toLowerCase()).not.toContain('olympic');
      expect(d.title.toLowerCase()).not.toContain('nghị luận');
      const stages = d.questions.map((q) => q.stage);
      expect(stages.filter((s) => s === 'warmup').length).toBe(2);
      expect(stages.filter((s) => s === 'visualModel').length).toBe(3);
      expect(stages.filter((s) => s === 'practice').length).toBe(4);
      expect(stages.filter((s) => s === 'challenge').length).toBe(2);
    }

    expect(GRADE2_STAGE1_REVIEW_TESTS.length).toBe(3);
    expect(GRADE2_STAGE1_REVIEW_TESTS.map((rt) => rt.id)).toEqual([
      'g2-s1-review-test-1',
      'g2-s1-review-test-2',
      'g2-s1-review-test-3',
    ]);
    expect(GRADE2_STAGE1_REVIEW_TESTS.map((rt) => rt.triggerAfterDayNumber)).toEqual([4, 9, 14]);
    expect(GRADE2_STAGE1_REVIEW_TESTS.map((rt) => rt.unlocksDayNumber)).toEqual([6, 11, 16]);

    for (const rt of GRADE2_STAGE1_REVIEW_TESTS) {
      expect(rt.monthNumber).toBe(1);
      expect(rt.monthLabel).toBe('Chặng 1');
      expect(rt.durationMinutes).toBe(15);
      expect(rt.passingScore).toBe(70);
      expect(rt.questions.length).toBe(4);
      expect(rt.questions.filter((q) => q.section === 'reasoning').length).toBe(0);
      expect(rt.questions.every((q) => q.section === 'calculation')).toBe(true);
      expect(rt.questions.reduce((s, q) => s + q.points, 0)).toBe(100);
      expect(rt.title.toLowerCase()).not.toContain('olympic');
      expect(rt.title.toLowerCase()).not.toContain('nghị luận');
    }

    expect(GRADE2_STAGE1_FINAL_EXAM.id).toBe('g2-s1-final-exam');
    expect(GRADE2_STAGE1_FINAL_EXAM.monthLabel).toBe('Chặng 1');
    expect(GRADE2_STAGE1_FINAL_EXAM.durationMinutes).toBe(35);
    expect(GRADE2_STAGE1_FINAL_EXAM.durationRangeLabel).toBe('30–40 phút');
    expect(GRADE2_STAGE1_FINAL_EXAM.title.toLowerCase()).not.toContain('olympic');
    expect(GRADE2_STAGE1_FINAL_EXAM.title.toLowerCase()).not.toContain('nghị luận');

    expect(allExamQuestions.filter((q) => q.part === 'A').length).toBe(5);
    expect(allExamQuestions.filter((q) => q.part === 'B').length).toBe(5);
    expect(allExamQuestions.filter((q) => q.part === 'C').length).toBe(0);
    expect(allExamQuestions.reduce((s, q) => s + q.points, 0)).toBe(100);
    expect(new Set(allExamQuestions.map((q) => q.skillDomain))).toEqual(
      new Set(['measurement', 'bar_model', 'remainder', 'interval'])
    );

    for (const q of allQuestions) {
      expect(q.prompt.toLowerCase()).not.toContain('olympic');
      expect(q.prompt.toLowerCase()).not.toContain('nghị luận');
    }
  });

  it('100% (198/198) câu hỏi Chặng 1 Lớp 2 vượt qua bộ kiểm chứng bất biến Toán học Singapore CPA', () => {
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

  it('Toàn bộ biểu thức LaTeX trong bước Abstract của 198 câu render KaTeX không lỗi & không lộ dấu/đáp án', () => {
    const errors: string[] = [];
    for (const q of allQuestions) {
      const cpa = q.visualModel.cpaSpec!;
      for (const f of [
        ...cpa.abstract.guidedLatexSteps,
        ...cpa.abstract.fullLatexSteps,
        cpa.abstract.finalAnswerLatex,
      ]) {
        try {
          const html = katex.renderToString(f, {
            throwOnError: true,
            displayMode: false,
            strict: false,
          });
          if (!html || !html.includes('katex')) {
            errors.push(`[${q.id}] KaTeX rỗng: ${f}`);
          }
        } catch (err: unknown) {
          errors.push(
            `[${q.id}] Lỗi LaTeX (${f}): ${err instanceof Error ? err.message : String(err)}`
          );
        }
      }
      if (!cpa.abstract.guidedLatexSteps.some((s) => s.includes('?'))) {
        errors.push(`[${q.id}] guidedLatexSteps thiếu dấu ?`);
      }
      for (const step of cpa.abstract.guidedLatexSteps) {
        const mathOnly = step.replace(/\\text\{[^}]*\}/g, ' ').trim();
        if (/\\times|\\div|[+\-]/.test(mathOnly)) {
          errors.push(`[${q.id}] Lộ dấu: ${step}`);
        }
        if (
          cpa.abstract.finalNumericValue > 0 &&
          new RegExp(`=\\s*${cpa.abstract.finalNumericValue}(?:\\s*$|\\s*\\))`).test(mathOnly)
        ) {
          errors.push(`[${q.id}] Lộ đáp án: ${step}`);
        }
      }
    }
    expect(errors).toEqual([]);
  });

  it('Tất cả 198 câu có 4 phương án duy nhất và khớp bộ chấm điểm tự động', () => {
    const issues: string[] = [];
    for (const q of allQuestions) {
      if (q.options.length !== 4 || new Set(q.options.map((o) => o.trim())).size !== 4) {
        issues.push(`[${q.id}] Options không hợp lệ`);
      }
      if (!q.options.includes(q.correctAnswer)) {
        issues.push(`[${q.id}] correctAnswer không nằm trong options`);
      }
      if (!isInMonthAnswerCorrect(q.correctAnswer, q.correctAnswer)) {
        issues.push(`[${q.id}] isInMonthAnswerCorrect(correctAnswer, correctAnswer) thất bại`);
      }
      const ansNum = q.visualModel.cpaSpec!.abstract.finalNumericValue;
      const spec = getInMonthQuestionInputSpec(q.correctAnswer);
      if (spec.mode !== 'text_number' || spec.expectedNumber !== ansNum) {
        issues.push(`[${q.id}] inputSpec không khớp (${spec.mode} vs ${ansNum})`);
      }
      if (!isInMonthAnswerCorrect(String(ansNum), q.correctAnswer)) {
        issues.push(`[${q.id}] từ chối số nguyên ${ansNum}`);
      }
    }
    expect(issues).toEqual([]);
  });
});
