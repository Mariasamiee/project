import FooterRight from "./FooterRight";
import FooterMidle from "./FooterMidle";
import FooterLeft from "./FooterLeft";
import Icon from "../icon/icon";
function Footer() {
    return (
        <div className="footer">
            <FooterRight />
            <FooterMidle />
            <FooterLeft />
            <div className="footer-orange">
                <p>کپی بخش یا کل هر کدام از مطالب تنها با کسب مجوز مکتوب امکان پذیر است.</p>
                <div className="footer-orangeicon">
                    <Icon name={"footer-orangeicon"} />
                </div>
            </div>
        </div>
    )
}
export default Footer