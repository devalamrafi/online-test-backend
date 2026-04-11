import z from "zod";

const createExamValidationSchema = z.object({
  title: z.string().nonempty(),
  totalCandidates: z.number(),
  totalSlots: z.number(),
  questionSet: z.number(),
  questionType: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  duration: z.number(),
});

const createQuestionsValidationSchema = z.object({
  examId: z.string(),
  questions: z.array(
    z.object({
      questionTitle: z.string().nonempty("Question title is required"),
      type: z.enum(["CHECKBOX", "RADIO", "TEXT"]),
      options: z.any().optional(),
      correctAnswer: z.any().optional(),
    })
  ),
});

const submitExamValidationSchema = z.object({
  examId: z.string(),
  candidateId: z.string(),
  answers: z.array(
    z.object({
      questionId: z.string(),
      answer: z.any(), // string | array | text
    })
  ),
});

export const ExamValidation = {
  createExamValidationSchema,
  createQuestionsValidationSchema,
  submitExamValidationSchema
};