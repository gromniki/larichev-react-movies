import { useState } from 'react';
import './SearchForm.css';
import Button from '../Button/Button';

function SearchForm({ btnName, children }) {
  const [inputData, setInputData] = useState('');

  const inputChange = (event) => {
    setInputData(event.target.value);
    console.log(setInputData);
  }



















  // const [inputData, setInputData] = useState('');

  // const inputChange = (event) => {
  //   setInputData(event.target.value);
  //   console.log(inputData);
  // }

  const addJournalItem = (evt) => {
    evt.preventDefault();

    const formData = new FormData();
    const formProps = Object.fromEntries(formData);
    console.log(formProps);
  }

  return (
    <form className="form  form--search" onSubmit={addJournalItem}>
      
      <input type="text" className="input" name="query" onChange={inputChange} value={inputData} />
      
      <Button btnName="Найти!" onClick={() => { console.log('Жмакнули!');}} />
      {children}
    </form>
  );
}

export default SearchForm;
