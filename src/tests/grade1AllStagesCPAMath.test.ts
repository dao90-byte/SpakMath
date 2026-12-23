import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { GRADE_1_IN_MONTH_PROGRAMS } from '../data/inMonthGrade1Catalog';
import { evaluateWeeklyReasoningText } from '../data/inMonthWeeklyTestsData';
import {
  getInMonthQuestionInputSpec,
  isInMonthAnswerCorrect,
} from '../utils/inMonthAnswerUtils';
import { verifySingaporeCPASpec } from '../utils/singaporeCPAVerifier';

describe('Lớp 1 Toàn Bộ 10 Chặng (Chặng 1–10 · 200 Ngày · 1.980 Câu Chuẩn Singapore CPA)', () => {
  it('Danh mục Lớp 1 có đúng 10 chặng hoàn chỉnh (không còn chặng placeholder), tổng 1.980 câu hỏi không chứa từ "Olympic"', () => {
    expect(GRADE_1_IN_MONTH_PROGRAMS.length).toBe(10);

    let totalQuestions = 0;
    const allIds = new Set<string>();

    for (let i = 0; i < 10; i++) {
      const stage = GRADE_1_IN_MONTH_PROGRAMS[i];
      expect(stage.grade).toBe(1);
      expect(stage.monthNumber).toBe(i + 1);
      expect(stage.label).toBe(`Chặng ${i + 1}`);
      expect(stage.days.length).toBe(20);

      const lessonDays = stage.days.filter((d) => d.dayType === 'lesson');
      const reviewDays = stage.days.filter((d) => d.dayType === 'review_test');
      const examDays = stage.days.filter((d) => d.dayType === 'stage_exam');

      expect(lessonDays.length).toBe(16);
      expect(reviewDays.map((d) => d.dayNumber)).toEqual([5, 10, 15]);
      expect(examDays.map((d) => d.dayNumber)).toEqual([20]);

      for (const d of lessonDays) {
        expect(d.questions.length).toBe(11);
        expect(d.title.toLowerCase()).not.toContain('đang biên soạn');
        expect(d.title.toLowerCase()).not.toContain('olympic');
      }

      const reviewQs = (stage.weeklyTests || []).flatMap((w) => w.questions);
      const examQs = stage.finalExam.questions;
      const dailyQs = lessonDays.flatMap((d) => d.questions);
      const stageQs = [...dailyQs, ...reviewQs, ...examQs];

      expect(dailyQs.length).toBe(176);
      expect(reviewQs.length).toBe(12);
      expect(examQs.length).toBe(10);
      expect(stageQs.length).toBe(198);

      for (const q of stageQs) {
        expect(q.prompt.toLowerCase()).not.toContain('olympic');
        expect(q.prompt.toLowerCase()).not.toContain('nghị luận');
        allIds.add(q.id);
      }
      for (const wt of stage.weeklyTests || []) {
        expect(wt.questions.filter((q) => q.section === 'reasoning').length).toBe(0);
        expect(wt.questions.reduce((s, q) => s + q.points, 0)).toBe(100);
      }
      totalQuestions += stageQs.length;
    }

    expect(totalQuestions).toBe(1980);
    expect(allIds.size).toBe(1980);
  });

  // Kiểm chứng chi tiết cho Chặng 4 đến Chặng 10 (Chặng 1–3 đã có file test riêng)
  for (let stageNum = 4; stageNum <= 10; stageNum++) {
    it(`Chặng ${stageNum}: 100% (198/198) câu hỏi vượt qua kiểm chứng CPA, KaTeX, không lộ đáp án & chấm điểm tự động`, () => {
      const stage = GRADE_1_IN_MONTH_PROGRAMS[stageNum - 1];
      const lessonDays = stage.days.filter((d) => d.dayType === 'lesson');
      const dailyQs = lessonDays.flatMap((d) => d.questions);
      const reviewQs = (stage.weeklyTests || []).flatMap((w) => w.questions);
      const examQs = stage.finalExam.questions;
      const allQs = [...dailyQs, ...reviewQs, ...examQs];

      // Kiểm tra phân bổ đề thi (không còn Phần C Nghị luận cho Lớp 1)
      expect(examQs.filter((q) => q.part === 'A').length).toBe(5);
      expect(examQs.filter((q) => q.part === 'B').length).toBe(5);
      expect(examQs.filter((q) => q.part === 'C').length).toBe(0);
      expect(examQs.reduce((s, q) => s + q.points, 0)).toBe(100);
      expect(new Set(examQs.map((q) => q.skillDomain)).size).toBe(4);

      const failures: string[] = [];

      for (const q of allQs) {
        const cpa = q.visualModel.cpaSpec;
        if (!cpa) {
          failures.push(`[${q.id}] Thiếu cpaSpec`);
          continue;
        }
        const report = verifySingaporeCPASpec(cpa, q.correctAnswer, q.options);
        if (!report.valid) {
          failures.push(`[${q.id}] CPA: ${report.errors.join(' | ')}`);
        }

        // KaTeX check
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
              failures.push(`[${q.id}] KaTeX rỗng: ${f}`);
            }
          } catch (err: unknown) {
            failures.push(`[${q.id}] Lỗi LaTeX (${f}): ${err instanceof Error ? err.message : String(err)}`);
          }
        }

        // Guided steps no-leak check
        if (!cpa.abstract.guidedLatexSteps.some((s) => s.includes('?'))) {
          failures.push(`[${q.id}] guidedLatexSteps thiếu dấu ?`);
        }
        for (const step of cpa.abstract.guidedLatexSteps) {
          const mathOnly = step.replace(/\\text\{[^}]*\}/g, ' ').trim();
          if (/\\times|\\div|[+\-]/.test(mathOnly)) {
            failures.push(`[${q.id}] Lộ dấu phép tính: ${step}`);
          }
          if (
            cpa.abstract.finalNumericValue > 0 &&
            new RegExp(`=\\s*${cpa.abstract.finalNumericValue}(?:\\s*$|\\s*\\))`).test(mathOnly)
          ) {
            failures.push(`[${q.id}] Lộ đáp án cuối: ${step}`);
          }
        }

        // Options & auto-grading
        if (q.options.length !== 4 || new Set(q.options.map((o) => o.trim())).size !== 4) {
          failures.push(`[${q.id}] Options không hợp lệ`);
        }
        const isReasoning =
          ('section' in q && q.section === 'reasoning') ||
          ('part' in q && q.part === 'C');
        const ansNum = cpa.abstract.finalNumericValue;

        if (!isReasoning) {
          const spec = getInMonthQuestionInputSpec(q.correctAnswer);
          if (spec.mode !== 'text_number' || spec.expectedNumber !== ansNum) {
            failures.push(`[${q.id}] inputSpec không khớp (${spec.mode} vs ${ansNum})`);
          }
          if (!isInMonthAnswerCorrect(String(ansNum), q.correctAnswer)) {
            failures.push(`[${q.id}] từ chối số nguyên ${ansNum}`);
          }
        } else {
          const rq = q as { reasoningSampleAnswer?: string; reasoningKeywords?: string[] };
          const evalRes = evaluateWeeklyReasoningText(rq.reasoningSampleAnswer, rq.reasoningKeywords);
          if (evalRes.points !== 5 || evalRes.matchedKeywords.length < 2) {
            failures.push(`[${q.id}] Nghị luận chỉ đạt ${evalRes.points}/5đ`);
          }
        }
      }

      expect(failures).toEqual([]);
    });
  }
});
