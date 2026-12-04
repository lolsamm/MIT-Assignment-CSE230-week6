export default function About() {
  return (
    <div className="page-content">
      <h2>About This App</h2>
      <p>This weather app was built using React and Vite.</p>
      <ul>
        <li>React Router for client-side navigation</li>
        <li>Axios for API fetching</li>
        <li>Open-Meteo API for live weather data</li>
        <li>Local Storage for preserving user preferences</li>
      </ul>
    </div>
  );
}