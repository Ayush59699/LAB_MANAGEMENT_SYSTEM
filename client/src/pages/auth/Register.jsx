import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

const DEPARTMENTS = [
    "SITE (School of Information Technology \u0026 Engineering)",
    "SCOPE (School of Computer Science \u0026 Engineering)",
    "SELECT (School of Electrical Engineering)",
    "SENSE (School of Electronics Engineering)",
    "VITS (VIT School of Design)",
    "HOT (School of Hotel Management)"
];

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        vitId: '',
        email: '',
        department: '',
        password: '',
        confirmPassword: ''
    });
    const { register } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            return toast.error("Passwords do not match");
        }

        setLoading(true);
        try {
            await register({
                name: formData.name,
                vitId: formData.vitId,
                email: formData.email,
                department: formData.department,
                password: formData.password,
                role: 'student'
            });
            toast.success('Registration successful! Welcome to LMS.');
            navigate('/student/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.msg || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden p-4">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl opacity-50"></div>

            <div className="max-w-xl w-full relative z-10 scale-95 md:scale-100">
                <div className="bg-white/70 backdrop-blur-2xl rounded-[3rem] shadow-2xl shadow-blue-900/10 border border-white p-8 md:p-12">
                    <div className="text-center mb-10">
                        <div className="inline-block px-4 py-1.5 bg-blue-50 rounded-full text-blue-600 text-[10px] font-black uppercase tracking-widest mb-4">
                            New Member Registration
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Join the <span className="text-blue-600">LMS</span> Community</h2>
                        <p className="text-slate-500 mt-3 font-medium">Create your student account to start booking lab slots.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Full Name</label>
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    placeholder="Enter full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-bold text-slate-700"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">VIT Registration ID</label>
                                <input
                                    name="vitId"
                                    type="text"
                                    required
                                    placeholder="e.g. 21BCE0001"
                                    value={formData.vitId}
                                    onChange={handleChange}
                                    className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-bold text-slate-700"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">University Email Address</label>
                            <input
                                name="email"
                                type="email"
                                required
                                placeholder="name.surname202X@vit.ac.in"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-bold text-slate-700"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Affiliated Department</label>
                            <select
                                name="department"
                                required
                                value={formData.department}
                                onChange={handleChange}
                                className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-bold text-slate-700 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M5%207L10%2012L15%207%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E')] bg-[length:20px_20px] bg-[right_1.25rem_center] bg-no-repeat"
                            >
                                <option value="" disabled>Select Department</option>
                                {DEPARTMENTS.map(dept => (
                                    <option key={dept} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Create Password</label>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    placeholder="Min 6 characters"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-bold text-slate-700"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Confirm Password</label>
                                <input
                                    name="confirmPassword"
                                    type="password"
                                    required
                                    placeholder="Re-enter password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-bold text-slate-700"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-slate-200 hover:bg-blue-600 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100 mt-4"
                        >
                            {loading ? 'Processing Registration...' : 'Complete Sign Up'}
                        </button>

                        <div className="text-center mt-8">
                            <p className="text-slate-500 font-bold text-sm">
                                Already have an account?{' '}
                                <Link to="/" className="text-blue-600 hover:text-blue-700 underline underline-offset-4">
                                    Sign In here
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
