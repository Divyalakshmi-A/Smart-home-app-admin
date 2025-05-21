import PropTypes from 'prop-types';

import './pagination.scss';

/**
 * Pagination component
 * @param {totalCount} totalCount - Total number of records
 * @param {perPageCount} perPageCount - Per page how many records to show
 * @param {currentPage} currentPage - Current page number
 * @param {onPageChange} onPageChange - Function to handle page changes
 * @returns {Component} - Pagination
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

    // Number of pages to show on each side
    const visibleRange = 3;

    // Calculate the start and end page and Math.floor is used to round down
    const sideCount = Math.floor (visibleRange / 2);
  
    /**
     * Calculate the start and end page
     * By checking if the current page is near the start or end
     * Math.max is used to return the largest value
     * Math.min is used to return the smallest value
     */
    let startPage = Math.max (2, currentPage - sideCount);
    let endPage = Math.min (totalPages - 1, currentPage + sideCount);
  
    /**
     * Determine start and end page range for visible page numbers
     * Near the beginning: show pages from 2 to a visible range
     * Near the end: show pages from totalPages - visibleRange to totalPages - 1 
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
     * else include the first page if we're in the last range
     */
    if (startPage > 2 && currentPage >= totalPages-2) {
      pages.push (1);
      pages.push ('...');
    } else if (currentPage >= 0 && currentPage <= maxVisiblePages) pages.push (1);
    
    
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
   * If the current page is greater than 1, onPageChange is called 
   */ 
  const handlePrevious = () => {
    if (currentPage > 1) onPageChange (currentPage - 1);
  };

  /**
   * Function to handle when next button is clicked
   * If the current page is less than the total number of pages, onPageChange is called
   */
  const handleNext = () => {
    if (currentPage < totalPages) onPageChange (currentPage + 1);
  };

  return (
    <div className='pagination'>
      {/* Disabled button if the current page is 1 */}
      <button disabled={currentPage === 1} onClick={handlePrevious}>
        &lt; Previous
      </button>
      {/*
        Generate the visible page numbers
        If the page number is a string, it's an ellipsis
        If the page number is a number, it's a button
      */}
      {generatePages ().map ((page, index) => page === '...' ? (
        <span key={`ellipsis-${index}`} style={{'padding':'0 8px'}}>...</span>
      ) : (
        <button
          key={page}
          className={currentPage === page ? 'active' : ''}
          onClick={() => onPageChange (page)}
        >
          {page}
        </button>
      )
      )}

      {/* Disabled button if the current page is the last page */}
      <button disabled={currentPage === totalPages} onClick={handleNext}>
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
