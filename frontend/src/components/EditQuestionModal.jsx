import { useEffect, useState } from "react";
import { updateQuestion } from "../services/questionService";

function EditQuestionModal({
    isOpen,
    onClose,
    question,
    onQuestionUpdated
}) {

    const [questionText, setQuestionText] =
        useState("");

    const [expectedAnswer,
        setExpectedAnswer] =
        useState("");

    const [marks, setMarks] =
        useState("");

    const [category,
        setCategory] =
        useState("Java");

    const [difficulty,
        setDifficulty] =
        useState("Easy");

    const [loading, setLoading] =
        useState(false);

    useEffect(() => {

        if (question) {

            setQuestionText(
                question.questionText || ""
            );

            setExpectedAnswer(
                question.expectedAnswer || ""
            );

            setMarks(
                question.marks || ""
            );

            setCategory(
                question.category || "Java"
            );

            setDifficulty(
                question.difficulty || "Easy"
            );
        }

    }, [question]);

    if (!isOpen || !question)
        return null;

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await updateQuestion(
                question.id,
                {
                    questionText,
                    expectedAnswer,
                    marks: Number(marks),
                    category,
                    difficulty
                }
            );

            onQuestionUpdated();
            onClose();

        } catch (error) {

            console.error(error);

            alert(
                "Failed to update question"
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <div style={overlayStyle}>
            <div style={modalStyle}>

                <h2
                    style={{
                        marginBottom: "20px",
                        color: "#111827"
                    }}
                >
                    Edit Question
                </h2>

                <form
                    onSubmit={handleSubmit}
                >

                    <div
                        style={{
                            marginBottom: "15px"
                        }}
                    >
                        <label>
                            Question
                        </label>

                        <textarea
                            rows="4"
                            value={
                                questionText
                            }
                            onChange={(e) =>
                                setQuestionText(
                                    e.target.value
                                )
                            }
                            style={
                                inputStyle
                            }
                        />
                    </div>

                    <div
                        style={{
                            marginBottom: "15px"
                        }}
                    >
                        <label>
                            Expected Answer
                        </label>

                        <textarea
                            rows="4"
                            value={
                                expectedAnswer
                            }
                            onChange={(e) =>
                                setExpectedAnswer(
                                    e.target.value
                                )
                            }
                            style={
                                inputStyle
                            }
                        />
                    </div>

                    <div
                        style={{
                            marginBottom: "15px"
                        }}
                    >
                        <label>
                            Category
                        </label>

                        <select
                            value={category}
                            onChange={(e) =>
                                setCategory(
                                    e.target.value
                                )
                            }
                            style={inputStyle}
                        >
                            <option>Java</option>
                            <option>Spring Boot</option>
                            <option>SQL</option>
                            <option>DSA</option>
                            <option>OOP</option>
                            <option>System Design</option>
                            <option>JavaScript</option>
                            <option>React</option>
                        </select>
                    </div>

                    <div
                        style={{
                            marginBottom: "15px"
                        }}
                    >
                        <label>
                            Difficulty
                        </label>

                        <select
                            value={difficulty}
                            onChange={(e) =>
                                setDifficulty(
                                    e.target.value
                                )
                            }
                            style={inputStyle}
                        >
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>
                    </div>

                    <div
                        style={{
                            marginBottom: "20px"
                        }}
                    >
                        <label>
                            Marks
                        </label>

                        <input
                            type="number"
                            value={marks}
                            onChange={(e) =>
                                setMarks(
                                    e.target.value
                                )
                            }
                            style={
                                inputStyle
                            }
                        />
                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent:
                                "flex-end",
                            gap: "12px"
                        }}
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            style={
                                cancelButton
                            }
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={
                                loading
                            }
                            style={
                                saveButton
                            }
                        >
                            {loading
                                ? "Updating..."
                                : "Update Question"}
                        </button>
                    </div>

                </form>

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
    width: "600px",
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

const saveButton = {
    border: "none",
    padding: "12px 18px",
    borderRadius: "12px",
    background:
        "linear-gradient(135deg,#2563EB,#3B82F6)",
    color: "white",
    fontWeight: "700",
    cursor: "pointer"
};

const cancelButton = {
    border: "none",
    padding: "12px 18px",
    borderRadius: "12px",
    background: "#E5E7EB",
    cursor: "pointer",
    fontWeight: "700"
};

export default EditQuestionModal;