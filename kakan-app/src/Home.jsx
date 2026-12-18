import './App'
import Header from './Header'
// import background from './background.png'

function Home(){
    return(
        <>
        <Header/>
        <header id="home">
        <div className="section__container header__container">
            <div className="header__content">
                <h2>Hi, I am</h2>
                <h1>SKYLA KHAN</h1>
                <h3>UI/UX Designer</h3>
                <p>We create modern, responsive, and user-friendly websites that help businesses and individuals grow online. From clean and attractive designs to powerful functionality, we combine creativity with the latest web technologies to deliver fast, secure, and professional websites.</p>
                <div className="header__btns">
                    <button className="btn">Download CV</button>
                    <button className="btn">Contact Me</button>
                </div>
            </div>
            <div className="header__image">
                {/* <img src={background} alt=""/> */}
            </div>
        </div>
   </header>
        </>
    )
}
export default Home