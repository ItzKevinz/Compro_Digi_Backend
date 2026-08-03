import "../styles/DeleteModal.css";
import axios from "axios";

function DeleteModal({
  open,
  title = "Hapus",
  message = "Apakah anda yakin akan menghapus data?",
  description = "Jika data dihapus, maka akan hilang secara permanen.",
  endpoint,
  itemId,
  onClose,
  onSuccess,
}) {
  if (!open) return null;

  const handleDelete = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    await axios.delete(
      `http://localhost:5000/api/${endpoint}/${itemId}`,
      {
        data: {
          userId: user.id,
          namaUser: user.nama,
        },
      }
    );

    alert("Data berhasil dihapus.");

    onSuccess();

    onClose();
  } catch (err) {
    console.log(err);

    console.log(err.response?.data);

    alert(
      err.response?.data?.message ||
      "Gagal menghapus data."
    );
  }
};

  return (
    <div className="delete-modal-overlay" onClick={onClose}>
      <div
        className="delete-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="delete-modal-header">
          <h3>{title}</h3>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="delete-modal-body">
          <h4>{message}</h4>

          <p>{description}</p>
        </div>

        <div className="delete-modal-footer">
          <button
            className="btn-cancel"
            onClick={onClose}
          >
            Kembali
          </button>

          <button
            className="btn-delete-confirm"
            onClick={handleDelete}
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;