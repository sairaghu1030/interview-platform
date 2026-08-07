import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardPage from "./pages/DashboardPage";
import CandidateDashboardPage from "./pages/CandidateDashboardPage";
import TakeInterviewPage from "./pages/TakeInterviewPage";
import QuestionsPage from "./pages/QuestionsPage";
import CandidatesPage from "./pages/CandidatesPage";
import ReportsPage from "./pages/ReportsPage";
import ReportDetailsPage from "./pages/ReportDetailsPage";
import ResumeUploadPage from "./pages/ResumeUploadPage";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<LoginPage />}
        />

        <Route
            path="/register"
            element={<RegisterPage />}
        />

        <Route
            path="/dashboard"
            element={
                <ProtectedRoute>
                    <DashboardPage />
                </ProtectedRoute>
            }
        />

        <Route
            path="/candidate-dashboard"
            element={
                <ProtectedRoute>
                    <CandidateDashboardPage />
                </ProtectedRoute>
            }
        />

        <Route
            path="/resume-upload"
            element={
                <ProtectedRoute>
                    <ResumeUploadPage />
                </ProtectedRoute>
            }
        />

        <Route
            path="/take-interview"
            element={
                <ProtectedRoute>
                    <TakeInterviewPage />
                </ProtectedRoute>
            }
        />

        <Route
            path="/questions"
            element={
                <ProtectedRoute>
                    <QuestionsPage />
                </ProtectedRoute>
            }
        />

        <Route
            path="/candidates"
            element={
                <ProtectedRoute>
                    <CandidatesPage />
                </ProtectedRoute>
            }
        />

        <Route
            path="/reports"
            element={
                <ProtectedRoute>
                    <ReportsPage />
                </ProtectedRoute>
            }
        />

        <Route
            path="/report/:id"
            element={
                <ProtectedRoute>
                    <ReportDetailsPage />
                </ProtectedRoute>
            }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;