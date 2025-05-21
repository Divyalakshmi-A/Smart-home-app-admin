import React, {useState} from 'react';

import PropTypes from 'prop-types'; 

import './Tabs.scss';

/**
 * Tabs component
 * @param {Array<string>} tabs - Array of tabs
 * @param {defaultTab} defaultTab - Default tab
 * @param {onTabChange} onTabChange - Function to handle tab change
 * @returns {Component} - Tabs
 */
const Tabs = ({tabs, defaultTab, onTabChange}) => {
  // Active tab state variable 
  const [activeTab, setActiveTab] = useState (defaultTab || tabs[0]);

  // Function to handle tab click
  const handleTabClick = (tab) => {
    setActiveTab (tab);
    if (onTabChange) onTabChange (tab);
  };

  return (
    <div className='tab-container'>
      {/*
        Map through the tabs and render a button for each tab
        If the tab is active, add the 'active' class
        If the tab is clicked, call the handleTabClick function
      */}
      {tabs.map ((tab) => (
        <button
          key={tab}
          className={`tab-item ${activeTab === tab ? 'active' : ''}`}
          onClick={() => handleTabClick (tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

// PropTypes for the Tabs component
Tabs.propTypes = {
  'tabs':PropTypes.arrayOf (PropTypes.string).isRequired,
  'defaultTab':PropTypes.string,
  'onTabChange':PropTypes.func.isRequired
};


export default Tabs;
