import React, { useState } from 'react';

const MainPage = ({ styles, onToggleMicrophone, onToggleCamera, onDisconnect, onSendMsg }) => {
    const [inputValue, setInputValue] = useState('');
    const handleChange = (event) => {
        setInputValue(event.target.value);
    }

    return (
        <div style={styles.mainContainer}>
            {/* Основное пространство - экран-заглушка */}
            <div style={styles.mainContent}>
                <div style={styles.placeholderScreen}>
                    <p style={styles.placeholderText}>Видео поток</p>
                </div>

                {/* Панель управления внизу */}
                <div style={styles.controlPanel}>
                    <button
                        style={styles.controlButton}
                        onClick={onToggleMicrophone}
                    >
                        🎤 Микрофон
                    </button>

                    <button
                        style={styles.controlButton}
                        onClick={onToggleCamera}
                    >
                        📷 Камера
                    </button>

                    <button
                        style={styles.disconnectButton}
                        onClick={onDisconnect}
                    >
                        📞 Отключиться
                    </button>
                </div>
            </div>

            {/* Боковая панель справа */}
            <div style={styles.sidebar}>
                {/* Список участников */}
                <div style={styles.participantsSection}>
                    <h3 style={styles.sidebarTitle}>Участники</h3>
                    <div style={styles.participantsList}>
                        <div style={styles.participantItem}>Вы</div>
                    </div>
                </div>

                {/* Чат */}
                <div style={styles.chatSection}>
                    <h3 style={styles.sidebarTitle}>Чат</h3>
                    <div style={styles.chatMessages}>
                        <p style={styles.chatMessage}>Чат будет здесь</p>
                    </div>
                    {/* <div style={styles.chatSectionBottom}> */}
                        <input style={styles.inputMsg} type="text" name="inputMsg" placeholder="Введите ваше сообщение" value={inputValue} onChange={handleChange}></input>
                            <button
                                style={styles.sendButton}
                                onClick={onSendMsg}
                            >
                                Отправить
                            </button>
                    {/* </div> */}
                </div>
            </div>
        </div >
    );
};

export default MainPage;