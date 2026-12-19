import React from 'react';

const User_Info = ({name , age , phone , handle_delete}) => {

const handle_change =(edit)=>{
    console.log(edit.target.value)
}

    return (
        <div className='app-container'>
            
            <ul>
                <li>Name: {name}</li>
                <li>Age: {age}</li>
                <li>Phone: {phone}</li>
                 <li>
                 <button onClick={handle_delete} type="button" class="btn btn-danger">Delete</button>
                 <input onChange={handle_change} type="text" class="btn btn-secondary" placeholder='wright text'/>
                 
                 </li>
                
            </ul>
        </div>
    );
};

export default User_Info;