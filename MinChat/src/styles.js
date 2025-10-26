export const appStyles = {
    appContainer: {
        width: '100vw',
        height: '100vh',
        fontFamily: 'Arial, sans-serif',
    },



    // Стили для MainPage
    mainContainer: {
        display: 'flex',
        height: '100vh',
    },

    mainContent: {
        flex: 3,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#1a1a1a',
    },

    placeholderScreen: {
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1b504bff',
    },

    placeholderText: {
        color: '#666',
        fontSize: '18px',
    },

    controlPanel: {
        padding: '1rem',
        backgroundColor: '#1c5e58ff',
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
    },

    controlButton: {
        padding: '10px 20px',
        backgroundColor:'#34333aff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    },

    disconnectButton: {
        padding: '10px 20px',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    },

    sidebar: {
        flex: 1,
        backgroundColor: '#1c5e58ff',
        // borderLeft: '1px solid #000000ff',
        display: 'flex',
        flexDirection: 'column',
    },

    participantsSection: {
        padding: '1rem',
        borderBottom: '1px inset #21503aff',
    },

    chatSection: {
        flex: 1,
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
    },

    sidebarTitle: {
        margin: '0 0 1rem 0',
        color: '#333',
    },

    participantsList: {
        // Стили для списка участников
    },

    participantItem: {
        padding: '5px',
        margin: '2px 0',
        backgroundColor:'#66857bff',
        borderRadius: '3px',
    },

    chatMessages: {
        flex: 1,
        backgroundColor: '#66857bff',
        // border: '1px solid #ddd',
        borderRadius: '5px',
        padding: '10px',
        marginBottom: '20%',

    },

    chatMessage: {
        margin: 0,
        // color: '#66857bff'
    },
    chatSectionBottom: {
        backgroundColor: '#000000ff',
        flex: 1,
        flexDirection: 'row',
    },

    inputMsg: {
        height: '1hv',
        backgroundColor: '#66857bff',
        border: '1px solid #66857bff',
        borderRadius: '5px',
        // marginBottom: '20%',
    },

    chatButton: {
        padding: '12px 24px',
        fontSize: '16px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        margin: '10px',
        transition: 'background-color 0.3s',
    },
};