import { useState, useEffect } from "react";

// ---- 初期データ ----
const initialTasks = [
  { phase: "22-24", category: "生活", task: "月支出12万円以下にする", done: false },
  { phase: "22-24", category: "生活", task: "自炊を習慣化する", done: false },
  { phase: "22-24", category: "資産", task: "貯金100万円達成", done: false },

  { phase: "24-26", category: "資産", task: "貯金300万円達成", done: false },
  { phase: "24-26", category: "人間関係", task: "信頼関係10人", done: false },

  { phase: "26-30", category: "資産", task: "貯金800万円達成", done: false },
  { phase: "26-30", category: "身体", task: "体脂肪10〜15%維持", done: false },
];

const habitList = [
  "運動（週3）",
  "スキンケア",
  "人と会う",
  "スキル1時間"
];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved
      ? JSON.parse(saved)
      : habitList.map(h => ({ name: h, done: false }));
  });

  const [savings, setSavings] = useState(() => {
    return localStorage.getItem("savings") || 0;
  });

  const [bodyFat, setBodyFat] = useState(() => {
    return localStorage.getItem("bodyFat") || 15;
  });

  // ---- 保存処理 ----
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("savings", savings);
  }, [savings]);

  useEffect(() => {
    localStorage.setItem("bodyFat", bodyFat);
  }, [bodyFat]);

  // ---- 操作 ----
  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  const toggleHabit = (index) => {
    const newHabits = [...habits];
    newHabits[index].done = !newHabits[index].done;
    setHabits(newHabits);
  };

  const resetHabits = () => {
    setHabits(habits.map(h => ({ ...h, done: false })));
  };

  const progress = Math.round(
    (tasks.filter(t => t.done).length / tasks.length) * 100
  );

  // ---- UI ----
  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">30歳までのライフ設計</h1>

      {/* 進捗 */}
      <div>
        <div className="text-sm mb-1">進捗: {progress}%</div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-black h-3 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 数値 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 border rounded-xl">
          <div className="text-xs text-gray-500">貯金（円）</div>
          <input
            type="number"
            value={savings}
            onChange={(e) => setSavings(e.target.value)}
            className="w-full mt-1 p-1 border rounded"
          />
        </div>

        <div className="p-3 border rounded-xl">
          <div className="text-xs text-gray-500">体脂肪（%）</div>
          <input
            type="number"
            value={bodyFat}
            onChange={(e) => setBodyFat(e.target.value)}
            className="w-full mt-1 p-1 border rounded"
          />
        </div>
      </div>

      {/* タスク */}
      <div>
        <h2 className="font-semibold mb-2">タスク</h2>
        <div className="space-y-2">
          {tasks.map((task, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-xl">
              <div>
                <div className="text-xs text-gray-500">
                  {task.phase} / {task.category}
                </div>
                <div className={`text-sm ${task.done ? "line-through text-gray-400" : ""}`}>
                  {task.task}
                </div>
              </div>
              <button
                onClick={() => toggleTask(index)}
                className="px-3 py-1 text-sm border rounded-lg"
              >
                {task.done ? "完了" : "未完"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 習慣 */}
      <div>
        <h2 className="font-semibold mb-2">今日の習慣</h2>
        <div className="space-y-2">
          {habits.map((habit, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-xl">
              <div className={`text-sm ${habit.done ? "line-through text-gray-400" : ""}`}>
                {habit.name}
              </div>
              <button
                onClick={() => toggleHabit(index)}
                className="px-3 py-1 text-sm border rounded-lg"
              >
                {habit.done ? "完了" : "未完"}
              </button>
            </div>
          ))}
        </div>

        <button onClick={resetHabits} className="mt-3 text-sm underline">
          リセット
        </button>
      </div>
    </div>
  );
}
