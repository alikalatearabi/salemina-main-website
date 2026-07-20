import './style.scss';

interface InfoCardProps {
    title: string;
    description: string;
    direction: 'rtl' | 'ltr';
    justify?: string; // این رو دیگه استفاده نمی‌کنیم ولی برای ارور ندادن تایپ‌اسکریپت نگهش داشتم
    image: string;
    id?: string; 
}

const InfoCard: React.FC<InfoCardProps> = ({ title, description, direction, image, id }) => {
    return (
        <div id={id} className="infoCard" style={{ direction: direction }}>
            <div className="infoCardText">
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
            
            {/* استایل‌های خطی عکس پاک شد و بهش کلاس دادیم */}
            <div className="infoCardImage"> 
                <img src={image} alt={title} />
            </div>
        </div>
    );
};

export default InfoCard;