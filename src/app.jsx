import React, { Component } from 'react'
import Navbar from "./Components/Navbar"
import Header from "./Components/Header"

export default class App extends Component {
  render() {

    return (
      <div>
       <Navbar/>
       <Header/>
      </div>
    )
  }
}
