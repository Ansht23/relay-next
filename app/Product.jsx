"use client";
import { PanelsTopLeft, ArrowLeft, ArrowRight, X } from "lucide-react";
const seed = [
  "Write launch notes",
  "Review pricing",
  "Build checkout",
  "Test sign-in",
  "Design tokens",
  "Map user flow",
].map((title, i) => ({ title, status: Math.floor(i / 2) }));
export default function Relay({ useData }) {
  const [tasks, set] = useData(seed);
  function move(i, status) {
    set(tasks.map((task, j) => (j === i ? { ...task, status } : task)));
  }
  return (
    <section className="demo relay">
      <header>
        <PanelsTopLeft />
        Relay<small>/ Release board</small>
      </header>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          let title = e.currentTarget.elements.task.value.trim();
          if (title) set([...tasks, { title, status: 0 }]);
          e.currentTarget.reset();
        }}
      >
        <input
          required
          name="task"
          aria-label="Task title"
          placeholder="New task"
          maxLength={80}
        />
        <button>+ Add task</button>
      </form>
      <div className="lanes">
        {["To do", "In progress", "Done"].map((label, k) => (
          <div key={label}>
            <b>
              {label} · {tasks.filter((t) => t.status === k).length}
            </b>
            {tasks.map(
              ({ status, title }, i) =>
                status === k && (
                  <article key={i}>
                    {title}
                    <footer>
                      {k > 0 && (
                        <button
                          aria-label={"Move back " + title}
                          onClick={() => move(i, k - 1)}
                        >
                          <ArrowLeft />
                        </button>
                      )}
                      {k < 2 && (
                        <button
                          aria-label={"Advance " + title}
                          onClick={() => move(i, k + 1)}
                        >
                          <ArrowRight />
                        </button>
                      )}
                      <button
                        aria-label={"Delete " + title}
                        onClick={() => set(tasks.filter((_, j) => i !== j))}
                      >
                        <X />
                      </button>
                    </footer>
                  </article>
                ),
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
