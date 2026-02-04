export default function Child1Balance({Balance,SetBalance}) {
    const add30=()=>{
        SetBalance((prev)=>prev+30)
    }
    const remove20 =()=>{
        SetBalance((prev)=>prev-20)
    }


    return(
        <>
         <h2 style={{color:'orange'}}>Child 2</h2>
        <h3 style={{color:'green'}}>Available Balance:{Balance}</h3>
        <button    className='add' onClick={add30}>Add30</button>
        <button onClick={remove20}> Debit</button>
        
        
        </>
    )
};
