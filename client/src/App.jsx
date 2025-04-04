import {BrowserRouter, Routes, Route} from 'react-router-dom';

import Login from './views/pages/login/login.jsx';
import Home from './views/pages/home/home.jsx';
import './App.css';

const App = () => {
  
  return (
    <div className='App'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login/>} />
          <Route path='/home' element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
