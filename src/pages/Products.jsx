import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import useCourses from "../hooks/useCourses";
import useUpdateCourse from "../hooks/useUpdateCourse";
import useDeleteCourse from "../hooks/useDelete";
import useCategories from "../hooks/useCategories";
import useCreateCourse from "../hooks/useCreateCourse";
import EditCourseModal from "../components/Modal/EditUserModal";
import Header from "../components/Header";

function Products() {
  const { data: courses = [], isLoading, isError } = useCourses();
  const { data: categories = [] } = useCategories();

  const { mutate: updateCourse, isPending: isUpdating } = useUpdateCourse();
  const { mutate: deleteCourse } = useDeleteCourse();
  const { mutate: createCourse, isPending: isCreating } = useCreateCourse();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [search, setSearch] = useState("")
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const filteredCourses = courses
    .filter((c) =>
      selectedCategory ? c.category === selectedCategory : true
    )
    .filter((c) =>
      c.title.toLowerCase().includes(search.toLowerCase())
    );



  const handleOpenModal = (course = null) => {
    setSelectedCourse(course);
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedCourse(null);
  };

  const handleDelete = (id) => {

    deleteCourse(id);

  };

  const handleSaveCourse = (formData) => {
    if (selectedCourse) {

      updateCourse(
        { ...formData, id: selectedCourse.id },
        { onSuccess: () => handleCloseModal() }
      );
    } else {
      createCourse(formData, {
        onSuccess: () => {
          handleCloseModal();
        },
        onError: (err) => {
          console.error("error:", err);
        }
      });
    }
  };

  if (isLoading) return <h2 className="loading-text">loading...</h2>;
  if (isError) return <h2 className="error-text">error loading courses</h2>;

  return (
    <div className="dashboard">
      <section className="table-card">
        <div className="header-with-action">
          <h3>Course Management</h3>

        </div>
          <Header search={search} setSearch={setSearch} />

        <div className="category-buttons">
          <button
            className={!selectedCategory ? "active-category" : ""}
            onClick={() => setSelectedCategory("")}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={selectedCategory === cat.name ? "active-category" : ""}
              onClick={() => setSelectedCategory(cat.name)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <button className="add" onClick={() => handleOpenModal()}>add user</button>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course) => (
                <tr key={course.id}>
                  <td>{course.id}</td>
                  <td className="name-cell">
                    <Link to={`/products/${course.id}`}>{course.title}</Link>
                  </td>
                  <td>{course.category}</td>
                  <td>${course.price}</td>
                  <td>
                    <span className={`status-badge ${course.status?.toLowerCase() === "active" ? "active-status" : "draft-status"}`}>
                      {course.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-btn" onClick={() => handleOpenModal(course)}>
                        <FaEdit /> Edit
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(course.id)}>
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <EditCourseModal
        isOpen={isOpen}
        onClose={handleCloseModal}
        currentCourse={selectedCourse}
        onSave={handleSaveCourse}
        isPending={isUpdating || isCreating}
      />
    </div>
  );
}

export default Products;