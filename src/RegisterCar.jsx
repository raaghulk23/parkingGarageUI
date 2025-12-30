import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import axios from 'axios';
import Navbar from './Navbar';

function RegisterCar() {
    const {token} = useAuth();
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [licensePlate, setLicensePlate] = useState('');
    const [make, setMake] = useState('');
    const [color, setColor] = useState('');

    const handleLicensePlate = (event) => {
        setLicensePlate(event.target.value);
    }

    const handleMake = (event) => {
        setMake(event.target.value);
    }

    const handleColor = (event) => {
        setColor(event.target.value);
    }

    const handleSubmit = async (event) => {
        event.preventDefault(); 
        setError('');
        setMessage('');
        try {
          const response = await fetch('http://localhost:8082/api/cars', { 
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({ licensePlate: licensePlate, make: make, color: color }),
          });
    
          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Something went wrong on the server.');
          }
    
          const data = await response.json();
          console.log('Car registration successful:', data);
          setMessage('Car registered successfully!');
          setLicensePlate('');
          setMake('');
          setColor('');
    
        } catch (error) {
          console.error('Error during car registration:', error);
          setError(error.message || 'An unexpected error occurred.');
        }
      }

    return (
        <>
        <Navbar />
        <form className="my-5" style={{width: "50%", margin: "auto"}}>
            <div className="form-group">
                <label>License Plate</label>
                <input onChange={handleLicensePlate} type="text" className="form-control" placeholder="Enter license plate" required/>
            </div>
            <div className="form-group">
                <label>Make</label>
                <input onChange={handleMake} type="text" className="form-control" placeholder="Enter make" required/>
            </div>
            <div className="form-group">
                <label>Color</label>
                <input onChange={handleColor} type="text" className="form-control" placeholder="Enter color" required/>
            </div>
            <button type="submit" className="btn btn-primary" onClick={handleSubmit}>Submit</button>
            {error && <p style={{color: 'red'}}>{error}</p>}
            {message && <p style={{color: 'green'}}>{message} </p>}

        </form>
        </>
    );
    }       

export default RegisterCar;