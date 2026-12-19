import React, { useEffect, useState } from 'react';



const Time = () => {
    const [time , setTime] =useState(new Date());

    useEffect(()=> {
        const timer = setInterval(()=>{
            setTime(new Date());

        },1000);
        return ()=> clearInterval(timer);
    },[]);
    return (
        <div>
            Kamran Practice {new Date().toLocaleTimeString()}
        </div>
    );
};

export default Time;