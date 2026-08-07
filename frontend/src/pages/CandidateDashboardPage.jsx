import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import {
    FaRocket,
    FaClipboardList,
    FaChartLine,
    FaTrophy,
    FaCheckCircle,
    FaFileAlt,
    FaBrain,
    FaMedal,
    FaBolt
} from "react-icons/fa";

function CandidateDashboardPage() {

    const navigate = useNavigate();

    const [sessions, setSessions] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const fullName =
        localStorage.getItem(
            "fullName"
        ) || "Candidate";

    const email =
        localStorage.getItem(
            "email"
        );

    useEffect(() => {
        fetchSessions();
    }, []);

    const fetchSessions = async () => {

        try {

            const response =
                await api.get(
                    `/api/interview-sessions/candidate/${email}`
                );

            setSessions(
                response.data || []
            );

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);
        }
    };

    const totalInterviews =
        sessions.length;

    const averageScore =
        totalInterviews > 0
            ? (
                sessions.reduce(
                    (sum, item) =>
                        sum +
                        (item.totalScore || 0),
                    0
                ) /
                totalInterviews
            ).toFixed(1)
            : 0;

    const highestScore =
        totalInterviews > 0
            ? Math.max(
                ...sessions.map(
                    (item) =>
                        item.totalScore || 0
                )
            )
            : 0;

    const completedCount =
        sessions.filter(
            (item) =>
                item.status ===
                "COMPLETED"
        ).length;

    if (loading) {

        return (
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent:
                        "center",
                    alignItems:
                        "center",
                    background:
                        "#020617",
                    color: "white",
                    fontSize: "24px",
                    fontWeight: "700"
                }}
            >
                Loading Dashboard...
            </div>
        );
    }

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
                    marginBottom:
                        "30px"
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
                        position: "relative",
                        zIndex: 2,
                        display: "flex",
                        justifyContent:
                            "space-between",
                        alignItems:
                            "center",
                        flexWrap: "wrap",
                        gap: "30px"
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
                               margin: "10px 0",
                               fontSize: "56px",
                               fontWeight: "800",
                               lineHeight: "1.2",
                               paddingBottom: "10px",
                               background:
                                   "linear-gradient(135deg,#FFFFFF,#CBD5E1)",
                               WebkitBackgroundClip: "text",
                               WebkitTextFillColor: "transparent"
                           }}
                        >
                            Welcome Back,
                            {" "}
                            {fullName}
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
                            Track your interview
                            performance,
                            review AI assessments,
                            and improve your
                            technical skills.
                        </p>

                    </div>

                    <button
                        onClick={() =>
                            navigate(
                                "/resume-upload"
                            )
                        }
                        style={{
                            border: "none",
                            background:
                                "linear-gradient(135deg,#2563EB,#7C3AED)",
                            color: "white",
                            padding:
                                "16px 28px",
                            borderRadius:
                                "14px",
                            fontWeight:
                                "700",
                            cursor:
                                "pointer",
                            display:
                                "flex",
                            alignItems:
                                "center",
                            gap: "10px",
                            boxShadow:
                                "0 15px 30px rgba(37,99,235,0.30)"
                        }}
                    >
                        <FaRocket />
                        Start Interview
                    </button>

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
                                title="Total Assessments"
                                value={
                                    totalInterviews
                                }
                                icon={
                                    <FaClipboardList />
                                }
                                color="#60A5FA"
                            />

                            <MetricCard
                                title="Average Performance"
                                value={`${averageScore}%`}
                                icon={
                                    <FaChartLine />
                                }
                                color="#A78BFA"
                            />

                            <MetricCard
                                title="Best Performance"
                                value={`${highestScore}%`}
                                icon={<FaTrophy />}
                                color="#FBBF24"
                            />

                            <MetricCard
                                title="Completed"
                                value={
                                    completedCount
                                }
                                icon={
                                    <FaCheckCircle />
                                }
                                color="#22C55E"
                            />

                        </div>

                        {/* PERFORMANCE INSIGHTS */}

                        <GlassCard>

                            <div
                                style={{
                                    display: "flex",
                                    alignItems:
                                        "center",
                                    gap: "12px",
                                    marginBottom:
                                        "24px"
                                }}
                            >
                                <FaBrain
                                    color="#A78BFA"
                                />

                                <h2
                                    style={{
                                        margin: 0,
                                        color:
                                            "#A78BFA"
                                    }}
                                >
                                    Performance Insights
                                </h2>

                            </div>

                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns:
                                        "repeat(auto-fit,minmax(250px,1fr))",
                                    gap: "20px"
                                }}
                            >

                                <InsightCard
                                    title="Highest Score"
                                    value={`${highestScore}%`}
                                    color="#FBBF24"
                                />

                                <InsightCard
                                    title="Average Score"
                                    value={`${averageScore}%`}
                                    color="#60A5FA"
                                />

                                <InsightCard
                                    title="Completed"
                                    value={
                                        completedCount
                                    }
                                    color="#22C55E"
                                />

                                <InsightCard
                                    title="Total Interviews"
                                    value={
                                        totalInterviews
                                    }
                                    color="#A78BFA"
                                />

                            </div>

                        </GlassCard>

                        <div
                            style={{
                                height: "30px"
                            }}
                        />

                        {/* ACHIEVEMENT SECTION */}

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fit,minmax(280px,1fr))",
                                gap: "20px",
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
                                            "14px"
                                    }}
                                >
                                    <FaMedal
                                        color="#FBBF24"
                                    />

                                    <h3
                                        style={{
                                            margin: 0,
                                            color:
                                                "#FBBF24"
                                        }}
                                    >
                                        Top Achievement
                                    </h3>

                                </div>

                                <div
                                    style={{
                                        fontSize:
                                            "40px",
                                        fontWeight:
                                            "800"
                                    }}
                                >
                                    {highestScore}%
                                </div>

                                <div
                                    style={{
                                        color:
                                            "#CBD5E1",
                                        marginTop:
                                            "10px"
                                    }}
                                >
                                    Highest score achieved
                                    across all completed
                                    interviews.
                                </div>

                            </GlassCard>

                            <GlassCard>

                                <div
                                    style={{
                                        display: "flex",
                                        alignItems:
                                            "center",
                                        gap: "12px",
                                        marginBottom:
                                            "14px"
                                    }}
                                >
                                    <FaChartLine
                                        color="#60A5FA"
                                    />

                                    <h3
                                        style={{
                                            margin: 0,
                                            color:
                                                "#60A5FA"
                                        }}
                                    >
                                        Growth Trend
                                    </h3>

                                </div>

                                <div
                                    style={{
                                        fontSize:
                                            "40px",
                                        fontWeight:
                                            "800"
                                    }}
                                >
                                    {averageScore}%
                                </div>

                                <div
                                    style={{
                                        color:
                                            "#CBD5E1",
                                        marginTop:
                                            "10px"
                                    }}
                                >
                                    Average performance
                                    across all completed
                                    assessments.
                                </div>

                            </GlassCard>

                            <GlassCard>

                                <div
                                    style={{
                                        display: "flex",
                                        alignItems:
                                            "center",
                                        gap: "12px",
                                        marginBottom:
                                            "14px"
                                    }}
                                >
                                    <FaBolt
                                        color="#22C55E"
                                    />

                                    <h3
                                        style={{
                                            margin: 0,
                                            color:
                                                "#22C55E"
                                        }}
                                    >
                                        Interview Count
                                    </h3>

                                </div>

                                <div
                                    style={{
                                        fontSize:
                                            "40px",
                                        fontWeight:
                                            "800"
                                    }}
                                >
                                    {
                                        totalInterviews
                                    }
                                </div>

                                <div
                                    style={{
                                        color:
                                            "#CBD5E1",
                                        marginTop:
                                            "10px"
                                    }}
                                >
                                    Total AI-powered
                                    interviews completed.
                                </div>

                            </GlassCard>

                        </div>
                                    {/* ASSESSMENT HISTORY */}

                                    <GlassCard>

                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                marginBottom: "24px",
                                                flexWrap: "wrap",
                                                gap: "12px"
                                            }}
                                        >
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "12px"
                                                }}
                                            >
                                                <FaFileAlt color="#60A5FA" />

                                                <h2
                                                    style={{
                                                        margin: 0,
                                                        color: "#60A5FA"
                                                    }}
                                                >
                                                    Assessment History
                                                </h2>
                                            </div>

                                            <div
                                                style={{
                                                    color: "#94A3B8",
                                                    fontSize: "14px"
                                                }}
                                            >
                                                {sessions.length} Interview Sessions
                                            </div>
                                        </div>

                                        {sessions.length === 0 ? (

                                            <div
                                                style={{
                                                    textAlign: "center",
                                                    padding: "50px 20px",
                                                    color: "#94A3B8"
                                                }}
                                            >
                                                <FaClipboardList
                                                    size={50}
                                                    style={{
                                                        marginBottom: "20px",
                                                        opacity: 0.5
                                                    }}
                                                />

                                                <h3>No Interviews Yet</h3>

                                                <p>
                                                    Start your first AI-powered interview assessment.
                                                </p>

                                                <button
                                                    onClick={() =>
                                                        navigate("/candidate/interview")
                                                    }
                                                    style={{
                                                        marginTop: "15px",
                                                        background:
                                                            "linear-gradient(135deg,#2563EB,#7C3AED)",
                                                        color: "white",
                                                        border: "none",
                                                        padding: "12px 20px",
                                                        borderRadius: "12px",
                                                        cursor: "pointer",
                                                        fontWeight: "600"
                                                    }}
                                                >
                                                    Start Interview
                                                </button>
                                            </div>

                                        ) : (

                                            <div
                                                style={{
                                                    overflowX: "auto"
                                                }}
                                            >

                                                <table
                                                    style={{
                                                        width: "100%",
                                                        borderCollapse: "collapse"
                                                    }}
                                                >

                                                    <thead>

                                                        <tr
                                                            style={{
                                                                borderBottom:
                                                                    "1px solid rgba(255,255,255,0.08)"
                                                            }}
                                                        >

                                                            <th
                                                                style={tableHeaderStyle}
                                                            >
                                                                Interview
                                                            </th>

                                                            <th
                                                                style={tableHeaderStyle}
                                                            >
                                                                Score
                                                            </th>

                                                            <th
                                                                style={tableHeaderStyle}
                                                            >
                                                                Status
                                                            </th>

                                                            <th
                                                                style={tableHeaderStyle}
                                                            >
                                                                Date
                                                            </th>

                                                            <th
                                                                style={tableHeaderStyle}
                                                            >
                                                                Actions
                                                            </th>

                                                        </tr>

                                                    </thead>

                                                    <tbody>

                                                        {sessions.map(
                                                            (session) => (
                                                                <tr
                                                                    key={
                                                                        session.id
                                                                    }
                                                                    style={{
                                                                        borderBottom:
                                                                            "1px solid rgba(255,255,255,0.05)"
                                                                    }}
                                                                >

                                                                    <td
                                                                        style={
                                                                            tableCellStyle
                                                                        }
                                                                    >
                                                                        <div>
                                                                            <div
                                                                                style={{
                                                                                    fontWeight:
                                                                                        "600",
                                                                                    color:
                                                                                        "#FFFFFF"
                                                                                }}
                                                                            >
                                                                                {
                                                                                    session.interviewTitle
                                                                                }
                                                                            </div>

                                                                            <div
                                                                                style={{
                                                                                    fontSize:
                                                                                        "12px",
                                                                                    color:
                                                                                        "#94A3B8",
                                                                                    marginTop:
                                                                                        "4px"
                                                                                }}
                                                                            >
                                                                                {
                                                                                    session.candidateName
                                                                                }
                                                                            </div>
                                                                        </div>
                                                                    </td>

                                                                    <td
                                                                        style={
                                                                            tableCellStyle
                                                                        }
                                                                    >
                                                                        <span
                                                                            style={{
                                                                                color:
                                                                                    session.totalScore >=
                                                                                    75
                                                                                        ? "#22C55E"
                                                                                        : session.totalScore >=
                                                                                          50
                                                                                        ? "#FBBF24"
                                                                                        : "#EF4444",
                                                                                fontWeight:
                                                                                    "700"
                                                                            }}
                                                                        >
                                                                            {
                                                                                session.totalScore
                                                                            }
                                                                            %
                                                                        </span>
                                                                    </td>

                                                                    <td
                                                                        style={
                                                                            tableCellStyle
                                                                        }
                                                                    >
                                                                        <span
                                                                            style={{
                                                                                padding:
                                                                                    "6px 12px",
                                                                                borderRadius:
                                                                                    "999px",
                                                                                background:
                                                                                    session.status ===
                                                                                    "COMPLETED"
                                                                                        ? "rgba(34,197,94,0.15)"
                                                                                        : "rgba(251,191,36,0.15)",
                                                                                color:
                                                                                    session.status ===
                                                                                    "COMPLETED"
                                                                                        ? "#22C55E"
                                                                                        : "#FBBF24",
                                                                                fontSize:
                                                                                    "12px",
                                                                                fontWeight:
                                                                                    "600"
                                                                            }}
                                                                        >
                                                                            {
                                                                                session.status
                                                                            }
                                                                        </span>
                                                                    </td>

                                                                    <td
                                                                        style={
                                                                            tableCellStyle
                                                                        }
                                                                    >
                                                                        {session.completedAt
                                                                            ? new Date(
                                                                                  session.completedAt
                                                                              ).toLocaleDateString()
                                                                            : "-"}
                                                                    </td>

                                                                    <td
                                                                        style={
                                                                            tableCellStyle
                                                                        }
                                                                    >
                                                                        <button
                                                                            onClick={() =>
                                                                                navigate(
                                                                                    `/report/${session.id}`
                                                                                )
                                                                            }
                                                                            style={{
                                                                                background:
                                                                                    "linear-gradient(135deg,#2563EB,#7C3AED)",
                                                                                border:
                                                                                    "none",
                                                                                color:
                                                                                    "white",
                                                                                padding:
                                                                                    "10px 14px",
                                                                                borderRadius:
                                                                                    "10px",
                                                                                cursor:
                                                                                    "pointer",
                                                                                fontWeight:
                                                                                    "600"
                                                                            }}
                                                                        >
                                                                            View Report
                                                                        </button>
                                                                    </td>

                                                                </tr>
                                                            )
                                                        )}

                                                    </tbody>

                                                </table>

                                            </div>

                                        )}

                                    </GlassCard>
                                            </div>
                                        );
                                    }

                                    /* =========================
                                       REUSABLE COMPONENTS
                                    ========================= */

                                    function GlassCard({ children }) {
                                        return (
                                            <div
                                                style={{
                                                    background: "rgba(255,255,255,0.04)",
                                                    border: "1px solid rgba(255,255,255,0.08)",
                                                    backdropFilter: "blur(20px)",
                                                    borderRadius: "24px",
                                                    padding: "24px",
                                                    boxShadow:
                                                        "0 10px 30px rgba(0,0,0,0.25)"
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
                                                    borderRadius: "22px",
                                                    padding: "24px",
                                                    backdropFilter:
                                                        "blur(20px)"
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        justifyContent:
                                                            "space-between",
                                                        alignItems: "center"
                                                    }}
                                                >
                                                    <div>
                                                        <div
                                                            style={{
                                                                color: "#94A3B8",
                                                                fontSize: "14px"
                                                            }}
                                                        >
                                                            {title}
                                                        </div>

                                                        <div
                                                            style={{
                                                                color: "#FFFFFF",
                                                                fontSize: "32px",
                                                                fontWeight: "800",
                                                                marginTop: "8px"
                                                            }}
                                                        >
                                                            {value}
                                                        </div>
                                                    </div>

                                                    <div
                                                        style={{
                                                            color: color,
                                                            fontSize: "30px"
                                                        }}
                                                    >
                                                        {icon}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    }

                                    function InsightCard({
                                        title,
                                        value,
                                        color
                                    }) {
                                        return (
                                            <div
                                                style={{
                                                    background:
                                                        "rgba(255,255,255,0.03)",
                                                    border:
                                                        "1px solid rgba(255,255,255,0.06)",
                                                    borderRadius: "18px",
                                                    padding: "20px"
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        color: "#94A3B8",
                                                        fontSize: "14px"
                                                    }}
                                                >
                                                    {title}
                                                </div>

                                                <div
                                                    style={{
                                                        color: color,
                                                        fontSize: "28px",
                                                        fontWeight: "800",
                                                        marginTop: "10px"
                                                    }}
                                                >
                                                    {value}
                                                </div>
                                            </div>
                                        );
                                    }

                                    /* =========================
                                       TABLE STYLES
                                    ========================= */

                                    const tableHeaderStyle = {
                                        textAlign: "left",
                                        padding: "14px",
                                        color: "#94A3B8",
                                        fontSize: "13px",
                                        fontWeight: "600"
                                    };

                                    const tableCellStyle = {
                                        padding: "16px 14px",
                                        color: "#CBD5E1"
                                    };

                                    export default CandidateDashboardPage;