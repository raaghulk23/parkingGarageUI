import React, { useEffect, useState } from 'react';
import { useAuth } from './AuthContext.jsx';
import axios from 'axios';
import Navbar from './Navbar.jsx';

function RegisteredCars() {
    const { token } = useAuth();
    const [registeredCars, setRegisteredCars] = useState(null);
    const [error, setError] = useState(null);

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
    }, [token]);

    const handleDelete = async (carId) => {
      try {
          console.log("Deleting car with ID:", carId);
          const response = await axios.delete(`http://localhost:8082/api/cars/${carId}`, {
              headers: {
                'Authorization': `Bearer ${token}`
              }
          });
          console.log("Delete response:", response);
          if (response.status !== 200) {
              const errorData = await response.data;
              throw new Error(errorData.message || 'Failed to delete the car.');
          }
          // Refresh the registered cars list after deletion
          console.log("Car deleted successfully:", carId);
          console.log("Current registered cars before deletion:", registeredCars);
          setRegisteredCars(registeredCars.filter(car => car.id !== carId));
      } catch (error) {
          console.error('Error deleting the car:', error);
      }
    }

  return (
   <>
    <Navbar />
    <div className="container">
      <h2 className="my-4">Registered Cars</h2>
      {error && <p style={{color: 'red'}}>{error}</p>}
      {registeredCars ? (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Car ID</th>
              <th>Vehicle Number</th>
              <th>Make</th>
              <th>Color</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {registeredCars.map((car) => (
              <tr key={car.id}>
                <td>{car.id}</td>
                <td>{car.licensePlate}</td>
                <td>{car.make}</td>
                <td>{car.color}</td>
                <td><button onClick={() => handleDelete(car.id)} className="btn btn-sm btn-warning">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Loading registered cars...</p>
      )}
    </div>
   </>
  );
}

export default RegisteredCars;