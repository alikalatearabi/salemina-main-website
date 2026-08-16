import { storyText } from "./storyText";
import arrowLeft from '../../assets/icons/arrow-left.svg';
import './style.scss';
import { Link } from "react-router-dom";
import JustifyText from '../JustifyText/justifyText';

export default function Story() {
  return (
    <div className="story" id="aboutSection"> 
      <h2>{storyText.title}</h2>
      <JustifyText text={storyText.description} className="storyDesc" />
      <Link to={'/story'} className="storyLink">
        <span>مشاهده بیشتر</span>
        <img src={arrowLeft} alt="arrowLeftIcon" />
      </Link>
    </div>
  );
}
