import { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/ProductDetail.css";

function ProductDetail({

    setCurrentPage,

    selectedProduct

}) {

    const [product, setProduct] = useState(null);

    useEffect(() => {

        if (selectedProduct) {

            loadProduct();

        }

    }, [selectedProduct]);

    const loadProduct = async () => {

        try {

            const res = await axios.get(

                `http://localhost:5000/api/products/${selectedProduct}`

            );

            setProduct(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    if (!product) {

        return <h2>Loading...</h2>;

    }

    return (

        <div className="product-detail">

            <h2>Detail Produk</h2>

            <div className="detail-card">

                <h3>Detail</h3>

                <div className="detail-row">
                    <span>Nama Produk</span>
                    <span>:</span>
                    <span>{product.nama_produk}</span>
                </div>

                <div className="detail-row">
                    <span>Deskripsi Produk</span>
                    <span>:</span>
                    <span>{product.deskripsi}</span>
                </div>

                <div className="detail-row">
                    <span>Kelebihan Produk</span>
                    <span>:</span>
                    <span>{product.kelebihan}</span>
                </div>

                <div className="detail-row">
                    <span>Kekurangan Produk</span>
                    <span>:</span>
                    <span>{product.kekurangan}</span>
                </div>

                <div className="detail-row">

                    <span>Gambar Produk</span>

                    <span>:</span>

                    <span>

                        <img

                            src={`http://localhost:5000/uploads/products/${product.gambar}`}

                            alt={product.nama_produk}

                            className="detail-image"

                        />

                    </span>
                    

                </div>

                <div className="detail-row">
    <span>Dibuat Oleh</span>
    <span>:</span>
    <span>{product.created_by}</span>
</div>

<div className="detail-row">
    <span>Tanggal dibuat</span>
    <span>:</span>
    <span>
        {new Date(product.created_at).toLocaleString("id-ID")}
    </span>
</div>

                <button

                    className="pd-back"

                    onClick={() => setCurrentPage("productsSetting")}

                >

                    Kembali

                </button>

            </div>

        </div>

    );

}

export default ProductDetail;