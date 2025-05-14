import './View.scss';
import FilledButton from '../../../components/Button/FilledButton/FilledButton';
import Button from '../../../components/Button/Button';
import {FaLock} from 'react-icons/fa';

const View = () => {
  return (
    <div>
      <h1>View Page</h1>
      <FilledButton size='Small'  label='Small' />
      <br></br>
      <FilledButton size='Medium' label='Medium' />
      <br></br>
      <FilledButton size='Large' label='Large' state= {true} iconPosition='right'/>
      <br></br>
      <FilledButton size='Default' label='Default'/>
      <br></br>
    </div>
  );
};

export default View;