import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Login() {

    const [email, setEmail] = useState("");
    const [isValid, setIsValid] = useState(true);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [password, setPassword] = useState("");
    const [data, setData] = useState(null);
    const navigate = useNavigate(); 
    const { setAuthToken } = useAuth();

    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);
        setIsValid(emailRegex.test(value));
    };

    const handlePassword = (e) => {
        setPassword(e.target.value);
    }
    
    const handleSubmit = async (event) => {
    event.preventDefault(); // Prevent default form submission
    setError('');
    setMessage('');

    // Client-side validation
    if (!emailRegex.test(email)) {
      setError('Invalid email address format.');
      return;
    }

    // API call (handle submit)
    try {
      const response = await fetch('http://localhost:8082/api/auth/login', { // Replace with your actual API endpoint
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        // Handle server-side errors (e.g., email already exists)
        const errorData = await response.json();
        throw new Error(errorData.message || 'Something went wrong on the server.');
      }

      const data = await response.json();
      console.log('Login successful:', data);
      const token = data.token; // Adjust based on your API response structure
      console.log('Received token:', token);
      setAuthToken(token); // Store token in context
      setMessage('Login successful!');
      // Optional: Clear form field
      setEmail('');
      setPassword('');
      navigate('/dashboard');

    } catch (err) {
      setError(err.message);
    }
  };

    return (
        <form className="my-5" style={{width: "50%", margin: "auto"}}>
            <div className="form-group">
                <label>Email address</label>
                <input onChange={handleEmailChange} value={email} type="email" className="form-control" placeholder="Enter email" required/>
            </div>
            <>{!isValid && <p>Please enter a valid email address.</p>}</>
            <div className="form-group">
                <label>Password</label>
                <input onChange={handlePassword} type="password" className="form-control" placeholder="Password" required/>
            </div>
            <p></p>
            <button type="submit" className="btn btn-primary" onClick={handleSubmit}>Login</button>
            <p></p>
            <p>Are you a new User?</p>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/register-user')}>Register</button>
            {error && <p style={{color: 'red'}}>{error}</p>}
            {message && <p style={{color: 'green'}}>{message} </p>}

        </form>

    )
}

export default Login;