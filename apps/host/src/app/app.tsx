import * as React from 'react';
import NxWelcome from "./nx-welcome";
import { Link, Route, Routes } from 'react-router-dom';

const Remote3 = React.lazy(() => import('remote3/Module'));
const RemoteButton = React.lazy(() => import('remote3/RemoteButton'));

export function App() {
  return (
    <React.Suspense fallback={null}>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/remote3">Remote3</Link></li>
      </ul>
      <Routes>
        <Route path="/" element={
          <div>
            <NxWelcome title="host" />
            <div><RemoteButton /></div>
          </div>
        } />
        <Route path="/remote3" element={(
          <div>
            <RemoteButton />
            <Remote3 />
          </div>
        )} />
      </Routes>
    </React.Suspense>
  );
}

export default App;
