import { useNavigate } from "react-router-dom";
import '../styles.css';

const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="card-center">
    <div className="card">
          
          <h1 style={{fontSize: 35, margin : '30px 0 15px'}}>Welcome to BudgetTrip!</h1>
          <hr></hr>
          <h2>Login As</h2>
          <button style={btn} onClick={()=>navigate('/pages/UserPage')}>User</button>
          <button style={btn} onClick={()=>navigate('/pages/AdminPage')}>Community Member</button>
 
    </div>
    </div>
  )
}

const btn ={
  width:'43%'  
}

export default LandingPage;