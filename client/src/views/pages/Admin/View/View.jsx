/* eslint-disable no-console */
import {useState} from 'react';
import './View.scss';
import Button from '../../../components/Button/Button';
import {FaWindowClose} from 'react-icons/fa';
// import {FaLock} from 'react-icons/fa';
import PopupModal from '../../../components/modals/Modals';

const View = () => {
  const [showModal, setShowModal] = useState ('hidden');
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
        size='Small'
        label='Submit'
        onClick={(e) => console.log ('Checkbox checked:', e.target.checked)}
        isEnabled={true}    
      />
      <br></br>
      <Button
        size='Default'
        width='150px'
        label='Submit'
        isFilledButton={false}        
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
      <div>
        <button onClick={() => setShowModal ('visible')}>Open Popup</button>
        <PopupModal
          show={showModal}
          title='Confirm Action'
          Body={() => <p>Are you sure you want to proceed?</p>}
          onSuccess={() => console.log ('Success!')}
          onCancel={() => setShowModal ('hidden')}
          successLabel='Submit'
          cancelLabel='Cancel'
        />
      </div>
    </div>
  );
};

export default View;