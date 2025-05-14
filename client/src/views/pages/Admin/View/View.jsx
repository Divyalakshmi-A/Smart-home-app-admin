import './View.scss';
import FilledButton from '../../../components/Button/FilledButton/FilledButton';
import OutlinedButton from '../../../components/Button/OutlinedButton/OutlinedButton';
import CheckboxButton  from '../../../components/Button/CheckBoxButton/CheckboxButton';
import RadioButton from '../../../components/Button/RadioButton/RadioButton';
import ToggleButton from '../../../components/Button/ToggleButton/ToggleButton';
// import {FaLock} from 'react-icons/fa';

const View = () => {
  return (
    <div>
      <h1>View Page</h1>
      <br></br>
      <RadioButton label='Male' disabled={true}/>
      <RadioButton label='Male' />
      <RadioButton label='Male' />
      <RadioButton label='Male' />
      <br></br>
      <OutlinedButton size='Small'  label='Small' />
      <br></br>
      <OutlinedButton size='Medium' label='Approved' />
      <br></br>
      <OutlinedButton size='Default' label='Password' width='250px'/>
      <br></br>
      <FilledButton size='Small'  label='Small' />
      <br></br>
      <FilledButton size='Medium' label='Approved' />
      <br></br>
      <br></br>
      <ToggleButton checked={false} disabled={true} />
      <br></br>
      <CheckboxButton label='Male' />
      <CheckboxButton label='Male' />
      <CheckboxButton label='Male' />
      <CheckboxButton label='Male' />
      <CheckboxButton label='Male' disabled={true} />
    </div>
  );
};

export default View;