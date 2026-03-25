import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom"; 

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [pass,setPass] = useState('');
    const handleLogin = () => {
        const loginRes = adminLogin(email, pass);
        if (loginRes == "Login success") {
            // Redirect to dashboard
            navigate('/admin/AdminDashboard');
        } else {
            alert('Login failed: ' + loginRes.message);
        }
        
    };

    return (
       <>
            <h1>Admin Login</h1>
            <form onSubmit={handleLogin}>
                <div>
                    <label>Email:</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                    <label>Password:</label>
                    <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
                </div>
                <button type="submit">Login</button>
            </form>
        </>
    );
}