import PropTypes from 'prop-types';
import axios from 'axios';
import { use } from 'react';
import { useAuth } from './AuthContext.jsx';

function ParkedCar(props) {

    return (props.spot &&
        <div className="card m-2" style={{ width: '18rem' }}>
            <div className="card-body">
                <h5 className="card-title">Spot {props.spot}</h5>
                <h5 className="card-title">ParkingSession Id {props.id}</h5>
                <p className="card-text">Vehicle Number: {props.vehicleNumber}</p>
            </div>
        </div>
    );
}

export default ParkedCar;