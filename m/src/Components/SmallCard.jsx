function SmallCard({ article }) {
  return (
    <div className="card-small">
      <div className="card-body">
        <div className="tags">
          {article.tags.map((tag, index) => (
            <span className="tag" key={index}>{tag}</span>
          ))}
        </div>
        <h3 className="title">{article.title}</h3>
        <p className="smallcardinfoicon"> {article.icon}</p> 
        <p className="excerpt">{article.excerpt}</p>
        <button className="btn">مشاهده مقاله</button>
      </div>
      <div className="thumb">
        <img src={article.img} alt="" />
      </div>
    </div>
  )
}
export default SmallCard