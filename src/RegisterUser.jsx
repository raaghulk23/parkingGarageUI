import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

function RegisterUser() {
    const [email, setEmail] = useState('');
    const [isValid, setIsValid] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [password, setPassword] = useState("");
    const navigate = useNavigate(); 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handlePassword = (e) => {
        setPassword(e.target.value);
    }
    const handleConfirmPassword = (e) => {
        setConfirmPassword(e.target.value);
        if (e.target.value !== password) {
            setError('Passwords do not match.');
        } else {
            setError('');
        }
    }
    const handleFirstName = (e) => {
        setFirstName(e.target.value);
    }
    const handleLastName = (e) => {
        setLastName(e.target.value);
    }
    
    const handleSubmit = async (event) => {
        event.preventDefault(); 
        setError('');
        setMessage('');

        if (!emailRegex.test(email)) {
          setError('Invalid email address format.');
          return;
        }

        try {
          const response = await fetch('http://localhost:8082/api/auth/register', { 
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, firstName, lastName, password }),
          });

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Registration failed'); 
          }

          const data = await response.json();
          console.log('Registration successful:', data.message);
          setMessage('Registration successful! Please log in.');
          setEmail('');
          setPassword('');
        } catch (error) {
          setError(error.message);
        }
    }
     
    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);
        setIsValid(emailRegex.test(value));
    }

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
            <div className="form-group">
                <label>Confirm Password</label>
                <input onChange={handleConfirmPassword} type="password" className="form-control" placeholder="Confirm Password" required/>
            </div>
            <div className="form-group">
                <label>First Name</label>
                <input onChange={handleFirstName} type="text" className="form-control" placeholder="First Name" required/>
            </div>
            <div className="form-group">
                <label>Last Name</label>
                <input onChange={handleLastName} type="text" className="form-control" placeholder="Last Name" required/>
            </div>
            <p></p>
            <button type="submit" className="btn btn-primary" onClick={handleSubmit}>Register</button>
            {error && <p style={{color: 'red'}}>{error}</p>}
            {message && <p style={{color: 'green'}}>{message} </p>}

        </form>
    )
}

export default RegisterUser;