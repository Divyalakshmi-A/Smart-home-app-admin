/* eslint-disable no-console */
import './View.scss';
import FilledButton from '../../../components/Button/FilledButton/FilledButton';
// import OutlinedButton from '../../../components/Button/OutlinedButton/OutlinedButton';
import CheckboxButton  from '../../../components/Button/CheckBoxButton/CheckboxButton';
import RadioButton from '../../../components/Button/RadioButton/RadioButton';
import ToggleButton from '../../../components/Button/ToggleButton/ToggleButton';
import Button from '../../../components/Button/Button';
// import {FaLock} from 'react-icons/fa';

const View = () => {
  return (
    <div>
      <h1>View Page</h1>
      {/* <br></br>
      <RadioButton label='Male' disabled={true}/>
      <RadioButton label='Male' />
      <RadioButton label='Male' />
      <RadioButton label='Male' />
      <br></br>
      <Button size='Small'  label='Small' isFilledButton={true} />
      <br></br>
      <Button size='Medium'  label='Medium' isFilledButton={true} />
      <br></br>
      <Button size='Large'  label='Large' isFilledButton={true} />
      <br></br>
      <Button size='Default'  label='Default'  isFilledButton={true} />
      <br></br>
      <br></br>
      <ToggleButton checked={false} disabled={true} />
      <br></br>
      <CheckboxButton label='Male' />
      <CheckboxButton label='Male' />
      <CheckboxButton label='Male' />
      <CheckboxButton label='Male' />
      <CheckboxButton label='Male' disabled={true} /> */}
      <Button
        size='Large'
        label='Submit'
        onClick={(e) => console.log ('Checkbox checked:', e.target.checked)}
        isEnabled={false}
      />
      <br></br>
      <Button
        size='Small'
        label='Submit'
        isEnabled={false}
        
      />
      <br></br>

      <Button
        type='checkbox'
        label='Accept Terms'
        onChange={(e) => console.log ('Checkbox checked:', e.target.checked)}
      />
      <br></br><br></br>
      <Button
        type='radio'
        name='gender'
        options={['Male', 'Female']}
        onChange={(value) => console.log ('Selected:', value)}
      />

      <br></br><br></br>
      <Button
        type='toggle'
        label='Enable Notifications'
        disabled={true}
      />

    </div>
  );
};

export default View;