import { Link } from 'react-router-dom';

function Navbar() { 
    return (        
        <>
            <div>
                <nav className="navbar navbar-expand-lg navbar-light bg-light">
                    <Link className="navbar-brand" to="/dashboard">Parking Garage Home</Link>
                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item active">
                                <Link className="nav-link" to="/registered-cars">Registered Cars </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/register-car">Register a Car</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/park-a-car">Park a Car</Link>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </>

    );
}

export default Navbar;