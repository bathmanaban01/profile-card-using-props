import React from 'react'
import ProfileCard from './components/profile.jsx'
import './components/profile.css'
import user from './components/info.jsx'

export const App = () => {
  
  return (
    <div className="app">
      <h1>Team Profiles</h1>
      <div className="card-container">
        {user.map((user, index) => (
          <ProfileCard
            key={index}
            name={user.name}
            age={user.age}
            role={user.role}
            image={user.image}
             
          />
        ))}
      </div>
    </div>
  )
}


export default App;