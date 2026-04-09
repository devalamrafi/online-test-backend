import prisma from "../../shared/prisma";

const createExam = async (payload: any) => {
  const result = await prisma.exam.create({
    data: {
      ...payload,
      startTime: new Date(payload.startTime),
      endTime: new Date(payload.endTime),
    },
  });

  return result;
};

const createQuestions = async (payload: any) => {
  const { examId, questions } = payload;

  // ✅ check exam exists
  const examExists = await prisma.exam.findUnique({
    where: { id: examId },
  });

  if (!examExists) {
    throw new Error("Exam not found");
  }

  const questionData = questions.map((q: any) => ({
    examId,
    questionTitle: q.questionTitle,
    type: q.type,
    options: q.options,
    correctAnswer: q.correctAnswer,
  }));

  const result = await prisma.question.createMany({
    data: questionData,
  });

  return result;
};

export const examService = {
  createExam,
  createQuestions,
};