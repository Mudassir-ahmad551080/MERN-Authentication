import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Dashboard</h1>
        <div style={styles.userInfo}>
          <h2 style={styles.welcome}>Welcome, {user?.name}!</h2>
          <div style={styles.details}>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>User ID:</strong> {user?.id}</p>
            <p><strong>Joined:</strong> {new Date(user?.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        <button onClick={handleLogout} style={styles.button}>
          Logout
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    padding: '20px'
  },
  card: {
    background: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    padding: '40px',
    width: '100%',
    maxWidth: '500px'
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333'
  },
  userInfo: {
    marginBottom: '30px'
  },
  welcome: {
    fontSize: '24px',
    marginBottom: '20px',
    color: '#007bff'
  },
  details: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '4px',
    lineHeight: '1.8'
  },
  button: {
    width: '100%',
    padding: '12px',
    borderRadius: '4px',
    border: 'none',
    background: '#dc3545',
    color: 'white',
    fontSize: '16px',
    cursor: 'pointer'
  }
};

export default Dashboard;