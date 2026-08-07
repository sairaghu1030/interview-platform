import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import AddQuestionModal from "../components/AddQuestionModal";
import EditQuestionModal from "../components/EditQuestionModal";
import GenerateQuestionsModal from "../components/GenerateQuestionsModal";

import {
    getAllQuestions,
    deleteQuestion
} from "../services/questionService";

function QuestionsPage() {

    const [questions, setQuestions] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [showModal, setShowModal] =
        useState(false);

    const [showEditModal,
        setShowEditModal] =
        useState(false);

    const [showGenerateModal,
        setShowGenerateModal] =
        useState(false);

    const [selectedQuestion,
        setSelectedQuestion] =
        useState(null);

    useEffect(() => {
        loadQuestions();
    }, []);

    const loadQuestions = async () => {

        try {

            const data =
                await getAllQuestions();

            setQuestions(data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);
        }
    };

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Delete this question?"
            );

        if (!confirmDelete) return;

        try {

            await deleteQuestion(id);

            loadQuestions();

        } catch (error) {

            console.error(error);
        }
    };

    const handleEdit =
        (question) => {

            setSelectedQuestion(
                question
            );

            setShowEditModal(
                true
            );
        };

    const filteredQuestions =
        questions.filter(
            (question) =>
                question.questionText
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    ) ||

                question.category
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    ) ||

                question.difficulty
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )
        );

    return (
        <>
            <Sidebar />

            <div
                style={{
                    minHeight: "100vh",
                    marginLeft: "290px",
                    padding: "40px",
                    background:
                    "linear-gradient(135deg,#020617,#0F172A)",
                    overflowX: "hidden"
                }}
            >
                <Navbar />

                <div
                    style={{
                        marginBottom: "35px"
                    }}
                >
                    <div>

                        <div
                            style={{
                                width: "100%",
                                maxWidth: "100%",
                                overflow: "hidden"
                            }}
                        >
                            AI QUESTION INTELLIGENCE
                        </div>

                        <h1
                            style={{
                                margin: 0,
                                color: "#FFFFFF",
                                fontSize: "clamp(2.5rem,5vw,4.3rem)",
                                fontWeight: "800",
                                lineHeight: "1.05",
                                wordBreak: "break-word",
                                whiteSpace: "normal",
                                maxWidth: "100%"
                            }}
                        >
                            Question Bank
                        </h1>

                        <p
                            style={{
                                color:"#94A3B8",
                                fontSize:"1rem"
                            }}
                        >
                            Create, manage and generate AI-powered
                            interview questions across multiple domains.
                        </p>

                    </div>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                            gap: "20px",
                            marginBottom: "30px"
                        }}
                    >

                        <StatsCard
                            title="Total Questions"
                            value={questions.length}
                            color="#2563EB"
                        />

                        <StatsCard
                            title="AI Generated"
                            value={
                                questions.filter(
                                    q => q.category === "AI"
                                ).length
                            }
                            color="#A78BFA"
                        />

                        <StatsCard
                            title="Easy Level"
                            value={
                                questions.filter(
                                    q => q.difficulty === "Easy"
                                ).length
                            }
                            color="#22C55E"
                        />

                        <StatsCard
                            title="Hard Level"
                            value={
                                questions.filter(
                                    q => q.difficulty === "Hard"
                                ).length
                            }
                            color="#EF4444"
                        />

                    </div>

                    <div
                        style={{
                            display:"flex",
                            gap:"18px",
                            marginBottom:"30px"
                        }}
                    >

                        <button
                            onClick={() =>
                                setShowGenerateModal(true)
                            }
                            style={{
                                border:"none",
                                padding:"16px 28px",
                                borderRadius:"16px",
                                cursor:"pointer",
                                color:"#FFFFFF",
                                fontWeight:"700",
                                background:
                                "linear-gradient(135deg,#7C3AED,#4F46E5)"
                            }}
                        >
                            🤖 Generate AI Questions
                        </button>

                        <button
                            onClick={() =>
                                setShowModal(true)
                            }
                            style={{
                                border:"none",
                                padding:"16px 28px",
                                borderRadius:"16px",
                                cursor:"pointer",
                                color:"#FFFFFF",
                                fontWeight:"700",
                                background:
                                "linear-gradient(135deg,#2563EB,#3B82F6)"
                            }}
                        >
                            + Add Question
                        </button>

                    </div>
                </div>

                <div
                    style={{
                        background:"rgba(255,255,255,0.04)",
                        border:
                        "1px solid rgba(255,255,255,0.08)",
                        backdropFilter:"blur(20px)",
                        padding: "20px",
                        borderRadius: "20px",
                        marginBottom: "25px",
                        boxShadow:
                            "0 15px 35px rgba(0,0,0,0.08)"
                    }}
                >
                    <input
                        type="text"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        placeholder="Search questions..."
                        style={{
                            width: "100%",
                            padding: "15px",
                            borderRadius: "14px",
                            border:
                                "1px solid #E2E8F0",
                            outline: "none",
                            fontSize: "1rem",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <div
                    style={{
                        background:"rgba(255,255,255,0.04)",
                        border:
                        "1px solid rgba(255,255,255,0.08)",
                        backdropFilter:"blur(20px)",
                        borderRadius: "24px",
                        overflowX: "auto",
                        width: "100%",
                        boxShadow:
                            "0 15px 35px rgba(0,0,0,0.08)"
                    }}
                >

                    {loading ? (

                        <div
                            style={{
                                padding: "50px",
                                textAlign: "center"
                            }}
                        >
                            Loading Questions...
                        </div>

                    ) : filteredQuestions.length === 0 ? (

                        <div
                            style={{
                                padding: "50px",
                                textAlign: "center"
                            }}
                        >
                            <h2>
                                No Questions Found
                            </h2>
                        </div>

                    ) : (

                        <table
                            style={{
                                width: "100%",
                                minWidth: "1400px",
                                borderCollapse:
                                    "collapse"
                            }}
                        >
                            <thead>
                            <tr
                                style={{
                                    background:
                                    "linear-gradient(135deg,#2563EB,#A78BFA)",
                                    color:
                                        "white"
                                }}
                            >
                                <th style={tableHead}>ID</th>
                                <th style={tableHead}>Question</th>
                                <th style={tableHead}>Category</th>
                                <th style={tableHead}>Difficulty</th>
                                <th style={tableHead}>Marks</th>
                                <th style={tableHead}>Expected Answer</th>
                                <th style={tableHead}>Actions</th>
                            </tr>
                            </thead>

                            <tbody>

                            {filteredQuestions.map(
                                (question) => (

                                    <tr
                                        key={question.id}
                                        style={{
                                            borderBottom:
                                                "1px solid #E5E7EB"
                                        }}
                                    >

                                        <td style={tableCell}>
                                            {question.id}
                                        </td>

                                        <td style={tableCell}>
                                            {question.questionText}
                                        </td>

                                        <td style={tableCell}>
                                            {question.category || "-"}
                                        </td>

                                        <td style={tableCell}>
                                            <span
                                                style={{
                                                    padding:"8px 14px",
                                                    borderRadius:"999px",
                                                    fontSize:"0.85rem",
                                                    fontWeight:"600",

                                                    background:
                                                        question.difficulty === "Easy"
                                                            ? "#22C55E22"
                                                            : question.difficulty === "Medium"
                                                            ? "#FBBF2422"
                                                            : "#EF444422",

                                                    color:
                                                        question.difficulty === "Easy"
                                                            ? "#22C55E"
                                                            : question.difficulty === "Medium"
                                                            ? "#FBBF24"
                                                            : "#EF4444"
                                                }}
                                            >
                                                {question.difficulty}
                                            </span>
                                        </td>

                                        <td style={tableCell}>
                                            {question.marks}
                                        </td>

                                        <td style={tableCell}>
                                            {question.expectedAnswer}
                                        </td>

                                        <td style={tableCell}>

                                            <div
                                                style={{
                                                    display:
                                                        "flex",
                                                    gap: "10px"
                                                }}
                                            >

                                                <button
                                                    style={editButton}
                                                    onClick={() =>
                                                        handleEdit(
                                                            question
                                                        )
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    style={deleteButton}
                                                    onClick={() =>
                                                        handleDelete(
                                                            question.id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                )
                            )}

                            </tbody>

                        </table>

                    )}

                </div>

                <AddQuestionModal
                    isOpen={showModal}
                    onClose={() =>
                        setShowModal(false)
                    }
                    onQuestionAdded={
                        loadQuestions
                    }
                />

                <EditQuestionModal
                    isOpen={
                        showEditModal
                    }
                    onClose={() =>
                        setShowEditModal(
                            false
                        )
                    }
                    question={
                        selectedQuestion
                    }
                    onQuestionUpdated={
                        loadQuestions
                    }
                />

                <GenerateQuestionsModal
                    isOpen={
                        showGenerateModal
                    }
                    onClose={() =>
                        setShowGenerateModal(
                            false
                        )
                    }
                    onQuestionsGenerated={
                        loadQuestions
                    }
                />

            </div>
        </>
    );
}

const tableHead = {
    padding: "18px",
    textAlign: "left",
    whiteSpace: "nowrap"
};

const tableCell = {
    padding:"18px",
    borderBottom:
    "1px solid rgba(255,255,255,0.08)",
    verticalAlign:"top",
    color:"#CBD5E1"
};

const editButton = {
    border: "none",
    background: "#2563EB",
    color: "white",
    padding: "10px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600"
};

const deleteButton = {
    border: "none",
    background: "#EF4444",
    color: "white",
    padding: "10px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600"
};
function StatsCard({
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

                borderRadius:"24px",

                padding:"24px",

                backdropFilter:"blur(20px)"
            }}
        >
            <div
                style={{
                    color:"#94A3B8",
                    marginBottom:"10px"
                }}
            >
                {title}
            </div>

            <div
                style={{
                    color,
                    fontSize:"2.3rem",
                    fontWeight:"800"
                }}
            >
                {value}
            </div>
        </div>
    );
}
export default QuestionsPage;