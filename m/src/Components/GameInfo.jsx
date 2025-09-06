import SmallCard from "./SmallCard";
import LargeCard from "./LargeCard";
import Icon from "../icon/icon";

function GameInfo() {
    const smallcard = [
        { tags: ["اخبار", "ورزشی"], title: "بازی NBA 2K 2023 رکورد فروش شکست", excerpt: "۲۰۰ نفر این مقاله را خوانده‌اند.", img: "./image/2.2.png", icon: <Icon name={"gameinfoicon"} /> },
        { tags: ["بازی‌های جدید", "اکشن"], title: "نسخه جدید اساسینز کرید با عنوان میراژ منتشر شد", excerpt: "۵۴۷ نفر این مقاله را خوانده‌اند.", img: "./image/2.4.png", icon: <Icon name={"gameinfoicon"} /> },
        { tags: ["موسیقی"], title: "موسیقی بازی The Last of Us رکورددار بیشترین دانلود", excerpt: "۳۲ نفر این مقاله را خوانده‌اند.", img: "./image/2.3.png", icon: <Icon name={"gameinfoicon"} /> }
    ]

    const largecard = {
        tags: ["بازی‌های فکری", "سبک پازل"], title: "بازی Hello Neighbor منتشر شد", excerpt: "سلام همسایه از خاص ترین، زیباترین و محبوب ترین بازیهای ماجراجویی – ترسناک با ساخت فوق العاده از tinyBuild برای اندروید است که دقایقی پیش ...", img: "./image/2.1.png"
    }

    return (
        <div className="gamrinfo-container">
            <h2 className="section-title">جدیدترین مقالات</h2>
            <div className="grid">
                <div className="left-col">
                    {smallcard.map((article, index) => (
                        <SmallCard key={index} article={article} />
                    ))}
                </div>
                <LargeCard article={largecard} />
            </div>
        </div>
    )
}
export default GameInfo