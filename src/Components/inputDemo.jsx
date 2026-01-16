import { useState } from 'react';
import './InputGroup.css';

const InputGroup = () => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [error, setError] = useState('');

  const changeHandler = (index, value) => {
    setOptions((prev) => {
      const updatedOptions = [...prev];
      updatedOptions[index] = value;
      return updatedOptions;
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    // Validation
    if (!question.trim()) {
      setError('Question is required');
      return;
    }

    if (options.some((opt) => !opt.trim())) {
      setError('All options must be filled');
      return;
    }

    setError('');

    // Final clean object
    const formData = {
      question,
      options,
    };

    console.log('Submitted Data:', formData);

    // Optional reset
    setQuestion('');
    setOptions(['', '', '', '']);
  };

  return (
    <form className="input-group" onSubmit={submitHandler}>
      <input
        placeholder="Ask anything"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      {options.map((option, index) => (
        <div>
             <input
          key={index}
          placeholder={`Option-${index + 1}`}
          value={option}
          onChange={(e) => changeHandler(index, e.target.value)}
        />
        <input
          key={index}
          placeholder={`Option-${index + 1}`}
          value={option}
          onChange={(e) => changeHandler(index, e.target.value)}
        />
        </div>
       
      ))}

      {error && <p className="error">{error}</p>}

      <button type="submit">Submit</button>
    </form>
  );
};

export default InputGroup;
