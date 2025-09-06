import Icon from "../icon/icon"

const trailers = [
  { img: "./image/4.1.png", title: "تریلر رسمی بازی Metal Gear Solid Delta: Snake Eater", desc: "شایعه ساخت Metal Gear Solid Delta: Snake Eater قوت گرفت. طبق گفته ها و نشریات وابسته به استودیو های سازنده این عنوان خاطره انگیز، خبر های خوبی از ساخت نسخه ریمیک و یا همان بهبود یافته در راه است." }
]

function Trailer() {
  return (
    <div className="trailer-container">
      <h2 className="trailer-title">تریلر بازی ها</h2>
      <div className="trailer-cards">
        {trailers.map((trailer, index) => (
          <div className="trailer-card" key={index}>
            <div className="trailer-image">
              <img src={trailer.img} alt={trailer.title} />
              <div className="trailer-icon1">
                <Icon name={"vidicon"} />
              </div>
              <div className="trailer-icon2">
                <Icon name={"trailericon"} />
              </div>
            </div>
            <h3>{trailer.title}</h3>
            <p>{trailer.desc}</p>
            <hr />
            <div className="trailer-btm">
              <div className="addtoplaylist">
                <Icon name={"addtoplaylist"} />
              </div>
              <div className="share">
                <Icon name={"share"} />
              </div>
              <div className="like">
                <Icon name={"like"} />
              </div>
              <div className="more">
                <Icon name={"more"} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Trailer