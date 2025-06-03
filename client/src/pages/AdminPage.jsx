import { useState } from "react";
import { addDestination } from '../api';
import "../styles.css";

const AdminPage = () => {

  const [addDest,setAddDest] = useState({
    name:'',
    location:'',
    mapLink:'',
    contactNo:'',
    packageCost:''
  });

  const handleChange = (e)=>{
     setAddDest({...addDest, [e.target.name] : e.target.value});
  };

  const [status, setStatus] = useState('');

  const handleSubmit = async (e)=>{
     e.preventDefault();
     try{
      await addDestination(addDest);
      setStatus('Destination added successfully!');
      setTimeout(() => setStatus(''), 3000);
      setAddDest({
        name:'',
        location:'',
        mapLink:'',
        contactNo:'',
        packageCost:''
      });
     }catch(err){
      setStatus("Error adding destination.");
      setTimeout(() => setStatus(''), 3000);
      console.error(err);
     }
  };

    return (
     <div className="card-center">
    <div className="card">
      <h1>Welcome community member!</h1><hr></hr>
      <h2>Add new destination!</h2>
       
      <form onSubmit={handleSubmit}>
        <input
          name = 'name'
          type = 'text'
          placeholder= "Destination Name"
          value = {addDest.name}   
          onChange= {handleChange}  
          required   
        />
         <input
          name = 'location'
          type = 'text'
          placeholder= "Location"
          value = {addDest.location}   
          onChange= {handleChange} 
          required    
        /> 
        <input
          name = 'mapLink'
          type = 'url'
          placeholder= "Google Maps Link (Embedded)"
          value = {addDest.mapLink}   
          onChange= {handleChange}    
          required 
        /> 
        <input
          name = 'contactNo'
          type = 'number'
          placeholder= "Contact Number"
          value = {addDest.contactNo}   
          onChange= {handleChange}   
          required  
        />
         <input
          name = 'packageCost'
          type = 'text'
          placeholder= "Package Cost"
          value = {addDest.packageCost}   
          onChange= {handleChange}
          required     
        /> 
         <button type="submit" style={{width:'36%',height:'60px', marginTop:'18px'}} >Add Destination</button>
      </form>
      {status && <p>{status}</p>}
    </div>
    </div>
  )
}

export default AdminPage