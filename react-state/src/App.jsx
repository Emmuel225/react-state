import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Jane Doe",
        bio: "Frontend Developer passionate about creating intuitive user experiences.",
        imgSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
        profession: "Software Engineer"
      },
      shows: false,
      secondsSinceMount: 0
    };
  }

  // Initialize interval in componentDidMount
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        secondsSinceMount: prevState.secondsSinceMount + 1
      }));
    }, 1000);
  }

  // Clean up interval in componentWillUnmount
  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // Toggle show/hide functionality
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  render() {
    const { person, shows, secondsSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Profile Viewer</h1>
          
          <div className="timer">
            <p>Component mounted for: <strong>{secondsSinceMount} seconds</strong></p>
          </div>
          
          <button 
            onClick={this.toggleShow}
            className="toggle-btn"
          >
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          {shows && (
            <div className="profile-card">
              <img 
                src={person.imgSrc} 
                alt={person.fullName} 
                className="profile-img"
              />
              <div className="profile-info">
                <h2>{person.fullName}</h2>
                <h3>{person.profession}</h3>
                <p>{person.bio}</p>
              </div>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;