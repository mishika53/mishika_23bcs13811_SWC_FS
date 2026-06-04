import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Card from './component/Card';

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={Card} />
      </Switch>
    </Router>
  );
}

export default App;
