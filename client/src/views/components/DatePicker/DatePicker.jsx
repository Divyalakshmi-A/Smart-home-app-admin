import React, {useState, useEffect, useRef} from 'react';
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

/**
 * CustomDatePicker Component
 *
 * A custom date picker that allows users to select a date from a calendar UI.
 * @component
 *
 * @param {Object} props - Component props
 * @param {function(Date):void} props.onChange - Callback function invoked with the selected date
 * @returns {JSX.Element} The rendered CustomDatePicker component
 */
const CustomDatePicker = ({onChange}) => {
  const today = new Date ();

  const currentYear = today.getFullYear ();

  // Dynamic year range from 1900 to 50 years in the future
  const years = getYears (1900, currentYear + 50);

  /**
   * Determine the default starting index for the visible year grid.
   * Ensures the current year appears in the first visible batch.
   * State to track the current index of the visible years.
   */
  const defaultYearIndex = Math.max (years.indexOf (currentYear), -3, 0);

  const [selectedDate, setSelectedDate] = useState (null);
  const [isCalendarOpen, setIsCalendarOpen] = useState (false);
  const [isMonthYearView, setIsMonthYearView] = useState (false);

  const [selectedYear, setSelectedYear] = useState (today.getFullYear ());
  const [selectedMonth, setSelectedMonth] = useState (today.getMonth ());
  const [yearIndex, setYearIndex] = useState (defaultYearIndex);

  const calendarRef = useRef (null);
  
  /**
   * Handles clicks outside the calendar component.
   * Closes the calendar and the month/year view if the click is outside the referenced element.
   *
   * @param {MouseEvent} event - The mouse event triggered by the click.
   */
  const handleClickOutside = (event) => {
    if (calendarRef.current && !calendarRef.current.contains (event.target)) {
      setIsCalendarOpen (false);
      setIsMonthYearView (false);
    }
  };

  // Close on outside click
  useEffect (() => {
    document.addEventListener ('mousedown', handleClickOutside);
    return () => document.removeEventListener ('mousedown', handleClickOutside);
  }, []);

  // Extract 8 visible years starting from the current index for horizontal display.
  const visibleYears = years.slice (yearIndex, yearIndex + 8);

  /**
   * Returns the number of days in a given month of a specific year.
   *
   * @param {number} year - The full year (e.g., 2025).
   * @param {number} month - The month index (0 for January, 11 for December).
   * @returns {number} The total number of days in the specified month.
   */
  const daysInMonth = (year, month) => new Date (year, month + 1, 0).getDate ();
  const firstDay = new Date (selectedYear, selectedMonth, 1).getDay ();
  const totalDays = daysInMonth (selectedYear, selectedMonth);
  
  // Build calendar grid with empty and filled day slots.
  const calendarDays = [];
  for (let i = 0;i < firstDay;i++) calendarDays.push (null);
  for (let i = 1;i <= totalDays;i++) calendarDays.push (i);

  /**
   * Format the selected date to a readable format
   * "Month Day, Year" (e.g., "May 21, 2025").
   * @returns {string}
   */
  const formatDisplayDate = () => {
    if (!selectedDate) return '';
    const options = {'year':'numeric', 'month':'long', 'day':'numeric'};
    return selectedDate.toLocaleDateString ('en-US', options);
  };

  /**
   * Handles the selection of a day in the calendar.
   * @param {number} day - The day of the month that was clicked (1-31).
   */
  const handleDayClick = (day) => {
    const date = new Date (selectedYear, selectedMonth, day);
    setSelectedDate (date);
    setIsCalendarOpen (false);
    if (onChange) onChange (date);
  };

  /**
   * Check if the given day is today
   * @param {number} date
   * @returns {boolean}
   */
  const isToday = (date) => date === today.getDate ()
    && selectedMonth === today.getMonth ()
    && selectedYear === today.getFullYear ();

  /**
   * Handle navigation between months in the calendar.
   *
   * @param {number} direction - The direction to move in the calendar:
   *   -1 for previous month, +1 for next month.
   *
   * This function adjusts the selected month and year appropriately.
   * If the new month goes below 0 (January), it wraps to December and decrements the year.
   * If the new month exceeds 11 (December), it wraps to January and increments the year.
   * The updated month and year are then saved to state.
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
    <div className='custom-datepicker' ref={calendarRef}>
      <label className='custom-datepicker__label'>Date Picker</label>
      {/* 
        Date display input field with calendar icon.
        - Displays the selected date in a readable format (e.g., "May 21, 2025").
        - Opens or closes the calendar popup when clicked.
        - Input is read-only; users select the date from the calendar UI.
      */}
      <div className='input-wrapper' onClick={() => setIsCalendarOpen (!isCalendarOpen)}>
        <FaCalendarAlt />
        <input className='input-wrapper__input-box' type='text' readOnly value={formatDisplayDate ()} placeholder='Select Date' />
      </div>

      {/* 
        Calendar popup UI (visible when isCalendarOpen is true)
        - Displays the calendar view for selecting a day.
        - Header includes:
          - Previous month button (‹) to go back one month.
          - Month-Year label (e.g., "May 2025"), which when clicked switches to the month/year selection view.
          - Next month button (›) to go forward one month.
      */}
      {isCalendarOpen && (
        <div className='calendar-popup'>
          {!isMonthYearView ? (
            <div className='calendar-view'>
              {/* 
                Calendar Header Navigation

                - Left arrow (‹): Calls `handleMonthChange(-1)` to move to the previous month.
                - Right arrow (›): Calls `handleMonthChange(1)` to move to the next month.
                - Center text (e.g., "May 2025") displays the current month and year,
                  and toggles to the month/year selection view when clicked.
              */}
              <div className='calendar-header black-header'>
                
                <button className = 'calendar-header__arrow-button'onClick={() => handleMonthChange (-1)}>‹</button>
                <div className='__label' onClick={() => setIsMonthYearView (true)}>
                  {new Date (selectedYear, selectedMonth).toLocaleDateString ('en-US', {
                    'year':'numeric',
                    'month':'long'
                  })}
                </div>
                <button className='calendar-header__arrow-button' onClick={() => handleMonthChange (1)}>›</button>
              </div>

              {/* 
                Day labels row for the calendar grid
                - Displays abbreviated names of the weekdays: Sunday through Saturday.
                - These labels appear at the top of the calendar to align with the dates below.
              */}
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
          /**
           * Month-Year Selection View
            - Displays a grid of selectable years (8 at a time).
            - Left and right arrows allow horizontal navigation through available years.
            - Clicking on a year sets it as the selected year.
           */
            <div className='month-year-view'>
              <div className='year-navigation'>
                <button className='year-navigation__year-selection-arrow-btn' onClick={() => setYearIndex (Math.max (yearIndex - 1, 0))}>‹</button>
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
                <button className='year-navigation__year-selection-arrow-btn'
                  onClick={() => setYearIndex (Math.min (yearIndex + 1, years.length - 8))
                  }
                >
                  ›
                </button>
              </div>

              <hr className='separator'/>

              <div className='months-grid'>
                {/* Iterate over the months array and render each month as a selectable cell */}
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