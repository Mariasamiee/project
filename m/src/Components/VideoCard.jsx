import { HiMiniPlay } from "react-icons/hi2";

function VideoCard({ img, title }) {
    return (
        <div className="vid-card" style={{ backgroundImage: `url(${img})` }} >
            <div className="overlay">
                <p className="vid-text">ویدیو نقد و بررسی بازی</p>
                <p className="vid-gamee">{title}</p>
                < HiMiniPlay className="btn-vid" />
            </div>
        </div>
    )
}
export default VideoCard