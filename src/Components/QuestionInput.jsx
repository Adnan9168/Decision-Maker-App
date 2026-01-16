import './InputGroup.css'

const QuestionInput = (props)=>
{
    return(           
            <div className='input-group'>
            <input
            value={props.option}
            placeholder='Ask Anything'
            onChange={(e)=> props.onQtnChangeHanlder(e.target.value)}
            />
            </div>
              
       
        
    )
}

export default QuestionInput;