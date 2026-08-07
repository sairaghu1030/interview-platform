import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";

function LoginPage() {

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

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [showPassword, setShowPassword] =
        useState(false);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const handleLogin = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.post(
                "/api/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem("token", response.data.token);

            localStorage.setItem("role", response.data.role);

            localStorage.setItem("fullName", response.data.fullName);

            localStorage.setItem("email", email);

            toast.success("Login Successful");

            if (response.data.role === "ADMIN") {

                navigate("/dashboard");

            } else {

                navigate("/candidate-dashboard");

            }

        } catch (err) {

            const message =
                err.response?.data?.message ||
                "Invalid email or password";

            setError(message);

            toast.error(message);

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

                overflow: "hidden",

                position: "relative",

                fontFamily:
                    "'Inter',sans-serif"
            }}
        >

            {/* Background Blur */}

            <div
                style={{
                    position: "absolute",

                    width: "520px",

                    height: "520px",

                    borderRadius: "50%",

                    background:
                        "rgba(37,99,235,.18)",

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

                    background:
                        "rgba(124,58,237,.20)",

                    filter: "blur(120px)",

                    right: "-80px",

                    bottom: "-80px"
                }}
            />

            {/* Main Container */}

            <div
                style={{

                    width: "1180px",

                    maxWidth: "94%",

                    display: "grid",

                    gridTemplateColumns:
                        "1fr 480px",

                    gap: "60px",

                    alignItems: "center"

                }}
            >

                {/* LEFT */}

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
                        🤖
                    </div>

                    <div
                        style={{
                            marginTop: "35px",

                            color: "#FFFFFF",

                            fontSize: "3.5rem",

                            fontWeight: "800",

                            lineHeight: "1.15"
                        }}
                    >
                        AI Interview
                        <br />
                        Platform
                    </div>

                    <div
                        style={{
                            marginTop: "18px",

                            color: "#94A3B8",

                            fontSize: "1.2rem",

                            lineHeight: "1.8"
                        }}
                    >
                        Experience a modern AI-powered interview
                        assessment platform built for recruiters,
                        interviewers and candidates.

                        <br /><br />

                        Generate technical interviews, evaluate
                        candidates automatically using Gemini AI,
                        monitor hiring analytics and download
                        intelligent assessment reports from one
                        centralized dashboard.
                    </div>

                    <div
                        style={{
                            display: "flex",

                            flexWrap: "wrap",

                            gap: "16px",

                            marginTop: "40px"
                        }}
                    >

                        <FeatureCard
                            icon="🤖"
                            title="Gemini AI"
                        />

                        <FeatureCard
                            icon="🔐"
                            title="JWT Security"
                        />

                        <FeatureCard
                            icon="📄"
                            title="PDF Reports"
                        />

                        <FeatureCard
                            icon="📊"
                            title="Analytics"
                        />

                    </div>

                </div>

                {/* RIGHT */}

                <div
                    style={{

                        backdropFilter:
                            "blur(30px)",

                        background:
                            "rgba(255,255,255,.06)",

                        border:
                            "1px solid rgba(255,255,255,.08)",

                        borderRadius: "30px",

                        padding: "45px",

                        boxShadow:
                            "0 30px 60px rgba(0,0,0,.35)"

                    }}
                >

                    <div
                        style={{

                            color: "#FFFFFF",

                            fontSize: "2rem",

                            fontWeight: "800",

                            textAlign: "center"

                        }}
                    >
                        Welcome Back 👋
                    </div>

                    <div
                        style={{

                            color: "#94A3B8",

                            textAlign: "center",

                            marginTop: "12px",

                            marginBottom: "35px"

                        }}
                    >
                        Login to continue using the AI Interview
                        Assessment Platform.
                    </div>
                                        {/* Email */}

                                        <label
                                            style={{
                                                color: "#CBD5E1",
                                                fontSize: ".95rem",
                                                fontWeight: "600"
                                            }}
                                        >
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                            style={{
                                                width: "100%",
                                                padding: "16px 18px",
                                                marginTop: "10px",
                                                marginBottom: "24px",

                                                borderRadius: "16px",

                                                border:
                                                    "1px solid rgba(255,255,255,.10)",

                                                background:
                                                    "rgba(255,255,255,.05)",

                                                color: "#FFFFFF",

                                                fontSize: "1rem",

                                                outline: "none",

                                                boxSizing: "border-box"
                                            }}
                                        />

                                        {/* Password */}

                                        <label
                                            style={{
                                                color: "#CBD5E1",
                                                fontSize: ".95rem",
                                                fontWeight: "600"
                                            }}
                                        >
                                            Password
                                        </label>

                                        <div
                                            style={{
                                                position: "relative",
                                                marginTop: "10px",
                                                marginBottom: "12px"
                                            }}
                                        >

                                            <input
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={(e) =>
                                                    setPassword(
                                                        e.target.value
                                                    )
                                                }
                                                style={{
                                                    width: "100%",
                                                    padding:
                                                        "16px 55px 16px 18px",

                                                    borderRadius: "16px",

                                                    border:
                                                        "1px solid rgba(255,255,255,.10)",

                                                    background:
                                                        "rgba(255,255,255,.05)",

                                                    color: "#FFFFFF",

                                                    fontSize: "1rem",

                                                    outline: "none",

                                                    boxSizing: "border-box"
                                                }}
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

                                                    right: "16px",

                                                    top: "50%",

                                                    transform:
                                                        "translateY(-50%)",

                                                    border: "none",

                                                    background:
                                                        "transparent",

                                                    cursor: "pointer",

                                                    color: "#94A3B8",

                                                    fontSize: "1.2rem"
                                                }}
                                            >
                                                {showPassword
                                                    ? "🙈"
                                                    : "👁️"}
                                            </button>

                                        </div>

                                        <div
                                            style={{
                                                display: "flex",

                                                justifyContent:
                                                    "space-between",

                                                alignItems: "center",

                                                marginBottom: "28px"
                                            }}
                                        >

                                            <label
                                                style={{
                                                    color: "#94A3B8",

                                                    display: "flex",

                                                    alignItems: "center",

                                                    gap: "8px",

                                                    fontSize: ".9rem"
                                                }}
                                            >
                                                <input
                                                    type="checkbox"
                                                />

                                                Remember Me

                                            </label>

                                            <span
                                                style={{
                                                    color: "#60A5FA",
                                                    cursor: "pointer",
                                                    fontSize: ".9rem"
                                                }}
                                            >
                                                Forgot Password?
                                            </span>

                                        </div>

                                        {error && (

                                            <div
                                                style={{
                                                    background:
                                                        "rgba(239,68,68,.15)",

                                                    border:
                                                        "1px solid rgba(239,68,68,.40)",

                                                    color: "#FCA5A5",

                                                    padding: "14px",

                                                    borderRadius: "14px",

                                                    marginBottom: "22px",

                                                    textAlign: "center"
                                                }}
                                            >
                                                {error}
                                            </div>

                                        )}

                                        <button
                                            onClick={handleLogin}
                                            disabled={loading}
                                            style={{

                                                width: "100%",

                                                padding: "18px",

                                                border: "none",

                                                cursor: "pointer",

                                                borderRadius: "18px",

                                                background:
                                                    "linear-gradient(135deg,#2563EB,#7C3AED)",

                                                color: "#FFFFFF",

                                                fontWeight: "700",

                                                fontSize: "1rem",

                                                transition:
                                                    ".3s"

                                            }}
                                        >
                                            {loading
                                                ? "Signing In..."
                                                : "Login"}
                                        </button>

                                        <div
                                            style={{
                                                marginTop: "30px",

                                                textAlign: "center",

                                                color: "#94A3B8"
                                            }}
                                        >
                                            Don't have an account?
                                        </div>

                                        <Link
                                            to="/register"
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
                                                Create Account
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Footer */}

                                    <div
                                        style={{
                                            marginTop: "40px",
                                            textAlign: "center",
                                            color: "#94A3B8",
                                            fontSize: "14px",
                                            lineHeight: "1.8"
                                        }}
                                    >
                                        © {new Date().getFullYear()} AI Interview Assessment Platform

                                        <br />

                                        Powered by Spring Boot • React • PostgreSQL • Gemini AI
                                    </div>

                                    </div>

                                    </div>

                                    );
                                    }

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

                                                    backdropFilter: "blur(18px)",

                                                    boxShadow:
                                                        "0 15px 35px rgba(0,0,0,.25)"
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

                                                        color: "#fff",

                                                        fontSize: "1.4rem"
                                                    }}
                                                >
                                                    {icon}
                                                </div>

                                                <div>

                                                    <div
                                                        style={{
                                                            color: "#FFFFFF",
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

                                    export default LoginPage;