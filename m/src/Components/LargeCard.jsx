import { TiArrowRight,TiArrowLeft  } from "react-icons/ti";
function LargeCard({ article }) {
  return (
    <div className="card-gamrinfo">
      <img src={article.img} alt="" />
      <div className="gamrinfo-overlay" />
      <div className="gamrinfo-content">
      <TiArrowLeft className="TiArrowLeft"/>
      <TiArrowRight className="TiArrowRight"/>
        <div className="tags">
          {article.tags.map((tag, index) => (
            <span className="tag2" key={index}>{tag}</span>
          ))}
        </div>
        <h3 className="title">{article.title}</h3>
        <p className="excerpt2">{article.excerpt}</p>
        <button className="btn2">مشاهده مقاله</button>
      </div>
    </div>
  )
}
export default LargeCard