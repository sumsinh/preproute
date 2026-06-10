import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function Dashboard() {
  const navigate = useNavigate();
  const tests =
  JSON.parse(localStorage.getItem("tests")) || [];

  return (
    <MainLayout>
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">
            Test Management
          </h1>

          <button
            onClick={() => navigate("/create-test")}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Create Test
          </button>
        </div>

        <input
          type="text"
          placeholder="Search tests..."
          className="w-full border border-gray-300 rounded-lg p-3 mb-6 outline-none"
        />

        <div className="space-y-4">
  {tests.length === 0 ? (
    <div className="text-center py-10 text-gray-500">
      No tests created yet
    </div>
  ) : (
    tests.map((test) => (
      <div
        key={test.id}
        className="border border-gray-200 rounded-xl p-5"
      >
        <h3 className="text-lg font-semibold">
          {test.testName || "Untitled Test"}
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          {test.status}
        </p>

        <div className="flex gap-4 mt-4">
         <button
  onClick={() => navigate(`/publish/${test.id}`)}
  className="text-blue-600 font-medium"
>
  View
</button>

<button
  onClick={() => navigate(`/questions/${test.id}`)}
  className="text-green-600 font-medium"
>
  Edit
</button>

          <button
            onClick={() => {
              const updatedTests =
                tests.filter(
                  item => item.id !== test.id
                );

              localStorage.setItem(
                "tests",
                JSON.stringify(updatedTests)
              );

              window.location.reload();
            }}
            className="text-red-600 font-medium"
          >
            Delete
          </button>
        </div>
      </div>
    ))
  )}
</div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;