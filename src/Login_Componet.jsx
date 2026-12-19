import React , {useState}from 'react';
import User_Componet from './User_Componet';
import Guest_Componet from './Guest_Componet';
import "./User_Info.css";
import "./Guest.css";
import "./Time";
import Time from './Time';

const HeaderStyle =
 {
  width:'100%',
  marginBottom:'30px',
  padding:'15px 20px',
  background:'liner-gradient(to right,#6c5c37 ,#a29bfe)',
  borderRadius:'0 0 15px 15px',
  boxShadow:'0 5px 20px rgba(108, 92, 231, 0.3)',
  color:'white',
  fontWeight:'bold',
  fontSize:'18px',
  display:'flex',
  justifyContent:'space-between',
  alignItems:'center',
  position:'sticky',
  top:'0',
  zIndex:'100'
};

const DivStyle = {
  display: 'flex',
  color:'red',
  alignItems: 'center',
  gap: '10px'
};

const SectionStyle = {
  width: '36px',
  height: '36px',
  backgroundColor: 'white',
  borderRadius: '50%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  color: '#6c5ce7',
  fontWeight: 'bold',
  fontSize: '20px',
  boxShadow: '0 3px 6px rgba(0, 0, 0, 0.2)'
};





const Login_Componet = () => {
    const [isLogined , setIsLogined] = useState(false);
    const ButtonStyle = {
      background: isLogined ? 
      'linear-gradient(to right, #FF6B6B, #FF8E8E)' : 
      'linear-gradient(to right, #00b894, #55efc4)',
      padding: '10px 25px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)'
      };
    return (

        <div className='app-container'>
            <div className='app-background'></div>
            <header style={HeaderStyle}>
              <div style={DivStyle}>
                <div style={SectionStyle}>
                  K
                </div>
                <span style={DivStyle}><Time /></span>
              </div>

              


              <button
              className={`toggle-btn ${isLogined ? 'logout' : 'login'}`} 
              onClick={() => setIsLogined(!isLogined)}
              style={ButtonStyle}
              >
              {isLogined ? "Logout" : "Login"}
              </button>

            </header>
            
        
            <div className="app-content">
            {isLogined ? <User_Componet /> : <Guest_Componet/>}
            </div>
        </div>
    );
};

export default Login_Componet;