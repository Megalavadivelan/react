import "../styles/NavBar.css"
export function NavBar(){
    return(
        <>
        <header className="heading">
        <div>
            <img src="https://preview.colorlib.com/theme/ithost/img/logo.png"></img>
        </div>
        <div className="inner_box1">
        <nav>
        <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Services</li>
            <li>News</li>
            <li>Contact</li>
        </ul>
        </nav>
        <button type="button" className="btn1">Login/Register</button>
        </div>
        <div className="menu_box">
            <i className="fa fa-list"></i>
        </div>
        
    </header>
        </>
    )
}