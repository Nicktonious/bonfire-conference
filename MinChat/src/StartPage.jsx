import React from 'react';
import myGif from '../src/assets/dark-souls-bonfire.gif';

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    backgroundColor: '#1c5e58ff',
  },

  content: {
    width: '50vh',
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: '#66857bff',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },

  title: {
    color: '#34333aff',
    marginBottom: '2rem',
  },

  primaryButton: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#34333aff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    // margin: '10px',
    transition: 'background-color 0.3s',
  },

  secondaryButton: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#1c5e58ff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    margin: '10px',
    transition: 'background-color 0.3s',
  },

  joinSection: {
    marginTop: '2rem',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '10px',
  },

  input: {
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    width: '250px',
  },
}

const StartPage = ({ /*styles,*/ onCreateRoom, onJoinCall }) => {
    const [roomCode, setRoomCode] = React.useState('');

    return (
        <div style={styles.container}>
            <div> <img src={myGif} alt="" /></div>
            <div style={styles.content}>
                <h1 style={styles.title}>Bonfire</h1>
                <button
                    style={styles.primaryButton}
                    onClick={onCreateRoom}
                >
                    Создать комнату
                </button>

                <div style={styles.joinSection}>
                    <input
                        type="text"
                        placeholder="Введите код комнаты"
                        value={roomCode}
                        onChange={(e) => setRoomCode(e.target.value)}
                        style={styles.input}
                    />
                    <button
                        style={styles.secondaryButton}
                        onClick={() => onJoinCall(roomCode)}
                        disabled={!roomCode.trim()}
                    >
                        Подключиться
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StartPage;