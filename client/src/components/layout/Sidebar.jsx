import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar() {
    const { user } = useAuth();
    const isStudent = user?.role === 'student';
    const baseRoute = isStudent ? '/student' : (user?.role === 'admin' ? '/admin' : '/teacher');

    return (
        <aside className="sidebar-nav">
            <div className="p-6 text-2xl font-bold tracking-wider" style={{ borderBottom: '1px solid #1e3a8a' }}>
                VIT
            </div>
            <nav className="flex-1 p-4 space-y-2">
                <Link to={`${baseRoute}/dashboard`} className="nav-link">
                    Dashboard
                </Link>
                {isStudent && (
                    <Link to="/student/bookings" className="nav-link">
                        My Bookings
                    </Link>
                )}
                <Link to={`${baseRoute}/profile`} className="nav-link">
                    Profile
                </Link>
            </nav>
        </aside>
    );
}
