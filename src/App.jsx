import { useState } from "react";
import "./App.css";
import InputGroup from "./Components/InputGroup";
import QuestionInput from "./Components/QuestionInput";
import DecideButton from "./Components/DecideButton";



function App() {
const OPTION_COUNT = 4;
const emptyOptions = Array(OPTION_COUNT).fill('');
const [options,setOptions] = useState(emptyOptions);
const [Question,setQuestion] = useState('');
const [result, setResult] = useState('');



//Option Change Handler
 const changeHandler = (index, value) => {
    setOptions((pre) => {
      const updatedOptions = [...pre];
      updatedOptions[index] = value;
      //console.log(updatedOptions);
      return updatedOptions;
    });
    
  };
 
  // Qustion Change Handler 
const QuestionHandler = (value)=>{
  setQuestion(value);
}
  //Button Click Handler
 const clickHandler = ()=>
 {
  if
    (options.some(opt => !opt.trim())){
    alert("Please fill all value"); 
    return;
  }


 
const randomIndex = Math.floor(Math.random() * options.length);
const finalResult = options[randomIndex];
setResult(finalResult);
 }
 
 const clearAll = ()=>
 {
  setQuestion('');
  setOptions(emptyOptions);
  setResult('');
 }


 // Form Submit Hangler
const submitHandler = (event)=>
{
  event.preventDefault();
  //console.log(options);


}

  return (
    <form onSubmit={submitHandler}>
      <div className="MainContainer">
        <h1 className="app-title">Decision Maker App</h1>
        <p className="app-subtitle">
          Ask Question and give your options then click decide button
        </p>
        <QuestionInput option = {Question} onQtnChangeHanlder = {QuestionHandler}/>
        <InputGroup options = {options} onChangeHandler = {changeHandler}  />
        <div className="btnDiv">
          <DecideButton onClickHandler = {clickHandler}/>  
          <button className="btn" onClick={clearAll}>Clear</button> 
        </div>
        <label className='lblResult'>{result}</label>
      </div>
    </form>
  );
}

export default App;
