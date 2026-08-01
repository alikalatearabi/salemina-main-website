import { Button } from 'antd'
import { Link } from 'react-router-dom'
import './style.scss'

import downloadIcon from '../../assets/icons/download.svg'
import bazarIcon from '../../assets/icons/cafeBazar.svg'
import myketIcon from '../../assets/icons/myket.svg'
import linkedin from '../../assets/icons/linkedin.svg'
import instagram from '../../assets/icons/insta.svg'
import youtube from '../../assets/icons/youtube.svg' 
import facebook from '../../assets/icons/facebook.svg' 

export default function Footer() {
  return (
    <div className='footer'>
      <div className='footerTitle'>
        <h1>سالمینا</h1>
      </div>
      
      <div className='footerLinksWrapper'>
        <Link to="/#keyFeatures" className="footerLink">ویژگی ها</Link>
        <Link to="/howItWorks" className="footerLink">نحوه کارکرد</Link>
        <Link to="/aboutUs" className="footerLink">درباره ما</Link>
        <Link to="/contact" className="footerLink">تماس با ما</Link>
        <Link to="/#blogSection" className="footerLink">وبلاگ</Link>
      </div>
      
      <div className='footerDownloadLinksWrapper'>
        <Button type="primary" disabled className='directDownload' href="" download>
          <img src={downloadIcon} alt='directDownloadButton' />
          <span>دانلود مستقیم</span>
        </Button>
        <Button type="primary" className='unDirectDownload' href="" download>
          <img src={bazarIcon} alt='unDirectDownload' />
          <span>دانلود از کافه بازار</span>
        </Button>
        <Button type="primary" className='unDirectDownload' href="" download>
          <img src={myketIcon} alt='unDirectDownload' />
          <span>دانلود از مایکت</span>
        </Button>
      </div>
      
      <div className='footerSocialMedia'>
        <a href="#"><img src={facebook} alt='facebook' /></a>
        <a href="#"><img src={youtube} alt='youtube' /></a>
        <a href="#"><img src={instagram} alt='instagram' /></a>
        <a href="#"><img src={linkedin} alt='linkedin' /></a>
      </div>

      <div className='footerCopyright'>
        <span>سیاست حفظ حریم خصوصی</span>
        <div className='separator'></div>
        <span>اطلاعات حقوقی</span>
        <div className='separator'></div>
        <span>حق کپی‌رایت © سالمینا ۲۰۲۴</span>
      </div>
    </div>
  )
}