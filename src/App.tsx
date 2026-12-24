import React, { useState, useEffect } from 'react';
import { GalaxyBackdrop } from './components/GalaxyBackdrop';
import { ALL_LESSONS, LessonQuestion } from './data/lessonsData';
import { Navbar } from './components/Navbar';
import { AdventureMap } from './components/AdventureMap';
import { LessonsCatalog } from './components/LessonsCatalog';
import { LessonContainer } from './components/LessonContainer';
import { Scratchpad } from './components/Scratchpad';
import { ScreenAnnotationOverlay } from './components/ScreenAnnotationOverlay';
import { SelfAssessmentModal } from './components/SelfAssessmentModal';
import { MistakeNotebookModal } from './components/MistakeNotebookModal';
import { DevErrorConsoleModal } from './components/DevErrorConsoleModal';
import { PeriodicAssessmentRunnerModal } from './components/PeriodicAssessmentRunnerModal';
import { PeriodicAssessmentHub } from './components/PeriodicAssessmentHub';
import { TeacherUnlockModal } from './components/TeacherUnlockModal';
import { sound } from './utils/soundEffects';
import { getMistakesStats } from './utils/mistakeManager';
import { getProgramErrors } from './utils/devErrorCollector';
import { isTeacherUnlocked } from './data/periodicAssessmentsData';
import { VietnamGrade3Hub } from './components/vietnam_grade3/VietnamGrade3Hub';
import { VietnamGrade3LessonRunner } from './components/vietnam_grade3/VietnamGrade3LessonRunner';
import { VietnamGrade3AssessmentModal } from './components/vietnam_grade3/VietnamGrade3AssessmentModal';
import { VIETNAM_GRADE_3_LESSONS, VietnamGrade3Lesson } from './data/vietnamGrade3LessonsData';
import { InMonthDayPlan } from './data/inMonthNovemberData';
import {
  GRADE_3_IN_MONTH_PROGRAMS,
  InMonthMonthProgram,
  getMonthStorageKeys,
} from './data/inMonthGrade3Catalog';
import { GRADE_1_IN_MONTH_PROGRAMS } from './data/inMonthGrade1Catalog';
import { GRADE_2_IN_MONTH_PROGRAMS } from './data/inMonthGrade2Catalog';
import { InMonthGradeHub } from './components/in_month/InMonthGradeHub';
import {
  InMonthCalendarHub,
  InMonthDayProgress,
} from './components/in_month/InMonthCalendarHub';
import { InMonthDailyRunner } from './components/in_month/InMonthDailyRunner';
import {
  InMonthFinalExamModal,
  InMonthExamSavedResult,
} from './components/in_month/InMonthFinalExamModal';
import { InMonthWeeklyTestModal } from './components/in_month/InMonthWeeklyTestModal';
import {
  InMonthWeeklyTest,
  InMonthWeeklyTestSavedResult,
} from './data/inMonthWeeklyTestsData';

