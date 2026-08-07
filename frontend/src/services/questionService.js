import api from "./api";

export const getAllQuestions = async () => {

    const response =
        await api.get("/api/questions");

    return response.data;
};

export const createQuestion = async (
    questionData
) => {

    const response =
        await api.post(
            "/api/questions",
            questionData
        );

    return response.data;
};

export const updateQuestion = async (
    id,
    questionData
) => {

    const response =
        await api.put(
            `/api/questions/${id}`,
            questionData
        );

    return response.data;
};

export const deleteQuestion = async (
    id
) => {

    const response =
        await api.delete(
            `/api/questions/${id}`
        );

    return response.data;
};

export const generateQuestions =
    async ({
        role,
        technology,
        level,
        count
    }) => {

        const response =
            await api.post(
                "/api/ai/generate-interview-questions",
                {
                    role,
                    technology,
                    level,
                    count
                }
            );

        return response.data;
    };