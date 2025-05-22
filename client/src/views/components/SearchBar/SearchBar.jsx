 
import PropTypes from 'prop-types';
import './SearchBar.scss';
import {useEffect, useState} from 'react';


/**
 * SearchBar Component
 *
 * A responsive and customizable search input with an optional icon and clear button.
 * Supports dynamic styling via `width`, `height`, and `fontSize` props.
 * @param {Object} props - Component props
 * @param {string} props.value - Current value of the input field
 * @param {function} props.onChange - Callback function when the input value changes
 * @param {function} [props.onClear] - Optional callback for clearing the input field
 * @param {string} [props.placeholder='Search'] - Placeholder text for the input
 * @param {JSX.Element} [props.icon] - Optional icon to display inside the input field
 * @param {boolean} [props.showClear=false] - Whether to show a clear button when input is not empty
 * @param {string} [props.width='100%'] - Custom width of the search bar
 * @param {string} [props.height='40px'] - Custom height of the search bar
 * @param {string} [props.fontSize='1rem'] - Custom font size for the input text
 *
 * @returns {JSX.Element} Rendered search bar component
 */
const SearchBar = ({
  ondata,
  value,
  onChange,
  onClear,
  placeholder = 'Search...',
  icon,
  showClear = false,
  width,
  height,
  fontSize
}) => {
  const [query, setQuery] = useState (value || '');

  useEffect (() => {
    if(ondata) ondata (query);
  }, [query, ondata]);


  // Handle input change and update internal state
  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery (val);
    if (onChange) onChange (e);
  };

  const customStyle = {width, height, fontSize};

  return (
    <div className='search-bar' style={customStyle}>
      {icon && <span className='__icon'>{icon}</span>}
      <input
        type='text'
        className='__input'
        value={value}
        onChange={handleInputChange}
        placeholder={placeholder}
      />
      {showClear && value && (
        <button type='button' className='__clear-btn' onClick={onClear}>
          ×
        </button>
      )}
    </div>
  );
};

SearchBar.propTypes = {
  'value':PropTypes.string.isRequired,
  'onChange':PropTypes.func.isRequired,
  'onData':PropTypes.func.isRequired,
  'onClear':PropTypes.func,
  'placeholder':PropTypes.string,
  'icon':PropTypes.element,
  'showClear':PropTypes.bool,
  'width':PropTypes.string,
  'height':PropTypes.string,
  'fontSize':PropTypes.string
};

SearchBar.defaultProps = {
  'placeholder':'Search',
  'showClear':false,
  'width':'100%',
  'height':'40px',
  'fontSize':'1rem',
  'onData':(value) => {
    return value;
  }
};

export default SearchBar;