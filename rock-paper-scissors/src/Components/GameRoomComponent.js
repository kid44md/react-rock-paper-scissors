import { useRef, useState } from "react";

import Results from "./ResultsComponent";


var arrayOfChoice = ['rock', 'paper', 'scissors'];
export function GameRoom(){
    const [userChoice, setUserChoice] = useState('');
    const [playerImageChoice, setPlayerImageChoice] = useState('');
    const [computerImageChoice, setComputerImageChoice] = useState('');
    const [roundWinnerText, setRoundWinnerText] = useState('');
    const [status, setStatus] = useState('');
    const [error, setError] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [isChoiceSubmitted, setIsChoiceSubmitted] = useState(false);
    const [showNextRoundButton, setShowNextRoundButton] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [playerScore, setPlayerScore] = useState(0); 
    const [computerScore, setComputerScore] = useState(0);
    const playerScoreRef = useRef(0);
    const computerScoreRef = useRef(0);
    let computerChoice;
    
    

    function handleUserChoice(e){
        e.preventDefault();
        setError(false);
       
        if(!arrayOfChoice.includes(userChoice.toLowerCase())){
            setError(true);
            return;
        }
        setIsChoiceSubmitted(true);
        computerChoice = arrayOfChoice[Math.floor(Math.random() *  arrayOfChoice.length)];
        

        if(userChoice.toLowerCase() === computerChoice){
        setPlayerImageChoice('images/' + userChoice.toLowerCase() + '.png');
        setComputerImageChoice('images/' + computerChoice +'.png');
        checkGoal();
        setShowResult(true);
        setRoundWinnerText("It's a tie"); 
        }else if((userChoice.toLowerCase() === 'rock' && computerChoice === 'scissors')
        ||(userChoice.toLowerCase() === 'scissors' && computerChoice === 'paper')
        ||(userChoice.toLowerCase() === 'paper' && computerChoice === 'rock')){
        setPlayerImageChoice('images/' + userChoice.toLowerCase() + '.png');
        setComputerImageChoice('images/' + computerChoice +'.png');
        processScore('player');
        checkGoal();
        setShowResult(true);
        }else{
        setPlayerImageChoice('images/' + userChoice.toLowerCase() + '.png');
        setComputerImageChoice('images/' + computerChoice +'.png');
        processScore('computer');
        checkGoal();
        setShowResult(true);
        }
    }


    function handleTextChange(e){
        setUserChoice(e.target.value)
    }
   
    // check to see if either the player or computer has reach the goal of 3 wins
    function checkGoal(){
        if(playerScoreRef.current == 3){
        //set a status
        setStatus('player');
        setGameOver(true);
        }else if(computerScoreRef.current == 3){
        //set a status    
        setStatus('computer');
        setGameOver(true);
        }else{
        //show next round button
        setShowNextRoundButton(true);
        }
    }

    function handleRestartGame(){
        setUserChoice('');
        setPlayerScore(0);
        setComputerScore(0);
        playerScoreRef.current = 0;
        computerScoreRef.current = 0;
        setShowResult(false);
        setIsChoiceSubmitted(false);
        setGameOver(false);
    }

    // handle who won each round and give the text of who won the round
    function processScore(roundWinner){
        if(roundWinner == 'player'){
            setPlayerScore(playerScore + 1);
            playerScoreRef.current += 1;
            setRoundWinnerText("Player wins, computer loses");
        }else{
            setComputerScore(computerScore + 1); 
            computerScoreRef.current += 1;
            setRoundWinnerText("Computer wins, player loses");
        }
    }

    function handleNextRound(){
        setUserChoice('');
        setShowResult(false);
        setIsChoiceSubmitted(false);
        setShowNextRoundButton(false);
    }

    return (
        <>
       <div>
        <h3 style={{textAlign:'center'}}>Goal: First to 3 wins is the winner</h3>
       </div>
        <div>
            <form>
                <label>Pick: Paper, Rock, or Scissors </label>
                <br></br>
                <input type="text" placeholder="Rock, Paper, or Scissors" onChange={handleTextChange} value={userChoice}></input> 
                {error && <p style={{color:'red'
                }}>Error, your choice is not available</p>}
                <br></br>
                <button onClick={handleUserChoice} disabled={isChoiceSubmitted}>Submit Your Choice</button>
            </form>
        </div>
        <div>
        <p><strong>player score:{playerScore}</strong></p>
        <br></br>
        <p><strong>computer score:{computerScore}</strong></p>
        </div>
        {!showResult && <div style={{display:
            "flex", 
            justifyContent:"space-between"
        }}>
            <div> 
                <h3>Player Choice</h3>
                <img style={{height:'300px', width:'300px'}} src="images/questionmark.png"></img>
                
            </div>
              <div>
                <h3>Computer Choice</h3>
                 <img style={{height:'300px', width:'300px'}} src="images/questionmark.png"></img></div>
            </div>}
              {showNextRoundButton && <div style={{textAlign:"center"}}>
               
                <button  onClick={handleNextRound}>Next Round</button>
            </div>}
            {gameOver && <div style={{textAlign:"center"}}>
                <button  onClick={handleRestartGame}>Restart Game</button>
            </div> }

            {/* if the showResult is true, it will show the component with has a 
            four props.
            -player's choice
            -computer's choice 
            -resultText - who won the round
            -Status - who reached the goal first

            */}
        {showResult && 
        <Results playerimg={playerImageChoice} 
        computerimg={computerImageChoice} resultText={roundWinnerText} Status={status}/>}
        
        </>
            
        
    );
}