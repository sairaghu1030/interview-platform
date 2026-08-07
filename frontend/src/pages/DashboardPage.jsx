import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboardService";
import DashboardCard from "../components/DashboardCard";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import AnalyticsChart from "../components/AnalyticsChart";

function DashboardPage() {

    const [stats, setStats] = useState({
        totalCandidates: 0,
        totalQuestions: 0,
        totalInterviews: 0,
        averageScore: 0,
        topScore: 0,
        lowestScore: 0,
        excellentCandidates: 0
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {

            const data =
                await getDashboardStats();

            setStats(data);

        } catch (error) {

            console.error(error);
        }
    };

    return (
        <>
            <Sidebar />

            <div
                style={{
                    minHeight: "100vh",
                    background:
                    "linear-gradient(135deg,#020617,#0F172A)",
                    padding: "40px",
                    marginLeft: "280px"
                }}
            >

                <Navbar />

                {/* Header */}

                <div
                    style={{
                        marginBottom: "40px"
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "20px"
                        }}
                    >
                        <div>

                            <div
                                style={{
                                    color: "#A78BFA",
                                    fontWeight: "700",
                                    marginBottom: "10px",
                                    letterSpacing: "2px"
                                }}
                            >
                                AI RECRUITMENT INTELLIGENCE
                            </div>

                            <h1
                                style={{
                                    fontSize: "3.5rem",
                                    fontWeight: "800",
                                    color: "#FFFFFF",
                                    marginBottom: "12px"
                                }}
                            >
                                Admin Dashboard
                            </h1>

                            <p
                                style={{
                                    color: "#94A3B8",
                                    maxWidth: "700px",
                                    fontSize: "1.1rem"
                                }}
                            >
                                Monitor candidate performance, interview analytics,
                                AI evaluation insights and hiring intelligence
                                from one centralized workspace.
                            </p>

                        </div>

                        <div
                            style={{
                                padding: "16px 24px",
                                borderRadius: "18px",
                                background:
                                    "rgba(255,255,255,0.05)",
                                border:
                                    "1px solid rgba(255,255,255,0.08)"
                            }}
                        >
                            <div
                                style={{
                                    color: "#94A3B8",
                                    fontSize: "0.85rem"
                                }}
                            >
                                SYSTEM STATUS
                            </div>

                            <div
                                style={{
                                    color: "#22C55E",
                                    fontWeight: "700",
                                    marginTop: "5px"
                                }}
                            >
                                ● ONLINE
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(280px,1fr))",
                        gap: "25px",
                        marginBottom: "40px"
                    }}
                >
                    <DashboardCard
                        title="Candidates"
                        value={stats.totalCandidates}
                    />

                    <DashboardCard
                        title="Questions"
                        value={stats.totalQuestions}
                    />

                    <DashboardCard
                        title="Interviews"
                        value={stats.totalInterviews}
                    />

                    <DashboardCard
                        title="Average Score"
                        value={stats.averageScore}
                    />

                    <DashboardCard
                        title="Top Score"
                        value={stats.topScore}
                    />

                    <DashboardCard
                        title="Lowest Score"
                        value={stats.lowestScore}
                    />

                    <DashboardCard
                        title="Excellent Candidates"
                        value={stats.excellentCandidates}
                    />
                </div>

                {/* Analytics + AI Insights */}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 1fr",
                        gap: "25px",
                        marginBottom: "40px"
                    }}
                >
                    <AnalyticsChart stats={stats} />

                    <div
                        style={{
                            background:"rgba(255,255,255,0.04)",
                            border:"1px solid rgba(255,255,255,0.08)",
                            backdropFilter:"blur(20px)",
                            borderRadius:"28px",
                            padding:"30px"
                        }}
                    >
                        <h2
                            style={{
                                marginBottom: "25px",
                                color: "#111827"
                            }}
                        >
                            🤖 AI Insights
                        </h2>

                        <InsightCard
                            title="AI Accuracy"
                            value="96.8%"
                            color="#22C55E"
                        />

                        <InsightCard
                            title="Hiring Confidence"
                            value="89%"
                            color="#2563EB"
                        />

                        <InsightCard
                            title="Evaluation Quality"
                            value="Excellent"
                            color="#A78BFA"
                        />

                        <InsightCard
                            title="System Health"
                            value="99.9%"
                            color="#38BDF8"
                        />
                    </div>
                </div>

                {/* Executive Summary + Recent Activity */}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1.5fr 1fr",
                        gap: "25px"
                    }}
                >

                    <div
                        style={{
                            background:"rgba(255,255,255,0.04)",
                            border:"1px solid rgba(255,255,255,0.08)",
                            backdropFilter:"blur(20px)",
                            borderRadius:"28px",
                            padding:"30px"
                        }}
                    >
                        <h2
                            style={{
                                marginBottom: "20px",
                                color:"#FFFFFF"
                            }}
                        >
                            📊 Executive Summary
                        </h2>

                        <p
                            style={{
                                lineHeight: "2",
                                color: "#CBD5E1",
                                fontSize: "1rem"
                            }}
                        >
                            The platform currently manages
                            <strong style={{ color:"#FFFFFF" }}>
                                {" "} {stats.totalCandidates} candidates
                            </strong>
                            across
                            <strong style={{ color:"#FFFFFF" }}>
                                {" "} {stats.totalInterviews} interviews
                            </strong>.

                            AI-powered evaluation has identified
                            <strong style={{ color:"#22C55E" }}>
                                {" "} {stats.excellentCandidates} high-performing candidates
                            </strong>
                            while maintaining an average score of
                            <strong style={{ color:"#FFFFFF" }}>
                                {" "} {stats.averageScore}
                            </strong>.

                            Candidate engagement and interview quality
                            remain healthy with consistent assessment
                            performance across the platform.
                        </p>
                    </div>

                    <div
                        style={{
                            background:"rgba(255,255,255,0.04)",
                            border:"1px solid rgba(255,255,255,0.08)",
                            backdropFilter:"blur(20px)",
                            borderRadius:"28px",
                            padding:"30px"
                        }}
                    >
                        <h2
                            style={{
                                marginBottom: "20px",
                                color: "#111827"
                            }}
                        >
                            ⚡ Recent Activity
                        </h2>

                        <ActivityItem
                            text="AI generated new interview questions"
                        />

                        <ActivityItem
                            text="Candidate assessment completed"
                        />

                        <ActivityItem
                            text="Performance report exported"
                        />

                        <ActivityItem
                            text="Dashboard analytics updated"
                        />
                    </div>

                </div>

            </div>
        </>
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
                borderLeft: `5px solid ${color}`,
                background:"rgba(255,255,255,0.03)",
                padding: "18px",
                borderRadius: "16px",
                marginBottom: "18px"
            }}
        >
            <div
                style={{
                    color:"#94A3B8",
                    fontSize: "0.9rem",
                    marginBottom: "8px"
                }}
            >
                {title}
            </div>

            <div
                style={{
                    fontWeight: "700",
                    fontSize: "1.6rem",
                    color: "#111827"
                }}
            >
                {value}
            </div>
        </div>
    );
}

function ActivityItem({ text }) {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "18px"
            }}
        >
            <div
                style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background:"#A78BFA"
                }}
            />

            <span
                style={{
                    color:"#CBD5E1"
                }}
            >
                {text}
            </span>
        </div>
    );
}

export default DashboardPage;