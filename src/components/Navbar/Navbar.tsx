import React, { useState, useEffect } from 'react';
import { Button, Layout , Tooltip} from 'antd';
import { HashLink as Link } from 'react-router-hash-link';
import { useLocation } from 'react-router-dom';
import logo from '../../assets/images/Logo1.svg';


import './index.scss';

const { Header } = Layout;

const Navbar: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 992);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const isHomePage = location.pathname === '/';

  return (
    <Layout>
      <Header style={{ zIndex: 1000, width: '100%' }} className="navbar">
        <Link to={'/'} className="logo">
          <img src={logo} alt="logo" style={{ height: '32px', marginTop: '25px' }} />
        </Link>

        {/* Desktop Menu */}
        {!isMobile && (
          <nav className="desktopMenu">
            <ul>
              <li>
                {isHomePage ? (
                  <Link smooth to="#keyFeatures">
                    ویژگی‌ها
                  </Link>
                ) : (
                  <Link to="/#keyFeatures">ویژگی‌ها</Link>
                )}
              </li>
              <li>
                <Link to="/dependency">نحوه کارکرد</Link>
              </li>
              <li>
                <Link to="/story">درباره ما</Link>
              </li>
              <li>
                {isHomePage ? (
                  <Link smooth to="#blogSection">
                    وبلاگ
                  </Link>
                ) : (
                  <Link to="/#blogSection">وبلاگ</Link>
                )}
              </li>
            </ul>
          </nav>
        )}

        {/* دکمه دانلود سالمینا - غیرفعال شده */}
<Tooltip title="به‌زودی">
  <span className="tooltipWrapper">
    <Button 
      type="primary" 
      disabled 
      className="headerDownloadButton" 
      style={{ height: '40px' }}
    >
      دانلود سالمینا
    </Button>
  </span>
</Tooltip>
      </Header>
    </Layout>
  );
};

export default Navbar;