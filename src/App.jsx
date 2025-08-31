import './App.css';
import { useState } from 'react';
import Button from './components/Button/Button';
import Paragraph from './components/Paragraph/Paragraph';
import Title from './components/Title/Title';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Form from './components/Form/Form';
import Input from './components/Input/Input';


function App() {
  const pageTitle = 'Курс по React от Ларичева';
  const pageDescription = 'Вспомогательный текст';

  const search = {
    title: 'Поиск',
    text: 'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.',
    button: 'Искать',
  };

  const auth = {
    title: 'Вход',
    text: '',
    button: 'Войти в профиль',
  }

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

        <Form className="form  form--search">
          <Input className="input" inputType="text" inputName="query" placeHolder="Введите название" isIcon={true} />
          <Button className="button  accent" btnName={search.button} onClick={() => { console.log('Жмакнули, чтобы найти!');}} />
        </Form>

        <Form className="form  form--auth">
          <Input className="input" inputType="text" inputName="auth" placeHolder="Ваше имя" />
          <Button className="button  accent2" btnName={auth.button} onClick={() => { console.log('Жмакнули, чтобы войти!');}} />
        </Form>

        {/* <Button btnName="Искать!!" onClick={() => { console.log('Жмакнули!');}} /> */}
      </Hero>

    </div>
  );
}

export default App;
