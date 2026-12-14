import {Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import {AuthProvider, useAuth } from "./AuthContext";
import Login from "./pages/Login";
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import ChallengeDetail from "./pages/ChallengeDetail";
import Challenges from './pages/Challenges';
import Leaderboard from './pages/Leaderboard';

function TopBar() {
    const {user, logout} = useAuth();
    const location = useLocation();
    const isActive = (path)=> location.pathname === path;

    return (
        <div className="app-topbar">
            <Link to="/" className="topbar-brand">
                <span className="brand-mrk">[]</span>
                QUEST_CODE
            </Link>
            {user && (
                <>
                    <div className="nav-links">
                        <Link to="/dashboard" className={isActive("/dashboard") ? "active" : ""}>Dashboard</Link> 
                        <Link to="/challenges" className={isActive("/challenges") ? "active" : ""}>Case Files</Link>
                        <Link to="/leaderboard" className={isActive("/leaderboard") ? "active" : ""}>Leaderboard</Link>
                    </div>
                    <div className="stat-pill">
                        <span>Lv. <b>{user.level}</b></span>
                        <span><b>{user.xp}</b> XP</span>
                        <span><b>{user.streak}</b></span>
                        <button className="btn btn-ghost" onClick={logout}>Sign out</button>
                    </div>
                </>
            )}
        </div>
    );
}

function FootBar() {
  return (
    <nav className='footer'>
      <div className='footer-legal'>
        <p class="footer-copyright">&copy; 2026 QUEST CODE. All rights reserved</p>
        <a href='/termsandconditions.html' target='_blank' rel='noopener noreferrer' className="t-and-c">Terms and Conditions</a> {/*make the pages with terms and conditions and privacy policy */}
        <a href='/privacypolicy.html' target='_blank' rel='noopener noreferrer' className="privacy">Privacy Policy</a>
      </div>
      <div className='footer-contact'>
        <p>Contact info</p>
        <a href="mailto:dinisogwabeni@gmail.com">dinisogwabeni@gmail.com</a>
        <a href="https://github.com/Diniso-G">GitHub</a>
        <a href="https://www.linkedin.com/in/diniso-gwabeni-6a14a5322/">LinkedIn</a>
      </div>
    </nav>
  );
}

function PrivateRoute({ children}) {
    const { user, loading} = useAuth();
    if (loading) {
        return (<div>Loading...</div>);
    }
    if (!user) {
        return (<Navigate to="/login" replace/>);
    }
    return children;
}

function AppRoutes() {
    const {user, loading} = useAuth();
    return (
        <div className="shell">
            <TopBar />
            <main className="content">
                <Routes>
                    <Route path='/' element={loading ? null: <Navigate to={user ? "/dashboard" : "/login"} replace />} />
                    <Route path='/register' element={<Registration/>}/>
                    <Route path='/login' element={<Login/>}/>
                    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                    <Route path='/challenges' element={<PrivateRoute><Challenges /></PrivateRoute>} />
                    <Route path="/leaderboard" element={<PrivateRoute><Leaderboard /></PrivateRoute>} />
                    <Route path='/challenges/:id' element={<PrivateRoute><ChallengeDetail /></PrivateRoute>} />
                    
                </Routes>
            </main>
            <FootBar />
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <AppRoutes />
        </AuthProvider>
    );
}