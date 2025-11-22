import React, { useState,useEffect } from 'react'
import axios from 'axios';

function Suggestions() {

   const[profile,setProfile]=useState(null);

   const[suggestions,setSuggestions]=useState([]);

   useEffect(()=>{
    fetch('http://localhost:3000/profile').
    then(data=>data.json()).
    then(data=>setProfile(data)).
    catch(err=>console.log(err))

    fetch('http://localhost:3000/suggestion').
    then(data=>data.json()).
    then(data=>setSuggestions(data)).
    catch(err=>console.log(err))
   },[]);

   const handleFollow=async(id,username)=>{
    axios.post('http://localhost:3000/followers',{"id":id,"username":username}.
        then(alert('followed'))
        .catch(err=>console.log(err))

    )
   }

return (
    <div className="suggestion m-75 m-4">
        {profile ?
      <div className="d-flex">
          <img className="dp rounded-circle" src={profile.image_url} alt="profile pic"/>
          <h5>{profile.username}</h5>
          <small className="ms-auto text-primary">Switch</small>
      </div>
      : <p>Loding</p>}
        <div className="d-flex"><p>Suggested For You</p>
        <b className="ms-auto">See All</b>
      </div>

      {suggestions.length > 0 ? (
            <div>
                {suggestions.map((suggestion)=>(
                    <div key={suggestion.id}>
                        <div className="d-flex">
                            <img className="dp rounded-circle" src={suggestion.image_url} alt="profile pic"/>
                            <h5>{suggestion.username}</h5>
                            <a onClick={()=>{handleFollow(suggestion.id,suggestion.username)}} className="text-primary ms-auto">Follow</a>
                        </div>
                    </div>
                ))}
            </div>
        ):(
            <div>
                Loding Posts
            </div>
        )}


    </div>
  )
}
export default Suggestions;


