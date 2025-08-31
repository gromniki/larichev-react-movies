import { useState } from 'react';
import './Form.css';
import Input from '../Input/Input';
import Button from '../Button/Button';


function Form({ btnName, children, className }) {
  const [inputData, setInputData] = useState('');

  const inputChange = (event) => {
    setInputData(event.target.value);
    console.log(inputData);
  }

  const addJournalItem = (evt) => {
    evt.preventDefault();

    const formData = new FormData();
    const formProps = Object.fromEntries(formData);
    console.log(formProps);
  }

  return (
    <form className={className} onSubmit={addJournalItem}>
      {children}
    </form>
  );
}

export default Form;
