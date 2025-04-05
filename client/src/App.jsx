import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './views/pages/Home/Home';

const App = () => {
  return (
    <div className='App'>
      <BrowserRouter>
        <Routes>
          <Route exact path='/' element={<Home />}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;