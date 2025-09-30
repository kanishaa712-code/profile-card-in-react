import './App.css'
import Card from './assets/Card'
import profile from "./assets/profilepic.jpeg"

function App() {
  return (
    <>
      <Card>
        <div className="card-header">
          <img src={profile} alt="profile" className="profile-pic" />
          <span className="badge">PRO</span>
        </div>
        <h1 className="name">Anisha</h1>
        <p className="location">Karachi</p>
        <p className="role">Full Stack Developer</p>

        <div className="buttons">
          <button className="btn primary">Message</button>
          <button className="btn outline">Following</button>
        </div>

        <div className="skills">
          <h3>Skills</h3>
          <div className="tags">
            <span>Grapgic Designing</span>
            <span>Frontend</span>
            <span>Backend</span>
          </div>
        </div>
      </Card>
    </>
  )
}

export default App
