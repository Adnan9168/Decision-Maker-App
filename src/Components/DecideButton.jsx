
import './DecideButton.css';

const DecideButton = (props)=>
{
    return(
        <button className='btn' onClick={props.onClickHandler}>Decide</button>
    )

}

export default DecideButton;