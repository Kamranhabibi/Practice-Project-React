import React from 'react';

const Cars = (props) => {
    return (
        <div className='car-info'>
            <h2>Car's Information</h2>
            <ul>
                <li><strong>Company</strong>Bens</li>{props.company}
                <li><strong>Color</strong>Metelic</li>{props.color}
                <li><strong>Model</strong>S500</li>{props.model}
                <li><strong>Price</strong>12000$</li>{props.price}
            </ul>
        </div>
    );
};

export default Cars;