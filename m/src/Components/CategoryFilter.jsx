import { FaChevronDown } from "react-icons/fa";
function CategoryFilter() {
    return (
        <div className="select-box">
            <select name="" id="">
                <option >پرفروش ترین ها</option>
                <option >1 </option>
                <option >2  </option>
                <option >3</option>
                <option >4</option>
            </select>
            <FaChevronDown className="select-icon" size={22} />
            </div>
    )
}
export default CategoryFilter