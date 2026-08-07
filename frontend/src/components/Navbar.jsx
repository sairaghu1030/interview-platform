import { useEffect, useState } from "react";

function Navbar() {

    const [currentTime, setCurrentTime] = useState("");

    useEffect(() => {

        const timer = setInterval(() => {

            const now = new Date();

            setCurrentTime(
                now.toLocaleTimeString()
            );

        }, 1000);

        return () => clearInterval(timer);

    }, []);

    return (
        <div
            style={{
                width: "100%",
                height: "85px",
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                padding: "0 30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                marginBottom: "30px"
            }}
        >

            <div>
                <h2
                    style={{
                        margin: 0,
                        color: "#111827"
                    }}
                >
                    Welcome Back 👋
                </h2>

                <p
                    style={{
                        margin: 0,
                        color: "#6b7280"
                    }}
                >
                    AI Interview Assessment Platform
                </p>
            </div>

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px"
                }}
            >

                <div
                    style={{
                        padding: "10px 18px",
                        borderRadius: "50px",
                        background:
                            "linear-gradient(135deg,#10b981,#22c55e)",
                        color: "white",
                        fontWeight: "600"
                    }}
                >
                    🟢 System Online
                </div>

                <div
                    style={{
                        padding: "10px 18px",
                        borderRadius: "50px",
                        background:
                            "linear-gradient(135deg,#3b82f6,#6366f1)",
                        color: "white",
                        fontWeight: "600"
                    }}
                >
                    🤖 AI Active
                </div>

                <div
                    style={{
                        fontWeight: "600",
                        color: "#111827"
                    }}
                >
                    {currentTime}
                </div>

                <div
                    style={{
                        width: "45px",
                        height: "45px",
                        borderRadius: "50%",
                        background:
                            "linear-gradient(135deg,#3b82f6,#8b5cf6)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        color: "white",
                        fontWeight: "700",
                        fontSize: "1.1rem"
                    }}
                >
                    C
                </div>

            </div>

        </div>
    );
}

export default Navbar;