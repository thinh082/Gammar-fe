export type ExamLevelCode = "N5" | "N4" | "N3" | "N2" | "N1";

export type ExamSectionId = "kanji-vocab" | "grammar-reading" | "listening";

export type ExamQuestion = {
  id: number;
  sectionId: ExamSectionId;
  sectionTitle: string;
  sectionQuestionNumber: number;
  instruction: string;
  prompt: string;
  options: string[];
  correctOptionIndex: number;
};

export type ExamSection = {
  id: ExamSectionId;
  title: string;
  totalQuestions: number;
  questionGroups: number[][];
};

export type MockExamRoomData = {
  level: ExamLevelCode;
  title: string;
  roundLabel: string;
  dateLabel: string;
  durationSeconds: number;
  sections: ExamSection[];
  questions: ExamQuestion[];
};

export type MockExamRecommendation = {
  level: ExamLevelCode;
  label: string;
  headline: string;
  summary: string;
};

export type MockExamSectionResult = {
  sectionId: ExamSectionId;
  sectionTitle: string;
  correctCount: number;
  totalQuestions: number;
};

export type MockExamEvaluation = {
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  percentageScore: number;
  scaledScore: number;
  recommendation: MockExamRecommendation;
  sectionResults: MockExamSectionResult[];
};

const sectionConfigs: ExamSection[] = [
  {
    id: "kanji-vocab",
    title: "Chữ hán - Từ vựng",
    totalQuestions: 4,
    questionGroups: [
      [1, 2],
      [3, 4],
    ],
  },
  {
    id: "grammar-reading",
    title: "Ngữ pháp - Đọc hiểu",
    totalQuestions: 4,
    questionGroups: [
      [5, 6],
      [7, 8],
    ],
  },
  {
    id: "listening",
    title: "Nghe hiểu",
    totalQuestions: 4,
    questionGroups: [
      [9, 10],
      [11, 12],
    ],
  },
];

const levelDurationMap: Record<ExamLevelCode, number> = {
  N5: 12 * 60,
  N4: 14 * 60,
  N3: 16 * 60,
  N2: 18 * 60,
  N1: 20 * 60,
};

const levelDateMap: Record<ExamLevelCode, string> = {
  N5: "15/06/2026",
  N4: "15/06/2026",
  N3: "16/06/2026",
  N2: "17/06/2026",
  N1: "18/06/2026",
};

const kanjiQuestions: Pick<ExamQuestion, "instruction" | "prompt" | "options" | "correctOptionIndex">[] = [
  {
    instruction:
      "Mondai 1\n____ no kotoba wa hiragana de dou kakimasu ka. 1 2 3 4 kara ichiban ii mono o hitotsu erande kudasai.",
    prompt: "Tanaka san no kyoudai wa totemo naka ga ii desu.",
    options: ["kyoudai", "kyoutai", "kyodai", "kyotai"],
    correctOptionIndex: 0,
  },
  {
    instruction:
      "Mondai 1\n____ no kotoba wa hiragana de dou kakimasu ka. 1 2 3 4 kara ichiban ii mono o hitotsu erande kudasai.",
    prompt: "Juusu ga nanbon hoshii desu ka.",
    options: ["nanihon", "nanbon", "nanpon", "nanihon"],
    correctOptionIndex: 1,
  },
  {
    instruction:
      "Mondai 1\n____ no kotoba wa hiragana de dou kakimasu ka. 1 2 3 4 kara ichiban ii mono o hitotsu erande kudasai.",
    prompt: "Kono machi wa yoru demo totemo akarui desu.",
    options: ["akarui", "atsurui", "akerui", "arukai"],
    correctOptionIndex: 0,
  },
  {
    instruction:
      "Mondai 2\n____ no kotoba wa dou kakimasu ka. 1 2 3 4 kara ichiban ii mono o hitotsu erande kudasai.",
    prompt: "Kinou, eki de tomodachi ni aimashita.",
    options: ["Eki", "Ba", "Ken", "Eki eki"],
    correctOptionIndex: 0,
  },
];

const grammarPrompts = [
  "Kyou wa ame ____ sanpo wa yamemashita.",
  "Kono heya wa shizuka ____ benkyou shi yasui desu.",
  "Watashi wa Nihon e ryuugaku ____ kimashita.",
  "Ashita hima nara issho ni eiga o mi ____.",
  "Kono nimotsu wa hitori ____ motemasen.",
];

const listeningPrompts = [
  "Dansei to josei ga hanashite imasu. Josei wa kono ato nani o shimasu ka.",
  "Sensei no setsumei o kiite, gakusei wa tsugi ni nani o shinakereba narimasen ka.",
  "Kaiwa o kiite, tadashii mono o hitotsu erande kudasai.",
  "Anaunsu o kiite, densha wa nanbansen ni kimasu ka.",
  "Denwa no naiyou o kiite, dansei wa nanji ni mise e ikimasu ka.",
];

