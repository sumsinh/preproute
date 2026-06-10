import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createTest } from "../services/testService";
import { getSubjects } from "../services/subjectService";
import MainLayout from "../layouts/MainLayout";
import TestTypeTabs from "../components/TestTypeTabs";

function CreateTest() {
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);

  const [formData, setFormData] = useState({
    testType: "chapterwise",
    subject: "",
    topic: "",
    subTopic: "",
    testName: "",
    duration: "",
    difficulty: "easy",
    wrongMarks: -1,
    unattemptMarks: 0,
    correctMarks: 5,
    totalQuestions: "",
    totalMarks: "",
  });


  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const payload = {
        name: formData.testName,
        type: formData.testType,
        subject: formData.subject,
        topics: [],
        sub_topics: [],
        correct_marks: Number(formData.correctMarks),
        wrong_marks: Number(formData.wrongMarks),
        unattempt_marks: Number(formData.unattemptMarks),
        difficulty: formData.difficulty,
        total_time: Number(formData.duration),
        total_marks: Number(formData.totalMarks),
        total_questions: Number(formData.totalQuestions),
        status: null,
      };

      const response = await createTest(payload);

      localStorage.setItem(
        "testId",
        response.data.data.id
      );

      navigate("/questions/1");
    } catch (error) {
      console.error(error);


      localStorage.setItem(
        "testData",
        JSON.stringify(formData)
      );

      navigate("/questions/1");
    }
  };

  return (
    <MainLayout>
      <div className="bg-white rounded-xl p-8 shadow-sm">
        <h1 className="text-2xl font-bold mb-6">
          Test Creation
        </h1>

        <TestTypeTabs
          value={formData.testType}
          onChange={value =>
            setFormData({
              ...formData,
              testType: value,
            })
          }
        />

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-medium">
                Subject
              </label>

              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              >
                <option value="">
                  Select Subject
                </option>

                <option value="Maths">
                  Mathematics
                </option>

                <option value="Physics">
                  Physics
                </option>

                <option value="Chemistry">
                  Chemistry
                </option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Test Name
              </label>

              <input
                type="text"
                name="testName"
                value={formData.testName}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                placeholder="Enter Test Name"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-medium">
                Topic
              </label>

              <input
                type="text"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Sub Topic
              </label>

              <input
                type="text"
                name="subTopic"
                value={formData.subTopic}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-medium">
                Duration (Minutes)
              </label>

              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Difficulty
              </label>

              <div className="flex gap-6 mt-3">
                <label>
                  <input
                    type="radio"
                    name="difficulty"
                    value="easy"
                    checked={
                      formData.difficulty === "easy"
                    }
                    onChange={handleChange}
                  />
                  <span className="ml-2">Easy</span>
                </label>

                <label>
                  <input
                    type="radio"
                    name="difficulty"
                    value="medium"
                    checked={
                      formData.difficulty === "medium"
                    }
                    onChange={handleChange}
                  />
                  <span className="ml-2">Medium</span>
                </label>

                <label>
                  <input
                    type="radio"
                    name="difficulty"
                    value="hard"
                    checked={
                      formData.difficulty === "hard"
                    }
                    onChange={handleChange}
                  />
                  <span className="ml-2">
                    Difficult
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-4">
              Marking Scheme
            </h2>

            <div className="grid grid-cols-5 gap-4">
              <input
                type="number"
                name="wrongMarks"
                value={formData.wrongMarks}
                onChange={handleChange}
                placeholder="Wrong"
                className="border rounded-lg p-3"
              />

              <input
                type="number"
                name="unattemptMarks"
                value={formData.unattemptMarks}
                onChange={handleChange}
                placeholder="Unattempted"
                className="border rounded-lg p-3"
              />

              <input
                type="number"
                name="correctMarks"
                value={formData.correctMarks}
                onChange={handleChange}
                placeholder="Correct"
                className="border rounded-lg p-3"
              />

              <input
                type="number"
                name="totalQuestions"
                value={formData.totalQuestions}
                onChange={handleChange}
                placeholder="Questions"
                className="border rounded-lg p-3"
              />

              <input
                type="number"
                name="totalMarks"
                value={formData.totalMarks}
                onChange={handleChange}
                placeholder="Total Marks"
                className="border rounded-lg p-3"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <button
              type="button"
              className="border px-6 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}

export default CreateTest;