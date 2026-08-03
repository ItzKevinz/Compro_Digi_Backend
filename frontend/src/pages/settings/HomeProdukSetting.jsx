import { useState } from "react";
import "../../styles/Products.css";

function HomeProdukSetting() {

    const [homeData, setHomeData] = useState({

        slogan: "",

        deskripsi: ""

    });

    const handleChange = (e) => {

        setHomeData({

            ...homeData,

            [e.target.name]: e.target.value

        });

    };

    const handleSave = () => {

        console.log(homeData);

        // Nanti kita sambungkan ke API
        // PUT /api/home-produk

    };

    return (

        <div className="product-page">

            <div className="product-header">

                <h1>

                    Home - Produk Digi Setting

                </h1>

            </div>

            <div className="product-card">

                <div className="product-card-title">

                    Home - Produk Digi Setting

                </div>

                <div className="product-card-body">

                    <div className="product-form-group">

                        <label>

                            Slogan

                        </label>

                        <input

                            type="text"

                            name="slogan"

                            className="product-input"

                            placeholder="Masukkan Slogan"

                            value={homeData.slogan}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="product-form-group">

                        <label>

                            Deskripsi Umum Produk Digi

                        </label>

                        <textarea

                            name="deskripsi"

                            rows="7"

                            className="product-textarea"

                            placeholder="Masukkan Deskripsi Umum Produk Digi"

                            value={homeData.deskripsi}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="button-area">

                        <button

                            className="btn-primary"

                            onClick={handleSave}

                        >

                            Simpan

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default HomeProdukSetting;