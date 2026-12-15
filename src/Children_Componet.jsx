import React from 'react';

const Children_Componet = ({text , children}) => {
    return (
        <div>
            <h1>Children_Componet</h1>
            <div>{text}</div>
            <div>{children}</div>
        </div>
    );
};

export default Children_Componet;

