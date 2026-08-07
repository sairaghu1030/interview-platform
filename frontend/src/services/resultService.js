import api from "./api";

export const getAllResults = async () => {
    const response = await api.get("/api/results");
    return response.data;
};

export const getResultById = async (id) => {
    const response = await api.get(`/api/results/${id}`);
    return response.data;
};

export const getLeaderboard = async () => {
    const response = await api.get("/api/results/leaderboard");
    return response.data;
};

export const getAnalytics = async () => {
    const response = await api.get("/api/results/analytics");
    return response.data;
};

export const downloadPdf = (id) => {
    window.open(
        `http://localhost:8080/api/results/${id}/pdf`,
        "_blank"
    );
};