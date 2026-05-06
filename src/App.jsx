import React, { useEffect, useState } from "react";

export default function App() {
  const sections = [
    {
      title: "Daily Tasks",
      tasks: [
        "Study AI/Development",
        "Solve DSA Problem",
        "Push Code to GitHub",
        "Work on Project",
        "Update README/Notes",
        "Learn New Concept",
      ],
    },
    {
      title: "Programming Foundation",
      tasks: [
        "Learn Python Basics",
        "Learn OOP",
        "Learn Git & GitHub",
        "Learn SQL",
        "Build Weather App",
      ],
    },
    {
      title: "Backend & APIs",
      tasks: [
        "Understand APIs",
        "Learn JSON",
        "Learn FastAPI",
        "Build Authentication System",
      ],
    },
    {
      title: "Machine Learning",
      tasks: [
        "Learn NumPy",
        "Learn Pandas",
        "Learn Scikit-learn",
        "Build ML Project",
      ],
    },
    {
      title: "Deep Learning",
      tasks: [
        "Learn Neural Networks",
        "Learn PyTorch",
        "Build Image Classifier",
      ],
    },
    {
      title: "LLM Engineering",
      tasks: [
        "Learn Prompt Engineering",
        "Learn OpenAI APIs",
        "Learn LangChain",
        "Build AI Chatbot",
      ],
    },
    {
      title: "Docker & Deployment",
      tasks: [
        "Install Docker",
        "Learn Dockerfile",
        "Deploy Project",
      ],
    },
    {
      title: "DSA Progress",
      tasks: [
        "Arrays",
        "Strings",
        "Linked Lists",
        "Trees",
        "Graphs",
        "Dynamic Programming",
      ],
    },
  ];

  const getStorage = () => {
    try {
      return JSON.parse(localStorage.getItem("trackerData")) || {};
    } catch (error) {
      console.error("Local storage read error:", error);
      return {};
    }
  };

  const [checked, setChecked] = useState(getStorage());

  const [dailyStats, setDailyStats] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dailyStats")) || [];
    } catch {
      return [];
    }
  });

  const [todayEntry, setTodayEntry] = useState({
    date: new Date().toISOString().split("T")[0],
    dsa: "",
    github: "",
    studyHours: "",
  });

  useEffect(() => {
    localStorage.setItem("trackerData", JSON.stringify(checked));
  }, [checked]);

  useEffect(() => {
    localStorage.setItem("dailyStats", JSON.stringify(dailyStats));
  }, [dailyStats]);

  const toggleTask = (section, task) => {
    const key = `${section}-${task}`;

    setChecked((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const totalTasks = sections.reduce(
    (acc, section) => acc + section.tasks.length,
    0
  );

  const completedTasks = Object.values(checked).filter(Boolean).length;

  const progress = Math.round((completedTasks / totalTasks) * 100);

  const githubCompleted = checked["Daily Tasks-Push Code to GitHub"] ? 1 : 0;
  const dailyCompleted = Object.entries(checked).filter(
    ([key, value]) => key.startsWith("Daily Tasks") && value
  ).length;

  const dailyProgress = Math.round((dailyCompleted / 6) * 100);
  const githubProgress = githubCompleted * 100;

  const addDailyEntry = () => {
    if (!todayEntry.dsa && !todayEntry.github && !todayEntry.studyHours) {
      return;
    }

    setDailyStats((prev) => [...prev, todayEntry]);

    setTodayEntry({
      date: new Date().toISOString().split("T")[0],
      dsa: "",
      github: "",
      studyHours: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-8">
          <h1 className="text-4xl font-bold text-center mb-3">
            AI Engineer Tracker
          </h1>

          <p className="text-center text-gray-600 text-lg mb-6">
            Full Stack + AI + DSA Roadmap for Riaz
          </p>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">Overall Progress</h3>
            <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
              <div
                className="bg-black h-5 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 font-semibold text-sm">
              {completedTasks}/{totalTasks} Tasks Completed ({progress}%)
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <h3 className="font-semibold mb-2">Daily Tracking</h3>
              <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
                <div
                  className="bg-green-500 h-5 rounded-full transition-all duration-500"
                  style={{ width: `${dailyProgress}%` }}
                />
              </div>
              <p className="mt-2 text-sm font-medium">
                Daily Completion: {dailyProgress}%
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">GitHub Tracking</h3>
              <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
                <div
                  className="bg-blue-500 h-5 rounded-full transition-all duration-500"
                  style={{ width: `${githubProgress}%` }}
                />
              </div>
              <p className="mt-2 text-sm font-medium">
                GitHub Updated Today: {githubProgress}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-5">Daily Data Entry</h2>

          <div className="grid md:grid-cols-4 gap-4 mb-4">
            <input
              type="date"
              value={todayEntry.date}
              onChange={(e) =>
                setTodayEntry({ ...todayEntry, date: e.target.value })
              }
              className="border rounded-xl p-3"
            />

            <input
              type="number"
              placeholder="DSA Problems"
              value={todayEntry.dsa}
              onChange={(e) =>
                setTodayEntry({ ...todayEntry, dsa: e.target.value })
              }
              className="border rounded-xl p-3"
            />

            <input
              type="text"
              placeholder="GitHub Update"
              value={todayEntry.github}
              onChange={(e) =>
                setTodayEntry({ ...todayEntry, github: e.target.value })
              }
              className="border rounded-xl p-3"
            />

            <input
              type="number"
              placeholder="Study Hours"
              value={todayEntry.studyHours}
              onChange={(e) =>
                setTodayEntry({ ...todayEntry, studyHours: e.target.value })
              }
              className="border rounded-xl p-3"
            />
          </div>

          <button
            onClick={addDailyEntry}
            className="bg-black text-white px-5 py-3 rounded-2xl font-semibold hover:opacity-90"
          >
            Save Daily Entry
          </button>

          <div className="overflow-x-auto mt-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3 text-left">Date</th>
                  <th className="border p-3 text-left">DSA Problems</th>
                  <th className="border p-3 text-left">GitHub Update</th>
                  <th className="border p-3 text-left">Study Hours</th>
                </tr>
              </thead>

              <tbody>
                {dailyStats.map((entry, index) => (
                  <tr key={index}>
                    <td className="border p-3">{entry.date}</td>
                    <td className="border p-3">{entry.dsa}</td>
                    <td className="border p-3">{entry.github}</td>
                    <td className="border p-3">{entry.studyHours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {sections.map((section) => (
            <div
              key={section.title}
              className="bg-white rounded-3xl shadow-lg p-5"
            >
              <h2 className="text-2xl font-bold mb-5">{section.title}</h2>

              <div className="space-y-3">
                {section.tasks.map((task) => {
                  const key = `${section.title}-${task}`;
                  const isChecked = checked[key] || false;

                  return (
                    <label
                      key={task}
                      className="flex items-center gap-3 cursor-pointer p-3 rounded-2xl hover:bg-gray-100 transition-all"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleTask(section.title, task)}
                        className="w-5 h-5"
                      />

                      <span
                        className={`text-base transition-all ${
                          isChecked
                            ? "line-through text-gray-400"
                            : "text-black"
                        }`}
                      >
                        {task}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 mt-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Daily Reminder</h2>
          <p className="text-gray-700 text-lg">
            Stay consistent. Small daily progress creates massive long-term growth.
          </p>
        </div>
      </div>
    </div>
  );
}
