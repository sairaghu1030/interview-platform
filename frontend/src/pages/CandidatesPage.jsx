import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    FaSearch,
    FaUserTie,
    FaUsers,
    FaChartLine,
    FaCheckCircle,
    FaArrowRight
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { getAllResults } from "../services/resultService";

function CandidatesPage() {

    const [responses, setResponses] = useState([]);

    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    const loadResponses = async () => {

        try {

            const data = await getAllResults();

            setResponses(data);

        } catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {

        loadResponses();

    }, []);

    const filteredResponses = useMemo(() => {

        return responses.filter((response) =>

            response.candidateName
                ?.toLowerCase()
                .includes(search.toLowerCase())

            ||

            response.interviewTitle
                ?.toLowerCase()
                .includes(search.toLowerCase())

        );

    }, [responses, search]);

    const averageScore =

        filteredResponses.length > 0

            ?

            (

                filteredResponses.reduce(

                    (sum, response) =>

                        sum + (response.totalScore || 0),

                    0

                ) /

                filteredResponses.length

            ).toFixed(1)

            : 0;

    const passedCandidates =
        filteredResponses.filter(
            r => (r.totalScore || 0) >= 70
        ).length;

    const highestScore =

        filteredResponses.length

            ?

            Math.max(...filteredResponses.map(r => r.totalScore || 0))

            : 0;

    return (

        <div

            style={{

                display: "flex",

                minHeight: "100vh",

                background:
                    "linear-gradient(180deg,#020617,#0F172A)"

            }}

        >

            <Sidebar />

            <div
                style={{
                    minHeight: "100vh",
                    background:
                        "linear-gradient(135deg,#020617,#0F172A)",
                    padding: "40px",
                    marginLeft: "290px",
                    width: "calc(100% - 290px)",
                    boxSizing: "border-box"
                }}
            >

                <Navbar />

                <div
                    style={{
                        marginTop:"35px"
                    }}
                >

                    {/* HERO */}

                    <div

                        style={{

                            background:
                                "rgba(255,255,255,0.04)",

                            border:
                                "1px solid rgba(255,255,255,0.08)",

                            borderRadius: "26px",

                            padding: "35px",

                            backdropFilter:
                                "blur(20px)",

                            boxShadow:
                                "0 20px 50px rgba(0,0,0,0.30)",

                            marginBottom: "40px"

                        }}

                    >

                        <div

                            style={{

                                color:"#A78BFA",

                                fontWeight:"700",

                                letterSpacing:"2px",

                                marginBottom:"12px"

                            }}

                        >

                            AI TALENT ANALYTICS

                        </div>

                        <h1
                            style={{
                                margin: 0,
                                color: "#FFFFFF",
                                fontSize: "clamp(2.5rem, 4vw, 4rem)",
                                fontWeight: "800",
                                lineHeight: "1.1",
                                wordBreak: "break-word",
                                whiteSpace: "normal",
                                maxWidth: "100%",
                                overflow: "hidden"
                            }}
                        >
                            👨‍💼 Candidates Management
                        </h1>

                        <p

                            style={{

                                color:"#94A3B8",

                                marginTop:"15px",

                                lineHeight:"1.8",

                                maxWidth:"750px"

                            }}

                        >

                            Monitor interview performance, AI-generated evaluations,
                           candidate rankings, hiring recommendations, and technical
                           assessment reports from a centralized intelligence dashboard.

                        </p>

                    </div>

                    {/* STATS */}

                    <div

                        style={{

                            display:"grid",

                            gridTemplateColumns:
                            "repeat(auto-fit,minmax(220px,1fr))",

                            gap:"25px",

                            width:"100%",

                            marginBottom:"30px"

                        }}

                    >

                        <StatCard

                            icon={<FaUsers />}

                            title="Total Candidates"

                            value={filteredResponses.length}

                            color="#2563EB"

                        />

                        <StatCard

                            icon={<FaCheckCircle />}

                            title="Passed"

                            value={passedCandidates}

                            color="#22C55E"

                        />

                        <StatCard

                            icon={<FaChartLine />}

                            title="Average Score"

                            value={`${averageScore}%`}

                            color="#F59E0B"

                        />

                        <StatCard

                            icon={<FaUserTie />}

                            title="Highest Score"

                            value={`${highestScore}%`}

                            color="#A855F7"

                        />

                    </div>

                    {/* SEARCH */}

                    <div

                        style={{

                            background:
                                "rgba(255,255,255,0.04)",

                            border:
                                "1px solid rgba(255,255,255,0.08)",

                            borderRadius:"20px",

                            padding:"18px",

                            display:"flex",

                            alignItems:"center",

                            gap:"15px",

                            marginBottom:"40px"

                        }}

                    >

                        <FaSearch

                            color="#60A5FA"

                            size={18}

                        />

                        <input

                            type="text"

                            value={search}

                            onChange={(e)=>

                                setSearch(

                                    e.target.value

                                )

                            }

                            placeholder="Search candidate or interview..."

                            style={{

                                flex:1,

                                background:"transparent",

                                border:"none",

                                outline:"none",

                                color:"#FFFFFF",

                                fontSize:"16px"

                            }}

                        />

                    </div>

                    {/* TABLE */}

                    <div

                        style={{

                            background:
                                "rgba(255,255,255,0.04)",

                            border:
                                "1px solid rgba(255,255,255,0.08)",

                            backdropFilter:
                                "blur(20px)",

                            borderRadius:"28px",

                            overflow:"hidden"

                        }}

                    >

                        <table

                            style={{

                                width:"100%",

                                borderCollapse:"collapse"

                            }}

                        >

                            <thead>

                            <tr

                                style={{

                                    background:
                                        "linear-gradient(135deg,#2563EB,#7C3AED)"

                                }}

                            >

                                <th style={thStyle}>Candidate</th>

                                <th style={thStyle}>Interview</th>

                                <th style={thStyle}>Performance</th>

                                <th style={thStyle}>Status</th>

                                <th style={thStyle}>Actions</th>

                            </tr>

                            </thead>

                            <tbody>
                                                        {

                                                            filteredResponses.map((response) => {

                                                                const score =
                                                                    response.totalScore || 0;

                                                                const passed =
                                                                    score >= 70;

                                                                const progressColor =
                                                                    score >= 85
                                                                        ? "#22C55E"
                                                                        : score >= 70
                                                                        ? "#3B82F6"
                                                                        : score >= 55
                                                                        ? "#F59E0B"
                                                                        : "#EF4444";

                                                                return (

                                                                    <tr

                                                                        key={response.id}

                                                                        style={{

                                                                            transition:
                                                                                "all 0.25s ease",

                                                                            borderBottom:
                                                                                "1px solid rgba(255,255,255,0.06)"

                                                                        }}

                                                                    >

                                                                        {/* Candidate */}

                                                                        <td

                                                                            style={tdStyle}

                                                                        >

                                                                            <div

                                                                                style={{

                                                                                    display:"flex",

                                                                                    alignItems:"center",

                                                                                    gap:"14px"

                                                                                }}

                                                                            >

                                                                                <div

                                                                                    style={{

                                                                                        width:"48px",

                                                                                        height:"48px",

                                                                                        borderRadius:"50%",

                                                                                        background:
                                                                                            "linear-gradient(135deg,#2563EB,#7C3AED)",

                                                                                        display:"flex",

                                                                                        justifyContent:"center",

                                                                                        alignItems:"center",

                                                                                        color:"#FFFFFF",

                                                                                        fontWeight:"700",

                                                                                        fontSize:"18px"

                                                                                    }}

                                                                                >

                                                                                    {

                                                                                        response.candidateName

                                                                                            ?.charAt(0)

                                                                                            ?.toUpperCase()

                                                                                    }

                                                                                </div>

                                                                                <div>

                                                                                    <div

                                                                                        style={{

                                                                                            color:"#FFFFFF",

                                                                                            fontWeight:"700",

                                                                                            fontSize:"16px"

                                                                                        }}

                                                                                    >

                                                                                        {

                                                                                            response.candidateName

                                                                                        }

                                                                                    </div>

                                                                                    <div

                                                                                        style={{

                                                                                            color:"#94A3B8",

                                                                                            fontSize:"13px"

                                                                                        }}

                                                                                    >

                                                                                        AI Interview Candidate

                                                                                    </div>

                                                                                </div>

                                                                            </div>

                                                                        </td>

                                                                        {/* Interview */}

                                                                        <td style={tdStyle}>

                                                                            <div

                                                                                style={{

                                                                                    color:"#E2E8F0",

                                                                                    fontWeight:"600"

                                                                                }}

                                                                            >

                                                                                {

                                                                                    response.interviewTitle ||

                                                                                    "General Interview"

                                                                                }

                                                                            </div>

                                                                        </td>

                                                                        {/* Performance */}

                                                                        <td style={tdStyle}>

                                                                            <div

                                                                                style={{

                                                                                    display:"flex",

                                                                                    alignItems:"center",

                                                                                    gap:"14px"

                                                                                }}

                                                                            >

                                                                                <div

                                                                                    style={{

                                                                                        width:"140px",

                                                                                        height:"10px",

                                                                                        borderRadius:"999px",

                                                                                        background:
                                                                                            "rgba(255,255,255,0.08)"

                                                                                    }}

                                                                                >

                                                                                    <div

                                                                                        style={{

                                                                                            width: `${score}%`,

                                                                                            height:"100%",

                                                                                            borderRadius:"999px",

                                                                                            background:
                                                                                                progressColor,

                                                                                            transition:
                                                                                                "width .4s ease"

                                                                                        }}

                                                                                    />

                                                                                </div>

                                                                                <span

                                                                                    style={{

                                                                                        color:"#FFFFFF",

                                                                                        fontWeight:"700",

                                                                                        minWidth:"48px"

                                                                                    }}

                                                                                >

                                                                                    {score}%

                                                                                </span>

                                                                            </div>

                                                                        </td>

                                                                        {/* Status */}

                                                                        <td style={tdStyle}>

                                                                            <span

                                                                                style={{

                                                                                    padding:
                                                                                        "8px 16px",

                                                                                    borderRadius:
                                                                                        "999px",

                                                                                    fontWeight:
                                                                                        "700",

                                                                                    fontSize:"13px",

                                                                                    color:"#FFFFFF",

                                                                                    background:

                                                                                        score >= 85

                                                                                            ? "#22C55E"

                                                                                            :

                                                                                            score >= 70

                                                                                            ? "#2563EB"

                                                                                            :

                                                                                            score >= 55

                                                                                            ? "#F59E0B"

                                                                                            :

                                                                                            "#EF4444"

                                                                                }}

                                                                            >

                                                                                {

                                                                                    score >= 85

                                                                                        ? "Strong Hire"

                                                                                        :

                                                                                        score >= 70

                                                                                        ? "Hire"

                                                                                        :

                                                                                        score >= 55

                                                                                        ? "Consider"

                                                                                        :

                                                                                        "Reject"

                                                                                }

                                                                            </span>

                                                                        </td>

                                                                        {/* Actions */}

                                                                        <td style={tdStyle}>

                                                                            <button

                                                                                onClick={() =>

                                                                                    navigate(

                                                                                        `/report/${response.id}`

                                                                                    )

                                                                                }

                                                                                style={{

                                                                                    border:"none",

                                                                                    cursor:"pointer",

                                                                                    padding:
                                                                                        "10px 18px",

                                                                                    borderRadius:"12px",

                                                                                    color:"#FFFFFF",

                                                                                    fontWeight:"700",

                                                                                    background:
                                                                                        "linear-gradient(135deg,#2563EB,#3B82F6)",

                                                                                    display:"flex",

                                                                                    alignItems:"center",

                                                                                    gap:"8px",

                                                                                    transition:
                                                                                        "all .25s ease"

                                                                                }}

                                                                            >

                                                                                View Report

                                                                                <FaArrowRight />

                                                                            </button>

                                                                        </td>

                                                                    </tr>

                                                                );

                                                            })

                                                        }

                                                        {

                                                            filteredResponses.length === 0 && (

                                                                <tr>

                                                                    <td

                                                                        colSpan="5"

                                                                        style={{

                                                                            padding:"70px",

                                                                            textAlign:"center",

                                                                            color:"#94A3B8"

                                                                        }}

                                                                    >

                                                                        <FaUsers

                                                                            size={55}

                                                                            color="#475569"

                                                                        />

                                                                        <h2

                                                                            style={{

                                                                                color:"#FFFFFF",

                                                                                marginTop:"20px"

                                                                            }}

                                                                        >

                                                                            No Candidates Found

                                                                        </h2>

                                                                        <p>

                                                                            No candidate assessments are available.

                                                                        </p>

                                                                    </td>

                                                                </tr>

                                                            )

                                                        }

                                                        </tbody>

                                                    </table>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                );

                            }
                            function StatCard({
                                icon,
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

                                            backdropFilter:
                                                "blur(20px)",

                                            borderRadius:"24px",

                                            padding:"24px",

                                            transition:"0.3s",

                                            boxShadow:
                                                "0 12px 30px rgba(0,0,0,0.20)"

                                        }}

                                    >

                                        <div

                                            style={{

                                                width:"60px",

                                                height:"60px",

                                                borderRadius:"18px",

                                                display:"flex",

                                                alignItems:"center",

                                                justifyContent:"center",

                                                fontSize:"24px",

                                                background:color,

                                                color:"#FFFFFF",

                                                marginBottom:"18px"

                                            }}

                                        >

                                            {icon}

                                        </div>

                                        <div

                                            style={{

                                                color:"#94A3B8",

                                                fontSize:"14px",

                                                marginBottom:"8px",

                                                fontWeight:"600"

                                            }}

                                        >

                                            {title}

                                        </div>

                                        <div

                                            style={{

                                                color:"#FFFFFF",

                                                fontSize:"2.3rem",

                                                fontWeight:"800"

                                            }}

                                        >

                                            {value}

                                        </div>

                                    </div>

                                );

                            }

                            const thStyle = {

                                padding:"18px",

                                textAlign:"left",

                                color:"#FFFFFF",

                                fontWeight:"700",

                                letterSpacing:"0.5px",

                                fontSize:"15px"

                            };

                            const tdStyle = {

                                padding:"20px",

                                color:"#CBD5E1",

                                verticalAlign:"middle"

                            };

                            export default CandidatesPage;