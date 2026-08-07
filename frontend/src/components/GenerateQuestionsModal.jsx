import { useState } from "react";
import {
    generateQuestions,
    createQuestion
} from "../services/questionService";

function GenerateQuestionsModal({
    isOpen,
    onClose,
    onQuestionsGenerated
}) {

    const [role, setRole] =
        useState("");

    const [technology, setTechnology] =
        useState("");

    const [level, setLevel] =
        useState("Fresher");

    const [count, setCount] =
        useState(5);

    const [loading, setLoading] =
        useState(false);

    const [saving, setSaving] =
        useState(false);

    const [generatedQuestions,
        setGeneratedQuestions] =
        useState([]);

    if (!isOpen) return null;

    const handleGenerate =
        async () => {

            if (
                !role.trim() ||
                !technology.trim()
            ) {

                alert(
                    "Please enter role and technology"
                );

                return;
            }

            try {

                setLoading(true);

                const response =
                    await generateQuestions({
                        role,
                        technology,
                        level,
                        count
                    });

                const lines =
                    response
                        .split("\n")
                        .map(q => q.trim())
                        .filter(q =>
                            q.length > 0
                        );

                const cleanedQuestions =
                    lines.map(q =>
                        q.replace(
                            /^\d+\.\s*/,
                            ""
                        )
                    );

                setGeneratedQuestions(
                    cleanedQuestions
                );

            } catch (error) {

                console.error(error);

                alert(
                    "Failed to generate questions"
                );

            } finally {

                setLoading(false);
            }
        };

    const handleSaveAll =
        async () => {

            try {

                setSaving(true);

                for (const question of generatedQuestions) {

                    await createQuestion({
                        questionText:
                            question,

                        expectedAnswer:
                            "To be evaluated during interview",

                        marks: 10
                    });
                }

                onQuestionsGenerated();

                setGeneratedQuestions([]);

                setRole("");
                setTechnology("");
                setLevel("Fresher");
                setCount(5);

                onClose();

                alert(
                    "Questions saved successfully"
                );

            } catch (error) {

                console.error(error);

                alert(
                    "Failed to save questions"
                );

            } finally {

                setSaving(false);
            }
        };

    return (
        <div style={overlayStyle}>

            <div style={modalStyle}>

                <h2
                    style={{
                        marginBottom: "20px"
                    }}
                >
                    AI Question Generator
                </h2>

                <div
                    style={{
                        marginBottom: "15px"
                    }}
                >
                    <label>
                        Role
                    </label>

                    <input
                        type="text"
                        value={role}
                        onChange={(e) =>
                            setRole(
                                e.target.value
                            )
                        }
                        placeholder="Java Developer"
                        style={inputStyle}
                    />
                </div>

                <div
                    style={{
                        marginBottom: "15px"
                    }}
                >
                    <label>
                        Technology
                    </label>

                    <input
                        type="text"
                        value={technology}
                        onChange={(e) =>
                            setTechnology(
                                e.target.value
                            )
                        }
                        placeholder="Spring Boot"
                        style={inputStyle}
                    />
                </div>

                <div
                    style={{
                        marginBottom: "15px"
                    }}
                >
                    <label>
                        Experience Level
                    </label>

                    <select
                        value={level}
                        onChange={(e) =>
                            setLevel(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >
                        <option>
                            Fresher
                        </option>

                        <option>
                            Intermediate
                        </option>

                        <option>
                            Experienced
                        </option>
                    </select>
                </div>

                <div
                    style={{
                        marginBottom: "20px"
                    }}
                >
                    <label>
                        Number Of Questions
                    </label>

                    <select
                        value={count}
                        onChange={(e) =>
                            setCount(
                                Number(
                                    e.target.value
                                )
                            )
                        }
                        style={inputStyle}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={15}>15</option>
                        <option value={20}>20</option>
                    </select>
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: "10px",
                        marginBottom: "20px"
                    }}
                >

                    <button
                        onClick={
                            handleGenerate
                        }
                        disabled={
                            loading
                        }
                        style={
                            generateButton
                        }
                    >
                        {
                            loading
                                ? "Generating..."
                                : "Generate AI Questions"
                        }
                    </button>

                    <button
                        onClick={onClose}
                        style={
                            cancelButton
                        }
                    >
                        Close
                    </button>

                </div>

                {generatedQuestions.length > 0 && (

                    <div>

                        <h3>
                            Generated Questions
                        </h3>

                        <div
                            style={{
                                maxHeight:
                                    "300px",
                                overflowY:
                                    "auto",
                                marginTop:
                                    "15px",
                                border:
                                    "1px solid #E5E7EB",
                                borderRadius:
                                    "12px",
                                padding:
                                    "15px"
                            }}
                        >

                            {generatedQuestions.map(
                                (
                                    question,
                                    index
                                ) => (

                                    <div
                                        key={index}
                                        style={{
                                            marginBottom:
                                                "12px"
                                        }}
                                    >
                                        {index + 1}.
                                        {" "}
                                        {question}
                                    </div>

                                )
                            )}

                        </div>

                        <button
                            onClick={
                                handleSaveAll
                            }
                            disabled={
                                saving
                            }
                            style={{
                                ...saveButton,
                                marginTop:
                                    "20px"
                            }}
                        >
                            {
                                saving
                                    ? "Saving..."
                                    : "Save All Questions"
                            }
                        </button>

                    </div>

                )}

            </div>

        </div>
    );
}

const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background:
        "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999
};

const modalStyle = {
    width: "700px",
    maxHeight: "90vh",
    overflowY: "auto",
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    boxShadow:
        "0 20px 50px rgba(0,0,0,0.2)"
};

const inputStyle = {
    width: "100%",
    marginTop: "8px",
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #CBD5E1",
    outline: "none"
};

const generateButton = {
    border: "none",
    padding: "12px 18px",
    borderRadius: "12px",
    background:
        "linear-gradient(135deg,#7C3AED,#4F46E5)",
    color: "white",
    cursor: "pointer",
    fontWeight: "700"
};

const saveButton = {
    border: "none",
    padding: "12px 18px",
    borderRadius: "12px",
    background:
        "linear-gradient(135deg,#2563EB,#3B82F6)",
    color: "white",
    cursor: "pointer",
    fontWeight: "700"
};

const cancelButton = {
    border: "none",
    padding: "12px 18px",
    borderRadius: "12px",
    background: "#E5E7EB",
    cursor: "pointer",
    fontWeight: "700"
};

export default GenerateQuestionsModal;