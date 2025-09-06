import React from "react";
import SearchBar from "./SearchBar";
import Theme from "./Theme";
import SignBtn from "./SignBtn";
import MenuBar from "./MenuBar";
function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="actions">
          <SignBtn />
          <Theme />
          <SearchBar />
        </div>
        <div className="menubar-header">
          <MenuBar />
        </div>
      </div>
    </header>
  )
}

export default Header