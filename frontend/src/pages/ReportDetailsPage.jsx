import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

import {
    FaArrowLeft,
    FaDownload,
    FaUser,
    FaEnvelope,
    FaClipboardCheck,
    FaChartLine,
    FaCheckCircle,
    FaLightbulb,
    FaBullseye,
    FaAward,
    FaCalendarAlt,
    FaBrain,
    FaRocket,
    FaStar,
    FaExclamationTriangle,
    FaCode,
    FaTrophy,
    FaChartBar
} from "react-icons/fa";

function ReportDetailsPage() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [report, setReport] = useState(null);

    const [responses, setResponses] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {

        try {

            const [reportResponse, responseData] =
                await Promise.all([
                    api.get(
                        `/api/interview-sessions/${id}`
                    ),
                    api.get(
                        `/api/responses/session/${id}`
                    )
                ]);

            setReport(
                reportResponse.data
            );

            setResponses(
                responseData.data || []
            );

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);
        }
    };

    const downloadPdf = async () => {

        try {

            const response =
                await api.get(
                    `/api/interview-sessions/${id}/pdf`,
                    {
                        responseType: "blob"
                    }
                );

            const url =
                window.URL.createObjectURL(
                    new Blob([response.data])
                );

            const link =
                document.createElement("a");

            link.href = url;

            link.download =
                `Interview_Report_${id}.pdf`;

            document.body.appendChild(link);

            link.click();

            link.remove();

        } catch (error) {

            console.error(error);
        }
    };

    const getRecommendation = (
        score
    ) => {

        if (score >= 85) {
            return {
                text: "STRONG HIRE",
                color: "#10B981"
            };
        }

        if (score >= 70) {
            return {
                text: "HIRE",
                color: "#2563EB"
            };
        }

        if (score >= 55) {
            return {
                text: "CONSIDER",
                color: "#F59E0B"
            };
        }

        return {
            text: "REJECT",
            color: "#EF4444"
        };
    };

    const formatDate = (
        value
    ) => {

        if (!value) return "-";

        return new Date(
            value
        ).toLocaleString();
    };

    const parseReport = (
        text = ""
    ) => {

        const sections = {
            overall: "",
            strengths: "",
            improvements: "",
            recommendation: ""
        };

        const overall =
            text.match(
                /Overall Performance([\s\S]*?)Strengths/i
            );

        const strengths =
            text.match(
                /Strengths([\s\S]*?)Areas For Improvement/i
            );

        const improvements =
            text.match(
                /Areas For Improvement([\s\S]*?)Recommendation/i
            );

        const recommendation =
            text.match(
                /Recommendation([\s\S]*)/i
            );

        sections.overall =
            overall?.[1]?.trim() ||
            "No overall performance available.";

        sections.strengths =
            strengths?.[1]?.trim() ||
            "No strengths available.";

        sections.improvements =
            improvements?.[1]?.trim() ||
            "No improvement areas available.";

        sections.recommendation =
            recommendation?.[1]?.trim() ||
            "No recommendation available.";

        return sections;
    };

    if (loading) {

        return (
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background:
                        "#0F172A",
                    color: "white",
                    fontSize: "24px",
                    fontWeight: "700"
                }}
            >
                Loading AI Assessment...
            </div>
        );
    }

    if (!report) {

        return (
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background:
                        "#0F172A",
                    color: "white"
                }}
            >
                Report Not Found
            </div>
        );
    }

    const score =
        report.totalScore || 0;

    const recommendation =
        getRecommendation(score);

    const sections =
        parseReport(
            report.finalReport || ""
        );

    const averageQuestionScore =
        responses.length > 0
            ? (
                responses.reduce(
                    (sum, item) =>
                        sum + (item.score || 0),
                    0
                ) / responses.length
            ).toFixed(1)
            : 0;

    const bestAnswer =
        responses.length > 0
            ? [...responses]
                .sort(
                    (a, b) =>
                        (b.score || 0) -
                        (a.score || 0)
                )[0]
            : null;

    const weakestAnswer =
        responses.length > 0
            ? [...responses]
                .sort(
                    (a, b) =>
                        (a.score || 0) -
                        (b.score || 0)
                )[0]
            : null;

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(180deg,#020617,#0F172A)",
                color: "white",
                padding: "30px"
            }}
        >
                    {/* HERO */}

                    <div
                        style={{
                            position: "relative",
                            overflow: "hidden",
                            borderRadius: "32px",
                            padding: "40px",
                            background:
                                "linear-gradient(135deg,#1E293B,#0F172A)",
                            border:
                                "1px solid rgba(255,255,255,0.08)",
                            boxShadow:
                                "0 25px 60px rgba(0,0,0,0.35)",
                            marginBottom: "30px"
                        }}
                    >

                        <div
                            style={{
                                position: "absolute",
                                top: "-120px",
                                right: "-120px",
                                width: "300px",
                                height: "300px",
                                borderRadius: "50%",
                                background:
                                    "rgba(124,58,237,0.18)",
                                filter:
                                    "blur(60px)"
                            }}
                        />

                        <div
                            style={{
                                position: "absolute",
                                bottom: "-120px",
                                left: "-120px",
                                width: "280px",
                                height: "280px",
                                borderRadius: "50%",
                                background:
                                    "rgba(37,99,235,0.20)",
                                filter:
                                    "blur(60px)"
                            }}
                        />

                        <div
                            style={{
                                display: "flex",
                                justifyContent:
                                    "space-between",
                                alignItems:
                                    "center",
                                gap: "30px",
                                flexWrap: "wrap",
                                position: "relative",
                                zIndex: 2
                            }}
                        >

                            <div>

                                <div
                                    style={{
                                        display: "flex",
                                        alignItems:
                                            "center",
                                        gap: "10px",
                                        marginBottom:
                                            "12px"
                                    }}
                                >
                                    <FaBrain
                                        color="#A78BFA"
                                    />

                                    <span
                                        style={{
                                            color:
                                                "#CBD5E1",
                                            fontSize:
                                                "14px",
                                            letterSpacing:
                                                "1px"
                                        }}
                                    >
                                        AI INTERVIEW INTELLIGENCE
                                    </span>
                                </div>

                                <h1
                                    style={{
                                        margin: 0,
                                        fontSize:
                                            "42px",
                                        fontWeight:
                                            "800"
                                    }}
                                >
                                    Assessment Report
                                </h1>

                                <p
                                    style={{
                                        color:
                                            "#CBD5E1",
                                        marginTop:
                                            "15px",
                                        maxWidth:
                                            "700px",
                                        lineHeight:
                                            "1.8"
                                    }}
                                >
                                    Detailed AI-powered
                                    evaluation of
                                    candidate
                                    performance,
                                    technical
                                    competency,
                                    communication
                                    skills, and
                                    interview
                                    readiness.
                                </p>

                            </div>

                            <div
                                style={{
                                    textAlign:
                                        "center"
                                }}
                            >

                                <div
                                    style={{
                                        width: "220px",
                                        height: "220px",
                                        borderRadius:
                                            "50%",
                                        background:
                                            `conic-gradient(${recommendation.color} ${score}%, rgba(255,255,255,0.08) 0%)`,
                                        display:
                                            "flex",
                                        justifyContent:
                                            "center",
                                        alignItems:
                                            "center",
                                        margin:
                                            "0 auto"
                                    }}
                                >

                                    <div
                                        style={{
                                            width:
                                                "170px",
                                            height:
                                                "170px",
                                            borderRadius:
                                                "50%",
                                            background:
                                                "#0F172A",
                                            display:
                                                "flex",
                                            flexDirection:
                                                "column",
                                            justifyContent:
                                                "center",
                                            alignItems:
                                                "center"
                                        }}
                                    >

                                        <div
                                            style={{
                                                fontSize:
                                                    "58px",
                                                fontWeight:
                                                    "800"
                                            }}
                                        >
                                            {score}
                                        </div>

                                        <div
                                            style={{
                                                color:
                                                    "#94A3B8"
                                            }}
                                        >
                                            Overall Score
                                        </div>

                                    </div>

                                </div>

                                <div
                                    style={{
                                        marginTop:
                                            "20px"
                                    }}
                                >

                                    <span
                                        style={{
                                            background:
                                                recommendation.color,
                                            color:
                                                "white",
                                            padding:
                                                "10px 22px",
                                            borderRadius:
                                                "999px",
                                            fontWeight:
                                                "700",
                                            fontSize:
                                                "14px"
                                        }}
                                    >
                                        {
                                            recommendation.text
                                        }
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* KPI SECTION */}

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(250px,1fr))",
                            gap: "20px",
                            marginBottom:
                                "30px"
                        }}
                    >

                        <MetricCard
                            title="Candidate"
                            value={
                                report.candidateName ||
                                "-"
                            }
                            icon={<FaUser />}
                            color="#2563EB"
                        />

                        <MetricCard
                            title="Interview"
                            value={
                                report.interviewTitle ||
                                "-"
                            }
                            icon={
                                <FaClipboardCheck />
                            }
                            color="#7C3AED"
                        />

                        <MetricCard
                            title="Questions"
                            value={
                                responses.length
                            }
                            icon={<FaCode />}
                            color="#10B981"
                        />

                        <MetricCard
                            title="Average Answer"
                            value={`${averageQuestionScore}/10`}
                            icon={
                                <FaChartBar />
                            }
                            color="#F59E0B"
                        />

                    </div>

                    {/* EXECUTIVE SUMMARY */}

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "1.2fr 0.8fr",
                            gap: "24px",
                            marginBottom:
                                "30px"
                        }}
                    >

                        <GlassCard>

                            <div
                                style={{
                                    display: "flex",
                                    alignItems:
                                        "center",
                                    gap: "12px",
                                    marginBottom:
                                        "20px"
                                }}
                            >
                                <FaRocket
                                    color="#60A5FA"
                                />

                                <h2
                                    style={{
                                        margin: 0,
                                        color: "#60A5FA",
                                        fontWeight: "700"
                                    }}
                                >
                                    Executive Summary
                                </h2>
                            </div>

                            <p
                                style={{
                                    color:
                                        "#CBD5E1",
                                    lineHeight:
                                        "1.9"
                                }}
                            >
                                {
                                    sections.overall
                                }
                            </p>

                        </GlassCard>

                        <GlassCard>

                            <div
                                style={{
                                    display: "flex",
                                    alignItems:
                                        "center",
                                    gap: "12px",
                                    marginBottom:
                                        "20px"
                                }}
                            >
                                <FaBullseye
                                    color="#34D399"
                                />

                                <h2
                                    style={{
                                        margin: 0,
                                        color: "#34D399",
                                        fontWeight: "700"
                                    }}
                                >
                                    Hiring Decision
                                </h2>
                            </div>

                            <div
                                style={{
                                    fontSize:
                                        "32px",
                                    fontWeight:
                                        "800",
                                    color:
                                        recommendation.color
                                }}
                            >
                                {
                                    recommendation.text
                                }
                            </div>

                            <p
                                style={{
                                    color:
                                        "#CBD5E1",
                                    lineHeight:
                                        "1.8"
                                }}
                            >
                                {
                                    sections.recommendation
                                }
                            </p>

                        </GlassCard>

                    </div>
                                {/* STRENGTHS & IMPROVEMENTS */}

                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns:
                                            "1fr 1fr",
                                        gap: "24px",
                                        marginBottom:
                                            "30px"
                                    }}
                                >

                                    <GlassCard>

                                        <div
                                            style={{
                                                display: "flex",
                                                alignItems:
                                                    "center",
                                                gap: "12px",
                                                marginBottom:
                                                    "18px"
                                            }}
                                        >
                                            <FaCheckCircle
                                                color="#10B981"
                                            />

                                            <h2
                                                style={{
                                                    margin: 0,
                                                    color: "#22C55E",
                                                    fontWeight: "700"
                                                }}
                                            >
                                                Key Strengths
                                            </h2>

                                        </div>

                                        <p
                                            style={{
                                                color:
                                                    "#CBD5E1",
                                                lineHeight:
                                                    "1.9",
                                                whiteSpace:
                                                    "pre-line"
                                            }}
                                        >
                                            {
                                                sections.strengths
                                            }
                                        </p>

                                    </GlassCard>

                                    <GlassCard>

                                        <div
                                            style={{
                                                display: "flex",
                                                alignItems:
                                                    "center",
                                                gap: "12px",
                                                marginBottom:
                                                    "18px"
                                            }}
                                        >
                                            <FaLightbulb
                                                color="#F59E0B"
                                            />

                                            <h2
                                                style={{
                                                    margin: 0,
                                                    color: "#FBBF24",
                                                    fontWeight: "700"
                                                }}
                                            >
                                                Areas For Improvement
                                            </h2>

                                        </div>

                                        <p
                                            style={{
                                                color:
                                                    "#CBD5E1",
                                                lineHeight:
                                                    "1.9",
                                                whiteSpace:
                                                    "pre-line"
                                            }}
                                        >
                                            {
                                                sections.improvements
                                            }
                                        </p>

                                    </GlassCard>

                                </div>

                                {/* BEST & WEAKEST ANSWER */}

                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns:
                                            "1fr 1fr",
                                        gap: "24px",
                                        marginBottom:
                                            "30px"
                                    }}
                                >

                                    <GlassCard>

                                        <div
                                            style={{
                                                display: "flex",
                                                alignItems:
                                                    "center",
                                                gap: "12px",
                                                marginBottom:
                                                    "18px"
                                            }}
                                        >
                                            <FaTrophy color="#FBBF24" />

                                            <h2
                                                style={{
                                                    margin: 0,
                                                    color: "#FBBF24",
                                                    fontWeight: "700"
                                                }}
                                            >
                                                Best Answer
                                            </h2>

                                        </div>

                                        {
                                            bestAnswer ? (

                                                <>

                                                    <div
                                                        style={{
                                                            color:
                                                                "#60A5FA",
                                                            fontWeight:
                                                                "700",
                                                            marginBottom:
                                                                "12px"
                                                        }}
                                                    >
                                                        {
                                                            bestAnswer
                                                                ?.question
                                                                ?.questionText
                                                        }
                                                    </div>

                                                    <div
                                                        style={{
                                                            color:
                                                                "#CBD5E1",
                                                            marginBottom:
                                                                "12px",
                                                            lineHeight:
                                                                "1.8"
                                                        }}
                                                    >
                                                        {
                                                            bestAnswer
                                                                ?.answer
                                                        }
                                                    </div>

                                                    <div
                                                        style={{
                                                            background:
                                                                "#10B981",
                                                            display:
                                                                "inline-block",
                                                            padding:
                                                                "8px 14px",
                                                            borderRadius:
                                                                "999px",
                                                            fontWeight:
                                                                "700"
                                                        }}
                                                    >
                                                        Score:
                                                        {" "}
                                                        {
                                                            bestAnswer
                                                                ?.score
                                                        }
                                                        /10
                                                    </div>

                                                </>

                                            ) : (

                                                <div>
                                                    No data
                                                    available
                                                </div>

                                            )
                                        }

                                    </GlassCard>

                                    <GlassCard>

                                        <div
                                            style={{
                                                display: "flex",
                                                alignItems:
                                                    "center",
                                                gap: "12px",
                                                marginBottom:
                                                    "18px"
                                            }}
                                        >
                                            <FaExclamationTriangle color="#F87171" />

                                            <h2
                                                style={{
                                                    margin: 0,
                                                    color: "#F87171",
                                                    fontWeight: "700"
                                                }}
                                            >
                                                Weakest Answer
                                            </h2>

                                        </div>

                                        {
                                            weakestAnswer ? (

                                                <>

                                                    <div
                                                        style={{
                                                            color:
                                                                "#FCA5A5",
                                                            fontWeight:
                                                                "700",
                                                            marginBottom:
                                                                "12px"
                                                        }}
                                                    >
                                                        {
                                                            weakestAnswer
                                                                ?.question
                                                                ?.questionText
                                                        }
                                                    </div>

                                                    <div
                                                        style={{
                                                            color:
                                                                "#CBD5E1",
                                                            marginBottom:
                                                                "12px",
                                                            lineHeight:
                                                                "1.8"
                                                        }}
                                                    >
                                                        {
                                                            weakestAnswer
                                                                ?.answer
                                                        }
                                                    </div>

                                                    <div
                                                        style={{
                                                            background:
                                                                "#EF4444",
                                                            display:
                                                                "inline-block",
                                                            padding:
                                                                "8px 14px",
                                                            borderRadius:
                                                                "999px",
                                                            fontWeight:
                                                                "700"
                                                        }}
                                                    >
                                                        Score:
                                                        {" "}
                                                        {
                                                            weakestAnswer
                                                                ?.score
                                                        }
                                                        /10
                                                    </div>

                                                </>

                                            ) : (

                                                <div>
                                                    No data
                                                    available
                                                </div>

                                            )
                                        }

                                    </GlassCard>

                                </div>

                                {/* RESUME INTELLIGENCE */}

                                <GlassCard>

                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems:
                                                "center",
                                            gap: "12px",
                                            marginBottom:
                                                "20px"
                                        }}
                                    >
                                        <FaBrain
                                            color="#A78BFA"
                                        />

                                        <h2
                                            style={{
                                                margin: 0,
                                                color: "#A78BFA",
                                                fontWeight: "700"
                                            }}
                                        >
                                            Resume Intelligence
                                        </h2>

                                    </div>

                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns:
                                                "1fr 1fr",
                                            gap: "20px"
                                        }}
                                    >

                                        <div>

                                            <h3>
                                                Extracted Skills
                                            </h3>

                                            <p
                                                style={{
                                                    color:
                                                        "#CBD5E1",
                                                    lineHeight:
                                                        "1.8"
                                                }}
                                            >
                                                {
                                                    report.extractedSkills ||
                                                    "No skills extracted."
                                                }
                                            </p>

                                        </div>

                                        <div>

                                            <h3>
                                                Projects
                                            </h3>

                                            <p
                                                style={{
                                                    color:
                                                        "#CBD5E1",
                                                    lineHeight:
                                                        "1.8"
                                                }}
                                            >
                                                {
                                                    report.extractedProjects ||
                                                    "No projects extracted."
                                                }
                                            </p>

                                        </div>

                                    </div>

                                </GlassCard>

                                <div
                                    style={{
                                        height: "30px"
                                    }}
                                />
                                            {/* QUESTION ANALYTICS */}

                                            <GlassCard>

                                                <div
                                                    style={{
                                                        display: "flex",
                                                        alignItems:
                                                            "center",
                                                        gap: "12px",
                                                        marginBottom:
                                                            "25px"
                                                    }}
                                                >
                                                    <FaChartLine
                                                        color="#60A5FA"
                                                    />

                                                    <h2
                                                        style={{
                                                            margin: 0,
                                                            color: "#38BDF8",
                                                            fontWeight: "700"
                                                        }}
                                                    >
                                                        Question Analytics
                                                    </h2>

                                                </div>

                                                {
                                                    responses.length === 0 ? (

                                                        <div
                                                            style={{
                                                                color:
                                                                    "#94A3B8"
                                                            }}
                                                        >
                                                            No interview
                                                            responses found.
                                                        </div>

                                                    ) : (

                                                        <div
                                                            style={{
                                                                display:
                                                                    "flex",
                                                                flexDirection:
                                                                    "column",
                                                                gap: "20px"
                                                            }}
                                                        >

                                                            {responses.map(
                                                                (
                                                                    item,
                                                                    index
                                                                ) => (

                                                                    <div
                                                                        key={
                                                                            item.id
                                                                        }
                                                                        style={{
                                                                            background:
                                                                                "rgba(255,255,255,0.03)",
                                                                            border:
                                                                                "1px solid rgba(255,255,255,0.06)",
                                                                            borderRadius:
                                                                                "18px",
                                                                            padding:
                                                                                "24px"
                                                                        }}
                                                                    >

                                                                        <div
                                                                            style={{
                                                                                display:
                                                                                    "flex",
                                                                                justifyContent:
                                                                                    "space-between",
                                                                                alignItems:
                                                                                    "center",
                                                                                flexWrap:
                                                                                    "wrap",
                                                                                gap:
                                                                                    "10px",
                                                                                marginBottom:
                                                                                    "18px"
                                                                            }}
                                                                        >

                                                                            <h3
                                                                                style={{
                                                                                    margin:
                                                                                        0
                                                                                }}
                                                                            >
                                                                                Question{" "}
                                                                                {
                                                                                    index +
                                                                                    1
                                                                                }
                                                                            </h3>

                                                                            <div
                                                                                style={{
                                                                                    display:
                                                                                        "flex",
                                                                                    gap:
                                                                                        "10px"
                                                                                }}
                                                                            >

                                                                                <span
                                                                                    style={{
                                                                                        background:
                                                                                            "#2563EB",
                                                                                        padding:
                                                                                            "6px 12px",
                                                                                        borderRadius:
                                                                                            "999px",
                                                                                        fontSize:
                                                                                            "12px"
                                                                                    }}
                                                                                >
                                                                                    {
                                                                                        item
                                                                                            ?.question
                                                                                            ?.category ||
                                                                                        "General"
                                                                                    }
                                                                                </span>

                                                                                <span
                                                                                    style={{
                                                                                        background:
                                                                                            "#7C3AED",
                                                                                        padding:
                                                                                            "6px 12px",
                                                                                        borderRadius:
                                                                                            "999px",
                                                                                        fontSize:
                                                                                            "12px"
                                                                                    }}
                                                                                >
                                                                                    {
                                                                                        item
                                                                                            ?.question
                                                                                            ?.difficulty ||
                                                                                        "N/A"
                                                                                    }
                                                                                </span>

                                                                                <span
                                                                                    style={{
                                                                                        background:
                                                                                            item.score >=
                                                                                            7
                                                                                                ? "#10B981"
                                                                                                : item.score >=
                                                                                                  5
                                                                                                    ? "#F59E0B"
                                                                                                    : "#EF4444",
                                                                                        padding:
                                                                                            "6px 14px",
                                                                                        borderRadius:
                                                                                            "999px",
                                                                                        fontWeight:
                                                                                            "700"
                                                                                    }}
                                                                                >
                                                                                    {
                                                                                        item.score
                                                                                    }
                                                                                    /10
                                                                                </span>

                                                                            </div>

                                                                        </div>

                                                                        <div
                                                                            style={{
                                                                                marginBottom:
                                                                                    "18px"
                                                                            }}
                                                                        >

                                                                            <div
                                                                                style={{
                                                                                    color:
                                                                                        "#60A5FA",
                                                                                    fontWeight:
                                                                                        "700",
                                                                                    marginBottom:
                                                                                        "8px"
                                                                                }}
                                                                            >
                                                                                Question
                                                                            </div>

                                                                            <div
                                                                                style={{
                                                                                    color:
                                                                                        "#E2E8F0",
                                                                                    lineHeight:
                                                                                        "1.8"
                                                                                }}
                                                                            >
                                                                                {
                                                                                    item
                                                                                        ?.question
                                                                                        ?.questionText
                                                                                }
                                                                            </div>

                                                                        </div>

                                                                        <div
                                                                            style={{
                                                                                marginBottom:
                                                                                    "18px"
                                                                            }}
                                                                        >

                                                                            <div
                                                                                style={{
                                                                                    color:
                                                                                        "#34D399",
                                                                                    fontWeight:
                                                                                        "700",
                                                                                    marginBottom:
                                                                                        "8px"
                                                                                }}
                                                                            >
                                                                                Candidate Answer
                                                                            </div>

                                                                            <div
                                                                                style={{
                                                                                    color:
                                                                                        "#CBD5E1",
                                                                                    lineHeight:
                                                                                        "1.8"
                                                                                }}
                                                                            >
                                                                                {
                                                                                    item.answer
                                                                                }
                                                                            </div>

                                                                        </div>

                                                                        <div>

                                                                            <div
                                                                                style={{
                                                                                    color:
                                                                                        "#FBBF24",
                                                                                    fontWeight:
                                                                                        "700",
                                                                                    marginBottom:
                                                                                        "8px"
                                                                                }}
                                                                            >
                                                                                AI Feedback
                                                                            </div>

                                                                            <div
                                                                                style={{
                                                                                    color:
                                                                                        "#CBD5E1",
                                                                                    lineHeight:
                                                                                        "1.8"
                                                                                }}
                                                                            >
                                                                                {
                                                                                    item.feedback
                                                                                }
                                                                            </div>

                                                                        </div>

                                                                    </div>

                                                                )
                                                            )}

                                                        </div>

                                                    )
                                                }

                                            </GlassCard>

                                            {/* ACTIONS */}

                                            <div
                                                style={{
                                                    display: "flex",
                                                    gap: "16px",
                                                    marginTop: "30px",
                                                    marginBottom:
                                                        "40px",
                                                    flexWrap: "wrap"
                                                }}
                                            >

                                                <button
                                                    onClick={
                                                        downloadPdf
                                                    }
                                                    style={{
                                                        border: "none",
                                                        background:
                                                            "#2563EB",
                                                        color:
                                                            "white",
                                                        padding:
                                                            "14px 26px",
                                                        borderRadius:
                                                            "14px",
                                                        cursor:
                                                            "pointer",
                                                        fontWeight:
                                                            "700",
                                                        display:
                                                            "flex",
                                                        alignItems:
                                                            "center",
                                                        gap: "10px"
                                                    }}
                                                >
                                                    <FaDownload />
                                                    Download PDF
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        navigate(
                                                            "/candidate-dashboard"
                                                        )
                                                    }
                                                    style={{
                                                        border:
                                                            "1px solid rgba(255,255,255,0.15)",
                                                        background:
                                                            "transparent",
                                                        color:
                                                            "white",
                                                        padding:
                                                            "14px 26px",
                                                        borderRadius:
                                                            "14px",
                                                        cursor:
                                                            "pointer",
                                                        fontWeight:
                                                            "700",
                                                        display:
                                                            "flex",
                                                        alignItems:
                                                            "center",
                                                        gap: "10px"
                                                    }}
                                                >
                                                    <FaArrowLeft />
                                                    Back Dashboard
                                                </button>

                                            </div>

                                        </div>

                                    );
                                }

                                function GlassCard({
                                    children
                                }) {

                                    return (

                                        <div
                                            style={{
                                                background:
                                                    "rgba(255,255,255,0.04)",
                                                border:
                                                    "1px solid rgba(255,255,255,0.08)",
                                                borderRadius:
                                                    "24px",
                                                padding:
                                                    "28px",
                                                backdropFilter:
                                                    "blur(18px)",
                                                boxShadow:
                                                    "0 20px 40px rgba(0,0,0,0.20)"
                                            }}
                                        >
                                            {children}
                                        </div>

                                    );
                                }

                                function MetricCard({
                                    title,
                                    value,
                                    icon,
                                    color
                                }) {

                                    return (

                                        <div
                                            style={{
                                                background:
                                                    "rgba(255,255,255,0.04)",
                                                border:
                                                    "1px solid rgba(255,255,255,0.08)",
                                                borderRadius:
                                                    "24px",
                                                padding:
                                                    "24px"
                                            }}
                                        >

                                            <div
                                                style={{
                                                    color,
                                                    fontSize:
                                                        "28px",
                                                    marginBottom:
                                                        "14px"
                                                }}
                                            >
                                                {icon}
                                            </div>

                                            <div
                                                style={{
                                                    color:
                                                        "#94A3B8",
                                                    marginBottom:
                                                        "8px"
                                                }}
                                            >
                                                {title}
                                            </div>

                                            <div
                                                style={{
                                                    fontSize:
                                                        "28px",
                                                    fontWeight:
                                                        "800",
                                                    wordBreak:
                                                        "break-word"
                                                }}
                                            >
                                                {value}
                                            </div>

                                        </div>

                                    );
                                }

                                export default ReportDetailsPage;