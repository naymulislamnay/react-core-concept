

function fruits({ name, price, isBuy }) {
    if (isBuy === true) {
        return (
            <div className="student-card">
                <p>Name: {name}</p>
                <p>Price: {price} </p>
                <p style={{ color: "green" }}>You Already Buy this</p>
            </div >
        )
    }
    else {
        return (
            <div className="student-card">
                <p>Name: {name}</p>
                <p>Price: {price}</p>
                <button>Buy This</button>
            </div>
        )
    }

}

export default fruits