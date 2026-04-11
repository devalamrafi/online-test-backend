import prisma from "../../shared/prisma";

const getAllExams = async ({
  page,
  limit,
  searchTerm,
  sortBy,
  sortOrder,
}: {
  page?: number;
  limit?: number;
  searchTerm?: string;
  sortBy?: string;
  sortOrder?: string;
}) => {
  const pageNumber = page || 1;
  const limitNumber = limit || 10;
  const skip = (pageNumber - 1) * limitNumber;

  const whereCondition: any = {};

  // ✅ FIX 1: Only apply search if valid
  if (searchTerm && searchTerm !== "undefined") {
    whereCondition.title = {
      contains: searchTerm,
      mode: "insensitive",
    };
  }

  // ✅ FIX 2: Only apply sorting if valid
  let orderByCondition: any = { createdAt: "desc" };

  if (sortBy && sortBy !== "undefined") {
    orderByCondition = {
      [sortBy]: sortOrder === "desc" ? "desc" : "asc",
    };
  }

  const result = await prisma.exam.findMany({
    where: whereCondition,
    skip,
    take: limitNumber,
    orderBy: orderByCondition,
  });

  const total = await prisma.exam.count({
    where: whereCondition,
  });

  return {
    meta: {
      page: pageNumber,
      limit: limitNumber,
      total,
    },
    data: result,
  };
};

const getQuestionsByExam = async (examId: string) => {
  const result = await prisma.question.findMany({
    where: { examId },
    orderBy: { createdAt: "asc" },
    include: {
      exam:true
    }
  });

  return result;
};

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

const submitExam = async (payload: any) => {
  const { examId, candidateId, answers } = payload;

  const result = await prisma.$transaction(async (tnx) => {
    // 1️⃣ create submission
    const submission = await tnx.examSubmission.create({
      data: {
        examId,
        candidateId,
      },
    });

    // 2️⃣ prepare answers
    const answerData = answers.map((ans: any) => ({
      submissionId: submission.id,
      questionId: ans.questionId,
      answer: ans.answer,
    }));

    // 3️⃣ bulk insert answers
    await tnx.answer.createMany({
      data: answerData,
    });

    return submission;
  });

  return result;
};

export const examService = {
  createExam,
  createQuestions,
  submitExam,
  getAllExams,
  getQuestionsByExam
};
