import Header from "../Components/Header"
import Slider from "../Components/Slide"
import GameStore from "../Components/GameStore"
import GameInfo from "../Components/GameInfo"
import GameVid from "../Components/GameVid"
import Trailer from "../Components/Trailer"
import GmeCardVid from "../Components/GameCardVid"
import Footer from "../Components/Footer"
function Home(){
    return(
        <>
        <Header/>
        <Slider/>
        <GameStore/>
        <GameInfo/>
        <GameVid/>
        <Trailer/>
        <GmeCardVid/>
        <Footer/>
        </>
    )
}
export default Home