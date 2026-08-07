import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

function RegisterPage() {

    const navigate = useNavigate();

    useEffect(() => {

        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");

        if (token) {

            if (role === "ADMIN") {

                navigate("/dashboard", {
                    replace: true
                });

            } else {

                navigate("/candidate-dashboard", {
                    replace: true
                });

            }

        }

    }, [navigate]);

    const [fullName, setFullName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [role, setRole] = useState("CANDIDATE");

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const register = async () => {

        setError("");

        if (
            fullName.trim() === "" ||
            email.trim() === "" ||
            password.trim() === "" ||
            confirmPassword.trim() === ""
        ) {

            setError("Please fill all fields.");

            return;
        }

        if (password !== confirmPassword) {

            setError("Passwords do not match.");

            return;
        }

        try {

            setLoading(true);

            await api.post(
                "/api/auth/register",
                {
                    fullName,
                    email,
                    password,
                    confirmPassword,
                    role
                }
            );

            toast.success("Registration Successful");

            navigate("/");

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                "Registration Failed"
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
                    "linear-gradient(135deg,#020617,#0F172A,#111827)",

                display: "flex",

                justifyContent: "center",

                alignItems: "center",

                position: "relative",

                overflow: "hidden",

                fontFamily: "'Inter',sans-serif"
            }}
        >
                    {/* Background Glow */}

                    <div
                        style={{
                            position: "absolute",
                            width: "520px",
                            height: "520px",
                            borderRadius: "50%",
                            background: "rgba(37,99,235,.18)",
                            filter: "blur(120px)",
                            top: "-120px",
                            left: "-120px"
                        }}
                    />

                    <div
                        style={{
                            position: "absolute",
                            width: "420px",
                            height: "420px",
                            borderRadius: "50%",
                            background: "rgba(124,58,237,.20)",
                            filter: "blur(120px)",
                            bottom: "-80px",
                            right: "-80px"
                        }}
                    />

                    <div
                        style={{

                            width: "1180px",

                            maxWidth: "94%",

                            display: "grid",

                            gridTemplateColumns:
                                "1fr 500px",

                            gap: "60px",

                            alignItems: "center"

                        }}
                    >

                        {/* LEFT SIDE */}

                        <div>

                            <div
                                style={{
                                    width: "95px",
                                    height: "95px",
                                    borderRadius: "28px",
                                    background:
                                        "linear-gradient(135deg,#2563EB,#8B5CF6)",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    fontSize: "3rem",
                                    boxShadow:
                                        "0 20px 50px rgba(37,99,235,.35)"
                                }}
                            >
                                🚀
                            </div>

                            <div
                                style={{
                                    marginTop: "35px",
                                    color: "#FFFFFF",
                                    fontSize: "3.4rem",
                                    fontWeight: "800",
                                    lineHeight: "1.15"
                                }}
                            >
                                Join The
                                <br />
                                AI Interview
                                <br />
                                Platform
                            </div>

                            <div
                                style={{
                                    marginTop: "22px",
                                    color: "#94A3B8",
                                    fontSize: "1.15rem",
                                    lineHeight: "1.9"
                                }}
                            >
                                Create your account and access an
                                enterprise AI-powered interview platform
                                with intelligent question generation,
                                automated candidate evaluation,
                                analytics dashboards and downloadable
                                assessment reports.
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "16px",
                                    marginTop: "45px"
                                }}
                            >

                                <FeatureCard
                                    icon="🤖"
                                    title="AI Interview"
                                />

                                <FeatureCard
                                    icon="📊"
                                    title="Analytics"
                                />

                                <FeatureCard
                                    icon="📄"
                                    title="Reports"
                                />

                                <FeatureCard
                                    icon="🔒"
                                    title="Secure Login"
                                />

                            </div>

                        </div>

                        {/* RIGHT SIDE */}

                        <div
                            style={{

                                backdropFilter: "blur(30px)",

                                background:
                                    "rgba(255,255,255,.06)",

                                border:
                                    "1px solid rgba(255,255,255,.08)",

                                borderRadius: "30px",

                                padding: "42px",

                                boxShadow:
                                    "0 30px 60px rgba(0,0,0,.35)"

                            }}
                        >

                            <div
                                style={{
                                    textAlign: "center",
                                    color: "#FFFFFF",
                                    fontSize: "2rem",
                                    fontWeight: "800"
                                }}
                            >
                                Create Account 🚀
                            </div>

                            <div
                                style={{
                                    color: "#94A3B8",
                                    textAlign: "center",
                                    marginTop: "12px",
                                    marginBottom: "35px"
                                }}
                            >
                                Register to start using the AI Interview
                                Assessment Platform.
                            </div>

                            <label
                                style={{
                                    color: "#CBD5E1",
                                    fontWeight: "600"
                                }}
                            >
                                Full Name
                            </label>

                            <input
                                value={fullName}
                                onChange={(e) =>
                                    setFullName(e.target.value)
                                }
                                placeholder="Enter your full name"
                                style={inputStyle}
                            />

                            <label
                                style={{
                                    color: "#CBD5E1",
                                    fontWeight: "600"
                                }}
                            >
                                Email
                            </label>

                            <input
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                placeholder="Enter your email"
                                style={inputStyle}
                            />
                                                <label
                                                    style={{
                                                        color: "#CBD5E1",
                                                        fontWeight: "600"
                                                    }}
                                                >
                                                    Role
                                                </label>

                                                <select
                                                    value={role}
                                                    onChange={(e) =>
                                                        setRole(e.target.value)
                                                    }
                                                    style={inputStyle}
                                                >
                                                    <option value="CANDIDATE">
                                                        Candidate
                                                    </option>

                                                    <option value="RECRUITER">
                                                        Recruiter
                                                    </option>
                                                </select>

                                                <label
                                                    style={{
                                                        color: "#CBD5E1",
                                                        fontWeight: "600"
                                                    }}
                                                >
                                                    Password
                                                </label>

                                                <div
                                                    style={{
                                                        position: "relative"
                                                    }}
                                                >

                                                    <input
                                                        type={
                                                            showPassword
                                                                ? "text"
                                                                : "password"
                                                        }
                                                        value={password}
                                                        onChange={(e) =>
                                                            setPassword(
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder="Create Password"
                                                        style={inputStyle}
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setShowPassword(
                                                                !showPassword
                                                            )
                                                        }
                                                        style={{
                                                            position: "absolute",
                                                            right: "18px",
                                                            top: "16px",
                                                            border: "none",
                                                            background: "transparent",
                                                            cursor: "pointer",
                                                            fontSize: "18px"
                                                        }}
                                                    >
                                                        {showPassword ? "🙈" : "👁"}
                                                    </button>

                                                </div>

                                                <label
                                                    style={{
                                                        color: "#CBD5E1",
                                                        fontWeight: "600"
                                                    }}
                                                >
                                                    Confirm Password
                                                </label>

                                                <div
                                                    style={{
                                                        position: "relative"
                                                    }}
                                                >

                                                    <input
                                                        type={
                                                            showConfirmPassword
                                                                ? "text"
                                                                : "password"
                                                        }
                                                        value={confirmPassword}
                                                        onChange={(e) =>
                                                            setConfirmPassword(
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder="Confirm Password"
                                                        style={inputStyle}
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setShowConfirmPassword(
                                                                !showConfirmPassword
                                                            )
                                                        }
                                                        style={{
                                                            position: "absolute",
                                                            right: "18px",
                                                            top: "16px",
                                                            border: "none",
                                                            background: "transparent",
                                                            cursor: "pointer",
                                                            fontSize: "18px"
                                                        }}
                                                    >
                                                        {showConfirmPassword
                                                            ? "🙈"
                                                            : "👁"}
                                                    </button>

                                                </div>

                                                {error && (

                                                    <div
                                                        style={{
                                                            marginTop: "18px",
                                                            background:
                                                                "rgba(239,68,68,.15)",
                                                            border:
                                                                "1px solid rgba(239,68,68,.35)",
                                                            color: "#FCA5A5",
                                                            padding: "14px",
                                                            borderRadius: "14px",
                                                            textAlign: "center"
                                                        }}
                                                    >
                                                        {error}
                                                    </div>

                                                )}

                                                <button
                                                    onClick={register}
                                                    disabled={loading}
                                                    style={{
                                                        width: "100%",
                                                        padding: "18px",
                                                        marginTop: "25px",
                                                        border: "none",
                                                        borderRadius: "18px",
                                                        cursor: "pointer",
                                                        background:
                                                            "linear-gradient(135deg,#2563EB,#7C3AED)",
                                                        color: "#FFFFFF",
                                                        fontWeight: "700",
                                                        fontSize: "1rem"
                                                    }}
                                                >
                                                    {loading
                                                        ? "Creating Account..."
                                                        : "Create Account"}
                                                </button>

                                                <div
                                                    style={{
                                                        marginTop: "26px",
                                                        textAlign: "center",
                                                        color: "#94A3B8"
                                                    }}
                                                >
                                                    Already have an account?
                                                </div>

                                                <Link
                                                    to="/"
                                                    style={{
                                                        textDecoration: "none"
                                                    }}
                                                >
                                                    <button
                                                        style={{
                                                            width: "100%",
                                                            marginTop: "14px",
                                                            padding: "16px",
                                                            borderRadius: "18px",
                                                            border:
                                                                "1px solid rgba(255,255,255,.08)",
                                                            background:
                                                                "rgba(255,255,255,.05)",
                                                            color: "#FFFFFF",
                                                            cursor: "pointer",
                                                            fontWeight: "700"
                                                        }}
                                                    >
                                                        Back to Login
                                                    </button>
                                                </Link>

                                            </div>

                                        </div>

                                    </div>

                                );

                            }

                            const inputStyle = {

                                width: "100%",

                                padding: "16px 18px",

                                marginTop: "10px",

                                marginBottom: "22px",

                                borderRadius: "16px",

                                border:
                                    "1px solid rgba(255,255,255,.10)",

                                background:
                                    "rgba(255,255,255,.05)",

                                color: "#FFFFFF",

                                fontSize: "1rem",

                                outline: "none",

                                boxSizing: "border-box"

                            };

                            function FeatureCard({
                                icon,
                                title
                            }) {

                                return (

                                    <div
                                        style={{

                                            display: "flex",

                                            alignItems: "center",

                                            gap: "12px",

                                            padding: "16px 22px",

                                            borderRadius: "18px",

                                            background:
                                                "rgba(255,255,255,.06)",

                                            border:
                                                "1px solid rgba(255,255,255,.08)",

                                            backdropFilter: "blur(18px)"

                                        }}
                                    >

                                        <div
                                            style={{
                                                width: "50px",
                                                height: "50px",
                                                borderRadius: "14px",
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                background:
                                                    "linear-gradient(135deg,#2563EB,#7C3AED)",
                                                color: "#FFF",
                                                fontSize: "1.4rem"
                                            }}
                                        >
                                            {icon}
                                        </div>

                                        <div>

                                            <div
                                                style={{
                                                    color: "#FFF",
                                                    fontWeight: "700"
                                                }}
                                            >
                                                {title}
                                            </div>

                                            <div
                                                style={{
                                                    color: "#94A3B8",
                                                    fontSize: ".82rem"
                                                }}
                                            >
                                                Enterprise Ready
                                            </div>

                                        </div>

                                    </div>

                                );

                            }

                            export default RegisterPage;