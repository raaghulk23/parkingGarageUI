import React, {useState, useEffect, use} from 'react';
import {useAuth} from './AuthContext.jsx';
import axios from 'axios';
import Navbar from './Navbar.jsx';

function ParkCar() {
    const {token} = useAuth();
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [licensePlate, setLicensePlate] = useState('');
    const [floor, setFloor] = useState(''); 
    const [spotNumber, setSpotNumber] = useState('');
    const [registeredCars, setRegisteredCars] = useState([]);
    const [carId, setCarId] = useState(null);
    const [availableSpots, setAvailableSpots] = useState([]);
    const [filteredSpots, setFilteredSpots] = useState([]);

    const handleLicensePlate = (event) => {
        setLicensePlate(event.target.value);
    }

    const handleFloor = (event) => {
        console.log("Selected floor:", event.target.value);
        setFloor(event.target.value);
    }

    const handleSpotNumber = (event) => {
        setSpotNumber(event.target.value);
    }

    useEffect(() => {   
        // setFilteredSpots(availableSpots.filter(spot => spot.floor.toString() === floor).map(spot => ({spotNumber: spot.spotNumber})));
    setFilteredSpots(availableSpots.filter(spot => spot.floor.toString() === floor));
    }, [floor]);

    useEffect(() => {
        console.log("Inside useEffect with token:", token);
        const fetchRegisteredCars = async () => {
            try {
                const response = await axios.get('http://localhost:8082/api/cars', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setRegisteredCars(response.data);
            } catch (err) {
                setError(err.message || 'Error fetching parked cars data');
            }
        };
        fetchRegisteredCars();

        const fetchAvailableSpots = async () => {
            try {
                const response = await axios.get('http://localhost:8082/api/spot/available', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setAvailableSpots(response.data);
            } catch (err) {
                setError(err.message || 'Error fetching available spots data');
            }
        };
        fetchAvailableSpots();
    }, [token]);

    const uniqueFloors = [...new Set(availableSpots.map(spot => spot.floor))];

    const handleSubmit = async (event) => {
        event.preventDefault(); 
        setError('');
        setMessage('');
        try {
            console.log("Submitting with:", licensePlate);
            const response = await fetch('http://localhost:8082/api/parking', { 
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({ carId: licensePlate, floor: floor, spotNumber: spotNumber }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Something went wrong on the server.');
            }

            const data = await response.json();
            console.log('Car parked successfully:', data);
            setMessage('Car parked successfully!');
            setLicensePlate('');
            setFloor('');
            setSpotNumber('');

        } catch (error) {
            console.error('Error during parking the car:', error);
            setError(error.message || 'An unexpected error occurred.');
        }
    }

    return (
        <div>
        {registeredCars && availableSpots && (
        <>
        <Navbar />
        <form className="my-5" style={{width: "50%", margin: "auto"}}>
            <div className="form-group">
                <label>License Plate</label>
                <select value={licensePlate} onChange={handleLicensePlate} className="form-control" required>
                    <option value="" disabled>Select license plate</option>
                    {registeredCars.map((car) => (<option key={car.id} value={car.id}>{car.licensePlate}</option>))}
                </select>
            </div>
            <div className="form-group">
                <label>Floor</label>
                <select value={floor} onChange={handleFloor} className="form-control" required>
                    <option value="" disabled>Select floor</option>
                    {uniqueFloors.map((floor, index) => (<option key={index} value={floor}>{floor}</option>))}
                </select>
            </div>
            <div className="form-group">
                <label>Spot Number</label>
                <select value={spotNumber} onChange={handleSpotNumber} className="form-control" required>
                    <option value="" disabled>Select spot number</option>
                    {filteredSpots.map((spot) => (<option key={spot.spotNumber} value={spot.spotNumber}>{spot.spotNumber}</option>))}
                </select>
            </div>
            <p/>
            <button type="submit" className="btn btn-primary" onClick={handleSubmit}>Submit</button>
            {error && <p style={{color: 'red'}}>{error}</p>}
            {message && <p style={{color: 'green'}}>{message} </p>}

        </form>
        </>)}
        </div>
    );
}

export default ParkCar;