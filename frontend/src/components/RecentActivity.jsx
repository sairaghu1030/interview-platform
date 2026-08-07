function RecentActivity() {

    const activities = [
        {
            title: "Java Interview Completed",
            candidate: "Rahul Sharma",
            time: "5 mins ago"
        },
        {
            title: "AI Questions Generated",
            candidate: "System",
            time: "12 mins ago"
        },
        {
            title: "Candidate Registered",
            candidate: "Priya Patel",
            time: "25 mins ago"
        },
        {
            title: "Assessment Report Generated",
            candidate: "Arjun Kumar",
            time: "40 mins ago"
        }
    ];

    return (
        <div
            style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "30px",
                boxShadow:
                    "0 15px 35px rgba(0,0,0,0.08)"
            }}
        >
            <h2
                style={{
                    marginBottom: "25px",
                    color: "#111827"
                }}
            >
                ⚡ Recent Activity
            </h2>

            {
                activities.map((item, index) => (
                    <div
                        key={index}
                        style={{
                            display: "flex",
                            gap: "15px",
                            marginBottom: "20px",
                            alignItems: "center"
                        }}
                    >
                        <div
                            style={{
                                width: "12px",
                                height: "12px",
                                borderRadius: "50%",
                                background: "#4F46E5"
                            }}
                        />

                        <div>
                            <div
                                style={{
                                    fontWeight: "600",
                                    color: "#111827"
                                }}
                            >
                                {item.title}
                            </div>

                            <div
                                style={{
                                    color: "#6b7280",
                                    fontSize: "0.9rem"
                                }}
                            >
                                {item.candidate} • {item.time}
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
    );
}

export default RecentActivity;