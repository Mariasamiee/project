import VideoCard from "./VideoCard";

function GameVid() {
    const videos = [
        { img: "./image/3.3.png", title: "Alan Wake 2" },
        { img: "./image/3.2.png", title: "The Last of Us Part 1" },
        { img: "./image/3.1.png", title: "Metal Gear Solid Delta: Snake Eater" },
    ]

    return (
        <div className="vid-container">
            <h2 className="vid-title">جدیدترین نقد و بررسی ها</h2>
            <div className="vid-cards">
                {videos.map((video, index) => (
                    <VideoCard key={index} img={video.img} title={video.title} />
                ))}
            </div>
            <button className="btn-gamevid">مشاهده همه</button>
        </div>
    )
}
export default GameVid