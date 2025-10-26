import React from 'react';
import StartPage from './StartPage';
import MainPage from './MainPage';
import { appStyles } from './styles';
import { RoomChatClient } from './RoomChatClient.mjs';
import { WSClient } from './WSClient.mjs';

const App = () => {
    /**@type {WSClient} */
    let client; 
    // Connect().then(c => client = c);
    const [currentPage, setCurrentPage] = React.useState('start');
    const [isMicrophoneOn, setIsMicrophoneOn] = React.useState(true);
    const [isCameraOn, setIsCameraOn] = React.useState(true);

    // Обработчики для стартовой страницы
    const handleCreateRoom = () => {
        console.log('Создание комнаты');
        setCurrentPage('main');
    };

    const handleJoinCall = (roomCode) => {
        client.JoinRoom()
        console.log('Подключение к комнате:', roomCode);
        setCurrentPage('main');
    };

    // Обработчики для основной страницы
    const handleToggleMicrophone = () => {
        console.log('Переключение микрофона');
        setIsMicrophoneOn(!isMicrophoneOn);
    };

    const handleToggleCamera = () => {
        console.log('Переключение камеры');
        setIsCameraOn(!isCameraOn);
    };

    const handleDisconnect = () => {
        console.log('Отключение от звонка');
        setCurrentPage('start');
        setIsMicrophoneOn(true);
        setIsCameraOn(true);
    };

    return (
        <div style={appStyles.appContainer}>
            {currentPage === 'start' ? (
                <StartPage
                    styles={appStyles}
                    onCreateRoom={handleCreateRoom}
                    onJoinCall={handleJoinCall}
                />
            ) : (
                <MainPage
                    styles={appStyles}
                    onToggleMicrophone={handleToggleMicrophone}
                    onToggleCamera={handleToggleCamera}
                    onDisconnect={handleDisconnect}
                />
            )}
        </div>
    );
};

export default App;