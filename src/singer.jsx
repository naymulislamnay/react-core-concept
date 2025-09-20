function Singer({ name, song }) {
    return (
        <div style={{ border: '1px solid', marginTop: '2px' }}>
            <p>name: {name}</p>
            <p>song: {song}</p>
        </div>
    )
}

export default Singer