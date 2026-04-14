import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="header-bar">
            <div className="font-semibold text-lg text-gray-800">VIT Lab Management System</div>
            <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">{user?.name} ({user?.vitId})</span>
                <button 
                    onClick={handleLogout}
                    className="btn btn-outline"
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', borderColor: '#fecaca', color: '#dc2626' }}
                >
                    Logout
                </button>
            </div>
        </header>
    );
}