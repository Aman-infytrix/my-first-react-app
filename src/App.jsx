import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function Card({ImageSrc, ImageAlt, title, taste, qty, price}){
  const [liked, setLiked] = useState(false);
  const [counter, setCounter] = useState(0);
  const counterHandler = ()=>{
    setCounter((prevCounter)=> prevCounter + 1);
  };
  const loveBtnHandler = ()=>{
  setLiked(!liked);
  }
  console.log(`rendered : ${title}`);
  return (<>
    <div className='cardContainer'>
      <img src={ImageSrc} alt={ImageAlt} />
      <div className='cardDetails'>
        <p>{title}</p>
        <p>Taste : {taste}</p>
        <p>Quantity : {qty} Kg</p>
        <p>price : {price}/Kg</p>
        <button onClick={loveBtnHandler}>{liked ? '❤️' : '🤍'}</button>
        <button onClick={counterHandler}>{counter}</button>
      </div>
    </div>
  </>)
}

function App() {
  return (
    <>
    <div className="cards">
    <Card ImageSrc="/public/apple.jpg" ImageAlt='apple' title="Apple Fruit " taste='sweet' qty="5" price="100"></Card>
      <Card ImageSrc="/public/cherry.jpg" ImageAlt='cherry' title="Cherry Fruit " taste='sweet' qty="5" price="100"></Card>
      <Card ImageSrc="/public/lemon.jpg" ImageAlt='lemon' title="Lemon Fruit " taste='sweet' qty="5" price="100"></Card>
      <Card ImageSrc="/public/dragonFruit.jpg" ImageAlt='dragonFruit' title="Dragonfruit Fruit " taste='sweet' qty="5" price="100"></Card>
      <Card ImageSrc="/public/strawberry.jpg" ImageAlt='strawberry' title="Strawberry Fruit " taste='sweet' qty="5" price="100"></Card>
    </div>
    </>
  )
}

export default App
