import { GoogleGenAI, Type } from "@google/genai";
import { UserData, AnalysisResult, ExercisePlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = "gemini-2.5-flash";

const resultSchema = {
  type: Type.OBJECT,
  properties: {
    evaluations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          metric: { type: Type.STRING, description: "Name of the measurement (e.g., 순발력, 유연성)" },
          value: { type: Type.NUMBER, description: "The input value" },
          score: { type: Type.NUMBER, description: "A normalized score from 1 to 5 based on grade/gender averages (5 is best)." },
          grade: { type: Type.STRING, description: "Official PAPS Grade (1등급, 2등급, 3등급, 4등급, 5등급)" },
          comment: { type: Type.STRING, description: "Specific feedback explaining the grade based on national averages." },
        },
      },
    },
    overallOpinion: { type: Type.STRING, description: "Comprehensive analysis of the student's physical health and areas for improvement." },
    plans: {
      type: Type.OBJECT,
      properties: {
        shortTerm: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              activity: { type: Type.STRING },
              frequency: { type: Type.STRING },
              duration: { type: Type.STRING },
              completed: { type: Type.BOOLEAN },
            },
          },
        },
        midTerm: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              activity: { type: Type.STRING },
              frequency: { type: Type.STRING },
              duration: { type: Type.STRING },
              completed: { type: Type.BOOLEAN },
            },
          },
        },
        longTerm: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              activity: { type: Type.STRING },
              frequency: { type: Type.STRING },
              duration: { type: Type.STRING },
              completed: { type: Type.BOOLEAN },
            },
          },
        },
      },
    },
  },
};

export const analyzePapsData = async (data: UserData): Promise<AnalysisResult> => {
  const prompt = `
    You are an expert Physical Education teacher strictly following the South Korean 'Physical Activity Promotion System (PAPS)' for elementary students (Grades 3-6).

    Analyze the following student data:
    - Grade: ${data.grade}
    - Gender: ${data.gender}
    - Height: ${data.height}cm
    - Weight: ${data.weight}kg
    
    Measurements:
    - Cardiorespiratory (Shuttle Run): ${data.shuttleRun} count
    - Flexibility (Sit and Reach): ${data.sitAndReach} cm
    - Strength (Grip Strength): ${data.gripStrength} kg
    - Power (Standing Long Jump): ${data.standingLongJump} cm

    Task 1: Grading (Critical)
    - Compare each metric against the official Korean PAPS Elementary School Standards for their specific Grade and Gender.
    - Assign a strictly accurate "Grade" (1등급 to 5등급). 
      - 1등급 (Excellent)
      - 2등급 (Good)
      - 3등급 (Average)
      - 4등급 (Needs Improvement)
      - 5등급 (Poor)
    - If BMI (derived from height/weight) suggests obesity, mention it in the overall opinion.

    Task 2: Step-by-Step Prescription
    - Create a progressive exercise plan based on the "Overload Principle".
    - Short-term (Step 1): Adaptation Phase (2 weeks). Focus on fun, habit-building, and correcting the weakest metric (4-5등급).
    - Mid-term (Step 2): Development Phase (2 months). Increase intensity, focus on strength and cardio balance.
    - Long-term (Step 3): Mastery Phase (6 months). Maintain high fitness, introduce sports skills.
    
    Output strictly as JSON matching the schema.
  `;

  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: resultSchema,
    },
  });

  if (response.text) {
    return JSON.parse(response.text) as AnalysisResult;
  }
  throw new Error("Failed to generate analysis");
};

export const updatePlan = async (
  currentPlans: ExercisePlan,
  userData: UserData,
  feedback: string
): Promise<ExercisePlan> => {
  const prompt = `
    The student is progressing through their PAPS improvement steps.
    Student Info: ${userData.grade}th grade, ${userData.gender}.
    
    Current Plan Status & Feedback:
    ${JSON.stringify(currentPlans)}
    
    User Feedback/Context: "${feedback}"

    Task:
    - Review completed items in Step 1 (Short), Step 2 (Mid), Step 3 (Long).
    - If Step 1 is mostly complete, make Step 2 slightly more challenging.
    - If items were missed, suggest easier alternatives.
    - Keep the "Step-by-Step" progression logic (Adaptation -> Development -> Mastery).
    - Return a NEW set of plans in the same JSON structure.
    
    Output strictly JSON matching the plan part of the schema only.
  `;

  const planSchema = {
    type: Type.OBJECT,
    properties: {
        shortTerm: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              activity: { type: Type.STRING },
              frequency: { type: Type.STRING },
              duration: { type: Type.STRING },
              completed: { type: Type.BOOLEAN },
            },
          },
        },
        midTerm: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              activity: { type: Type.STRING },
              frequency: { type: Type.STRING },
              duration: { type: Type.STRING },
              completed: { type: Type.BOOLEAN },
            },
          },
        },
        longTerm: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              activity: { type: Type.STRING },
              frequency: { type: Type.STRING },
              duration: { type: Type.STRING },
              completed: { type: Type.BOOLEAN },
            },
          },
        },
      },
  };

  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: planSchema,
    },
  });

   if (response.text) {
    return JSON.parse(response.text) as ExercisePlan;
  }
  throw new Error("Failed to update plan");
}