export default function Results({playerimg, computerimg, resultText, Status}){
/* based on the status 
if status -> player - it means player reached the goal 
if status -> computer - it means computer reached the goal
if status -> '' nobody reached the goal -> use default temple that showed who won the round
*/
if(Status === 'player'){
    return (<>
    <div>
         <p style={{textAlign:"center"}}><strong>Player has reached 3 wins. Player is the winner!!!</strong></p>
       </div>
     <div style={{display:"flex", justifyContent:"space-between"}}>
            <div>
             <h4>Player Choice</h4>
             <img style={{height:'400px', width:'400px'}} src={playerimg}></img>
            </div>
            <div>
             <h4>Computer Choice</h4>
             <img style={{height:'400px', width:'400px'}} src={computerimg}></img>
            </div>
        </div>
    </>)
}else if (Status === 'computer'){
return (<>
    <div>
         <p style={{textAlign:"center"}}><strong>Computer has reached 3 wins. Computer is the winner!!!</strong></p>
       </div>
     <div style={{display:"flex", justifyContent:"space-between"}}>
            <div>
             <h4>Player Choice</h4>
             <img style={{height:'400px', width:'400px'}} src={playerimg}></img>
            </div>
            <div>
             <h4>Computer Choice</h4>
             <img style={{height:'400px', width:'400px'}} src={computerimg}></img>
            </div>
        </div>
    </>)
}

    return(
        <>
       <div>
         <p style={{textAlign:"center"}}><strong>{resultText}</strong></p>
       </div>
        <div style={{display:"flex", justifyContent:"space-between"}}>
            <div>
             <h4>Player Choice</h4>
             <img style={{height:'400px', width:'400px'}} src={playerimg}></img>
            </div>
            <div>
             <h4>Computer Choice</h4>
             <img style={{height:'400px', width:'400px'}} src={computerimg}></img>
            </div>
        </div>
        </>
    )
}