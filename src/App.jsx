import React, { useEffect, useState } from 'react'
import { GameHeader } from './components/GameHeader'
import { Card } from './components/Card';

const cardValues=[
  "🥥",
  "🥝",
  "🫐",
  "🍓",
  "🍒",
  "🍑",
  "🍈",
  "🍇",
 "🥥",
  "🥝",
  "🫐",
  "🍓",
  "🍒",
  "🍑",
  "🍈",
  "🍇"

];


const App = () => {
  const[cards,setCard]=useState([])
  const[flippedCards,setFlipCards]=useState([]);
  const[matchedCards,setmatchedCards]=useState([]);
  const[move,setMoves]=useState(0)
  const[score,setScore]=useState(0)

  const shuffleArray=(array)=>{
    const shuffled=[...array];
    for(let i=shuffled.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
    }
    return shuffled;
  };
  

  const initializeGame=()=>{
    //suffel the card
    const shuffled= shuffleArray(cardValues)



    const finalCards =shuffled.map((value,index)=>({
      id:index,
      value,
      isFlipped:false,
      isMatched:false,

    }))
    setCard(finalCards) 
    setScore(0);
    setMoves(0);
    setmatchedCards([])
    setFlipCards([]);
   
    

  }
   useEffect(() => {
      initializeGame();
    
      
    }, [])
    const handelCardClick=(card)=>{
      //dont allow card flip if already fliped, matched
      if(card.isFlipped ||card.isMatched) {
        return;
      }
      //update card flipped state
      const newCards=cards.map((c)=>{
        if(c.id===card.id){
           return{...c,isFlipped:true};
      } else{
        return c;
      }  
      });
      setCard(newCards);

      const newFlippedcard=[...flippedCards,card.id]
      setFlipCards(newFlippedcard)
      //check match if two card is flipped
      if(flippedCards.length===1){
        const firstCard=cards[flippedCards[0]];
        if (firstCard.value===card.value){
          setTimeout(()=>{
             setmatchedCards((prev)=>[...prev,firstCard.id,card.id]);
           



        setCard((prev)=> 
          prev.map((c)=>{
        if(c.id===card.id ||c.id===firstCard.id ){
           return{...c,isMatched:true};

      } else{
        return c;
      } 
     
      })
    );
         setFlipCards([]);

          },500)
          setScore((prev)=>prev+1)

         

        }else{
          //flip back card 1,card2
           setTimeout(()=>{
             const FlippedBackCard=newCards.map((c)=>{
            if (newFlippedcard.includes(c.id)||c.id===card.id){
            return{...c,isFlipped:false}
            }else{
            return c;
            }
           
         })
            setCard(FlippedBackCard)
           setFlipCards([]);
             

           },1000)
           
          
          
        }
      }
      setMoves((prev)=>prev+1);


        

    };
  return (
    <div className='app'>
      <GameHeader score={score} move={move} onReset={initializeGame} />
      <div className="cards-grid">
        {cards.map((cards)=>(
          <Card card={cards } onClick={handelCardClick}/>

        ))}
      </div>

      
    </div>
  )
}


export default App
