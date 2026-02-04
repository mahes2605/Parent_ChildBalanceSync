export default function Child1Balance({ Balance, SetBalance}) {
    const add50 = () =>{
        SetBalance((prev)=>prev+50);
    };
    const remove50 =()=>{
        SetBalance((prev)=>prev-50)
    }


    return(
        <>
        <h2 style={{color:'orange'}}>Child 1</h2>
        <h3 style={{color:'green'}}> Available Balance:{Balance}</h3>
        <button   className='add' onClick={add50}>Add50</button>
        <button onClick={remove50}> Debit</button>
        
        
        </>
    )
};
