import  Application from'./Aplication';
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Cars from './Cars.jsx'
import State from './State.jsx'
import Children_Componet from './Children_Componet.jsx'
import User_Info from './User_Info.jsx'
import Users_list from './Users_list.jsx'
import Login_Componet from './Login_Componet.jsx'
// import Counter from './Counter.jsx'


function App() {
  

  return (
    <>


    <section><div><Application /></div></section>
    
    
    {/* <section><div> <Counter></Counter> <hr></hr></div></section> */}
    
    
    
    <section><div><Login_Componet></Login_Componet></div></section>
    
    <hr></hr>

    <section><div><State/> <hr></hr></div></section>

    <section><div><Users_list /></div></section>
    <hr></hr>
    <section>
    <div>
        <Cars company="Bens" model="S500" color="Metalic" price="12500$"/>
        <Cars company="Toyota" model="Camry" color="Red" price="9500$"/>
        <Cars company="Honda" model="Acord" color="Green" price="7000$"/>
    </div>
    </section>
      <hr />
    
      
    
    </>
  )
}

export default App;
