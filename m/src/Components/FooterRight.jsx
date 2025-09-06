import React from "react";

const hotPosts = [
    { img: "./image/4.1.png", classImg: "img11", text: "این هفته چه بازی های معرفی می شوند.", classP: "p1"},
    { img: "./image/5.2.png", classImg: "img22", text: "جدیدترین تریلر بازی های جدید", classP: "p2" },
    { img: "./image/2.1.png", classImg: "img33", text: "این هفته چه بازی های معرفی می شوند.", classP: "p3"},
]

function FooterRight() {
    return (
        <div className="footer-right">
            <h3>داغترین مطالب هفته</h3>
            {hotPosts.map((post, index) => (
                <div key={index}>
                    <img src={post.img} alt="" className={post.classImg} />
                    <p className={post.classP}>{post.text}</p>
                </div>
            ))}
        </div>
    )
}
export default FooterRight