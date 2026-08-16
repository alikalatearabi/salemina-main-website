import dependencyImage from '../../assets/images/dependencyImage1.jpg';
import nutritionImage from '../../assets/images/nutritions.png';
import stopSignsImage from '../../assets/images/stopSigns.png';
import healthStickImage from '../../assets/images/healthStick.jpg';
import heartAssociationImage from '../../assets/images/heartAssociation.png';
import JustifyText from '../JustifyText/justifyText';

import './style.scss'



import { dependencyDescription, howSaleminaWorksText } from './dependecy_page_text';
import Blog from '../Blog/blog';

const DependencyPage = () => {
    return (
      <div className="dependency-page">
        <img src={dependencyImage} alt="Dependency" className="dependency-image" />
        <div className="image-clip"></div>
        <div className="content-section first-section">
  <h2 className="section-title">بیانیه استقلال سالمینا</h2>
  <JustifyText text={dependencyDescription} className="text-content" />
</div>
<div className="content-section last-section">
  <h2 className="section-title">نحوه کارکرد سالمینا</h2>
  <JustifyText text={howSaleminaWorksText.nutritionPart} className="text-content" />
  <JustifyText text={howSaleminaWorksText.nutritionPart2} className="text-content" />
  <div className="centered-image">
    <img src={nutritionImage} alt="Nutritions" className="nutrition-image" />
  </div>
  <JustifyText text={howSaleminaWorksText.stopText} className="text-content" />
  <div className="centered-image">
    <img src={stopSignsImage} alt="Stop Signs" className="stop-signs-image" />
  </div>
  <JustifyText text={howSaleminaWorksText.foodValuesText} className="text-content" />
  <JustifyText text={howSaleminaWorksText.healthStickText} className="text-content" />
  <div className="centered-image">
    <img src={healthStickImage} alt="Health Stick" className="health-stick-image" />
  </div>
  <JustifyText text={howSaleminaWorksText.overallText} className="text-content" />
  <div className="centered-image">
    <img src={heartAssociationImage} alt="Heart Association" className="heart-association-image" />
  </div>
  <JustifyText text={howSaleminaWorksText.heartAssociationText} className="text-content" />
  <div className="bottom-space"></div>
</div>
        <div>
          <Blog />
        </div>
      </div>
    );
  };

export default DependencyPage;
