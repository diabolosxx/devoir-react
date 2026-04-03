
import React from 'react';
import './styles.css';

class app extends React.Component {
  render() {
    return (
      <div>
        <header>
          <nav class="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
            <div class="container-fluid">
              <a class="navbar-brand" href="#">JOHN DOE</a>
              <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
              </button>
              <div class="d-flex justify-content-end">
                <div class="collapse navbar-collapse"  id="navbarNavAltMarkup">
                  <div class="navbar-nav" >
                    <a class="nav-link active" aria-current="page" href="#">Home</a>
                    <a class="nav-link" href="#">SERVICES</a>
                    <a class="nav-link" href="#">PORTFOLIO</a>
                    <a class="nav-link" href="#">CONTACT</a>
                    <a class="nav-link" href="#">MONTION LEGAL</a>
                  </div>
                </div>
              </div>
            </div>
          </nav>
          <div class= "justify-content-center align-items-center d-flex flex-column h-100">
            <h1 class="text-white text-center">Bonjour, je suis JOHN DOE</h1>
            <h2 class="text-white text-center">Je suis un développeur web</h2>
            <div class="d-flex justify-content-center ">
              <a class="btn btn-danger" href="#" role="button">En savoir plus</a>
            </div>
          </div>
        </header>
        
     </div>
    );
  }

}