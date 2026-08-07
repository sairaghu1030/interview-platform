import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

function ReportsPage() {

    const [reports, setReports] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const navigate =
        useNavigate();

    const loadReports =
        async () => {

            try {

                const response =
                    await api.get(
                        "/api/results"
                    );

                setReports(
                    response.data
                );

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);
            }
        };

    useEffect(() => {

        loadReports();

    }, []);

    const handleDownloadPdf =
        (id) => {

            window.open(
                `http://localhost:8080/api/results/${id}/pdf`,
                "_blank"
            );
        };

    return (
        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                background:
                "linear-gradient(135deg,#020617,#0F172A)"
            }}
        >
            <Sidebar />

            <div
                style={{
                    minHeight:"100vh",
                    background:
                        "linear-gradient(135deg,#020617,#0F172A)",
                    padding:"40px",
                    marginLeft:"290px",
                    width:"calc(100% - 290px)",
                    boxSizing:"border-box"
                }}
            >
                <Navbar />

                <div
                    style={{
                        marginTop:"35px"
                    }}
                >
                    <div
                        style={{
                            background:
                            "rgba(255,255,255,0.04)",
                            border:
                            "1px solid rgba(255,255,255,0.08)",
                            backdropFilter:"blur(20px)",
                            borderRadius: "28px",
                            padding: "30px",
                            boxShadow:
                                "0 10px 25px rgba(0,0,0,0.08)"
                        }}
                    >
                        <div
                            style={{
                                marginBottom:"40px"
                            }}
                        >
                            <div
                                style={{
                                    color:"#A78BFA",
                                    fontWeight:"700",
                                    letterSpacing:"2px",
                                    marginBottom:"12px"
                                }}
                            >
                                AI ASSESSMENT INTELLIGENCE
                            </div>

                            <h1
                                style={{
                                    fontSize:"3.5rem",
                                    fontWeight:"800",
                                    color:"#FFFFFF",
                                    marginBottom:"12px"
                                }}
                            >
                                Interview Reports
                            </h1>

                            <p
                                style={{
                                    color:"#94A3B8",
                                    fontSize:"1rem"
                                }}
                            >
                                Review candidate performance,
                                AI evaluation reports,
                                interview outcomes,
                                and hiring recommendations.
                            </p>
                        </div>
                        <div
                            style={{
                                display:"grid",
                                gridTemplateColumns:
                                    "repeat(auto-fit,minmax(250px,1fr))",
                                gap:"25px",
                                marginBottom:"30px"
                            }}
                        >
                            <ReportStatCard
                                title="Total Reports"
                                value={reports.length}
                                color="#2563EB"
                            />

                            <ReportStatCard
                                title="Passed"
                                value={
                                    reports.filter(r => (r.totalScore || 0) >= 70).length
                                }
                                color="#22C55E"
                            />

                            <ReportStatCard
                                title="Failed"
                                value={
                                    reports.filter(r => (r.totalScore || 0) < 70).length
                                }
                                color="#EF4444"
                            />

                            <ReportStatCard
                                title="Average Score"
                                value={
                                    reports.length
                                        ? Math.round(
                                            reports.reduce(
                                                (sum,r) =>
                                                    sum + (r.totalScore || 0),
                                                0
                                            ) / reports.length
                                          )
                                        : 0
                                }
                                color="#A78BFA"
                            />
                        </div>

                        <p
                            style={{
                                color: "#64748b",
                                marginBottom: "30px"
                            }}
                        >
                            View AI-generated interview reports and download PDF assessments.
                        </p>

                        {loading ? (

                            <h3>
                                Loading reports...
                            </h3>

                        ) : (

                            <div
                                style={{
                                    overflowX: "auto",
                                    boxShadow: "0 20px 50px rgba(0,0,0,0.25)"
                                }}
                            >
                                <table
                                    style={{
                                        width: "100%",
                                        borderCollapse:
                                            "collapse"
                                    }}
                                >
                                    <thead>
                                    <tr
                                        style={{
                                            background:
                                            "linear-gradient(135deg,#2563EB,#A78BFA)"
                                        }}
                                    >
                                        <th style={thStyle}>
                                            Candidate
                                        </th>

                                        <th style={thStyle}>
                                            Interview
                                        </th>

                                        <th style={thStyle}>
                                            Score
                                        </th>

                                        <th style={thStyle}>
                                            Status
                                        </th>

                                        <th style={thStyle}>
                                            Report
                                        </th>

                                        <th style={thStyle}>
                                            PDF
                                        </th>
                                    </tr>
                                    </thead>

                                    <tbody>

                                    {reports.map(
                                        (report) => {

                                            return (
                                                <tr
                                                    key={
                                                        report.id
                                                    }
                                                >
                                                    <td style={tdStyle}>
                                                        {
                                                            report.candidateName
                                                        }
                                                    </td>

                                                    <td style={tdStyle}>
                                                        {
                                                            report.interviewTitle ||
                                                            "N/A"
                                                        }
                                                    </td>

                                                    <td style={tdStyle}>

                                                        <div
                                                            style={{
                                                                display:"flex",
                                                                alignItems:"center",
                                                                gap:"12px"
                                                            }}
                                                        >

                                                            <div
                                                                style={{
                                                                    width:"120px",
                                                                    height:"10px",
                                                                    borderRadius:"999px",
                                                                    background:
                                                                        "rgba(255,255,255,0.08)"
                                                                }}
                                                            >
                                                                <div
                                                                    style={{
                                                                        width:`${report.totalScore}%`,
                                                                        height:"100%",
                                                                        borderRadius:"999px",

                                                                        background:
                                                                            report.totalScore >= 70
                                                                                ? "#22C55E"
                                                                                : "#EF4444"
                                                                    }}
                                                                />
                                                            </div>

                                                            <span
                                                                style={{
                                                                    color:"#FFFFFF",
                                                                    fontWeight:"700"
                                                                }}
                                                            >
                                                                {report.totalScore}
                                                            </span>

                                                        </div>

                                                    </td>

                                                    <td style={tdStyle}>
                                                        <span
                                                            style={{
                                                                background:
                                                                    report.recommendation === "Strong Hire"
                                                                        ? "#22C55E22"
                                                                        : report.recommendation === "Hire"
                                                                        ? "#2563EB22"
                                                                        : report.recommendation === "Consider"
                                                                        ? "#F59E0B22"
                                                                        : "#EF444422",

                                                                color:
                                                                    report.recommendation === "Strong Hire"
                                                                        ? "#22C55E"
                                                                        : report.recommendation === "Hire"
                                                                        ? "#3B82F6"
                                                                        : report.recommendation === "Consider"
                                                                        ? "#F59E0B"
                                                                        : "#EF4444",

                                                                border:
                                                                    "1px solid rgba(255,255,255,0.08)",

                                                                padding:"8px 14px",

                                                                borderRadius:"999px",

                                                                fontWeight:"700"
                                                            }}
                                                        >
                                                            {report.recommendation || "N/A"}
                                                        </span>
                                                    </td>

                                                    <td style={tdStyle}>
                                                        <button
                                                            onClick={() =>
                                                                navigate(
                                                                    `/report/${report.id}`
                                                                )
                                                            }
                                                            style={{
                                                                background:
                                                                "linear-gradient(135deg,#2563EB,#3B82F6)",
                                                                color:
                                                                    "white",
                                                                border:
                                                                    "none",
                                                                padding:
                                                                    "8px 14px",
                                                                borderRadius:
                                                                    "8px",
                                                                cursor:
                                                                    "pointer"
                                                            }}
                                                        >
                                                            View
                                                        </button>
                                                    </td>

                                                    <td style={tdStyle}>
                                                        <button
                                                            onClick={() =>
                                                                handleDownloadPdf(
                                                                    report.id
                                                                )
                                                            }
                                                            style={{
                                                                background:
                                                                "linear-gradient(135deg,#22C55E,#16A34A)",
                                                                color:
                                                                    "white",
                                                                border:
                                                                    "none",
                                                                padding:
                                                                    "8px 14px",
                                                                borderRadius:
                                                                    "8px",
                                                                cursor:
                                                                    "pointer"
                                                            }}
                                                        >
                                                            Download
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )}

                                    {reports.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="6"
                                                style={{
                                                    padding:
                                                        "30px",
                                                    textAlign:
                                                        "center",
                                                    color:
                                                        "#64748b"
                                                }}
                                            >
                                                No reports available.
                                            </td>
                                        </tr>
                                    )}

                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

const thStyle = {
    padding:"16px",
    textAlign:"left",
    color:"#FFFFFF"
};

const tdStyle = {
    padding:"16px",
    color:"#CBD5E1",
    borderBottom:
        "1px solid rgba(255,255,255,0.06)"
};
function ReportStatCard({
    title,
    value,
    color
}) {
    return (
        <div
            style={{
                background:
                    "rgba(255,255,255,0.04)",

                border:
                    "1px solid rgba(255,255,255,0.08)",

                backdropFilter:"blur(20px)",

                borderRadius:"24px",

                padding:"28px"
            }}
        >
            <div
                style={{
                    color:"#94A3B8",
                    marginBottom:"8px"
                }}
            >
                {title}
            </div>

            <div
                style={{
                    color,
                    fontSize:"2.4rem",
                    fontWeight:"800"
                }}
            >
                {value}
            </div>
        </div>
    );
}

export default ReportsPage;