const ALL_IN_MONTH_PROGRAMS: InMonthMonthProgram[] = [
  ...GRADE_1_IN_MONTH_PROGRAMS,
  ...GRADE_2_IN_MONTH_PROGRAMS,
  ...GRADE_3_IN_MONTH_PROGRAMS,
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'map' | 'lessons' | 'periodic' | 'review' | 'assessment'>('map');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [lastActiveLessonId, setLastActiveLessonId] = useState<string | null>(null);
  const [lastActiveTopicId, setLastActiveTopicId] = useState<string | null>(null);
  const [isScratchpadOpen, setIsScratchpadOpen] = useState(false);
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);
  const [isMistakeNotebookOpen, setIsMistakeNotebookOpen] = useState(false);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [isTeacherMode, setIsTeacherMode] = useState<boolean>(() => isTeacherUnlocked());
  const [activePeriodicAssessmentId, setActivePeriodicAssessmentId] = useState<string | null>(null);
  const [isPeriodicRunnerOpen, setIsPeriodicRunnerOpen] = useState(false);
  const [isDevConsoleOpen, setIsDevConsoleOpen] = useState(false);
  const [devConsoleDefaultTab, setDevConsoleDefaultTab] = useState<'list' | 'report'>('list');

  const [unresolvedMistakesCount, setUnresolvedMistakesCount] = useState<number>(() => {
    return getMistakesStats().unresolved;
  });

  const [programErrorsCount, setProgramErrorsCount] = useState<number>(() => {
    return getProgramErrors().length;
  });

  // Program Switcher: 'thinking' (Spark Math) | 'inmonth' (MINDMATH K12) | 'textbook' (Vũ Trụ SGK 3)
  const [programMode, setProgramMode] = useState<'thinking' | 'textbook' | 'inmonth'>(() => {
    try {
      const saved = localStorage.getItem('spark_math_program_mode_v2');
      if (saved === 'thinking' || saved === 'inmonth') {
        return saved;
      }
      return 'inmonth';
    } catch {
      return 'inmonth';
    }
  });

  // IN MONTH multi-grade (Lớp 1, Lớp 2 & Lớp 3) hierarchy state
  const ACTIVE_GRADE_STORAGE_KEY = 'spark_math_inmonth_active_grade';
  const ACTIVE_MONTH_STORAGE_KEY = 'spark_math_inmonth_active_month_number';
  const ACTIVE_GRADE1_STAGE_STORAGE_KEY = 'spark_math_inmonth_g1_active_stage_number';
  const ACTIVE_GRADE2_STAGE_STORAGE_KEY = 'spark_math_inmonth_g2_active_stage_number';

  const [activeInMonthGrade, setActiveInMonthGrade] = useState<1 | 2 | 3>(() => {
    try {
      const saved = localStorage.getItem(ACTIVE_GRADE_STORAGE_KEY);
      if (saved === '1') return 1;
      if (saved === '2') return 2;
      if (saved === '3') return 3;
    } catch {
      // Ignore storage errors
    }
    return 3;
  });

  const resolveInitialActiveMonthNumber = (grade: 1 | 2 | 3): number => {
    const programs =
      grade === 1
        ? GRADE_1_IN_MONTH_PROGRAMS
        : grade === 2
        ? GRADE_2_IN_MONTH_PROGRAMS
        : GRADE_3_IN_MONTH_PROGRAMS;
    const storageKey =
      grade === 1
        ? ACTIVE_GRADE1_STAGE_STORAGE_KEY
        : grade === 2
        ? ACTIVE_GRADE2_STAGE_STORAGE_KEY
        : ACTIVE_MONTH_STORAGE_KEY;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (programs.some((m) => m.monthNumber === parsed)) {
          return parsed;
        }
      }
      // Auto-detect an in-progress month/stage if none was explicitly stored yet
      for (const prog of programs) {
        const keys = getMonthStorageKeys(prog.monthNumber, prog.grade);
        const totalSessions = prog.days.length;
        const rawCompleted = localStorage.getItem(keys.completedDaysKey);
        if (rawCompleted) {
          const parsedDays = JSON.parse(rawCompleted);
          const count = prog.days.filter((d) => !!parsedDays?.[d.dayNumber]).length;
          if (count > 0 && count < totalSessions) {
            return prog.monthNumber;
          }
        }
        for (let d = 1; d <= totalSessions; d++) {
          if (localStorage.getItem(keys.dayProgressKey(d))) {
            return prog.monthNumber;
          }
        }
      }
    } catch {
      // Ignore storage errors
    }
    return grade === 3 ? 11 : 1; // Default: Chặng 1 (Lớp 1 & 2) / Tháng 11 (Lớp 3)
  };

  const [lastActiveMonthNumber, setLastActiveMonthNumber] = useState<number>(() =>
    resolveInitialActiveMonthNumber(activeInMonthGrade)
  );
  const [selectedInMonthNumber, setSelectedInMonthNumber] = useState<number | null>(() =>
    resolveInitialActiveMonthNumber(activeInMonthGrade)
  );
  const [activeInMonthDay, setActiveInMonthDay] = useState<InMonthDayPlan | null>(null);
  const [isInMonthExamOpen, setIsInMonthExamOpen] = useState<boolean>(false);
  const [activeInMonthWeeklyTest, setActiveInMonthWeeklyTest] = useState<InMonthWeeklyTest | null>(
    null
  );

  const [inMonthCompletedByMonth, setInMonthCompletedByMonth] = useState<
    Record<string, Record<number, InMonthDayProgress>>
  >(() => {
    const initial: Record<string, Record<number, InMonthDayProgress>> = {};
    ALL_IN_MONTH_PROGRAMS.forEach((prog) => {
      try {
        const saved = localStorage.getItem(
          getMonthStorageKeys(prog.monthNumber, prog.grade).completedDaysKey
        );
        initial[prog.id] = saved ? JSON.parse(saved) : {};
      } catch {
        initial[prog.id] = {};
      }
    });
    return initial;
  });

  const [inMonthExamByMonth, setInMonthExamByMonth] = useState<
    Record<string, InMonthExamSavedResult | null>
  >(() => {
    const initial: Record<string, InMonthExamSavedResult | null> = {};
    ALL_IN_MONTH_PROGRAMS.forEach((prog) => {
      try {
        const saved = localStorage.getItem(
          getMonthStorageKeys(prog.monthNumber, prog.grade).examResultKey
        );
        initial[prog.id] = saved ? JSON.parse(saved) : null;
      } catch {
        initial[prog.id] = null;
      }
    });
    return initial;
  });

  const [inMonthWeeklyTestsByMonth, setInMonthWeeklyTestsByMonth] = useState<
    Record<string, Record<number, InMonthWeeklyTestSavedResult>>
  >(() => {
    const initial: Record<string, Record<number, InMonthWeeklyTestSavedResult>> = {};
    ALL_IN_MONTH_PROGRAMS.forEach((prog) => {
      try {
        const saved = localStorage.getItem(
          getMonthStorageKeys(prog.monthNumber, prog.grade).weeklyTestsResultKey
        );
        initial[prog.id] = saved ? JSON.parse(saved) : {};
      } catch {
        initial[prog.id] = {};
      }
    });
    return initial;
  });

  const [activeVnLesson, setActiveVnLesson] = useState<VietnamGrade3Lesson | null>(null);
  const [isVnAssessmentOpen, setIsVnAssessmentOpen] = useState(false);

  const [vnCompletedLessonIds, setVnCompletedLessonIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('spark_math_vn_completed_lessons');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [vnAssessmentScore, setVnAssessmentScore] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem('spark_math_vn_assessment_score');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('spark_math_program_mode_v2', programMode);
      localStorage.setItem('spark_math_vn_completed_lessons', JSON.stringify(vnCompletedLessonIds));
      if (vnAssessmentScore !== null) {
        localStorage.setItem('spark_math_vn_assessment_score', JSON.stringify(vnAssessmentScore));
      }
    } catch {
      // Ignore
    }
  }, [programMode, vnCompletedLessonIds, vnAssessmentScore]);

  const handleVnLessonCompleted = (lessonId: string) => {
    if (!vnCompletedLessonIds.includes(lessonId)) {
      setVnCompletedLessonIds((prev) => [...prev, lessonId]);
      setTotalStars((prev) => prev + 3);
    }
  };

  const activeGradePrograms =
    activeInMonthGrade === 1
      ? GRADE_1_IN_MONTH_PROGRAMS
      : activeInMonthGrade === 2
      ? GRADE_2_IN_MONTH_PROGRAMS
      : GRADE_3_IN_MONTH_PROGRAMS;

  const activeMonthProgram: InMonthMonthProgram | null =
    selectedInMonthNumber !== null
      ? activeGradePrograms.find((m) => m.monthNumber === selectedInMonthNumber) || null
      : null;

  const setActiveMonthAndPersist = (monthNumber: number, grade: 1 | 2 | 3 = activeInMonthGrade) => {
    setLastActiveMonthNumber(monthNumber);
    setSelectedInMonthNumber(monthNumber);
    try {
      const storageKey =
        grade === 1
          ? ACTIVE_GRADE1_STAGE_STORAGE_KEY
          : grade === 2
          ? ACTIVE_GRADE2_STAGE_STORAGE_KEY
          : ACTIVE_MONTH_STORAGE_KEY;
      localStorage.setItem(storageKey, String(monthNumber));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSwitchInMonthGrade = (nextGrade: 1 | 2 | 3, openHub = false) => {
    setActiveInMonthGrade(nextGrade);
    try {
      localStorage.setItem(ACTIVE_GRADE_STORAGE_KEY, String(nextGrade));
    } catch {
      // Ignore storage errors
    }
    const nextMonthNum = resolveInitialActiveMonthNumber(nextGrade);
    setLastActiveMonthNumber(nextMonthNum);
    setSelectedInMonthNumber(openHub ? null : nextMonthNum);
    setActiveInMonthDay(null);
    setIsInMonthExamOpen(false);
    setActiveInMonthWeeklyTest(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInMonthDayCompleted = (
    program: InMonthMonthProgram,
    dayNumber: number,
    score: number,
    totalQuestions: number,
    elapsedSeconds: number
  ) => {
    setInMonthCompletedByMonth((prev) => {
      const monthMap = prev[program.id] || {};
      const existing = monthMap[dayNumber];
      const nextMonthMap: Record<number, InMonthDayProgress> = {
        ...monthMap,
        [dayNumber]: {
          day: dayNumber,
          score: existing ? Math.max(existing.score, score) : score,
          totalQuestions,
          elapsedSeconds,
          completedAt: new Date().toLocaleDateString('vi-VN'),
        },
      };
      try {
        localStorage.setItem(
          getMonthStorageKeys(program.monthNumber, program.grade).completedDaysKey,
          JSON.stringify(nextMonthMap)
        );
      } catch {
        // Ignore storage write error
      }
      if (!existing) {
        setTotalStars((stars) => stars + 5);
      }
      return {
        ...prev,
        [program.id]: nextMonthMap,
      };
    });
  };

  const handleSaveInMonthExamResult = (
    program: InMonthMonthProgram,
    res: InMonthExamSavedResult
  ) => {
    setInMonthExamByMonth((prev) => ({
      ...prev,
      [program.id]: res,
    }));
    try {
      localStorage.setItem(
        getMonthStorageKeys(program.monthNumber, program.grade).examResultKey,
        JSON.stringify(res)
      );
    } catch {
      // Ignore storage write error
    }
    // For Grade 1 Stage programs, Day 20 is the dedicated Stage Mastery Exam day
    const stageExamDay = program.days.find((d) => d.dayType === 'stage_exam');
    if (stageExamDay) {
      handleInMonthDayCompleted(
        program,
        stageExamDay.dayNumber,
        res.totalScore,
        100,
        res.elapsedSeconds || 0
      );
    }
    setTotalStars((prev) => prev + 10);
  };

  const handleSaveInMonthWeeklyTestResult = (
    program: InMonthMonthProgram,
    res: InMonthWeeklyTestSavedResult
  ) => {
    setInMonthWeeklyTestsByMonth((prev) => {
      const monthMap = prev[program.id] || {};
      const existing = monthMap[res.weekNumber];
      const nextMonthMap: Record<number, InMonthWeeklyTestSavedResult> = {
        ...monthMap,
        [res.weekNumber]: res,
      };
      try {
        localStorage.setItem(
          getMonthStorageKeys(program.monthNumber, program.grade).weeklyTestsResultKey,
          JSON.stringify(nextMonthMap)
        );
      } catch {
        // Ignore storage write error
      }
      if (res.passed && !existing?.passed) {
        setTotalStars((stars) => stars + 8);
      }
      return {
        ...prev,
        [program.id]: nextMonthMap,
      };
    });
    // For Grade 1 Stage programs, Days 5, 10, 15 are dedicated Review Test days
    const reviewDay = program.days.find(
      (d) => d.dayType === 'review_test' && d.linkedWeeklyTestWeek === res.weekNumber
    );
    if (reviewDay) {
      handleInMonthDayCompleted(
        program,
        reviewDay.dayNumber,
        res.totalScore,
        100,
        res.elapsedSeconds || 0
      );
    }
  };

  // Track reactive updates to mistake notebook and programming error collector
  useEffect(() => {
    const handleMistakeUpdate = () => {
      setUnresolvedMistakesCount(getMistakesStats().unresolved);
    };
    const handleDevErrorUpdate = () => {
      setProgramErrorsCount(getProgramErrors().length);
    };
    const handleTeacherUnlockUpdate = () => {
      setIsTeacherMode(isTeacherUnlocked());
    };

    window.addEventListener('spark_math_mistakes_updated', handleMistakeUpdate);
    window.addEventListener('spark_math_dev_error_logged', handleDevErrorUpdate);
    window.addEventListener('spark_math_teacher_unlock_updated', handleTeacherUnlockUpdate);

    return () => {
      window.removeEventListener('spark_math_mistakes_updated', handleMistakeUpdate);
      window.removeEventListener('spark_math_dev_error_logged', handleDevErrorUpdate);
      window.removeEventListener('spark_math_teacher_unlock_updated', handleTeacherUnlockUpdate);
    };
  }, []);

  // Load progress from localStorage
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('spark_math_completed_lessons');
      return saved ? JSON.parse(saved) : ['pic-1'];
    } catch {
      return ['pic-1'];
    }
  });

  const [totalStars, setTotalStars] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('spark_math_stars');
      return saved ? JSON.parse(saved) : 3;
    } catch {
      return 3;
    }
  });

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('spark_math_completed_lessons', JSON.stringify(completedLessonIds));
      localStorage.setItem('spark_math_stars', JSON.stringify(totalStars));
    } catch {
      // Ignore
    }
  }, [completedLessonIds, totalStars]);

  const handleLessonCompleted = (lessonId: string) => {
    if (!completedLessonIds.includes(lessonId)) {
      setCompletedLessonIds((prev) => [...prev, lessonId]);
      setTotalStars((prev) => prev + 3);
    }
  };

  const currentLesson: LessonQuestion | undefined = ALL_LESSONS.find(
    (l) => l.id === activeLessonId
  );

  // Determine whether the user is currently inside an active exercise / test screen
  const isExerciseViewActive = Boolean(
    (programMode === 'inmonth' &&
      activeMonthProgram &&
      (activeInMonthDay || activeInMonthWeeklyTest || isInMonthExamOpen)) ||
      (programMode === 'thinking' && (currentLesson || isPeriodicRunnerOpen)) ||
      (programMode === 'textbook' && (activeVnLesson || isVnAssessmentOpen))
  );

  const exerciseContextKey = [
    programMode,
    activeMonthProgram?.monthNumber ?? 'none',
    activeInMonthDay?.dayNumber ?? 'none',
    activeInMonthWeeklyTest?.weekNumber ?? 'none',
    isInMonthExamOpen ? 'exam' : 'no-exam',
    activeLessonId ?? 'none',
    activeVnLesson?.id ?? 'none',
    isPeriodicRunnerOpen ? activePeriodicAssessmentId ?? 'periodic' : 'no-periodic',
    isVnAssessmentOpen ? 'vn-assess' : 'no-vn-assess',
  ].join(':');

  return (
    <div className="min-h-screen flex flex-col font-sans relative transition-colors duration-500 mm-cosmic-canvas text-[color:var(--mm-ink-primary)] selection:bg-[color:var(--mm-cyan-brightFill)] selection:text-[#020412]">
      {/* System-Wide Galaxy Starfield & Milky Way Backdrop */}
      <GalaxyBackdrop />

      {/* Top Bar Navigation */}
      <Navbar
        currentTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === 'assessment') {
            setIsAssessmentModalOpen(true);
          } else {
            setActiveTab(tab);
            setActiveLessonId(null);
          }
        }}
        programMode={programMode}
        onToggleProgramMode={(m) => {
          sound.playClick();
          if (m === 'inmonth') {
            if (
              programMode === 'inmonth' &&
              selectedInMonthNumber !== null &&
              !activeInMonthDay &&
              !isInMonthExamOpen
            ) {
              setSelectedInMonthNumber(null);
            } else {
              setSelectedInMonthNumber(lastActiveMonthNumber);
            }
          } else {
            setSelectedInMonthNumber(null);
            setActiveTab('map');
          }
          setProgramMode(m);
          setActiveLessonId(null);
          setActiveVnLesson(null);
          setActiveInMonthDay(null);
          setIsInMonthExamOpen(false);
          setActiveInMonthWeeklyTest(null);
        }}
        onOpenScratchpad={() => setIsScratchpadOpen(true)}
        onOpenMistakes={() => setIsMistakeNotebookOpen(true)}
        onOpenDevConsole={() => {
          setDevConsoleDefaultTab('list');
          setIsDevConsoleOpen(true);
        }}
        onOpenTeacherUnlock={() => setIsTeacherModalOpen(true)}
        isTeacherMode={isTeacherMode}
        onOpenMethodology={() => {
          setActivePeriodicAssessmentId('periodic-comparison-bar-model');
          setIsPeriodicRunnerOpen(true);
        }}
        starsCount={totalStars}
        unresolvedMistakesCount={unresolvedMistakesCount}
        programErrorsCount={programErrorsCount}
      />

      {/* Main View Area */}
      {programMode === 'inmonth' ? (
        /* ======================================================== */
        /* CHƯƠNG TRÌNH IN MONTH — LỚP 3 -> CÁC THÁNG -> 30 NGÀY */
        /* ======================================================== */
        <main className="relative z-10 flex-1 w-full">
          {!activeMonthProgram ? (
            <InMonthGradeHub
              activeGrade={activeInMonthGrade}
              onSelectGrade={(nextGrade) => handleSwitchInMonthGrade(nextGrade, true)}
              onSelectMonth={(monthProgram) => {
                setActiveMonthAndPersist(monthProgram.monthNumber, monthProgram.grade);
                setActiveInMonthDay(null);
                setIsInMonthExamOpen(false);
                setActiveInMonthWeeklyTest(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onQuickStartDay={(monthProgram, dayNumber) => {
                const targetDay =
                  monthProgram.days.find((d) => d.dayNumber === dayNumber) ||
                  monthProgram.days[0];
                setActiveMonthAndPersist(monthProgram.monthNumber, monthProgram.grade);
                if (targetDay.dayType === 'stage_exam') {
                  setActiveInMonthDay(null);
                  setActiveInMonthWeeklyTest(null);
                  setIsInMonthExamOpen(true);
                } else if (targetDay.dayType === 'review_test') {
                  const linkedTest =
                    monthProgram.weeklyTests?.find(
                      (wt) => wt.weekNumber === targetDay.linkedWeeklyTestWeek
                    ) || null;
                  setActiveInMonthDay(null);
                  setIsInMonthExamOpen(false);
                  setActiveInMonthWeeklyTest(linkedTest);
                } else {
                  setActiveInMonthDay(targetDay);
                  setIsInMonthExamOpen(false);
                  setActiveInMonthWeeklyTest(null);
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : activeInMonthWeeklyTest ? (
            <InMonthWeeklyTestModal
              key={`${activeMonthProgram.id}-w${activeInMonthWeeklyTest.weekNumber}`}
              grade={activeMonthProgram.grade}
              monthNumber={activeMonthProgram.monthNumber}
              unitLabel={activeMonthProgram.unitLabel || 'Ngày'}
              weeklyTest={activeInMonthWeeklyTest}
              savedResult={
                (inMonthWeeklyTestsByMonth[activeMonthProgram.id] || {})[
                  activeInMonthWeeklyTest.weekNumber
                ] || null
              }
              onSaveResult={(res) =>
                handleSaveInMonthWeeklyTestResult(activeMonthProgram, res)
              }
              onClose={() => {
                setActiveInMonthWeeklyTest(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onUnlockAndContinueNextWeek={(nextDayNum) => {
                const nextPlan = activeMonthProgram.days.find(
                  (d) => d.dayNumber === nextDayNum
                );
                setActiveInMonthWeeklyTest(null);
                if (nextPlan) {
                  setActiveInMonthDay(nextPlan);
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenFinalExam={() => {
                setActiveInMonthWeeklyTest(null);
                setActiveInMonthDay(null);
                setIsInMonthExamOpen(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenScratchpad={() => setIsScratchpadOpen(true)}
            />
          ) : isInMonthExamOpen ? (
            <InMonthFinalExamModal
              key={activeMonthProgram.id}
              grade={activeMonthProgram.grade}
              monthNumber={activeMonthProgram.monthNumber}
              unitLabel={activeMonthProgram.unitLabel || 'Ngày'}
              finalExam={activeMonthProgram.finalExam}
              savedResult={inMonthExamByMonth[activeMonthProgram.id] || null}
              onSaveResult={(res) =>
                handleSaveInMonthExamResult(activeMonthProgram, res)
              }
              onClose={() => {
                setIsInMonthExamOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onJumpToDay={(dayNum) => {
                const found = activeMonthProgram.days.find((d) => d.dayNumber === dayNum);
                if (found && found.dayType !== 'review_test' && found.dayType !== 'stage_exam') {
                  setIsInMonthExamOpen(false);
                  setActiveInMonthDay(found);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              onOpenScratchpad={() => setIsScratchpadOpen(true)}
            />
          ) : activeInMonthDay ? (
            (() => {
              const weeklyTestForThisDay =
                activeMonthProgram.weeklyTests?.find(
                  (wt) => wt.triggerAfterDayNumber === activeInMonthDay.dayNumber
                ) || null;
              const weeklyTestResult = weeklyTestForThisDay
                ? (inMonthWeeklyTestsByMonth[activeMonthProgram.id] || {})[
                    weeklyTestForThisDay.weekNumber
                  ] || null
                : null;

              return (
                <InMonthDailyRunner
                  grade={activeMonthProgram.grade}
                  monthNumber={activeMonthProgram.monthNumber}
                  monthLabel={activeMonthProgram.label}
                  totalDays={activeMonthProgram.days.length}
                  totalWeeks={activeMonthProgram.weeksMeta.length}
                  unitLabel={activeMonthProgram.unitLabel || 'Ngày'}
                  dayPlan={activeInMonthDay}
                  weeklyTestForThisDay={weeklyTestForThisDay}
                  weeklyTestResult={weeklyTestResult}
                  isTeacherMode={isTeacherMode}
                  onBack={() => {
                    setActiveInMonthDay(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onCompleteDay={(dayNum, score, totalQ, elapsed) =>
                    handleInMonthDayCompleted(
                      activeMonthProgram,
                      dayNum,
                      score,
                      totalQ,
                      elapsed
                    )
                  }
                  onSelectNextDay={(nextDayNum) => {
                    const nextPlan = activeMonthProgram.days.find(
                      (d) => d.dayNumber === nextDayNum
                    );
                    if (!nextPlan) return;
                    if (nextPlan.dayType === 'stage_exam') {
                      setActiveInMonthDay(null);
                      setIsInMonthExamOpen(true);
                    } else if (nextPlan.dayType === 'review_test') {
                      const linkedTest =
                        activeMonthProgram.weeklyTests?.find(
                          (wt) => wt.weekNumber === nextPlan.linkedWeeklyTestWeek
                        ) || null;
                      setActiveInMonthDay(null);
                      setActiveInMonthWeeklyTest(linkedTest);
                    } else {
                      setActiveInMonthDay(nextPlan);
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenExam={() => {
                    setActiveInMonthDay(null);
                    setIsInMonthExamOpen(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenWeeklyTest={(wt) => {
                    setActiveInMonthWeeklyTest(wt);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenScratchpad={() => setIsScratchpadOpen(true)}
                />
              );
            })()
          ) : (
            <InMonthCalendarHub
              monthProgram={activeMonthProgram}
              completedDays={inMonthCompletedByMonth[activeMonthProgram.id] || {}}
              examResult={inMonthExamByMonth[activeMonthProgram.id] || null}
              weeklyTestResults={inMonthWeeklyTestsByMonth[activeMonthProgram.id] || {}}
              isTeacherMode={isTeacherMode}
              onSelectDay={(dayPlan) => {
                if (dayPlan.dayType === 'stage_exam') {
                  setActiveInMonthDay(null);
                  setActiveInMonthWeeklyTest(null);
                  setIsInMonthExamOpen(true);
                } else if (dayPlan.dayType === 'review_test') {
                  const linkedTest =
                    activeMonthProgram.weeklyTests?.find(
                      (wt) => wt.weekNumber === dayPlan.linkedWeeklyTestWeek
                    ) || null;
                  setActiveInMonthDay(null);
                  setIsInMonthExamOpen(false);
                  setActiveInMonthWeeklyTest(linkedTest);
                } else {
                  setActiveInMonthDay(dayPlan);
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenExam={() => {
                setIsInMonthExamOpen(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenWeeklyTest={(wt) => {
                setActiveInMonthWeeklyTest(wt);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onBackToGrade={() => {
                setSelectedInMonthNumber(null);
                setActiveInMonthDay(null);
                setIsInMonthExamOpen(false);
                setActiveInMonthWeeklyTest(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSwitchMonth={(nextMonthProgram) => {
                setActiveMonthAndPersist(nextMonthProgram.monthNumber, nextMonthProgram.grade);
                setActiveInMonthDay(null);
                setIsInMonthExamOpen(false);
                setActiveInMonthWeeklyTest(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSwitchGrade={(nextGrade) => handleSwitchInMonthGrade(nextGrade, false)}
            />
          )}
        </main>
      ) : (
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 pt-6">
          {programMode === 'textbook' ? (
            /* ======================================================== */
            /* CHƯƠNG TRÌNH TOÁN LỚP 3 TIỂU HỌC VIỆT NAM (KẾT NỐI TRI THỨC) */
            /* ======================================================== */
            activeVnLesson ? (
              <VietnamGrade3LessonRunner
                lesson={activeVnLesson}
                isCompleted={vnCompletedLessonIds.includes(activeVnLesson.id)}
                onBack={() => {
                  setActiveVnLesson(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onLessonCompleted={handleVnLessonCompleted}
                onNextLesson={() => {
                  const currentIdx = VIETNAM_GRADE_3_LESSONS.findIndex((l) => l.id === activeVnLesson.id);
                  if (currentIdx >= 0 && currentIdx < VIETNAM_GRADE_3_LESSONS.length - 1) {
                    const nextL = VIETNAM_GRADE_3_LESSONS[currentIdx + 1];
                    setActiveVnLesson(nextL);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    setActiveVnLesson(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              />
            ) : (
              <VietnamGrade3Hub
                completedLessonIds={vnCompletedLessonIds}
                assessmentScore={vnAssessmentScore}
                isTeacherMode={isTeacherMode}
                onSelectLesson={(lesson) => {
                  setActiveVnLesson(lesson);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenAssessment={() => setIsVnAssessmentOpen(true)}
              />
            )
          ) : (
            /* ======================================================== */
            /* CHƯƠNG TRÌNH TOÁN TƯ DUY (SPARK MATH) */
            /* ======================================================== */
            <>
              {activeLessonId && currentLesson ? (
                <LessonContainer
                  lesson={currentLesson}
                  isCompleted={completedLessonIds.includes(currentLesson.id)}
                  onLessonChange={(nextId) => {
                    const next = ALL_LESSONS.find((l) => l.id === nextId);
                    if (next) {
                      setLastActiveTopicId(next.topicId);
                    }
                    setLastActiveLessonId(nextId);
                    setActiveLessonId(nextId);
                  }}
                  onBackToMap={() => {
                    setActiveLessonId(null);
                  }}
                  onOpenScratchpad={() => setIsScratchpadOpen(true)}
                  onOpenMistakes={() => setIsMistakeNotebookOpen(true)}
                  onOpenPeriodicAssessment={(id) => {
                    setActivePeriodicAssessmentId(id);
                    setIsPeriodicRunnerOpen(true);
                  }}
                  onOpenTeacherUnlock={() => setIsTeacherModalOpen(true)}
                  onOpenDevConsole={(reportMode) => {
                    setDevConsoleDefaultTab(reportMode ? 'report' : 'list');
                    setIsDevConsoleOpen(true);
                  }}
                  onLessonCompleted={handleLessonCompleted}
                />
              ) : activeTab === 'map' ? (
                <AdventureMap
                  completedLessonIds={completedLessonIds}
                  totalStars={totalStars}
                  initialTopicId={lastActiveTopicId}
                  highlightLessonId={lastActiveLessonId}
                  onOpenPeriodicAssessment={(id) => {
                    setActivePeriodicAssessmentId(id || 'periodic-comparison-bar-model');
                    setIsPeriodicRunnerOpen(true);
                  }}
                  onSelectLesson={(lessonId) => {
                    const l = ALL_LESSONS.find((item) => item.id === lessonId);
                    if (l) {
                      setLastActiveTopicId(l.topicId);
                    }
                    setLastActiveLessonId(lessonId);
                    setActiveLessonId(lessonId);
                  }}
                  onSelectTopic={(topicId) => {
                    setLastActiveTopicId(topicId);
                    const firstInTopic = ALL_LESSONS.find((l) => l.topicId === topicId);
                    if (firstInTopic) {
                      setLastActiveLessonId(firstInTopic.id);
                      setActiveLessonId(firstInTopic.id);
                    }
                  }}
                />
              ) : activeTab === 'periodic' ? (
                <PeriodicAssessmentHub
                  completedLessonIds={completedLessonIds}
                  onStartAssessment={(assessmentId) => {
                    setActivePeriodicAssessmentId(assessmentId);
                    setIsPeriodicRunnerOpen(true);
                  }}
                  onOpenTeacherUnlock={() => setIsTeacherModalOpen(true)}
                  isTeacherMode={isTeacherMode}
                />
              ) : activeTab === 'review' ? (
                <MistakeNotebookModal
                  isOpen={true}
                  isFullPageTab={true}
                  onClose={() => setActiveTab('map')}
                  onOpenMethodology={() => {
                    setActivePeriodicAssessmentId('periodic-comparison-bar-model');
                    setIsPeriodicRunnerOpen(true);
                  }}
                  onSelectLesson={(lessonId) => {
                    const l = ALL_LESSONS.find((item) => item.id === lessonId);
                    if (l) {
                      setLastActiveTopicId(l.topicId);
                    }
                    setLastActiveLessonId(lessonId);
                    setActiveLessonId(lessonId);
                  }}
                  currentLessonId={activeLessonId}
                />
              ) : (
                <LessonsCatalog
                  completedLessonIds={completedLessonIds}
                  onSelectLesson={(lessonId) => {
                    const l = ALL_LESSONS.find((item) => item.id === lessonId);
                    if (l) {
                      setLastActiveTopicId(l.topicId);
                    }
                    setLastActiveLessonId(lessonId);
                    setActiveLessonId(lessonId);
                  }}
                />
              )}
            </>
          )}
        </main>
      )}

      {/* Vietnam Grade 3 Periodic Assessment Modal */}
      <VietnamGrade3AssessmentModal
        isOpen={isVnAssessmentOpen}
        onClose={() => setIsVnAssessmentOpen(false)}
        onCompletedScore={(score) => {
          setVnAssessmentScore(score);
          setTotalStars((prev) => prev + 5);
        }}
      />

      {/* Direct On-Screen 3-Color Drawing Pen for Exercise Views */}
      <ScreenAnnotationOverlay
        isActive={isExerciseViewActive}
        isSuspended={isScratchpadOpen}
        elevated={isPeriodicRunnerOpen || isVnAssessmentOpen}
        contextKey={exerciseContextKey}
      />

      {/* In-Screen Scratchpad Modal */}
      <Scratchpad
        isOpen={isScratchpadOpen}
        onClose={() => setIsScratchpadOpen(false)}
      />

      {/* Self Assessment Rubric Modal */}
      <SelfAssessmentModal
        isOpen={isAssessmentModalOpen}
        onClose={() => setIsAssessmentModalOpen(false)}
        onOpenScratchpad={() => setIsScratchpadOpen(true)}
        totalStars={totalStars}
      />

      {/* Mistake Notebook & Mastery Modal */}
      <MistakeNotebookModal
        isOpen={isMistakeNotebookOpen}
        onClose={() => setIsMistakeNotebookOpen(false)}
        onOpenMethodology={() => {
          setActivePeriodicAssessmentId('periodic-comparison-bar-model');
          setIsPeriodicRunnerOpen(true);
        }}
        onSelectLesson={(lessonId) => {
          setActiveLessonId(lessonId);
          setIsMistakeNotebookOpen(false);
        }}
        currentLessonId={activeLessonId}
      />

      {/* Developer & Programming Error Console Modal */}
      <DevErrorConsoleModal
        isOpen={isDevConsoleOpen}
        onClose={() => setIsDevConsoleOpen(false)}
        defaultTab={devConsoleDefaultTab}
        currentLessonId={activeLessonId}
        currentLessonTitle={currentLesson?.title}
      />

      {/* Teacher Unlock Mode Modal */}
      <TeacherUnlockModal
        isOpen={isTeacherModalOpen}
        onClose={() => setIsTeacherModalOpen(false)}
        onUnlockedStatusChange={(unlocked) => setIsTeacherMode(unlocked)}
      />

      {/* Periodic Assessment Runner Modal */}
      <PeriodicAssessmentRunnerModal
        isOpen={isPeriodicRunnerOpen}
        assessmentId={activePeriodicAssessmentId || 'periodic-comparison-bar-model'}
        onClose={() => setIsPeriodicRunnerOpen(false)}
      />
    </div>
  );
}
