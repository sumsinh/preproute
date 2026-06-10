import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function PublishTest() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] =
    useState("publish");

  const [availability, setAvailability] =
    useState("always");

  const handlePublish = () => {
    const testData = JSON.parse(
      localStorage.getItem("testData")
    );

    const questions = JSON.parse(
      localStorage.getItem("questions")
    );

    const tests =
      JSON.parse(localStorage.getItem("tests")) ||
      [];

    tests.push({
      id: Date.now(),
      ...testData,
      questions,
      status: "Published",
    });

    localStorage.setItem(
      "tests",
      JSON.stringify(tests)
    );

    navigate("/dashboard");
  };

  return (
    <MainLayout>
      <div className="bg-white rounded-xl p-8 shadow-sm">
        <h1 className="text-2xl font-bold mb-8">
          Test Created
        </h1>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("publish")}
            className={`px-5 py-2 rounded-lg ${
              activeTab === "publish"
                ? "bg-blue-600 text-white"
                : "bg-gray-100"
            }`}
          >
            Publish Now
          </button>

          <button
            onClick={() => setActiveTab("schedule")}
            className={`px-5 py-2 rounded-lg ${
              activeTab === "schedule"
                ? "bg-blue-600 text-white"
                : "bg-gray-100"
            }`}
          >
            Schedule Publish
          </button>
        </div>

        {activeTab === "publish" && (
          <div>
            <h2 className="font-semibold mb-5">
              Availability
            </h2>

            <div className="space-y-4">
              <label className="flex gap-2">
                <input
                  type="radio"
                  value="always"
                  checked={
                    availability === "always"
                  }
                  onChange={e =>
                    setAvailability(
                      e.target.value
                    )
                  }
                />
                Always Available
              </label>

              <label className="flex gap-2">
                <input
                  type="radio"
                  value="1week"
                  checked={
                    availability === "1week"
                  }
                  onChange={e =>
                    setAvailability(
                      e.target.value
                    )
                  }
                />
                1 Week
              </label>

              <label className="flex gap-2">
                <input
                  type="radio"
                  value="2week"
                  checked={
                    availability === "2week"
                  }
                  onChange={e =>
                    setAvailability(
                      e.target.value
                    )
                  }
                />
                2 Weeks
              </label>

              <label className="flex gap-2">
                <input
                  type="radio"
                  value="3week"
                  checked={
                    availability === "3week"
                  }
                  onChange={e =>
                    setAvailability(
                      e.target.value
                    )
                  }
                />
                3 Weeks
              </label>

              <label className="flex gap-2">
                <input
                  type="radio"
                  value="1month"
                  checked={
                    availability === "1month"
                  }
                  onChange={e =>
                    setAvailability(
                      e.target.value
                    )
                  }
                />
                1 Month
              </label>
            </div>
          </div>
        )}

        {activeTab === "schedule" && (
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block mb-2">
                Start Date
              </label>

              <input
                type="date"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                Start Time
              </label>

              <input
                type="time"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                End Date
              </label>

              <input
                type="date"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                End Time
              </label>

              <input
                type="time"
                className="w-full border rounded-lg p-3"
              />
            </div>
          </div>
        )}

        <div className="flex justify-end gap-4 mt-10">
          <button
            onClick={() => navigate(-1)}
            className="border px-6 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handlePublish}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Confirm
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

export default PublishTest;