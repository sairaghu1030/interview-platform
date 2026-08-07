import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ResumeUploadPage() {

    const navigate = useNavigate();

    const [file, setFile] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [analysis, setAnalysis] =
        useState(null);

    const uploadResume =
        async () => {

            if (!file) {

                alert(
                    "Please select a PDF resume."
                );

                return;
            }

            try {

                setLoading(true);

                const sessionResponse =
                    await api.post(
                        "/api/interview-sessions/start",
                        {
                            candidateName:
                                localStorage.getItem(
                                    "fullName"
                                ),

                            email:
                                localStorage.getItem(
                                    "email"
                                ),

                            interviewTitle:
                                "AI Resume Based Interview"
                        }
                    );

                const sessionId =
                    sessionResponse.data.id;

                localStorage.setItem(
                    "sessionId",
                    sessionId
                );

                const formData =
                    new FormData();

                formData.append(
                    "file",
                    file
                );

                const response =
                    await api.post(
                        `/api/resume/upload/${sessionId}`,
                        formData,
                        {
                            headers: {
                                "Content-Type":
                                    "multipart/form-data"
                            }
                        }
                    );

                setAnalysis(
                    response.data
                );

                localStorage.setItem(
                    "interviewId",
                    response.data.interviewId
                );

            } catch (error) {

                console.error(error);

                alert(
                    "Resume upload failed."
                );

            } finally {

                setLoading(false);
            }
        };

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg,#020617,#0F172A)",
                padding: "40px"
            }}
        >

            {/* HERO */}

            <div
                style={{
                    position: "relative",
                    overflow: "visible",
                    borderRadius: "32px",
                    padding: "45px",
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
                        zIndex: 2
                    }}
                >

                    <div
                        style={{
                            color: "#A78BFA",
                            fontSize: "14px",
                            fontWeight: "700",
                            letterSpacing: "1px",
                            marginBottom: "12px"
                        }}
                    >
                        AI RESUME INTELLIGENCE
                    </div>

                    <h1
                        style={{
                            margin: "10px 0",
                            fontSize: "52px",
                            fontWeight: "800",
                            lineHeight: "1.2",
                            background:
                                "linear-gradient(135deg,#FFFFFF,#CBD5E1)",
                            WebkitBackgroundClip:
                                "text",
                            WebkitTextFillColor:
                                "transparent"
                        }}
                    >
                        Upload Your Resume
                    </h1>

                    <p
                        style={{
                            color: "#CBD5E1",
                            maxWidth: "750px",
                            lineHeight: "1.8",
                            marginTop: "15px"
                        }}
                    >
                        Let AI analyze your
                        resume, extract skills,
                        identify projects, and
                        generate a personalized
                        technical interview
                        tailored to your
                        profile.
                    </p>

                </div>

            </div>
                        {/* UPLOAD SECTION */}

                        <div
                            style={{
                                maxWidth: "1200px",
                                margin: "0 auto"
                            }}
                        >

                            <GlassCard>

                                <div
                                    style={{
                                        textAlign: "center",
                                        marginBottom: "30px"
                                    }}
                                >

                                    <h2
                                        style={{
                                            color: "#FFFFFF",
                                            fontSize: "32px",
                                            marginBottom: "10px"
                                        }}
                                    >
                                        Resume Upload Center
                                    </h2>

                                    <p
                                        style={{
                                            color: "#94A3B8"
                                        }}
                                    >
                                        Upload your PDF resume and let AI prepare your interview.
                                    </p>

                                </div>

                                {/* DRAG & DROP AREA */}

                                <div
                                    style={{
                                        border:
                                            file
                                                ? "2px solid #22C55E"
                                                : "2px dashed rgba(255,255,255,0.15)",
                                        borderRadius: "24px",
                                        padding: "60px",
                                        textAlign: "center",
                                        background:
                                            "rgba(255,255,255,0.02)",
                                        transition:
                                            "all 0.3s ease"
                                    }}
                                >

                                    <div
                                        style={{
                                            fontSize: "70px",
                                            marginBottom: "20px"
                                        }}
                                    >
                                        📄
                                    </div>

                                    <h3
                                        style={{
                                            color: "#FFFFFF",
                                            marginBottom: "12px"
                                        }}
                                    >
                                        {file
                                            ? "Resume Selected"
                                            : "Drop Your Resume Here"}
                                    </h3>

                                    <p
                                        style={{
                                            color: "#94A3B8",
                                            marginBottom: "25px"
                                        }}
                                    >
                                        PDF format only
                                    </p>

                                    <input
                                        type="file"
                                        accept=".pdf"
                                        onChange={(e) =>
                                            setFile(
                                                e.target.files[0]
                                            )
                                        }
                                        style={{
                                            color: "#CBD5E1"
                                        }}
                                    />

                                    {file && (

                                        <div
                                            style={{
                                                marginTop: "20px",
                                                color: "#22C55E",
                                                fontWeight: "600"
                                            }}
                                        >
                                            ✓ {file.name}
                                        </div>

                                    )}

                                </div>

                                {/* UPLOAD BUTTON */}

                                <div
                                    style={{
                                        textAlign: "center",
                                        marginTop: "30px"
                                    }}
                                >

                                    <button
                                        onClick={
                                            uploadResume
                                        }
                                        disabled={
                                            loading
                                        }
                                        style={{
                                            border: "none",
                                            borderRadius:
                                                "16px",
                                            padding:
                                                "16px 36px",
                                            fontSize: "16px",
                                            fontWeight: "700",
                                            cursor:
                                                "pointer",
                                            color: "#FFFFFF",
                                            background:
                                                "linear-gradient(135deg,#2563EB,#7C3AED)",
                                            boxShadow:
                                                "0 10px 30px rgba(37,99,235,0.35)"
                                        }}
                                    >
                                        {loading
                                            ? "Analyzing Resume..."
                                            : "Upload & Analyze"}
                                    </button>

                                </div>

                                {/* AI ANALYSIS LOADER */}

                                {loading && (

                                    <div
                                        style={{
                                            marginTop: "35px"
                                        }}
                                    >

                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent:
                                                    "space-between",
                                                marginBottom:
                                                    "10px"
                                            }}
                                        >
                                            <span
                                                style={{
                                                    color:
                                                        "#CBD5E1"
                                                }}
                                            >
                                                AI Resume Analysis
                                            </span>

                                            <span
                                                style={{
                                                    color:
                                                        "#A78BFA"
                                                }}
                                            >
                                                Processing...
                                            </span>
                                        </div>

                                        <div
                                            style={{
                                                width: "100%",
                                                height: "12px",
                                                borderRadius:
                                                    "999px",
                                                overflow:
                                                    "hidden",
                                                background:
                                                    "rgba(255,255,255,0.08)"
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: "75%",
                                                    height: "100%",
                                                    background:
                                                        "linear-gradient(90deg,#2563EB,#A78BFA)"
                                                }}
                                            />
                                        </div>

                                    </div>

                                )}

                                                {/* ANALYSIS RESULTS */}

                                                {analysis && (

                                                    <div
                                                        style={{
                                                            marginTop: "40px"
                                                        }}
                                                    >

                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: "12px",
                                                                marginBottom: "25px"
                                                            }}
                                                        >

                                                            <div
                                                                style={{
                                                                    width: "12px",
                                                                    height: "12px",
                                                                    borderRadius: "50%",
                                                                    background: "#22C55E"
                                                                }}
                                                            />

                                                            <h2
                                                                style={{
                                                                    color: "#FFFFFF",
                                                                    margin: 0
                                                                }}
                                                            >
                                                                Resume Intelligence Report
                                                            </h2>

                                                        </div>

                                                        <div
                                                            style={{
                                                                display: "grid",
                                                                gridTemplateColumns:
                                                                    "repeat(auto-fit,minmax(280px,1fr))",
                                                                gap: "20px"
                                                            }}
                                                        >

                                                            {/* SKILLS */}

                                                            <InfoCard
                                                                title="Extracted Skills"
                                                                color="#60A5FA"
                                                            >

                                                                <div
                                                                    style={{
                                                                        color: "#CBD5E1",
                                                                        lineHeight: "1.8"
                                                                    }}
                                                                >
                                                                    {
                                                                        analysis.skills ||
                                                                        "No skills detected"
                                                                    }
                                                                </div>

                                                            </InfoCard>

                                                            {/* PROJECTS */}

                                                            <InfoCard
                                                                title="Projects Identified"
                                                                color="#A78BFA"
                                                            >

                                                                <div
                                                                    style={{
                                                                        color: "#CBD5E1",
                                                                        lineHeight: "1.8"
                                                                    }}
                                                                >
                                                                    {
                                                                        analysis.projects ||
                                                                        "No projects detected"
                                                                    }
                                                                </div>

                                                            </InfoCard>

                                                            {/* AI READINESS */}

                                                            <InfoCard
                                                                title="Interview Readiness"
                                                                color="#22C55E"
                                                            >

                                                                <div
                                                                    style={{
                                                                        fontSize: "42px",
                                                                        fontWeight: "800",
                                                                        color: "#22C55E"
                                                                    }}
                                                                >
                                                                    Ready
                                                                </div>

                                                                <div
                                                                    style={{
                                                                        color: "#CBD5E1",
                                                                        marginTop: "10px"
                                                                    }}
                                                                >
                                                                    Resume successfully analyzed
                                                                    and interview generated.
                                                                </div>

                                                            </InfoCard>

                                                        </div>

                                                        {/* START INTERVIEW */}

                                                        <div
                                                            style={{
                                                                textAlign: "center",
                                                                marginTop: "40px"
                                                            }}
                                                        >

                                                            <button
                                                                onClick={() =>
                                                                    navigate(
                                                                        "/take-interview"
                                                                    )
                                                                }
                                                                style={{
                                                                    border: "none",
                                                                    borderRadius:
                                                                        "18px",
                                                                    padding:
                                                                        "18px 42px",
                                                                    fontSize: "18px",
                                                                    fontWeight: "700",
                                                                    cursor:
                                                                        "pointer",
                                                                    color: "#FFFFFF",
                                                                    background:
                                                                        "linear-gradient(135deg,#22C55E,#16A34A)",
                                                                    boxShadow:
                                                                        "0 12px 35px rgba(34,197,94,0.35)"
                                                                }}
                                                            >
                                                                Generate AI Interview →
                                                            </button>

                                                        </div>

                                                    </div>

                                                )}

                                            </GlassCard>

                                        </div>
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
                                                        padding: "30px",
                                                        boxShadow:
                                                            "0 10px 30px rgba(0,0,0,0.25)"
                                                    }}
                                                >
                                                    {children}
                                                </div>
                                            );
                                        }

                                        function InfoCard({
                                            title,
                                            color,
                                            children
                                        }) {
                                            return (
                                                <div
                                                    style={{
                                                        background:
                                                            "rgba(255,255,255,0.03)",
                                                        border:
                                                            "1px solid rgba(255,255,255,0.06)",
                                                        borderRadius: "20px",
                                                        padding: "24px",
                                                        minHeight: "220px"
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            color: color,
                                                            fontSize: "18px",
                                                            fontWeight: "700",
                                                            marginBottom: "16px"
                                                        }}
                                                    >
                                                        {title}
                                                    </div>

                                                    {children}
                                                </div>
                                            );
                                        }

                                        export default ResumeUploadPage;
