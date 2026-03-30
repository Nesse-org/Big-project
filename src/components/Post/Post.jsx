import { useEffect, useState } from "react";
import styles from "./EditUserModal.module.css"; // CSS klasslari o'zgarishsiz qoldi
import useCategories from "../../hooks/useCategories";

function Post({
  isOpen,
  onClose,
  currentPost, // "currentCourse" dan "currentPost"ga o'zgartirildi
  onSave,
  isPending,
}) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    status: "active",
  });

  const { data: categories = [] } = useCategories();

  useEffect(() => {
    // Agar tahrirlash uchun ma'lumot kelsa, formani to'ldiradi
    if (currentPost) {
      setFormData({
        title: currentPost.title || "",
        category: currentPost.category || "",
        price: currentPost.price || "",
        status: currentPost.status || "active",
      });
    } else {
      // Yangi post yaratilayotgan bo'lsa formani tozalaydi
      setFormData({
        title: "",
        category: "",
        price: "",
        status: "active",
      });
    }
  }, [currentPost, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...(currentPost || {}), // Eski ma'lumotlar bor bo'lsa saqlaydi (ID kabi)
      ...formData,
      price: Number(formData.price),
    });
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          {/* Sarlavha dinamik bo'ldi */}
          <h2>{currentPost ? "Edit Post" : "Add New Post"}</h2>
          <button type="button" onClick={onClose} className={styles.close}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label>Title</label>
          <input
            type="text"
            name="title"
            placeholder="Post sarlavhasini kiriting"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <label>Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
          </select>

          <div className={styles.actions}>
            <button type="button" onClick={onClose} className={styles.cancel}>
              Cancel
            </button>

            <button type="submit" className={styles.save} disabled={isPending}>
              {isPending ? "Saving..." : "Save Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Post;