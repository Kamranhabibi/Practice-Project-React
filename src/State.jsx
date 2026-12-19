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

                <h1 className="bg-green-400">
                    Hello world!!!!!
                </h1>
            <button type='button' className='btn-primary' data-bs-toggle='model'
            data-bs-target='#exempleModdal'
            onClick={changeText}>Click</button>
            <Children_Componet text = {text}>
                <p className={{}}>CHILDERN</p> 
            </Children_Componet>
        </div>
    );
};

export default State;