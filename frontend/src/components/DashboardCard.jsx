function DashboardCard({ title, value }) {

    const getGradient = (title) => {

        switch (title) {

            case "Candidates":
                return "linear-gradient(135deg,#2563eb,#4f46e5)";

            case "Questions":
                return "linear-gradient(135deg,#06b6d4,#3b82f6)";

            case "Interviews":
                return "linear-gradient(135deg,#8b5cf6,#6366f1)";

            case "Average Score":
                return "linear-gradient(135deg,#10b981,#22c55e)";

            case "Top Score":
                return "linear-gradient(135deg,#f59e0b,#f97316)";

            case "Lowest Score":
                return "linear-gradient(135deg,#ef4444,#f43f5e)";

            case "Excellent Candidates":
                return "linear-gradient(135deg,#6366f1,#a855f7)";

            default:
                return "linear-gradient(135deg,#3b82f6,#6366f1)";
        }
    };

    const getIcon = (title) => {

        switch (title) {

            case "Candidates":
                return "👨‍💼";

            case "Questions":
                return "❓";

            case "Interviews":
                return "🎯";

            case "Average Score":
                return "📈";

            case "Top Score":
                return "🏆";

            case "Lowest Score":
                return "📉";

            case "Excellent Candidates":
                return "⭐";

            default:
                return "📊";
        }
    };

    const getSubtitle = (title) => {

        switch (title) {

            case "Candidates":
                return "Registered Profiles";

            case "Questions":
                return "Question Bank";

            case "Interviews":
                return "Completed Sessions";

            case "Average Score":
                return "Platform Average";

            case "Top Score":
                return "Best Performance";

            case "Lowest Score":
                return "Needs Attention";

            case "Excellent Candidates":
                return "Top Performers";

            default:
                return "";
        }
    };

    return (
        <div
            style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "28px",
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.5)",
                boxShadow:
                    "0 20px 45px rgba(15,23,42,0.08)",
                transition: "all 0.35s ease",
                cursor: "pointer"
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                    "translateY(-10px) scale(1.02)";
                e.currentTarget.style.boxShadow =
                    "0 30px 60px rgba(79,70,229,0.18)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                    "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow =
                    "0 20px 45px rgba(15,23,42,0.08)";
            }}
        >

            <div
                style={{
                    position: "absolute",
                    top: "-60px",
                    right: "-60px",
                    width: "140px",
                    height: "140px",
                    borderRadius: "50%",
                    background: getGradient(title),
                    opacity: "0.10"
                }}
            />

            <div
                style={{
                    height: "8px",
                    background: getGradient(title)
                }}
            />

            <div
                style={{
                    padding: "28px"
                }}
            >

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "20px"
                    }}
                >

                    <div>

                        <div
                            style={{
                                color: "#6b7280",
                                fontSize: "0.9rem",
                                fontWeight: "600",
                                marginBottom: "6px"
                            }}
                        >
                            {title}
                        </div>

                        <div
                            style={{
                                color: "#94a3b8",
                                fontSize: "0.8rem"
                            }}
                        >
                            {getSubtitle(title)}
                        </div>

                    </div>

                    <div
                        style={{
                            width: "55px",
                            height: "55px",
                            borderRadius: "16px",
                            background: getGradient(title),
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: "1.5rem",
                            boxShadow:
                                "0 10px 25px rgba(79,70,229,0.25)"
                        }}
                    >
                        {getIcon(title)}
                    </div>

                </div>

                <div
                    style={{
                        fontSize: "3.2rem",
                        fontWeight: "800",
                        color: "#0f172a",
                        marginBottom: "12px"
                    }}
                >
                    {value}
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px"
                    }}
                >

                    <div
                        style={{
                            width: "10px",
                            height: "10px",
                            borderRadius: "50%",
                            background: "#22c55e"
                        }}
                    />

                    <span
                        style={{
                            color: "#64748b",
                            fontSize: "0.85rem",
                            fontWeight: "500"
                        }}
                    >
                        Updated in real time
                    </span>

                </div>

            </div>

        </div>
    );
}

export default DashboardCard;