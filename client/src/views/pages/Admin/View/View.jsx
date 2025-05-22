// const View = () => {
//   return (
//     <div>
//       <h1>View Page</h1>
//     </div>
//   );
// };

// export default View;

import React, {useState} from 'react';
import SearchBar from '../../../components/SearchBar/SearchBar';
import InputField from '../../../components/InputField/InputField';
import CustomDatePicker from '../../../components/DatePicker/DatePicker';
import Dropdown from '../../../components/DropDown/DropDown';
import {FaSearch} from 'react-icons/fa';
import './View.scss';

const options = [
  {'value':'pending', 'label':'Pending'},
  {'value':'approved', 'label':'Approved'},
  {'value':'rejected', 'label':'Rejected'},
  {'value':'Re', 'label':'Reviewed'},
  {'value':'j', 'label':'default'},
  {
    'value':'rmnbvc',
    'label':'Smart home device installation and network connectivity setup'
  },
  {'value':'reje', 'label':'Cancelled'}
];

const View = () => {
  const [searchValue, setSearchValue] = useState ('');
  const [inputValue, setInputValue] = useState ('');
  const [isValid, setIsValid] = useState (false);
  const [date, setDate] = useState (null);
  const [status, setStatus] = useState ('');

  const handleInputChange = (value, valid) => {
    setInputValue (value);
    setIsValid (valid);
  };

  return (
    <div className='view-page'>
      <h1>View Page</h1>

      <div className='form-section'>
        {/* <label className='label'>Date Picker</label> */}
        <CustomDatePicker selectedDate={date} onChange={setDate} />
      </div>

      {/* Dropdown Second */}
      <div className='form-section'>
        <Dropdown
          options={options}
          value={status}
          onChange={setStatus}
          placeholder='Select status'
          width='300px'
        />
      </div>

      {/* SearchBar Third */}
      <div className='form-section'>
        <SearchBar
          value={searchValue}
          onChange={(e) => setSearchValue (e.target.value)}
          onClear={() => setSearchValue ('')}
          placeholder='Search something...'
          icon={<FaSearch />}
          showClear={true}
          width='500px'
          height='40px'
          fontSize='1rem'
        />
      </div>

      {/* InputField Fourth */}
      <div className='form-section'>
        <InputField
          placeholder='Enter your name'
          type='text'
          regex={/^[a-zA-Z ]+$/}
          isRequired={true}
          isEnabled={true}
          width='300px'
          errMsg='Name must contain only letters'
          getData={handleInputChange}
        />
      </div>
    </div>
  );
};

export default View;


