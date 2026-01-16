
import './InputGroup.css';

const InputGroup = (props)=> {
    
return(
    props.options.map((option, index) => (
        <div className='input-group' key={index}>
          <input
          placeholder={`Option-${index + 1}`}
          value={option}
          onChange={(e) => props.onChangeHandler(index, e.target.value)}
        />
        </div>
         
      ))      
         
    );
}

export default InputGroup;