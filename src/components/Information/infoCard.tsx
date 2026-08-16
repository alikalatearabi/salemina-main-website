import React from 'react';
import JustifyText from '../JustifyText/justifyText';
import './style.scss';

interface InfoCardProps {
    title: string;
    description: string;
    direction: 'rtl' | 'ltr';
    justify?: string;
    image: string;
    id?: string; 
}

const InfoCard: React.FC<InfoCardProps> = ({ title, description, direction, image, id }) => {
    return (
        <div 
            id={id} 
            className="infoCard" 
            style={{ flexDirection: direction === 'ltr' ? 'row-reverse' : 'row' }}
        >
            <div className="infoCardText">
                <h2>{title}</h2>
                <JustifyText text={description} className="infoCardDesc" />
            </div>
            
            <div className="infoCardImage"> 
                <img src={image} alt={title} />
            </div>
        </div>
    );
};

export default InfoCard;