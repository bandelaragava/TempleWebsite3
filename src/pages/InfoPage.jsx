import React from 'react';

const InfoPage = ({ title }) => (
  <div className="info-page section-padding">
    <div className="container">
      <h1 className="gold-text">{title}</h1>
      <div className="glass-morphism p-40 mt-30">
        <p>This is a placeholder for the {title} page of the Shiva Shakti Mandir website.</p>
        <p>Content will be updated with official legal documentation soon.</p>
      </div>
    </div>
  </div>
);

export default InfoPage;
