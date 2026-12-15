import React, { useEffect, useState } from 'react';
import "./User_Info.css";
import "./Guest.css";


const User_Componet = () => {

    const [age , setAge] = useState(20);
    
    useEffect(()=>{
        //Mount
        alert("Fuck You");

        const handleClick =()=>{
            alert('clicl11228');
        };

        const element = document.getElementById('age');
        element?.addEventListener('click',handleClick);


        //UnMount
        return ()=>{
            alert("See You Again");
            element?.removeEventListener('click',handleClick);
        };
    },[]);



    
    //Updating
    useEffect(()=>{

        if (age === 30){
            alert("Age You = 30");    
        }
    },[age]);
    
    return (
        <div className='user-container'>
            
            <h1 className='user-title'>UserComponet</h1>
            <button className='user-btn'  onClick={()=> setAge((prev)=> prev +1)}>
                Change Age

            </button>
            <ul className='user-info'>
                <li>Name: Kamran</li>
                <li>Age: <span className='user-age'>{age}</span></li>
                <li>Email: Kamranehabibi@Gmail.com</li>
            </ul>
            
            
        </div>
    );
};

export default User_Componet;