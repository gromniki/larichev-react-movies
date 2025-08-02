import './App.css';
import { useState } from 'react';
import Button from './components/Button/Button';
import Paragraph from './components/Paragraph/Paragraph';
import Title from './components/Title/Title';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import SearchForm from './components/SearchForm/SearchForm';


function App() {
  const pageTitle = 'Курс по React от Ларичева';
  const pageDescription = 'Вспомогательный текст';

  const search = {
    title: 'Поиск',
    text: 'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.',
    button: 'Искать',
  };

  const [inputData, setInputData] = useState('');

  const inputChange = (event) => {
    setInputData(event.target.value);
    console.log(inputData);
  }

  return (
    <div className='app'>

      <Header/>

      <Hero>
        <Title title={search.title}/>
        <Paragraph paragraph={search.text} size={16}/>

        <SearchForm>
          <Button btnName={search.button}/>
        </SearchForm>
        
        
      </Hero>

    </div>
  );
}

export default App;
