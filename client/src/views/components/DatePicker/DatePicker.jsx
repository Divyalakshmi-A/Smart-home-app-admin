import React, {useState} from 'react';
import './DatePicker.scss';
import {FaCalendarAlt} from 'react-icons/fa';

/**
 * Generate a dynamic array of years from start to end.
 * @param {number} start
 * @param {number} end
 * @returns {number[]}
 */
const getYears = (start, end) => {
  return Array.from ({'length':end - start + 1}, (_, i) => start + i);
};

const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];


// Custom Date picker component
const CustomDatePicker = ({onChange}) => {
  const today = new Date ();
  const [selectedDate, setSelectedDate] = useState (null);
  const [isCalendarOpen, setIsCalendarOpen] = useState (false);
  const [isMonthYearView, setIsMonthYearView] = useState (false);

  const [selectedYear, setSelectedYear] = useState (today.getFullYear ());
  const [selectedMonth, setSelectedMonth] = useState (today.getMonth ());

  // Dynamic year range from 1900 to 50 years in the future
  const currentYear = today.getFullYear ();
  const years = getYears (1900, currentYear + 50);

  const defaultYearIndex = Math.max (years.indexOf (currentYear), -3, 0);
  const [yearIndex, setYearIndex] = useState (defaultYearIndex);
  const visibleYears = years.slice (yearIndex, yearIndex + 8);

  const daysInMonth = (year, month) => new Date (year, month + 1, 0).getDate ();
  const firstDay = new Date (selectedYear, selectedMonth, 1).getDay ();
  const totalDays = daysInMonth (selectedYear, selectedMonth);

  
  // Build calender grid with empty adn filled day slots.
  const calendarDays = [];
  for (let i = 0;i < firstDay;i++) calendarDays.push (null);
  for (let i = 1;i <= totalDays;i++) calendarDays.push (i);

  /**
   * Format the selected date to a readable format
   * @returns {string}
   */
  const formatDisplayDate = () => {
    if (!selectedDate) return '';
    const options = {'year':'numeric', 'month':'long', 'day':'numeric'};
    return selectedDate.toLocaleDateString ('en-US', options);
  };

  // Handle date selection from calender and return the selected date format.
  const handleDayClick = (day) => {
    const date = new Date (selectedYear, selectedMonth, day);
    setSelectedDate (date);
    setIsCalendarOpen (false);
    if (onChange) onChange (date);
  };

  /**
   * Check if the given day is today
   * @param {number} day 
   * @returns {boolean}
   */
  const isToday = (day) => day === today.getDate ()
    && selectedMonth === today.getMonth ()
    && selectedYear === today.getFullYear ();

    
  /**
   * Check if the given day is today
   * @param {number} day 
   * @returns {boolean}
   */
  const handleMonthChange = (direction) => {
    let newMonth = selectedMonth + direction;
    let newYear = selectedYear;

    if (newMonth < 0) {
      newMonth = 11;
      newYear -= 1;
    } else if (newMonth > 11) {
      newMonth = 0;
      newYear += 1;
    }

    setSelectedMonth (newMonth);
    setSelectedYear (newYear);
  };

  return (
    <div className='custom-datepicker'>
      <label>Date Picker</label>
      {/* Input field that opens the calendar */}
      <div className='input-wrapper' onClick={() => setIsCalendarOpen (!isCalendarOpen)}>
        <FaCalendarAlt />
        <input type='text' readOnly value={formatDisplayDate ()} placeholder='Select Date' />
      </div>

      {/* Input field that opens the calendar */}
      {isCalendarOpen && (
        <div className='calendar-popup'>
          {!isMonthYearView ? (
            <div className='calendar-view'>
              <div className='calendar-header black-header'>
                <button onClick={() => handleMonthChange (-1)}>‹</button>
                <div onClick={() => setIsMonthYearView (true)}>
                  {new Date (selectedYear, selectedMonth).toLocaleDateString ('en-US', {
                    'year':'numeric',
                    'month':'long'
                  })}
                </div>
                <button onClick={() => handleMonthChange (1)}>›</button>
              </div>

              {/* Input field that opens the calendar */}
              <div className='day-labels'>
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map ((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              <div className='calendar-grid'>
                {/* Day Grid */}
                {calendarDays.map ((day, i) => (
                  <div
                    key={i}
                    className={`day-cell
                      ${selectedDate
                        && day === selectedDate.getDate ()
                        && selectedMonth === selectedDate.getMonth ()
                        && selectedYear === selectedDate.getFullYear ()
                    ? 'selected'
                    : ''}
                      ${isToday (day) ? 'today' : ''}`}
                    onClick={() => day && handleDayClick (day)}
                  >
                    {day || ''}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className='month-year-view'>
              <div className='year-navigation'>
                <button onClick={() => setYearIndex (Math.max (yearIndex - 1, 0))}>‹</button>
                <div className='years-grid'>
                  {visibleYears.map ((year) => (
                    <div
                      key={year}
                      className={`year-cell ${year === selectedYear ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedYear (year);
                      }}
                    >
                      {year}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setYearIndex (Math.min (yearIndex + 1, years.length - 8))
                  }
                >
                  ›
                </button>
              </div>

              <hr className='separator' />

              <div className='months-grid'>
                {months.map ((month, index) => (
                  <div
                    key={month}
                    className={`month-cell ${index === selectedMonth ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedMonth (index);
                      setIsMonthYearView (false);
                    }}
                  >
                    {month}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomDatePicker;
