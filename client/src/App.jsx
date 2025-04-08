import {BrowserRouter, Routes, Route, Navigate, Outlet} from 'react-router-dom';

import Login from './views/pages/login/login.jsx';
import Home from './views/pages/home/home.jsx';
import Static from './views/pages/Static/Static.jsx';
import Review from './views/pages/Review/Review.jsx';
import View from './views/pages/View/View.jsx';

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
            <Route element={<Static />}>
              <Route path='/' element={<Home />} />
              <Route path='/handyman/review' element={<Review />}/>
              <Route path='/handyman/review/view' element={<View />}/>
              <Route path='/booking/review' element={<Review />}/>
              <Route path='/booking/review/view' element={<View />}/>
            </Route>
          </Route>

          <Route path='/login' element={<Login />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;