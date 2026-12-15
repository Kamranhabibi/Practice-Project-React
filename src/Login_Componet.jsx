import React , {useState}from 'react';
import User_Componet from './User_Componet';
import Guest_Componet from './Guest_Componet';
import "./User_Info.css";
import "./Guest.css";


const Login_Componet = () => {
    const [isLogined , setIsLogined] = useState(false);
    return (
        <div className='app-container'>
            <div className='app-background'></div>
            <div className='nav-bar'>
            <button 
          className={`toggle-btn ${isLogined ? 'logout' : 'login'}`} 
          onClick={() => setIsLogined(!isLogined)}
        >
          {isLogined ? "Logout" : "Login"}
        </button>
        </div>
            
            
            <div className="app-content">
            {isLogined ? <User_Componet /> : <Guest_Componet/>}
        </div>
        </div>
    );
};

export default Login_Componet;