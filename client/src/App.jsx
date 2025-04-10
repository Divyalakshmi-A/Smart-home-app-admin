import {BrowserRouter, Routes, Route, Navigate, Outlet} from 'react-router-dom';

import Login from './views/pages/login/login.jsx';
import Home from './views/pages/home/home.jsx';

import './App.css';

const App = () => {

  const SessionRoute = () => {
    const token = localStorage.getItem ('token');
    return token ? <Outlet /> : <Navigate to='/login' replace />;
  };
  
  return (
    <div className='App'>
      <BrowserRouter>
        <Routes>

          <Route element={<SessionRoute />}>
            <Route path='/' element={<Home />} />
          </Route>

          <Route path='/login' element={<Login />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
