import StoryImage from '../../assets/images/storyPage.jfif';
import Blog from '../Blog/blog';
import { storyDescription, storyText } from './story_page_text';
import JustifyText from '../JustifyText/justifyText';

import './style.scss';

const StoryPage = () => {
    return (
        <div className="story-page-container">
            <img src={StoryImage} alt="Story" className="story-image" />
            <div className="ellipse-background"></div>

            <div className="content-section first-section">
                <h2 className="section-title">داستان شکل گیری سالمینا</h2>
                <JustifyText text={storyDescription} className="text-content" />
                <JustifyText text={storyText.part1} className="text-content" />
                <JustifyText text={storyText.part2} className="text-content" />
            </div>

            <div className="content-section last-section">
                <h2 className="section-title">اهداف سالمینا</h2>
                <JustifyText
                    text="اهداف سالمینا بر پایه ارتقای سلامت عمومی، آگاهی‌بخشی، و ایجاد تغییرات مثبت در عادات غذایی جامعه بنا شده است"
                    className="text-content"
                />
                <ul className="story-list">
                    <li className="story-list-item">
                        <JustifyText
                            text="ارتقای آگاهی تغذیه‌ای جامعه: افزایش آگاهی عمومی درباره اهمیت تغذیه سالم و ارائه اطلاعات دقیق و کاربردی به کاربران برای انتخاب محصولات غذایی سالم‌تر"
                            className="story-list-text"
                        />
                    </li>
                    <li className="story-list-item">
                        <JustifyText
                            text="بهبود سلامت فردی: کمک به کاربران در مدیریت و بهبود سلامت شخصی خود، از طریق ارائه تحلیل‌های دقیق مصرف مواد غذایی و هشدارهای شخصی‌سازی‌ شده"
                            className="story-list-text"
                        />
                    </li>
                    <li className="story-list-item">
                        <JustifyText
                            text="کاهش ریسک بیماری‌ها: پیشگیری از بیماری‌های مرتبط با تغذیه با ارائه هشدارهای ریسک بر اساس الگوی مصرف و اطلاعات سلامت فردی کاربران"
                            className="story-list-text"
                        />
                    </li>
                    <li className="story-list-item">
                        <JustifyText
                            text="تسهیل انتخاب‌های غذایی سالم: ایجاد امکان دسترسی سریع و آسان به اطلاعات تغذیه‌ای و رتبه‌بندی محصولات بر اساس نیازها و ملاحظات فردی"
                            className="story-list-text"
                        />
                    </li>
                    <li className="story-list-item">
                        <JustifyText
                            text="افزایش دانش تغذیه‌ای جامعه: ارائه اطلاعات معتبر در حوزه تغذیه و سلامت به کاربران، برای کمک به آن‌ها در کسب آگاهی از وضعیت سلامتی محصولات و انتخاب‌ محصولات غذایی سالم‌تر."
                            className="story-list-text"
                        />
                    </li>
                </ul>
                <div style={{ marginBottom: '100px' }}></div>
            </div>

            <div>
                <Blog />
            </div> 
        </div>
    );
};

export default StoryPage;