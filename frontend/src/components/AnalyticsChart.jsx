import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Cell
} from "recharts";

function AnalyticsChart({ stats }) {

    const data = [
        {
            name: "Candidates",
            value: stats.totalCandidates,
            color: "#2563EB"
        },
        {
            name: "Questions",
            value: stats.totalQuestions,
            color: "#38BDF8"
        },
        {
            name: "Interviews",
            value: stats.totalInterviews,
            color: "#A78BFA"
        },
        {
            name: "Excellent",
            value: stats.excellentCandidates,
            color: "#22C55E"
        }
    ];

    return (
        <div
            style={{
                background:
                    "rgba(255,255,255,0.04)",
                border:
                    "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
                borderRadius: "28px",
                padding: "30px",
                height: "100%",
                overflow: "hidden",
                position: "relative"
            }}
        >

            {/* Glow Effect */}

            <div
                style={{
                    position: "absolute",
                    top: "-100px",
                    right: "-100px",
                    width: "250px",
                    height: "250px",
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle,#2563EB55,transparent)",
                    pointerEvents: "none"
                }}
            />

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "30px"
                }}
            >
                <div>

                    <div
                        style={{
                            color: "#A78BFA",
                            fontWeight: "700",
                            letterSpacing: "1px",
                            marginBottom: "8px"
                        }}
                    >
                        PLATFORM ANALYTICS
                    </div>

                    <h2
                        style={{
                            color: "#FFFFFF",
                            margin: 0,
                            fontSize: "1.8rem",
                            fontWeight: "800"
                        }}
                    >
                        Performance Overview
                    </h2>

                    <p
                        style={{
                            color: "#94A3B8",
                            marginTop: "10px"
                        }}
                    >
                        Real-time insights from interviews,
                        candidates and AI evaluations.
                    </p>

                </div>

                <div
                    style={{
                        background:
                            "linear-gradient(135deg,#2563EB,#A78BFA)",
                        color: "#fff",
                        padding: "12px 18px",
                        borderRadius: "14px",
                        fontWeight: "700"
                    }}
                >
                    LIVE
                </div>
            </div>

            {/* Quick Metrics */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(4,1fr)",
                    gap: "15px",
                    marginBottom: "25px"
                }}
            >

                <MetricCard
                    label="Avg Score"
                    value={stats.averageScore}
                    color="#22C55E"
                />

                <MetricCard
                    label="Top Score"
                    value={stats.topScore}
                    color="#FBBF24"
                />

                <MetricCard
                    label="Lowest"
                    value={stats.lowestScore}
                    color="#EF4444"
                />

                <MetricCard
                    label="Excellent"
                    value={stats.excellentCandidates}
                    color="#A78BFA"
                />

            </div>

            <ResponsiveContainer
                width="100%"
                height={360}
            >
                <BarChart data={data}>
                    <CartesianGrid
                        stroke="rgba(255,255,255,0.08)"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="name"
                        tick={{
                            fill: "#CBD5E1"
                        }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        tick={{
                            fill: "#CBD5E1"
                        }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <Tooltip
                        contentStyle={{
                            background: "#0F172A",
                            border:
                                "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "16px",
                            color: "#fff"
                        }}
                    />

                    <Bar
                        dataKey="value"
                        radius={[14, 14, 0, 0]}
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={entry.color}
                            />
                        ))}
                    </Bar>

                </BarChart>
            </ResponsiveContainer>

        </div>
    );
}

function MetricCard({
    label,
    value,
    color
}) {
    return (
        <div
            style={{
                background:
                    "rgba(255,255,255,0.03)",
                border:
                    "1px solid rgba(255,255,255,0.08)",
                borderRadius: "18px",
                padding: "16px"
            }}
        >
            <div
                style={{
                    color: "#94A3B8",
                    fontSize: "0.85rem"
                }}
            >
                {label}
            </div>

            <div
                style={{
                    color,
                    fontSize: "1.8rem",
                    fontWeight: "800",
                    marginTop: "6px"
                }}
            >
                {value}
            </div>
        </div>
    );
}

export default AnalyticsChart;