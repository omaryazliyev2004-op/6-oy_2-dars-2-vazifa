

export default function Footer() {
    return (
        <footer>
            <div style={{ display: "flex", gap: "10px" }}>
                <img className="surat" src="./img/logo-icon.jpg" alt="" />
                <h1 style={{ marginTop: "8px" }}>AnsorMed</h1>
            </div>

            <div style={{ display: "flex", gap: "35px", marginTop: "8px" }}>
                <p className="p3">XIZMATLAR</p>
                <p className="p3">DORILAR</p>
                <p className="p3">ASAL</p>
                <p className="p3">KONTAKTLAR</p>
                <p className="p3">BLOG</p>
            </div>
        </footer>
    )
}