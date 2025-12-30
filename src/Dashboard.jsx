import { useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import axios from "axios";
import ParkedCar from "./ParkedCar.jsx";
import Navbar from "./Navbar.jsx";



function Dashboard() {
    const { token } = useAuth();
    const [parkedCars, setParkedCars] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Inside useEffect with token:", token);
        const fetchParkedCars = async () => {
            try {
                const response = await axios.get('http://localhost:8082/api/parking/active', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                // console.log("Parked Cars Data:", response.data);
                setParkedCars(response.data);
            } catch (err) {
                setError(err.message || 'Error fetching parked cars data');
            }
        };
        // if (token) {
        //     console.log("Fetching parked cars with token:", token);
        //     fetchParkedCars();
        // }
        fetchParkedCars();
    }, [token]);

    const handleDeleteParking = async (id) => {
        try {

            const response = await fetch(`http://localhost:8082/api/parking/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to leave parking spot.');
            }
            // Refresh the parked cars list after deletion
            setParkedCars(parkedCars.filter(car => car.id !== id));
        } catch (error) {
            console.error('Error leaving parking spot:', error);
        }
    }

    let parkedList = null;
   if(parkedCars) {
    console.log("Parked Cars:", parkedCars);
        parkedList = parkedCars.map((car, index) => (
        <div>
        <ParkedCar key={index} 
        id={car.id}
        vehicleNumber={car.vehicleNumber} 
        spot={car.parkingSpotId}
        />
        <button onClick={() => handleDeleteParking(car.id)}>Leave</button>
        </div>));
     console.log("Parked Cars List:", parkedList);
    }
    
    return (
        <>
           <Navbar />
            {error && <div style={{color: 'red'}}>Error: {error}</div>}
            {parkedList}
        </>
    );
}

export default Dashboard;