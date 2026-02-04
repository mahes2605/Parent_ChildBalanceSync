import { useState } from "react"
import Child1Balance from './Child1Balance'
import Child2Balance from './Child2Balance'

export default function ParentBalance(props) {
    const [Balance,SetBalance]=useState(100)
    const add100=()=>{
        SetBalance((prev)=>prev+100)
    }
    const remove100 =()=>{
        SetBalance((prev)=>prev-100)
    }


    return(
        <div className="Father">
         <h2 style={{color:'orange'}}>Father Balance</h2>
        <h3 style={{color:'green'}}>Avilable Balance:{Balance} </h3>
        <button  className='add' onClick={add100}>Add100</button>
        <button onClick={remove100}> Debit</button>
        
        
        <hr />
        <Child1Balance Balance={Balance} SetBalance={SetBalance}/>
     
        <hr  />

        <Child2Balance Balance={Balance} SetBalance={SetBalance}/>
        
        
        </div>
    )
};
