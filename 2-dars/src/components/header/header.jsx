

export default function Header() {
    return (
        <header>
            <div style={{ display: "flex", gap: "20px" }}>
                <img src="./img/logo-icon.jpg" alt="" />
                <h2 style={{ display: "flex", alignItems: "center" }}>
                    AnsorMed
                </h2>
            </div>

            <ul style={{ display: "flex", alignItems: "center", listStyle: "none", gap: "40px" }}>
                <li>XIZMATLAR</li>
                <li>DORILAR</li>
                <li>ASAL</li>
                <li>KONTAKTLAR</li>
                <li>BLOG</li>
            </ul>

            <div style={{ display: "flex", alignItems: "center" }}>
                <a href="#qabul">
                    <button className="btn">QABULGA YOZILISH</button>
                </a>
            </div>
        </header>
    )
}
