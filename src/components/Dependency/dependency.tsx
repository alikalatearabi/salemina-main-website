import { DependencyText } from './dependencyText';
import arrowLeft from '../../assets/icons/arrow-left.svg'
import './style.scss'
import { Link } from 'react-router-dom';
import JustifyText from '../JustifyText/justifyText';

const Dependency = () => {
    return (
        <div className='dependency' id="dependency">
            <h2>{DependencyText.title}</h2>
            <JustifyText text={DependencyText.description} className="dependencyDesc" />
            <Link to='/dependency' className='dependencyLink'>
                <span>مشاهده بیشتر</span>
                <img src={arrowLeft} alt='arrowLeftIcon'/>
            </Link>
        </div>
    );
}

export default Dependency;