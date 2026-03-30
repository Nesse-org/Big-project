import { useEffect, useState } from "react";
import styles from "./EditUserModal.module.css";
import useCategories from "../../hooks/useCategories";

function EditCourseModal({
  isOpen,
  onClose,
  currentCourse,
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
    if (currentCourse) {
      setFormData({
        title: currentCourse.title || "",
        category: currentCourse.category || "",
        price: currentCourse.price || "",
        status: currentCourse.status || "active",
      });
    }
  }, [currentCourse]);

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
      ...currentCourse,
      ...formData,
      price: Number(formData.price),
    });
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>Edit Course</h2>
          <button type="button" onClick={onClose} className={styles.close}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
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
              {isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditCourseModal;
