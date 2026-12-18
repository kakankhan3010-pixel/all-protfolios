import './App.css'

function Header() {
 

  return (
    <>
    <div className='header_flex'>
    <div className="nav__header">
            <div className="nav__logo">
                <a href="#">SKYLA<span>.</span></a>
            </div>
            <div className="nav__menu__btn" id="menu-btn">
                <i className="ri-menu-line"></i>
            </div>
        </div>
        <ul className="nav__links" id="nav-links">
            <li><a href="home">Home</a></li>
            <li><a href="about">about</a></li>
            <li><a href="#service">Service</a></li>
            <li><a href="#client">Clients</a></li>
            <li><a href="#blog">Blog</a></li>
        </ul>
        <div className="nav__btns">
            <button className="btn">Hire Me</button>
        </div>
    </div>
      
    </>
  )
}

export default Header