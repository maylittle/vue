import React from 'react';
import './Card.css';

export const Card = ({ title, children, variant = 'light' }) => {
  return (
    <div className={`myui-card myui-card--${variant}`}>
      {title && <h3 className="myui-card__title">{title}</h3>}
      <div className="myui-card__content">{children}</div>
    </div>
  );
};