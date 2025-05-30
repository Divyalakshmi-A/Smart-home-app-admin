import React, {useState, useEffect, useRef} from 'react';
import PropTypes from 'prop-types';
import './Dropdown.scss';

/**
 * Dropdown Component
 *
 * A customizable dropdown with search functionality. Supports selection,
 * filtering options, and closes on outside clicks.
 * @param {Object} props - Component props
 * @param {Array<{value: string | number, label: string}>} props.options - List of dropdown options
 * @param {string | number} props.value - Currently selected value
 * @param {function} props.onChange - Callback triggered on value change
 * @param {string} [props.placeholder='Select...'] - Placeholder when no value is selected
 * @param {bool} [props.enableSearch=false] - Enabled search set default as false
 * @param {string} [props.width='250px'] - Width of the drop down box default as 250px
 * 
 * @returns {JSX.Element} Rendered dropdown component
 * 
 * @example
 * import Dropdown from '../../Dropdown';
 * 
 * const sampleTest = () => 
 * {
 * const [status, setStatus] = useState ('');
 * 
 * return (
 *  <Dropdown
 *   options={[ {'value':'Pending', 'label':'Pending'}]}      // Options for the drop down
 *    value={status}                                          // Currently selected value
 *    onChange={(e) => console.log(e.target.setStatus)}       // Change handler
 *    placeholder='Select status'                             // Placeholder for the drop down
 *    width='200px'/>                                         // Width of the drop down
 * )                                  
 * }
 */
const Dropdown = ({options, value, onChange, placeholder = 'Select...', enableSearch = false, width = '250px'}) => {
  // Track dropdown open state
  const [isOpen, setIsOpen] = useState (false);

  // Track user input for filters
  const [search, setSearch] = useState ('');

  // Filter option list
  const [filteredOptions, setFilteredOptions] = useState (options);

  // Ref for outside click detection
  const dropdownRef = useRef (null);

  // Filter option based on search.
  useEffect (() => {
    setFilteredOptions (
      options.filter (opt => opt.label.toLowerCase ().includes (search.toLowerCase ())
      )
    );
  }, [search, options]);

  /**
   * Handles clicks outside the dropdown component.
   * Closes the dropdown and clears the search input if the click occurs outside the referenced dropdown element.
   *
   * @param {MouseEvent} event - The mouse event triggered by the user's click.
   */
  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains (event.target)) {
      setIsOpen (false);
      setSearch ('');
    }
  };

  // Close dropdown when clicking outside the component
  useEffect (() => {
    document.addEventListener ('mousedown', handleClickOutside);
    return () => document.removeEventListener ('mousedown', handleClickOutside);
  }, []);

  // Get currently selected options
  const selectedOption = options.find (opt => opt.value === value);

  /**
   * Handles selection of a dropdown option.
   * Updates the selected value, closes the dropdown, and resets the search input.
   *
   * @param {string | number} value - The value of the selected dropdown option.
   */
  const handleSelect = (value) => {
    onChange (value);
    setIsOpen (false);
    setSearch ('');
  };

  return (
    <div
      className='dropdown-container'
      ref={dropdownRef}
      style={{width}}
    >
      <div
        className='dropdown-selected'
        onClick={() => setIsOpen (!isOpen)}
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && setIsOpen (!isOpen)}
      >
        <div className='selected-text'>
          {selectedOption ? selectedOption.label : placeholder}
        </div>
        <span className={`arrow ${isOpen ? 'open' : ''}`} />
      </div>

      {isOpen && (
        <div className='dropdown-menu'>
          {enableSearch && (
            <input
              type='text'
              className='dropdown-search'
              placeholder='Search...'
              value={search}
              onChange={e => setSearch (e.target.value)}
              autoFocus
            />
          )}
          <ul className='dropdown-list' style={{'maxWidth':width}}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map ((opt, index) => (
                <React.Fragment key={opt.value}>
                  <li
                    className={`dropdown-item ${opt.value === value ? 'selected' : ''}`}
                    onClick={() => handleSelect (opt.value)}
                  >
                    {opt.label}
                  </li>
                  {index !== filteredOptions.length - 1 && (
                    <div className='dropdown-separator' />
                  )}
                </React.Fragment>
              ))
            ) : (
              <li className='dropdown-item no-options'>No options found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

Dropdown.propTypes = {
  'options':PropTypes.arrayOf (
    PropTypes.shape ({
      'value':PropTypes.oneOfType ([PropTypes.string, PropTypes.number]).isRequired,
      'label':PropTypes.string.isRequired
    })
  ).isRequired,
  'value':PropTypes.oneOfType ([PropTypes.string, PropTypes.number]),
  'onChange':PropTypes.func.isRequired,
  'placeholder':PropTypes.string,
  'enableSearch':PropTypes.bool,
  'width':PropTypes.string
};

export default Dropdown;