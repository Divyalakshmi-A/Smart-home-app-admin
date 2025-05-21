import React, { useState } from 'react';
import './Review.scss';
import Tabs from '../../../components/Tabs/Tabs';   

const Review = () => {
  return (
    <div className="review-page">
      <h1>Review Page</h1>
      <Tabs tabs={['Tab 1', 'Tab 2', 'Tab 3']} />
    </div>
  );
};

export default Review;
