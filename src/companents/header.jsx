
export default function Header() {
    return (
        <>
            <div className="kirish">
                <div className="spin"></div>
                <br />
                <p>Loading...</p>
                <h1>
                    HAPPY NEW YEAR <br />
                    2026
                </h1>
            </div>

            <div className="container">
                <header>
                    <nav className="navbar">
                        <a href="#">
                            <img src="./images/logo.png" alt="logo" />
                        </a>

                        <div className="page">
                            <a className="gyzyl" href="#">Home</a>
                            <a href="#">Celebrate</a>
                            <a href="#">Gifts</a>
                            <a href="#">New</a>
                            <img src="./images/moon.png" alt="moon" />
                            <img className="grid" src="./images/grid.png" alt="grid" />
                        </div>
                    </nav>
                </header>
            </div>

        </>
    )
}