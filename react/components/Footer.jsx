import "../styles/Footer.css"

export function Footer(){
    return(
        <>
        <footer className="footer">

    <div className="footer-top">

        <div className="footer-logo">
            <h2>LOGO</h2>
            <p>SLOGAN COMPANY</p>
        </div>

        <div className="footer-column">
            <p>WEEKLY THEMES</p>
            <p>PRE-SALE FAQS</p>
            <p>SUBMIT A TICKET</p>
        </div>

        <div className="footer-column">
            <p>SERVICES</p>
            <p>THEME TWEAK</p>
        </div>

        <div className="footer-column">
            <p>SHOWCASE</p>
            <p>WIDGETKIT</p>
            <p>SUPPORT</p>
        </div>

        <div className="footer-column">
            <p>ABOUT US</p>
            <p>CONTACT US</p>
            <p>AFFILIATES</p>
            <p>RESOURCES</p>
        </div>

    </div>

    <div className="divider"></div>

    <div className="footer-bottom">

        <div className="copyright">
            © Copyright. All rights reserved.
        </div>
    </div>

</footer>
        </>
    )
}