export default function Main() {
    return (
        <>
            <main>
                <div style={{ marginTop: "100px" }}>
                    <h1>
                        Tabiiy davolash usullari yordamida <br />
                        kasalliklardan xalos bo'ling.
                    </h1>

                    <p className="p1">
                        Hijoma, manual terapiya, zuluk va turli tabiiy giyohlar eng ko'p <br />
                        uchraydigan kasalliklarni yengishda yordam beradi. <br />
                        Sog'ligingizni o'z ishining professionallariga ishonib topshiring.
                    </p>

                    <a href="#qabul">
                        <button className="btn">QABULGA YOZILISH</button>
                    </a>
                </div>

                <div style={{ marginLeft: "70px" }}>
                    <img src="./img/hero-img.png" alt="" />
                </div>
            </main>

            <div className="box">
                <h2 style={{ textAlign: "center", fontSize: "40px" }}>Xizmatlar</h2>

                <div className="cards">
                    <img src="./img/hijama.jpg" alt="" />
                    <div className="str">
                        <h4>Hijoma</h4>
                        <p className="p2">
                            Imom Termiziy Abdulloh ibn Abbos raziyallohu anhumodan rivoyat
                            qilgan hadisda...
                        </p>
                    </div>
                </div>

                <div className="cards">
                    <img src="./img/manual-therapy.jpg" alt="" />
                    <div className="str">
                        <h4>Manual terapiya</h4>
                        <p className="p2">
                            Manual terapiya Lorem ipsum dolor sit amet...
                        </p>
                    </div>
                </div>

                <div className="cards">
                    <img src="./img/therapy-byzuluk.jpg" alt="" />
                    <div className="str">
                        <h4>Zuluk bilan davolash</h4>
                        <p className="p2">
                            Girudoterapiya - zuluk yordamida davolash usuli...
                        </p>
                    </div>
                </div>

                <div className="cards">
                    <img src="./img/natural.jpg" alt="" />
                    <div className="str">
                        <h4>Tabiiy dori vositalari</h4>
                        <p className="p2">
                            Lorem ipsum dolor sit amet...
                        </p>
                    </div>
                </div>

                <div style={{ textAlign: "center" }}>
                    <a href="#qabul">
                        <button className="btn">QABULGA YOZILISH</button>
                    </a>
                </div>
            </div>

            <div className="boxs">
                <h1 id="qabul">Qabulga ro'yhatdan o'ting</h1>

                <div style={{ display: "flex", gap: "60px", padding: "30px" }}>
                    <button className="knopka">QO'NG'IROQ QILISH</button>

                    <a href="https://t.me/yazliyev_04">
                        <button className="knopka">TELEGRAMDAN YOZISH</button>
                    </a>
                </div>
            </div>
        </>
    )
}
