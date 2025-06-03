import { useState, useEffect } from "react";
import { fetchDestinations } from "../api";
import "../styles.css";

const UserPage = () => {
  const [destinations, setDestinations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortByBudget,setSortByBudget] = useState("");
  const [showAll,setShowAll]=useState(false);

  useEffect(() => {
    const getDestinations = async () => {
      try {
        const data = await fetchDestinations();
        setDestinations(data);
      } catch (error) {
        console.error("Error fetching destinations:", error);
      }
    };
    getDestinations();
  }, []);

  const filtered = searchTerm ? destinations.filter(dest =>
    dest.name.toLowerCase().includes(searchTerm.toLowerCase())
  ):showAll?
  destinations
  :destinations.slice(0,2);

  if(sortByBudget === "lowToHigh"){
      filtered.sort((a,b) => a.packageCost-b.packageCost);
   }else if(sortByBudget === "highToLow"){
      filtered.sort((a,b) => b.packageCost-a.packageCost);
   }

  return (
    <div className="container">
      <h1>Explore Destinations</h1>
      <input
        type="text"
        placeholder="Search destinations..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width:"60%"
        }}
      />

      <button style={{marginLeft:"15px", width:'171px',height:"50px"}} onClick={()=>{setShowAll(!showAll);}}>{!showAll?"Show All":"Show Less"}
      </button>

      <div>
       <select onChange ={(e)=>setSortByBudget(e.target.value)} defaultValue="">
        <option value="">Sort by budget</option>
        <option value="lowToHigh">Low to high</option>
        <option value="highToLow">High to low</option>
       </select>
      </div>
        
      <ul className="dest-list">
        {filtered.length>0?
          filtered.map((dest) => (
          <li className="list-card" key={dest.id}>
            <div>
            <h3>{dest.name}</h3>
            <p>{dest.location}</p>
            <p>Package Cost: Rs.{dest.packageCost}</p>
            </div>
            <iframe src={dest.mapLink} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerpolicy="no-referrer-when-downgrade">
          </iframe>
          </li>
          ))
        :<p>No search found!</p>
        }
      </ul>
    </div>
  );
};

export default UserPage;
