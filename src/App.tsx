import React, { Component } from 'react';

// Step 1: Define Props interface (empty in this case)
interface CounterProps {}

// Step 2: Define State interface
interface CounterState {
  count: number;
}

// Step 3: Extend Component with props and state types
class Counter extends Component<CounterProps, CounterState> {
  // Step 4: Initialize typed state
  state: CounterState = {
    count: 0
  };

  // Step 5: Type method correctly (no args, no return)
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    // Step 6: Wrap JSX in parentheses to avoid return issues
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
