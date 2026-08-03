import "../../styles/HomeVisiMisiSetting.css";

function HomeVisiMisiSetting() {

    return (

        <div className="visi-page">

            <div className="visi-title">

                <h2>Home - Visi Misi Setting</h2>

            </div>

            <div className="visi-card">

                <div className="visi-header">

                    <h3>Home - Visi Misi Setting</h3>

                </div>

                <div className="visi-body">

                    <div className="form-group">

                        <label>Visi Perusahaan</label>

                        <textarea
                            placeholder="Masukkan Visi Perusahaan"
                        />

                    </div>

                    <div className="form-group">

                        <label>Misi Perusahaan</label>

                        <textarea
                            placeholder="Masukkan Misi Perusahaan"
                        />

                    </div>

                    <button className="btn-save">

                        Simpan

                    </button>

                </div>

            </div>

        </div>

    );

}

export default HomeVisiMisiSetting;