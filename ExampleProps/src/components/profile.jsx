// ProfileCard.jsx
import React from "react";

function ProfileCard(Props) {
    const { name, role, image, description , age } = Props;
    return (
      <>
    <div className="card">
                <img src={image} alt={name} />
                <h2>Name :{name}</h2>
                <h3> Age :{age}</h3>
                <h4>Role :{role}</h4>
                <p> Description :{description}</p>
    </div>
            

            </>
  );
}

export default ProfileCard;
