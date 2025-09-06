// import { IoGameController } from "react-icons/io5";
import Icon from "../icon/icon";
function MenuBar(){
    return(
        
        <div className="menu-wrapper">
        <ul className="menu-bar">
          <li >خانه</li>
          <li >فروشگاه</li>
          <li >درباره ما</li>
          <li>تماس با ما</li>
          <li >وبلاگ</li>
        </ul>
        {/* <IoGameController className="GameControll"/> */}
        <Icon name={"gamectrl"}/>
        </div>
    )
}
export default MenuBar