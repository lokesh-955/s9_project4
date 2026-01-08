import { Link } from "react-router-dom"
import "../components/styles.css"

function Master(){
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about" state={{course:"CSE"}}>About</Link>
        <Link to="/Contact">Contact</Link>
        <br></br>
        
        </div>
        <h1>Welcome to the Master's class</h1> 
        <input type="text" placeholder="msg here" name="txtmsg" width="1000px"></input>       
        </>
    )
}

export default Master