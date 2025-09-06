// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Thumbs } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/thumbs";

import React, { useState } from 'react';
import { FaCircleChevronRight, FaCircleChevronLeft } from "react-icons/fa6";
import Icon from '../icon/icon';
function Slider() {
  const [current, setCurrent] = useState(2);

  const [slides,setSlides] = useState([
    { img: './image/1.png', title: 'Call of Duty WW', desc: 'مانند دیگر بازی‌های بتل رویال سوار یک هواپیما خواهید شد' },
    { img: './image/2.png', title: 'Fortnite', desc: 'بازی محبوب سبک بتل رویال با قابلیت ساخت و ساز و شخصیت‌های متنوع' },
    { img: './image/3.png', title: 'Call of Duty Warzone', desc: 'مانند دیگر بازی‌های بتل رویال سوار یک هواپیما خواهید شد و روی نقشه فرود خواهید آمد. وجه تفاوت این بازی نسبت به بقیه در تعداد بازیکنان آن است.'},
    { img: './image/4.png', title: 'PUBG', desc: 'یکی از پیشگامان سبک بتل رویال با گرافیک واقع‌گرایانه' },
  ])

  return (
    <div className="slider-rtl">
      <div className="slider">
        <img className="main-image" src={slides[current].img} alt={slides[current].title} />
      </div>
      <div className="caption-box">
        <span className="badge">مقاله جدید</span>
        <h2>{slides[current].title}</h2>
        <p>{slides[current].desc}</p>
        <div className='icon-header'>
        <Icon name={"header-icon1"}/>
        </div>
        <div className='icon2-headerr'>
          <p>۲۰ نظر</p>
        </div>
        <div className='icon2-header'>
          <Icon name={"header-icon2"}/>
        </div>
      </div>
      <div className="thumbs-container">
        {slides.map((item, index) => (
          <React.Fragment key={index}>
            <FaCircleChevronRight className="icon-button prev"  />
            <FaCircleChevronLeft className="icon-button next"  />
            <img src={item.img} alt={item.title} className="thumbs " onClick={() => setCurrent(index)} />
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
export default Slider