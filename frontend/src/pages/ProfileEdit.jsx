import { useState, useEffect } from "react";
import axios from "axios";

import {
    FaArrowLeft,
    FaUserCircle,
    FaEye,
    FaEyeSlash
} from "react-icons/fa";

import "../styles/ProfileEdit.css";

function ProfileEdit({ setCurrentPage }) {

    const [showPassword, setShowPassword] = useState(false);

    const [preview, setPreview] = useState(null);

    const [form, setForm] = useState({

        nama: "",
        email: "",
        phone: "",
        password: ""

    });

    useEffect(() => {

    const loadProfile = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/profile"
            );

            console.log(res.data);

            setForm({

                nama: res.data.nama || "",
                email: res.data.email || "",
                phone: res.data.phone || "",
                password: ""

            });

        } catch (err) {

            console.error(err);

        }

    };

    loadProfile();

}, []);

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handlePhoto = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setPreview(

            URL.createObjectURL(file)

        );

    };

    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        await axios.put(
            "http://localhost:5000/api/profile",
            form
        );

        alert("Profil berhasil diperbarui");

        setCurrentPage("profile");

    } catch (err) {

        console.log(err);

        alert("Gagal menyimpan profil");

    }

};

    return (

        <div className="profile-edit-page">

            <div className="profile-edit-card">

                <div className="profile-edit-header">

                    <button
                        className="back-btn"
                        onClick={() =>
                            setCurrentPage("profile")
                        }
                    >

                        <FaArrowLeft />

                    </button>

                    <h2>Edit Profil</h2>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="profile-edit-form"
                >

                    <div className="photo-section">

                        {

                            preview ?

                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="profile-photo"
                                />

                                :

                                <FaUserCircle
                                    className="default-avatar"
                                />

                        }

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhoto}
                        />

                    </div>

                    <label>Nama</label>

                    <input
                        type="text"
                        name="nama"
                        value={form.nama}
                        onChange={handleChange}
                    />

                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <label>No. Telepon</label>

                    <input
                        type="text"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                    />

                    <label>Password</label>

                    <div className="password-group">

                        <input
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowPassword(
                                    !showPassword
                                )
                            }
                        >

                            {

                                showPassword

                                    ?

                                    <FaEyeSlash />

                                    :

                                    <FaEye />

                            }

                        </button>

                    </div>

                    <button
                        type="submit"
                        className="save-btn"
                    >

                        Simpan

                    </button>

                </form>

            </div>

        </div>

    );

}

export default ProfileEdit;