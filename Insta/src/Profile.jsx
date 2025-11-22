import React, { useState,useEffect } from 'react'
import axios  from 'axios'

function Profile() {

    const[profile,setProfile]=useState(null);

    const [followers,setFollowers]=useState([]);

    const [unfollow,setUnfollow]=useState(0);

    useEffect(()=>{
        axios.get('http://localhost:3000/profile')
        .then(data=>setProfile(data.data))
        .catch(err=>console.log(err))

        axios.get('http://localhost:3000/followers')
        .then(data=>setFollowers(data.data))
        .catch(err=>console.log(err))
        
    },[setUnfollow]);

    function HandleOnChange(e){
        setProfile(prev=>({
            ...prev,
            [e.target.name]:e.target.value
        }))
    }

    const handleUpdate = async()=>{
        axios.put('http://localhost:3000/profile',profile)
        .then(console.log("update"))
        .catch(err=>console.log(err))
    }

    const handleunfollow=async(id)=>{
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(alert("unfollow"))
        .then(setUnfollow(!unfollow))
        .catch(err=>console.log(err))
    }



  return (
    <div className="m-5">
        {profile ? (
            <div>
                <img src={profile.image_url} className="profile rounded-circle" alt="profile image"/>
                <h5>{profile.username}</h5>

                <input type="text"
                            value={profile.username}
                            name="username"
                            className="form-control my-4"
                            onChange={HandleOnChange}
                
                />

                <input type="text" 
                    value="image_url"
                    name={profile.image_url}
                    className="form-control"
                     onChange={HandleOnChange}
                
                />

                <button className="btn btn-primary my-4"
                onClick={handleUpdate}
                >Update</button>
            </div>
        ):(
            <div>Loding Profile</div>
        )}

        {followers.length >0 ? (
            followers.map(follower => 
                <div key={follower.id} className="d-flex my-2">
                    {follower.username}
                    <button className="btn btn-secondary ms-auto" onClick={()=>{handleunfollow(follower.id)}}>Unfollow</button>

                </div>
            )

        ):(
            <div>Loding followers</div>
        )}
    </div>
  )
}

export default Profile