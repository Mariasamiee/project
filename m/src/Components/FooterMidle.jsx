import React from "react";

const popularPages = [
    "جدیدترین بازی ها",
    "مقالات",
    "فروشگاه",
    "درباره ما",
    "تماس با ما",
    "تماس با ما",
]

function FooterMidle() {
    return (
        <div className="footer-midle">
            <h3>پربازدیدترین صفحات</h3>
            <ul>
                {popularPages.map((page, index) => (
                    <li key={index}>{page}</li>
                ))}
            </ul>
        </div>
    )
}
export default FooterMidle