import React , {useState}from 'react';
import User_Componet from './User_Componet';
import Guest_Componet from './Guest_Componet';


const Login_Componet = () => {
    const [isLogined , setIsLogined] = useState(false);
    return (
        <div>
            <button className='btn btn-primary' onClick={() => setIsLogined(!isLogined)}>
                {isLogined ? "Logout" : "Login"}
            </button>
            {isLogined ? <User_Componet /> : <Guest_Componet />}
        </div>
    );
};

export default Login_Componet;