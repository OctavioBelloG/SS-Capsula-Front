import React from 'react';

const Badge = ({ text, color = "green" }) => {
  const badgeClass = `badge badge-${color}`;
  return <span className={badgeClass}>{text}</span>;
};

export default Badge;
