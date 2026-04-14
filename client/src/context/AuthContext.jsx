import { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            if (localStorage.getItem('userId')) {
                try {
                    const res = await api.get('/auth/me');
                    setUser(res.data);
                } catch (err) {
                    console.error("Auth error", err);
                    localStorage.removeItem('userId');
                }
            }
            setLoading(false);
        };
        fetchUser();
    }, []);

    const login = async (vitId, password) => {
        const res = await api.post('/auth/login', { vitId, password });
        // Server now returns userId directly instead of JWT
        localStorage.setItem('userId', res.data.userId);
        
        // Fetch full user details after login using the new custom header
        const userRes = await api.get('/auth/me', {
            headers: { 'user-id': res.data.userId }
        });
        
        setUser(userRes.data);
        return userRes.data;
    };

    const register = async (userData) => {
        const res = await api.post('/auth/register', userData);
        // Automatically log in after registration
        localStorage.setItem('userId', res.data.userId);
        const userRes = await api.get('/auth/me', {
            headers: { 'user-id': res.data.userId }
        });
        setUser(userRes.data);
        return userRes.data;
    };

    const logout = () => {
        localStorage.removeItem('userId');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
