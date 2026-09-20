import { Button, Tooltip } from 'antd'
import { HashLink as Link } from 'react-router-hash-link'
import { useLocation } from 'react-router-dom'
import './style.scss'

import downloadIcon from '../../assets/icons/download.svg'
import bazarIcon from '../../assets/icons/cafeBazar.svg'
import myketIcon from '../../assets/icons/myket.svg'
import linkedin from '../../assets/icons/linkedin.svg'
import instagram from '../../assets/icons/insta.svg'
import youtube from '../../assets/icons/youtube.svg' 
import facebook from '../../assets/icons/facebook.svg' 

export default function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className='footer'>
      <div className='footerTitle'>
        <h1>سالمینا</h1>
      </div>
      
      <div className='footerLinksWrapper'>
        {isHomePage ? (
          <Link smooth to="#keyFeatures" className="footerLink">ویژگی ها</Link>
        ) : (
          <Link to="/#keyFeatures" className="footerLink">ویژگی ها</Link>
        )}
        <Link to="/dependency" className="footerLink">نحوه کارکرد</Link>
        <Link to="/story" className="footerLink">درباره ما</Link>
        {isHomePage ? (
          <Link smooth to="#blogSection" className="footerLink">وبلاگ</Link>
        ) : (
          <Link to="/#blogSection" className="footerLink">وبلاگ</Link>
        )}
      </div>
      
      {/* بقیه بدون تغییر */}
      
      <div className='footerDownloadLinksWrapper'>
        <Tooltip title="به‌زودی">
          <span className="tooltipWrapper">
            <Button type="primary" disabled className='directDownload' href="" download>
              <img src={downloadIcon} alt='directDownloadButton' />
              <span>دانلود مستقیم</span>
            </Button>
          </span>
        </Tooltip>
        <Tooltip title="به‌زودی">
          <span className="tooltipWrapper">
            <Button type="primary" disabled className='unDirectDownload' href="" download>
              <img src={bazarIcon} alt='unDirectDownload' />
              <span>دانلود از کافه بازار</span>
            </Button>
          </span>
        </Tooltip>
        <Tooltip title="به‌زودی">
          <span className="tooltipWrapper">
            <Button type="primary" disabled className='unDirectDownload' href="" download>
              <img src={myketIcon} alt='unDirectDownload' />
              <span>دانلود از مایکت</span>
            </Button>
          </span>
        </Tooltip>
      </div>
      
      <div className='footerSocialMedia'>
        <a href="#"><img src={facebook} alt='facebook' /></a>
        <a href="#"><img src={youtube} alt='youtube' /></a>
        <a href="#"><img src={instagram} alt='instagram' /></a>
        <a href="#"><img src={linkedin} alt='linkedin' /></a>
      </div>


       <div className='footerCertificates'>
        <a 
          referrerPolicy='origin' 
          target='_blank' 
          rel="noreferrer"
          href='https://trustseal.enamad.ir/?id=7525031&Code=OPi6wo6BNHJDK6W0ZNrBHTUe8dqBBAIz'
        >
          <img 
            referrerPolicy='origin' 
            src='https://trustseal.enamad.ir/logo.aspx?id=7525031&Code=OPi6wo6BNHJDK6W0ZNrBHTUe8dqBBAIz' 
            alt='نماد اعتماد الکترونیکی سالمینا' 
            style={{ cursor: 'pointer' }} 
            code='OPi6wo6BNHJDK6W0ZNrBHTUe8dqBBAIz'
            
            onError={(e) => {
              e.currentTarget.onerror = null; 
              e.currentTarget.src = "https://cdn.zarinpal.com/badges/trustLogo/enamad.png"; 
            }}
          />
        </a>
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