import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {

    const location = useLocation();
    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");

    };

    return (
        <div
            style={{
                width: "290px",
                height: "100vh",
                position: "fixed",
                left: 0,
                top: 0,

                background:
                    "linear-gradient(180deg,#020617,#0F172A)",

                borderRight:
                    "1px solid rgba(255,255,255,0.08)",

                backdropFilter: "blur(20px)",

                display: "flex",
                flexDirection: "column",

                padding: "24px",
                overflow: "hidden"
            }}
        >

            {/* Logo */}

            <div
                style={{
                    marginBottom: "24px"
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px"
                    }}
                >

                    <div
                        style={{
                            width: "60px",
                            height: "60px",

                            borderRadius: "18px",

                            background:
                                "linear-gradient(135deg,#2563EB,#A78BFA)",

                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",

                            fontSize: "1.8rem",

                            boxShadow:
                                "0 10px 40px rgba(37,99,235,0.35)"
                        }}
                    >
                        🤖
                    </div>

                    <div>

                        <div
                            style={{
                                color: "#FFFFFF",
                                fontSize: "1.3rem",
                                fontWeight: "800"
                            }}
                        >
                            AI Interview
                        </div>

                        <div
                            style={{
                                color: "#94A3B8",
                                fontSize: "0.85rem"
                            }}
                        >
                            Intelligence Platform
                        </div>

                    </div>

                </div>
            </div>

            {/* Navigation */}

            <div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px"
                }}
            >

                {role === "ADMIN" && (
                    <>
                        <MenuItem
                            icon="📊"
                            title="Dashboard"
                            path="/dashboard"
                            active={location.pathname === "/dashboard"}
                        />

                        <MenuItem
                            icon="❓"
                            title="Questions"
                            path="/questions"
                            active={location.pathname === "/questions"}
                        />

                        <MenuItem
                            icon="👨‍💼"
                            title="Candidates"
                            path="/candidates"
                            active={location.pathname === "/candidates"}
                        />

                        <MenuItem
                            icon="📄"
                            title="Reports"
                            path="/reports"
                            active={location.pathname === "/reports"}
                        />
                    </>
                )}

                {role === "CANDIDATE" && (
                    <>
                        <MenuItem
                            icon="🏠"
                            title="Dashboard"
                            path="/candidate-dashboard"
                            active={
                                location.pathname ===
                                "/candidate-dashboard"
                            }
                        />

                        <MenuItem
                            icon="🎯"
                            title="Take Interview"
                            path="/take-interview"
                            active={
                                location.pathname ===
                                "/take-interview"
                            }
                        />
                    </>
                )}

            </div>

            {/* AI Card */}

            <div
                style={{
                    background:
                        "linear-gradient(135deg,#2563EB,#A78BFA)",

                    borderRadius: "22px",

                    padding: "18px",

                    marginBottom: "12px",

                    position: "relative",

                    overflow: "hidden"
                }}
            >

                <div
                    style={{
                        fontSize: "2rem",
                        marginBottom: "10px"
                    }}
                >
                    ✨
                </div>

                <div
                    style={{
                        fontWeight: "700",
                        fontSize: "1rem",
                        marginBottom: "10px",
                        color: "#FFFFFF"
                    }}
                >
                    AI Evaluation Engine
                </div>

                <div
                    style={{
                        color: "#E2E8F0",
                        fontSize: "0.84rem",
                        lineHeight: "1.6"
                    }}
                >
                    Resume analysis, intelligent scoring,
                    candidate insights and AI-powered
                    recommendations.
                </div>

            </div>

            {/* Logout */}

            <button
                onClick={logout}
                style={{
                    border: "none",

                    padding: "14px",

                    borderRadius: "18px",

                    background:
                        "linear-gradient(135deg,#EF4444,#DC2626)",

                    color: "#FFFFFF",

                    fontWeight: "700",

                    cursor: "pointer",

                    fontSize: "0.95rem",

                    boxShadow:
                        "0 10px 30px rgba(239,68,68,.35)"
                }}
            >
                🚪 Logout
            </button>

        </div>
    );
}

function MenuItem({
    icon,
    title,
    path,
    active
}) {

    return (

        <Link
            to={path}
            style={{
                textDecoration: "none"
            }}
        >

            <div
                style={{

                    display: "flex",

                    alignItems: "center",

                    gap: "14px",

                    padding: "16px 18px",

                    borderRadius: "18px",

                    background: active
                        ? "linear-gradient(135deg,#2563EB,#3B82F6)"
                        : "rgba(255,255,255,0.03)",

                    border: active
                        ? "none"
                        : "1px solid rgba(255,255,255,0.05)",

                    color: "#FFFFFF",

                    fontWeight: active
                        ? "700"
                        : "600",

                    transition: "all .3s ease"

                }}
            >

                <span
                    style={{
                        fontSize: "1.2rem"
                    }}
                >
                    {icon}
                </span>

                <span>
                    {title}
                </span>

            </div>

        </Link>

    );

}

export default Sidebar;