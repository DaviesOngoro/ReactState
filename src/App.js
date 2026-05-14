import React, { Component } from 'react';
import logo from './logo.svg';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'Jane Developer',
        bio: 'Full-stack developer passionate about React and clean UI.',
        imgSrc: logo,
        profession: 'Software Engineer',
      },
      shows: false,
      secondsSinceMount: 0,
    };
    this.intervalId = null;
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prev) => ({
        secondsSinceMount: prev.secondsSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  toggleShow = () => {
    this.setState((prev) => ({ shows: !prev.shows }));
  };

  render() {
    const { person, shows, secondsSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <p className="mount-timer" aria-live="polite">
            Time since mount: {secondsSinceMount}s
          </p>

          <button
            type="button"
            className="toggle-profile-btn"
            onClick={this.toggleShow}
          >
            {shows ? 'Hide profile' : 'Show profile'}
          </button>

          {shows && (
            <article className="profile-card">
              <img
                src={person.imgSrc}
                alt={person.fullName}
                className="profile-image"
              />
              <h2>{person.fullName}</h2>
              <p className="profession">{person.profession}</p>
              <p className="bio">{person.bio}</p>
            </article>
          )}
        </header>
      </div>
    );
  }
}

export default App;
