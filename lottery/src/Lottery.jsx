import { useState } from "react";
// import "./Lottery.css"
import { genTicket,sum } from "./helper";
import Ticket from "./Ticket";


function lottery({n,winningSum}) {
  let [ticket, setTicket] = useState(genTicket(n));
  let isWin =sum(ticket)===winningSum;

  let buyTicket=()=>{
    setTicket(genTicket(n));
  }
  return (
    <div>
      <h1>Lottery Game!</h1>
      <Ticket Ticket={ticket}/>
      
      <button onClick={buyTicket}>Buy New Ticket</button>
    
      <h3>{isWin && "congrat you won!"}</h3>
    </div>
  );
}

export default lottery;
