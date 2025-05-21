import PropTypes from 'prop-types';

import './pagination.scss';

/**
 * Pagination component
 * @param {number} totalCount - Total number of records
 * @param {number} perPageCount - Per page how many records to show
 * @param {number} currentPage - Current page number
 * @param {Function} onPageChange - Function to handle page changes
 * @returns {Component} - 
 * 
 * 
 * @example
 * import React, { useState } from 'react';
   import Pagination from '../../../components/Pagination/Pagination';
  
   const App = () => {
   const [currentPage, setCurrentPage] = useState(1);
   const perPage = 5;
  
    // Mock total count for demo purposes
    const totalCount = 50;
  
    return (
      <div>
        <h1>Review Page</h1>
        <Pagination
          totalCount={totalCount}
          perPageCount={perPage}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
    );
  };
  export default App;
 */
const Pagination = ({totalCount, perPageCount, currentPage, onPageChange}) => {
  /**
   * To calculate the total number of pages
   * Math.ceil is used to round up
   */
  const totalPages = Math.ceil (totalCount / perPageCount);

  // Maximum number of pages to show
  const maxVisiblePages = 4;

  const generatePages = () => {
    // Create an array of page numbers
    const pages = [];

    // Number of pages show  on the pagination container
    const visibleRange = 3;

    /**
     * Calculate the number of pages to show on each side of the current page.
     * This determines how many page numbers appear around the current page.
     */
    const sideCount = Math.floor (visibleRange / 2);

    /**
     * Set the initial start and end page range.
     * Ensures we don’t show numbers less than 2 (page 1 is always shown).
     * Ensures we don’t go beyond totalPages - 1 (last page is always shown).
     */
    let startPage = Math.max (2, currentPage - sideCount);
    let endPage = Math.min (totalPages - 1, currentPage + sideCount);

    /**
     * Adjust the range based on the current page's position.
     * Near the start: Display the first `visibleRange` pages after page 1.
     * Near the end: Display the last `visibleRange` pages before the last page.
     */
    if (currentPage <= sideCount + 2) {
      startPage = 2;
      endPage = Math.min (1 + visibleRange, totalPages - 1);
    } else if (currentPage >= totalPages - sideCount - 1) {
      endPage = totalPages - 1;
      startPage = Math.max (totalPages - visibleRange, 2);
    }

    /**
     * Add the first page and ellipsis if we're far from the beginning
     * Always include the first page if we're in the first range
     */
    if (startPage > 2 && currentPage >= totalPages-2) {
      pages.push (1);
      pages.push ('...');
    } else if (currentPage >= 0 && currentPage < maxVisiblePages) pages.push (1);
    
    // Push the visible middle range of pages
    for (let i = startPage;i <= endPage;i++) {
      pages.push (i);
    }
    
    // Add ellipsis after the range if it's not ending right before the last page
    if (endPage < totalPages - 1) pages.push ('...');
    
    // Always add the last page if there is more than one page
    if (totalPages > 1) pages.push (totalPages); 
  
    return pages;
  };
  
  /**
   * Function to handle when previous button is clicked
   * If the current page is greater than 1, then call the onPageChange function 
   */ 
  const handlePrevious = () => {
    if (currentPage > 1) onPageChange (currentPage - 1);
  };

  /**
   * Function to handle when next button is clicked
   * If the current page is less than the total number of pages, then call the onPageChange function
   */
  const handleNext = () => {
    if (currentPage < totalPages) onPageChange (currentPage + 1);
  };

  return (
    <div className='pagination'>
      {/* Disabled button if the current page is 1 */}
      <button className='nav-button' disabled={currentPage === 1} onClick={handlePrevious}>
        &lt; Previous
      </button>
      {/*
        Generate the visible page numbers
        If the page number is a string, it's an ellipsis
        If the page number is a number, it's a button
      */}
      {generatePages ().map ((page, index) => page === '...' ? (
        <span key={`ellipsis-${index}`} style={{'padding':'0 8px'}}>{page}</span>
      ) : (
        <button
          key={page}
          className= {`nav-button ${page === currentPage ? 'active' : ''}`}
          onClick={() => onPageChange (page)}
        >
          {page}
        </button>
      )
      )}

      {/* Disabled button if the current page is the last page */}
      <button className='nav-button' disabled={currentPage === totalPages} onClick={handleNext}>
        Next &gt;
      </button>
    </div>
  );
};

// PropTypes for the Pagination component
Pagination.propTypes = {
  'totalCount':PropTypes.number.isRequired,
  'perPageCount':PropTypes.number.isRequired,
  'currentPage':PropTypes.number.isRequired,
  'onPageChange':PropTypes.func.isRequired
};

export default Pagination;
