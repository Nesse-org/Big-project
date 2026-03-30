import useCategories from "../hooks/useCategories";

function Categories() {
  const { data: categories = [], isLoading, isError } = useCategories();

  if (isLoading) return <h2>Loading...</h2>;
  if (isError) return <h2>Error</h2>;

  return (
    <div>
      <h2>Categories</h2>

      {categories.map((cat) => (
        <div key={cat.id}>{cat.name}</div>
      ))}
    </div>
  );
}

export default Categories;
