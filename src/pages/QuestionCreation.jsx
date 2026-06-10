import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function QuestionCreation() {
  const navigate = useNavigate();

  const [question, setQuestion] = useState({
    questionText: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "",
    solution: "",
    difficulty: "easy",
    topic: "",
    subTopic: "",
  });

  useEffect(() => {
  const savedQuestions =
    JSON.parse(localStorage.getItem("questions")) || [];

  if (savedQuestions.length > 0) {
    setQuestion(savedQuestions[0]);
  }
}, []);

  const handleChange = e => {
    setQuestion({
      ...question,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    const existingQuestions =
      JSON.parse(localStorage.getItem("questions")) || [];

    existingQuestions.push(question);

    localStorage.setItem(
      "questions",
      JSON.stringify(existingQuestions)
    );

    navigate("/publish/1");
  };
  const testData = JSON.parse(
  localStorage.getItem("testData")
);

  return (
    <MainLayout>
  <div className="space-y-6">

    {/* Header */}
    <div>
      <h1 className="text-2xl font-bold">
        Question Creation
      </h1>
      <p className="text-gray-500 text-sm">
        Add questions and configure settings
      </p>
    </div>

    {/* Test Summary */}
    <div className="bg-white rounded-xl p-5 shadow-sm border">
      <div className="grid grid-cols-4 gap-4">
        <div>
          <p className="text-gray-500 text-sm">
            Test Name
          </p>
          <p className="font-semibold">
            {testData?.testName || "Test Name"}
          </p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Questions
          </p>
          <p className="font-semibold">5</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Marks
          </p>
          <p className="font-semibold">100</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Difficulty
          </p>
          <p className="font-semibold">Medium</p>
        </div>
      </div>
    </div>

    <div className="flex gap-6">

      {/* Left Sidebar */}

      <div className="w-72 bg-white rounded-xl shadow-sm border p-4">

        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold">
            Questions
          </h2>

          <button className="text-blue-600 text-sm">
            + Add
          </button>
        </div>

        {[1, 2, 3, 4, 5].map(item => (
          <div
            key={item}
            className={`p-3 rounded-lg border mb-3 cursor-pointer ${
              item === 1
                ? "bg-blue-50 border-blue-500"
                : "hover:bg-gray-50"
            }`}
          >
            Question {item}
          </div>
        ))}
      </div>

      {/* Right Content */}

      <div className="flex-1 bg-white rounded-xl shadow-sm border p-6">

        {/* Question */}

        <div className="mb-6">
          <label className="block font-medium mb-2">
            Question
          </label>

          <textarea
            name="questionText"
            value={question.questionText}
            onChange={handleChange}
            rows="4"
            className="w-full border rounded-lg p-3"
            placeholder="Enter Question"
          />
        </div>

        {/* Options */}

        <div className="grid grid-cols-2 gap-4 mb-6">

          <input
            type="text"
            name="optionA"
            value={question.optionA}
            onChange={handleChange}
            placeholder="Option A"
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="optionB"
            value={question.optionB}
            onChange={handleChange}
            placeholder="Option B"
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="optionC"
            value={question.optionC}
            onChange={handleChange}
            placeholder="Option C"
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="optionD"
            value={question.optionD}
            onChange={handleChange}
            placeholder="Option D"
            className="border rounded-lg p-3"
          />
        </div>

        {/* Correct Answer */}

        <div className="mb-6">
          <label className="block font-medium mb-3">
            Correct Answer
          </label>

          <div className="flex gap-6">

            {["A", "B", "C", "D"].map(option => (
              <label
                key={option}
                className="flex items-center gap-2"
              >
                <input
                  type="radio"
                  name="correctAnswer"
                  value={option}
                  checked={
                    question.correctAnswer === option
                  }
                  onChange={handleChange}
                />

                {option}
              </label>
            ))}
          </div>
        </div>

        {/* Solution */}

        <div className="mb-6">
          <label className="block font-medium mb-2">
            Solution
          </label>

          <textarea
            name="solution"
            value={question.solution}
            onChange={handleChange}
            rows="4"
            className="w-full border rounded-lg p-3"
            placeholder="Enter Solution"
          />
        </div>

        {/* Settings */}

        <div className="border rounded-xl p-5 mb-6">
          <h3 className="font-semibold mb-4">
            Question Settings
          </h3>

          <div className="grid grid-cols-3 gap-4">

            <select
              name="difficulty"
              value={question.difficulty}
              onChange={handleChange}
              className="border rounded-lg p-3"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>

            <input
              type="text"
              name="topic"
              value={question.topic}
              onChange={handleChange}
              placeholder="Topic"
              className="border rounded-lg p-3"
            />

            <input
              type="text"
              name="subTopic"
              value={question.subTopic}
              onChange={handleChange}
              placeholder="Sub Topic"
              className="border rounded-lg p-3"
            />
          </div>
        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-4">
          <button className="border px-6 py-2 rounded-lg">
            Save Draft
          </button>

          <button
            onClick={handleNext}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Save & Next
          </button>
        </div>

      </div>
    </div>
  </div>
</MainLayout>
  );
}

export default QuestionCreation;