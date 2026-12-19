import React, { useState } from 'react';
import User_Info from './User_Info';

const InitialUsers = [
    {name : 'Kamran',age:27 , phone :'09160070798'},
    {name : 'Kiana',age:23 , phone :'09215451787'},
];

const Users_list = () => {
    const [users , setUsers]= useState(InitialUsers);
    
    const handle_delete = (name) =>{
        setUsers ((prevUser) =>{
            const newUser = prevUser.filter((user)=> user.name !== name);
            return newUser ;
        });
    }

    const [search , setSearch]=useState("");

    const searchBox = (char)=>{
        setSearch(char);
    };

    const filterUser = users.filter((user)=>user.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()))

    
    
    return (
        <div>
            <input type="text" data-bs-toggle='modal' className='btn btn-primary' value={search} onChange={(e)=> searchBox(e.target.value)} placeholder='Type To Search' />

            
            {filterUser.map((user)=>(
                <User_Info key={user.name} {...user} handle_delete={()=>handle_delete(user.name)} />
            ))}
        </div>
    );
};

export default Users_list;