import React from "react";
import Icon from "../icon/icon";
const videos = [
  { img: "./image/5.1.png", time: "08:56", title: "تریلر نسخه جدید Call Of Duty Mobile", detail: ["دو روز پیش", "۲۱ بازدید"], publisher: "آرمان", icon: <Icon name={"gamecardvidicon1"} />, icon2: <Icon name={"gamecardvidicon2"} /> },
  { img: "./image/5.2.png", time: "08:56", title: "تریلر جذاب برای بازی Marathon", detail: ["سه روز پیش", "۲۱ بازدید"], publisher: "آرمان", icon: <Icon name={"gamecardvidicon1"} />, icon2: <Icon name={"gamecardvidicon2"} /> },
  { img: "./image/5.3.png", time: "08:56", title: "اولین لانچ تریلر سینمایی و لایو اکشن بازی Diablo 4", detail: ["یک هفته پیش", "۱۰۰ بازدید"], publisher: "آرمان", icon: <Icon name={"gamecardvidicon1"} />, icon2: <Icon name={"gamecardvidicon2"} /> },
  { img: "./image/5.4.png", time: "08:56", title: "نخستین تریلر گیم‌پلی بازی Marvel’s Spider-Man 2 منتشر شد.", detail: ["یک‌ماه پیش", "۳ بازدید"], publisher: "آرمان", icon: <Icon name={"gamecardvidicon1"} />, icon2: <Icon name={"gamecardvidicon2"} /> },
]

function GmeCardVid() {
  return (
    <div className="GmeCardVid-container">
      {videos.map((video, index) => (
        <article key={index} className="GmeCardVid-card">
          <div className="GmeCardVid-image">
            <img src={video.img} alt="" />
            <span className="time">{video.time}</span>
          </div>
          <div className="GmeCardVid-card-body">
            <h3 className="GmeCardVid-title">{video.title}</h3>
            <div className="detail">
              <span className="gamecardvidicon11">{video.icon}</span>

              {video.detail.map((d, index) => (
                <span key={index}>{d}</span>
              ))}
              <span className="gamecardvidicon22">{video.icon2}</span>
            </div>

            <div className="publisher">
              <span className="label">منتشرکننده: {video.publisher}</span>
              <div className="avatars">
                <span className="avatar" />
              </div>
            </div>
          </div>
        </article>
      ))}
      <button className="GmeCardVid-btn">مشاهده همه</button>
    </div>
  )
}
export default GmeCardVid