import React from 'react';

interface JustifyTextProps {
  text: string;
  className?: string;
}

const JustifyText: React.FC<JustifyTextProps> = ({ text, className }) => (
  <p className={className}>
    {text.split(' ').map((word, i, arr) => (
      <React.Fragment key={i}>
        <span style={{ display: 'inline-block' }}>{word}</span>
        {i < arr.length - 1 && ' '}
      </React.Fragment>
    ))}
  </p>
);

export default JustifyText;