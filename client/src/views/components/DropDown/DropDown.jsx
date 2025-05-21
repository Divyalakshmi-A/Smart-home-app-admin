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
 *
 * @returns {JSX.Element} Rendered dropdown component
 */
const Dropdown = ({options, value, onChange, placeholder = 'Select...'}) => {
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

  // Close dropdown when clicking outside the component
  useEffect (() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains (event.target)) {
        setIsOpen (false);
        setSearch ('');
      }
    };
    document.addEventListener ('mousedown', handleClickOutside);
    return () => document.removeEventListener ('mousedown', handleClickOutside);
  }, []);

  // Get currently selected options
  const selectedOption = options.find (opt => opt.value === value);

  // Handle selection of a dropdown option
  const handleSelect = (value) => {
    onChange (value);
    setIsOpen (false);
    setSearch ('');
  };

  return (
    <div className='dropdown-container' ref={dropdownRef}>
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
          <input
            type='text'
            className='dropdown-search'
            placeholder='Search...'
            value={search}
            onChange={e => setSearch (e.target.value)}
            autoFocus
          />
          <ul className='dropdown-list'>
            {filteredOptions.length > 0 ? (
              filteredOptions.map (opt => (
                <li
                  key={opt.value}
                  className={`dropdown-item ${opt.value === value ? 'selected' : ''}`}
                  onClick={() => handleSelect (opt.value)}
                >
                  {opt.label}
                </li>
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
  'placeholder':PropTypes.string
};

export default Dropdown;