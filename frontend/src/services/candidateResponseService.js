import api from "./api";

export const getAllResponses = async () => {

    const response =
        await api.get("/api/responses");

    return response.data;
};

export const getResponseById = async (
    id
) => {

    const response =
        await api.get(
            `/api/responses/${id}`
        );

    return response.data;
};

export const deleteResponse = async (
    id
) => {

    const response =
        await api.delete(
            `/api/responses/${id}`
        );

    return response.data;
};