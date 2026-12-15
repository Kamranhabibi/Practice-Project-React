import React from 'react';
import { useState } from 'react';
import Children_Componet from './Children_Componet';

const State = () => {
    const [text , setText] = useState("hello");
    const changeText = ()=>{
        setText("Wellcome");
    };
    return (
        <div>
            <button className='btn btn-primary' onClick={changeText}>Click</button>
            <Children_Componet text = {text}>
                <p>CHILDERN</p>
            </Children_Componet>
        </div>
    );
};

export default State;