import HolidayCard from './HolidayCard';

function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        backgroundColor: '#f0f4f8',
      }}
    >
      <HolidayCard />
    </div>
  );
}

export default App;
