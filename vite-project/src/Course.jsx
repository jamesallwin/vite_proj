import { useState } from "react";

const Course=(props)=>{

    const[purchase,setPurchase]=useState(false);
    const[offer,setOffer]=useState(props.price)
    const clickeve=(discount)=>{
        console.log(props.name,"purchased in",discount,"% discount");
        setPurchase(true);
        setOffer(offer-discount);
        console.log(purchase);
        
    }
     return(
        <>
        <div className='card'>
            <img src={props.img} alt="HTML img"/>
            <h3>{props.name}</h3>
            <p>{props.title}</p>
            <p>{offer}</p>
            <button onClick={()=>{clickeve(10)}}>CLK OFFER</button>
            <button onClick={()=>props.delete(props.id)}>DELETE</button>
            <p>{purchase ? "already purchased" :"get it now"}</p>
        </div>
        </>
    );
   
};
export default Course