function buildGeneratedQuestion(
  section: ExamSection,
  questionNumber: number,
  sectionQuestionNumber: number,
): ExamQuestion {
  if (section.id === "grammar-reading") {
    const index = (sectionQuestionNumber - 1) % grammarPrompts.length;
    return {
      id: questionNumber,
      sectionId: section.id,
      sectionTitle: section.title,
      sectionQuestionNumber,
      instruction:
        "Mondai 3\nBun no ____ ni hairu ichiban ii mono o 1 2 3 4 kara hitotsu erande kudasai.",
      prompt: grammarPrompts[index],
      options: ["dakara", "desuga", "node", "made"],
      correctOptionIndex: 2,
    };
  }

  const index = (sectionQuestionNumber - 1) % listeningPrompts.length;
  return {
    id: questionNumber,
    sectionId: section.id,
    sectionTitle: section.title,
    sectionQuestionNumber,
    instruction:
      "Mondai 4\nKaiwa ya oshirase o kiite, ichiban ii mono o 1 2 3 4 kara hitotsu erande kudasai.",
    prompt: listeningPrompts[index],
    options: ["Ichiban", "Niban", "Sanban", "Yonban"],
    correctOptionIndex: index % 4,
  };
}

function buildQuestions(): ExamQuestion[] {
  const questions: ExamQuestion[] = [];
  let globalQuestionNumber = 1;

  for (const section of sectionConfigs) {
    for (let sectionQuestionNumber = 1; sectionQuestionNumber <= section.totalQuestions; sectionQuestionNumber++) {
      if (section.id === "kanji-vocab" && sectionQuestionNumber <= kanjiQuestions.length) {
        const preset = kanjiQuestions[sectionQuestionNumber - 1];
        questions.push({
          id: globalQuestionNumber,
          sectionId: section.id,
          sectionTitle: section.title,
          sectionQuestionNumber,
          instruction: preset.instruction,
          prompt: preset.prompt,
          options: preset.options,
          correctOptionIndex: preset.correctOptionIndex,
        });
      } else {
        questions.push(buildGeneratedQuestion(section, globalQuestionNumber, sectionQuestionNumber));
      }

      globalQuestionNumber += 1;
    }
  }

  return questions;
}

const allQuestions = buildQuestions();

export function getMockExamRoomData(level: ExamLevelCode): MockExamRoomData {
  return {
    level,
    title: `Bài thi MJT ${level} đợt 3 ngày ${levelDateMap[level]}`,
    roundLabel: "Đợt 3",
    dateLabel: levelDateMap[level],
    durationSeconds: levelDurationMap[level],
    sections: sectionConfigs,
    questions: allQuestions,
  };
}

function getPreviousLevel(level: ExamLevelCode): ExamLevelCode {
  const levelOrder: ExamLevelCode[] = ["N5", "N4", "N3", "N2", "N1"];
  const index = levelOrder.indexOf(level);
  return levelOrder[Math.max(0, index - 1)] ?? "N5";
}

function getNextLevel(level: ExamLevelCode): ExamLevelCode {
  const levelOrder: ExamLevelCode[] = ["N5", "N4", "N3", "N2", "N1"];
  const index = levelOrder.indexOf(level);
  return levelOrder[Math.min(levelOrder.length - 1, index + 1)] ?? "N1";
}

function buildRecommendation(level: ExamLevelCode, percentageScore: number): MockExamRecommendation {
  if (percentageScore >= 85) {
    const nextLevel = getNextLevel(level);
    return {
      level: nextLevel,
      label: nextLevel === level ? `${level} nâng cao` : nextLevel,
      headline: percentageScore >= 95 ? "Bạn đang vượt mức đề hiện tại" : "Bạn có thể tiến lên cấp độ tiếp theo",
      summary:
        nextLevel === level
          ? `Điểm của bạn rất ổn định. Hãy tiếp tục luyện sâu hơn ở ${level} để tăng tốc độ và độ chính xác.`
          : `Nền tảng của bạn ở ${level} đã khá chắc. Nên bắt đầu học thử lên ${nextLevel} để tăng độ khó.`,
    };
  }

  if (percentageScore >= 60) {
    return {
      level,
      label: level,
      headline: "Bạn phù hợp tiếp tục học đúng cấp độ này",
      summary: `Bạn đã nắm được phần lớn kiến thức của ${level}, nhưng vẫn nên luyện thêm để chắc tay trước khi lên cấp tiếp theo.`,
    };
  }

  const previousLevel = getPreviousLevel(level);
  return {
    level: previousLevel,
    label: previousLevel,
    headline: "Bạn nên củng cố lại nền tảng trước",
    summary:
      previousLevel === level
        ? `Bạn nên ôn lại nền tảng ${level}, tập trung vào từ vựng, ngữ pháp cơ bản và tốc độ làm bài.`
        : `Kết quả hiện tại cho thấy bạn nên ôn lại nền tảng ${previousLevel} trước khi tiếp tục học ${level}.`,
  };
}

export function evaluateMockExam(
  examData: MockExamRoomData,
  answers: Record<number, number>,
): MockExamEvaluation {
  const answeredCount = examData.questions.filter((question) => answers[question.id] != null).length;
  const correctCount = examData.questions.filter((question) => answers[question.id] === question.correctOptionIndex).length;
  const totalQuestions = examData.questions.length;
  const wrongCount = totalQuestions - correctCount;
  const percentageScore = totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);
  const scaledScore = totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 180);

  const sectionResults = examData.sections.map((section) => {
    const sectionQuestions = examData.questions.filter((question) => question.sectionId === section.id);
    const sectionCorrectCount = sectionQuestions.filter(
      (question) => answers[question.id] === question.correctOptionIndex,
    ).length;

    return {
      sectionId: section.id,
      sectionTitle: section.title,
      correctCount: sectionCorrectCount,
      totalQuestions: sectionQuestions.length,
    };
  });

  return {
    answeredCount,
    correctCount,
    wrongCount,
    totalQuestions,
    percentageScore,
    scaledScore,
    recommendation: buildRecommendation(examData.level, percentageScore),
    sectionResults,
  };
}
