import './Input.css';
import { useState } from 'react';

function Input({ className, inputType, inputName, placeHolder, isIcon = false}) {
  const [inputData, setInputData] = useState('');

  const inputChange = (event) => {
    setInputData(event.target.value);
    console.log(inputData);
  }

  const addJournalItem = (event) => {
    event.preventDefault();

    const formData = new FormData();
    const formProps = Object.fromEntries(formData);
    console.log(formProps);
  }

  const renderIcon = () => {
    if (isIcon) {
      return (
        <img
          className="icon-search"
          src="/img/icons/icon-search.svg"
          width="24"
          height="24"
          alt="Иконка поиска"
        />
      );
    }
  }

  return (
    <>
      <p className="fields">
        {renderIcon()}
        <input
          className={className}
          type={inputType}
          name={inputName}
          onChange={inputChange}
          value={inputData}
          placeholder={placeHolder}
        />
      </p>
    </>
  );
}

export default Input;