import React, {Component} from "react";


class MyComponent extends Component {
    constructor(props) {
        super(props)
        this.state ={
            timer: 2
        }
    }
    checkNumber = () => {
        this.setState({timer: this.state.timer + 1})
    }
 
    chekNumber = () => {
        if(this.state.timer > 0)
        this.setState({timer: this.state.timer - 1})
        
        
    }
    setNumber = () => {
        this.setState({timer: this.state.timer = 0})
        
        
    }
    seNumber = () => {
        let myltiply = prompt ("Умножит")
        this.setState({timer: this.state.timer * myltiply })
        
        
    }
    DelNumber = () => {
        let Delit = prompt ("Делит")
        this.setState({timer: this.state.timer / Delit })
        
        
    }
    
  render() {
    return(
        <div>
            <h1>Hello My Component</h1>
            <h2>{this.state.timer}</h2>
            <button onClick={this.checkNumber}>Add</button>
            <button onClick={this.chekNumber}>Click</button>
            <button onClick={this.setNumber}>Reset</button>
            <button onClick={this.seNumber}>Myltiply</button>
            <button onClick={this.DelNumber}>Delit  </button>
             
        </div>
    )
  }    
}


export default MyComponent 

