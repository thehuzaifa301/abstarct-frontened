import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
const Login = ({ login, setLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate()
    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            return alert('Please fill all fields');
        }
        try {
            const settledata = localStorage.setItem('data', JSON.stringify({ email, password }));
            const checkdata = JSON.parse(localStorage.getItem('data'));
            if (checkdata) {
                if (checkdata.email === 'abstractdesign@gmail.com' && checkdata.password === 'abstract123')
                    { alert('Login Successful') 
                        setLogin('true') }
                else { alert('Invalid Credentials') && localStorage.clear('data'); }
            }
        } catch (error) {
            console.log('Login failed:', error.response?.data?.msg || error.message);
            alert(error.response?.data?.msg || 'Login failed');
        }
    };
    if(login === true){
        navigate('/')
    }
    return (
        <div className="w-full max-w-sm mx-auto mt-10 bg-white p-8 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-6 text-blue-400 text-center">Login</h2>
            <form onSubmit={handleLogin} className="space-y-4">
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-2 border-2   border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full px-4 py-2 border-2 border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit" className="w-full bg-blue-400 hover:bg-black  text-white py-2 rounded">
                    Login
                </button>
            </form>

        </div>
    );
};

export default Login;

