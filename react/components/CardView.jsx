import "../styles/CardView.css"
import river from './river.jpeg';
import forest from './forest.jpeg';
import mountain from './mountain.jpeg';

export function CardView(){
    return(
        <>
        <div className="main-container">
        <section className="inner-container">
            <img src={forest} className="one"></img>
            <h2 className="h2">Heading here</h2>
            <p className="para">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit ad repellat quasi rerum pariatur voluptate ducimus mollitia at eos rem.</p>
            <button className="btn2" type="button">LEARN MORE</button>
        </section>
        <section className="inner-container center">
            <img src={river} className="two"></img>
            <h2 className="h2">Heading here</h2>
            <p className="para">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit ad repellat quasi rerum pariatur voluptate ducimus mollitia at eos rem.</p>
            <button className="btn2 pink" type="button">LEARN MORE</button>
        </section>
        <section className="inner-container">
            <img src={mountain} className="three"></img>
            <h2 className="h2">Heading here</h2>
            <p className="para">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit ad repellat quasi rerum pariatur voluptate ducimus mollitia at eos rem.</p>
            <button className="btn2" type="button">LEARN MORE</button>
        </section>
    </div>
        </>
    )
}