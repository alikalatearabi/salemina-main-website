import { Button, Tooltip } from 'antd';
import downloadIcon from '../../assets/icons/download.svg'
import bazarIcon from '../../assets/icons/cafeBazar.svg'
import myketIcon from '../../assets/icons/myket.svg'
import homeImage from '../../assets/images/home1.svg'

import './style.scss'

const Home = () => {
    return (
        <div className='home'>
            <div className='homeText'>
                <h1>سالمینا</h1>
                <p>دستیار دیجیتال شما در انتخاب سالم ترین هاست</p>
                <div className='buttonsWrapper'>
                    <Tooltip title="به‌زودی">
                        <span>
                            <Button type="primary" disabled className='directDownload downloadButton' href="" download>
    <span>دانلود مستقیم</span>
    <img src={downloadIcon} />
</Button>
                        </span>
                    </Tooltip>
                    <Tooltip title="به‌زودی">
                        <span>
                            <Button type="primary" disabled className='unDirectDownload downloadButton' href="" download>
                                <span>دانلود از کافه بازار</span>
                                <img src={bazarIcon} />
                            </Button>
                        </span>
                    </Tooltip>
                    <Tooltip title="به‌زودی">
                        <span>
                            <Button type="primary" disabled className='unDirectDownload downloadButton' href="" download>
                                <span>دانلود از مایکت</span>
                                <img src={myketIcon} />
                            </Button>
                        </span>
                    </Tooltip>
                </div>
            </div>
            <div className='homeImage'>
                <img src={homeImage} alt='homeImage' className='homeImage' />
            </div>
        </div>
    );
}

export default Home;