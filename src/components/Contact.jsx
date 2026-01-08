import { Link } from "react-router-dom"
import "../components/styles.css"

function Contact() {
  return (
    <div>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about" state={{course:"CSE"}}>About</Link>
        <Link to="/Contact">Contact</Link>
        <br></br>
      </div>
      <div class="main">
        <img src="pic,png.jpg" alt="Contact" style={{ width: "100%", height: "300px" }} />
        <div>
          <h3>Contact</h3>
          <p>Name: M. LOKESH SAI</p>
          <p>ID: 2500090015</p>
          <p>Program: B.tech</p>
          <p>Branch:CS&IT</p>
          <p>Email:lokeshsaimarri@gmail.com</p>
          <p>Phone No:9550693616</p>
          <p>github: https://github.com/lokesh-955</p>
        </div>
      </div>

    </div>
  )
}

export default Contact