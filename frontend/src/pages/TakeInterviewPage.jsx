import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function TakeInterviewPage() {

    const navigate = useNavigate();

    const [questions, setQuestions] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [currentQuestion,
        setCurrentQuestion] =
        useState(0);

    const [answer, setAnswer] =
        useState("");

    const [answers, setAnswers] =
        useState({});

    const [timeLeft,
        setTimeLeft] =
        useState(1800);

    const [submitting,
        setSubmitting] =
        useState(false);

    const progressPercentage =
        questions.length > 0
            ? Math.round(
                  ((currentQuestion + 1) /
                      questions.length) *
                      100
              )
            : 0;
    useEffect(() => {
        loadQuestions();
    }, []);

    useEffect(() => {

        if (
            loading ||
            submitting
        ) {
            return;
        }

        const timer =
            setInterval(() => {

                setTimeLeft(
                    previous =>
                        previous - 1
                );

            }, 1000);

        return () =>
            clearInterval(timer);

    }, [
        loading,
        submitting
    ]);

    useEffect(() => {

        if (
            timeLeft === 300
        ) {

            alert(
                "⚠ Only 5 minutes remaining!"
            );
        }

        if (
            timeLeft <= 0 &&
            !submitting
        ) {

            autoSubmitInterview();
        }

    }, [
        timeLeft,
        submitting
    ]);

    const loadQuestions =
        async () => {

            try {

                const interviewId =
                    localStorage.getItem(
                        "interviewId"
                    );

                const response =
                    await api.get(
                        `/api/questions/interview/${interviewId}`
                    );

                setQuestions(
                    response.data
                );

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);
            }
        };

    const completeInterview =
        async () => {

            const sessionId =
                localStorage.getItem(
                    "sessionId"
                );

            await api.post(
                `/api/interview-sessions/${sessionId}/complete`
            );

            localStorage.removeItem(
                "sessionId"
            );

            localStorage.removeItem(
                "interviewId"
            );

            alert(
                "Interview completed successfully!"
            );

            navigate(
                "/candidate-dashboard"
            );
        };

    const saveCurrentAnswer =
        async () => {

            if (
                !answer ||
                !answer.trim()
            ) {
                return;
            }

            const question =
                questions[currentQuestion];

            setAnswers(prev => ({
                ...prev,
                [question.id]: answer
            }));

            await api.post(
                "/api/responses",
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
                        "AI Resume Based Interview",

                    answer:
                        answer.trim(),

                    question: {
                        id:
                            question.id
                    },

                    interviewSession: {
                        id: Number(
                            localStorage.getItem(
                                "sessionId"
                            )
                        )
                    }
                }
            );
        };

    const autoSubmitInterview =
        async () => {

            try {

                setSubmitting(true);

                await saveCurrentAnswer();

                await completeInterview();

            } catch (error) {

                console.error(error);

            } finally {

                setSubmitting(false);
            }
        };

    const submitAnswer =
        async () => {

            if (
                !answer ||
                !answer.trim()
            ) {

                alert(
                    "Please enter your answer before submitting."
                );

                return;
            }

            if (submitting) {
                return;
            }

            try {

                setSubmitting(true);

                const question =
                    questions[currentQuestion];

                await api.post(
                    "/api/responses",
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
                            "AI Resume Based Interview",

                        answer:
                            answer.trim(),

                        question: {
                            id:
                                question.id
                        },

                        interviewSession: {
                            id: Number(
                                localStorage.getItem(
                                    "sessionId"
                                )
                            )
                        }
                    }
                );

                setAnswer("");

                if (
                    currentQuestion <
                    questions.length - 1
                ) {

                    setCurrentQuestion(
                        currentQuestion + 1
                    );

                } else {

                    await completeInterview();
                }

            } catch (error) {

                console.error(error);

            } finally {

                setSubmitting(false);
            }
        };

    const formatTime =
        (seconds) => {

            const mins =
                Math.floor(
                    seconds / 60
                );

            const secs =
                seconds % 60;

            return `${mins
                .toString()
                .padStart(2, "0")}:${secs
                .toString()
                .padStart(2, "0")}`;
        };

    if (loading) {
        return (
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "#FFFFFF"
                }}
            >
                Loading Interview...
            </div>
        );
    }

    if (questions.length === 0) {
        return (
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "#FFFFFF"
                }}
            >
                No Questions Available
            </div>
        );
    }

    const question =
        questions[currentQuestion];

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
                                position: "relative",
                                zIndex: 2,
                                display: "flex",
                                justifyContent:
                                    "space-between",
                                alignItems:
                                    "center",
                                flexWrap: "wrap",
                                gap: "20px"
                            }}
                        >

                            <div>

                                <div
                                    style={{
                                        color: "#A78BFA",
                                        fontSize: "14px",
                                        fontWeight: "700",
                                        letterSpacing: "1px",
                                        marginBottom: "12px"
                                    }}
                                >
                                    AI TECHNICAL INTERVIEW
                                </div>

                                <h1
                                    style={{
                                        margin: "0",
                                        fontSize: "48px",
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
                                    Interview In Progress
                                </h1>

                                <p
                                    style={{
                                        color: "#CBD5E1",
                                        marginTop: "14px",
                                        maxWidth: "700px",
                                        lineHeight: "1.8"
                                    }}
                                >
                                    Answer each question clearly and
                                    showcase your technical knowledge.
                                    AI evaluation is performed for every
                                    response.
                                </p>

                            </div>

                            <div
                                style={{
                                    background:
                                        timeLeft <= 300
                                            ? "rgba(239,68,68,0.15)"
                                            : "rgba(37,99,235,0.15)",
                                    border:
                                        timeLeft <= 300
                                            ? "1px solid rgba(239,68,68,0.3)"
                                            : "1px solid rgba(37,99,235,0.3)",
                                    borderRadius: "20px",
                                    padding: "20px 28px",
                                    textAlign: "center",
                                    minWidth: "180px"
                                }}
                            >

                                <div
                                    style={{
                                        color:
                                            timeLeft <= 300
                                                ? "#EF4444"
                                                : "#60A5FA",
                                        fontSize: "14px",
                                        fontWeight: "600",
                                        marginBottom: "8px"
                                    }}
                                >
                                    REMAINING TIME
                                </div>

                                <div
                                    style={{
                                        color: "#FFFFFF",
                                        fontSize: "32px",
                                        fontWeight: "800"
                                    }}
                                >
                                    {formatTime(timeLeft)}
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* PROGRESS */}

                    <GlassCard>

                        <div
                            style={{
                                display: "flex",
                                justifyContent:
                                    "space-between",
                                alignItems: "center",
                                marginBottom: "14px"
                            }}
                        >

                            <div
                                style={{
                                    color: "#CBD5E1",
                                    fontWeight: "600"
                                }}
                            >
                                Question {currentQuestion + 1}
                                of {questions.length}
                            </div>

                            <div
                                style={{
                                    color: "#60A5FA",
                                    fontWeight: "700"
                                }}
                            >
                                {progressPercentage}%
                            </div>

                        </div>

                        <div
                            style={{
                                width: "100%",
                                height: "12px",
                                borderRadius: "999px",
                                overflow: "hidden",
                                background:
                                    "rgba(255,255,255,0.08)"
                            }}
                        >

                            <div
                                style={{
                                    width:
                                        `${progressPercentage}%`,
                                    height: "100%",
                                    background:
                                        "linear-gradient(90deg,#2563EB,#A78BFA)",
                                    transition:
                                        "width .4s ease"
                                }}
                            />

                        </div>

                    </GlassCard>

                    <div
                        style={{
                            height: "30px"
                        }}
                    />

                    {/* MAIN INTERVIEW AREA */}

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "280px 1fr",
                            gap: "24px"
                        }}
                    >
                                    {/* QUESTION NAVIGATOR */}

                                    <GlassCard
                                        style={{
                                            height: "fit-content",
                                            position: "sticky",
                                            top: "20px"
                                        }}
                                    >

                                        <h3
                                            style={{
                                                marginTop: 0,
                                                marginBottom: "20px",
                                                color: "#FFFFFF"
                                            }}
                                        >
                                            Questions
                                        </h3>

                                        <div
                                            style={{
                                                display: "grid",
                                                gridTemplateColumns:
                                                    "repeat(4,1fr)",
                                                gap: "10px"
                                            }}
                                        >

                                            {questions.map((q, index) => {

                                                const isAnswered =
                                                    answers[q.id] &&
                                                    answers[q.id].trim() !== "";

                                                const isActive =
                                                    currentQuestion === index;

                                                return (

                                                    <button
                                                        key={q.id}
                                                        onClick={() => {
                                                            saveCurrentAnswer();
                                                            setCurrentQuestion(index);
                                                        }}
                                                        style={{
                                                            height: "48px",
                                                            borderRadius: "12px",
                                                            border: isActive
                                                                ? "2px solid #60A5FA"
                                                                : "1px solid rgba(255,255,255,0.08)",
                                                            background: isActive
                                                                ? "rgba(37,99,235,0.2)"
                                                                : isAnswered
                                                                    ? "rgba(34,197,94,0.15)"
                                                                    : "rgba(255,255,255,0.04)",
                                                            color: isAnswered
                                                                ? "#22C55E"
                                                                : "#FFFFFF",
                                                            cursor: "pointer",
                                                            fontWeight: "700"
                                                        }}
                                                    >
                                                        {index + 1}
                                                    </button>

                                                );
                                            })}

                                        </div>

                                        <div
                                            style={{
                                                marginTop: "25px",
                                                display: "flex",
                                                flexDirection: "column",
                                                gap: "10px"
                                            }}
                                        >

                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "10px"
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        width: "14px",
                                                        height: "14px",
                                                        borderRadius: "50%",
                                                        background: "#22C55E"
                                                    }}
                                                />
                                                <span
                                                    style={{
                                                        color: "#CBD5E1",
                                                        fontSize: "14px"
                                                    }}
                                                >
                                                    Answered
                                                </span>
                                            </div>

                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "10px"
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        width: "14px",
                                                        height: "14px",
                                                        borderRadius: "50%",
                                                        background: "#60A5FA"
                                                    }}
                                                />
                                                <span
                                                    style={{
                                                        color: "#CBD5E1",
                                                        fontSize: "14px"
                                                    }}
                                                >
                                                    Current Question
                                                </span>
                                            </div>

                                        </div>

                                    </GlassCard>

                                    {/* QUESTION CARD */}

                                    <GlassCard>

                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent:
                                                    "space-between",
                                                alignItems: "center",
                                                marginBottom: "20px",
                                                flexWrap: "wrap",
                                                gap: "12px"
                                            }}
                                        >

                                            <div
                                                style={{
                                                    background:
                                                        "rgba(167,139,250,0.15)",
                                                    color: "#A78BFA",
                                                    padding:
                                                        "8px 14px",
                                                    borderRadius:
                                                        "999px",
                                                    fontWeight: "600",
                                                    fontSize: "14px"
                                                }}
                                            >
                                                {questions[currentQuestion]?.category ||
                                                    "Technical"}
                                            </div>

                                            <div
                                                style={{
                                                    background:
                                                        "rgba(56,189,248,0.15)",
                                                    color: "#38BDF8",
                                                    padding:
                                                        "8px 14px",
                                                    borderRadius:
                                                        "999px",
                                                    fontWeight: "600",
                                                    fontSize: "14px"
                                                }}
                                            >
                                                {questions[currentQuestion]?.difficulty ||
                                                    "Medium"}
                                            </div>

                                        </div>

                                        <h2
                                            style={{
                                                color: "#FFFFFF",
                                                lineHeight: "1.7",
                                                fontSize: "28px",
                                                marginBottom: "24px"
                                            }}
                                        >
                                            {
                                                questions[currentQuestion]
                                                    ?.questionText
                                            }
                                        </h2>

                                        <textarea
                                            value={answer}
                                            onChange={(e) => {

                                                setAnswer(e.target.value);

                                                setAnswers(prev => ({
                                                    ...prev,
                                                    [questions[currentQuestion]?.id]:
                                                        e.target.value
                                                }));
                                            }}
                                            placeholder="Write your answer here..."
                                            style={{
                                                width: "100%",
                                                minHeight: "260px",
                                                resize: "vertical",
                                                borderRadius: "20px",
                                                border:
                                                    "1px solid rgba(255,255,255,0.08)",
                                                background:
                                                    "rgba(255,255,255,0.04)",
                                                color: "#FFFFFF",
                                                padding: "20px",
                                                fontSize: "16px",
                                                outline: "none",
                                                lineHeight: "1.7"
                                            }}
                                        />

                                        <div
                                            style={{
                                                marginTop: "12px",
                                                color: "#94A3B8",
                                                fontSize: "14px"
                                            }}
                                        >
                                            Characters:
                                            {" "}
                                            {answer.length}
                                        </div>

                                        <div
                                            style={{
                                                height: "25px"
                                            }}
                                        />
                                                            {/* ACTION BUTTONS */}

                                                            <div
                                                                style={{
                                                                    marginTop: "30px",
                                                                    display: "flex",
                                                                    justifyContent:
                                                                        "space-between",
                                                                    alignItems: "center",
                                                                    flexWrap: "wrap",
                                                                    gap: "16px"
                                                                }}
                                                            >

                                                                <button
                                                                    onClick={() => {

                                                                        if (
                                                                            currentQuestion > 0
                                                                        ) {
                                                                            saveCurrentAnswer();

                                                                            setCurrentQuestion(
                                                                                currentQuestion - 1
                                                                            );

                                                                            setAnswer(
                                                                                answers[
                                                                                    questions[
                                                                                        currentQuestion - 1
                                                                                    ]?.id
                                                                                ] || ""
                                                                            );
                                                                        }
                                                                    }}
                                                                    disabled={
                                                                        currentQuestion === 0
                                                                    }
                                                                    style={{
                                                                        padding:
                                                                            "14px 28px",
                                                                        borderRadius:
                                                                            "14px",
                                                                        border:
                                                                            "1px solid rgba(255,255,255,0.08)",
                                                                        background:
                                                                            "rgba(255,255,255,0.04)",
                                                                        color: "#FFFFFF",
                                                                        cursor: "pointer",
                                                                        fontWeight: "600"
                                                                    }}
                                                                >
                                                                    Previous
                                                                </button>

                                                                <div
                                                                    style={{
                                                                        display: "flex",
                                                                        gap: "14px",
                                                                        flexWrap: "wrap"
                                                                    }}
                                                                >

                                                                    {currentQuestion <
                                                                    questions.length - 1 ? (

                                                                        <button
                                                                            onClick={() => {

                                                                                saveCurrentAnswer();

                                                                                const nextIndex =
                                                                                    currentQuestion + 1;

                                                                                setCurrentQuestion(
                                                                                    nextIndex
                                                                                );

                                                                                setAnswer(
                                                                                    answers[
                                                                                        questions[
                                                                                            nextIndex
                                                                                        ]?.id
                                                                                    ] || ""
                                                                                );
                                                                            }}
                                                                            style={{
                                                                                padding:
                                                                                    "14px 28px",
                                                                                borderRadius:
                                                                                    "14px",
                                                                                border: "none",
                                                                                background:
                                                                                    "linear-gradient(135deg,#2563EB,#3B82F6)",
                                                                                color:
                                                                                    "#FFFFFF",
                                                                                fontWeight:
                                                                                    "700",
                                                                                cursor:
                                                                                    "pointer"
                                                                            }}
                                                                        >
                                                                            Save & Next
                                                                        </button>

                                                                    ) : (

                                                                        <button
                                                                            onClick={
                                                                                autoSubmitInterview
                                                                            }
                                                                            style={{
                                                                                padding:
                                                                                    "14px 32px",
                                                                                borderRadius:
                                                                                    "14px",
                                                                                border: "none",
                                                                                background:
                                                                                    "linear-gradient(135deg,#22C55E,#16A34A)",
                                                                                color:
                                                                                    "#FFFFFF",
                                                                                fontWeight:
                                                                                    "700",
                                                                                cursor:
                                                                                    "pointer"
                                                                            }}
                                                                        >
                                                                            Submit Interview
                                                                        </button>

                                                                    )}

                                                                </div>

                                                            </div>

                                                        </GlassCard>

                                                    </div>

                                                </div>
                                            );
                                        }
                                        function GlassCard({
                                            children,
                                            style = {}
                                        }) {
                                            return (
                                                <div
                                                    style={{
                                                        background:
                                                            "rgba(255,255,255,0.04)",
                                                        backdropFilter:
                                                            "blur(18px)",
                                                        border:
                                                            "1px solid rgba(255,255,255,0.08)",
                                                        borderRadius: "24px",
                                                        padding: "28px",
                                                        boxShadow:
                                                            "0 10px 30px rgba(0,0,0,0.25)",
                                                        ...style
                                                    }}
                                                >
                                                    {children}
                                                </div>
                                            );
                                        }

                                        export default TakeInterviewPage;