import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Circle, Plus, Search, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

interface TodoTask {
  id: number;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
}

interface StudentRow {
  id: string;
  name: string;
  department: string;
  semester: string;
  gpa: string;
}

function TodoInteractiveDemo() {
  const [tasks, setTasks] = useState<TodoTask[]>([
    { id: 1, title: 'Implement binary search tree in C++', priority: 'High', completed: true },
    { id: 2, title: 'Refactor React portfolio 3D scene lighting', priority: 'Medium', completed: false },
    { id: 3, title: 'Push Student Management API updates to GitHub', priority: 'High', completed: false },
  ]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) => [{ id: Date.now(), title: trimmed, priority, completed: false }, ...prev]);
    setTitle('');
  };

  const visibleTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  return (
    <div className="space-y-4">
      <form onSubmit={addTask} className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a task to test live..."
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
          aria-label="Task priority"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Add Task</span>
        </button>
      </form>

      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
          {(['all', 'active', 'done'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors ${
                filter === tab
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
          {tasks.filter((t) => !t.completed).length} remaining
        </span>
      </div>

      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        {visibleTasks.length === 0 ? (
          <li className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No tasks match this filter.
          </li>
        ) : (
          visibleTasks.map((task) => (
            <li key={task.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <button
                type="button"
                onClick={() =>
                  setTasks((prev) =>
                    prev.map((item) =>
                      item.id === task.id ? { ...item, completed: !item.completed } : item,
                    ),
                  )
                }
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                {task.completed ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-500" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-slate-400" />
                )}
                <span
                  className={`truncate text-sm ${
                    task.completed
                      ? 'text-slate-400 line-through dark:text-slate-500'
                      : 'text-slate-800 dark:text-slate-100'
                  }`}
                >
                  {task.title}
                </span>
              </button>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-medium text-blue-600 dark:text-cyan-400">
                  {task.priority}
                </span>
                <button
                  type="button"
                  onClick={() => setTasks((prev) => prev.filter((item) => item.id !== task.id))}
                  aria-label="Delete task"
                  className="text-slate-400 transition-colors hover:text-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

function StudentManagementDemo() {
  const [students, setStudents] = useState<StudentRow[]>([
    { id: 'CS101', name: 'Aarav Sharma', department: 'Computer Science', semester: 'Sem 5', gpa: '8.9' },
    { id: 'CS102', name: 'Diya Nair', department: 'Computer Science', semester: 'Sem 5', gpa: '9.2' },
    { id: 'EC204', name: 'Rohan Verma', department: 'Electronics', semester: 'Sem 3', gpa: '8.4' },
  ]);
  const [query, setQuery] = useState('');
  const [name, setName] = useState('');
  const [dept, setDept] = useState('Computer Science');
  const [gpa, setGpa] = useState('8.7');

  const addStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setStudents((prev) => [
      {
        id: `ST${Math.floor(300 + Math.random() * 600)}`,
        name: trimmed,
        department: dept,
        semester: 'Sem 4',
        gpa: gpa || '8.5',
      },
      ...prev,
    ]);
    setName('');
  };

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.department.toLowerCase().includes(query.toLowerCase()) ||
      s.id.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="relative">
          <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ID, student, or department..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <form onSubmit={addStudent} className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New student name"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            aria-label="Department"
            className="hidden rounded-lg border border-slate-300 bg-white px-2.5 py-2.5 text-xs text-slate-900 sm:block dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="Computer Science">CS</option>
            <option value="Electronics">ECE</option>
            <option value="Information Science">ISE</option>
          </select>
          <input
            type="text"
            value={gpa}
            onChange={(e) => setGpa(e.target.value)}
            aria-label="GPA"
            className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-2.5 text-center font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 whitespace-nowrap"
          >
            Enroll
          </button>
        </form>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
            <tr>
              <th className="px-4 py-2.5">ID</th>
              <th className="px-4 py-2.5">Student</th>
              <th className="px-4 py-2.5">Department</th>
              <th className="px-4 py-2.5">Term</th>
              <th className="px-4 py-2.5 text-right">GPA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.map((row) => (
              <tr key={row.id} className="text-slate-700 dark:text-slate-200">
                <td className="px-4 py-2.5 font-mono text-xs text-blue-600 dark:text-cyan-400">
                  {row.id}
                </td>
                <td className="px-4 py-2.5 font-medium">{row.name}</td>
                <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">{row.department}</td>
                <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">{row.semester}</td>
                <td className="px-4 py-2.5 text-right font-mono tabular-nums">{row.gpa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PortfolioArchitectureDemo({ onClose }: { onClose: () => void }) {
  return (
    <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
      <p>
        You are currently exploring the live interactive 3D Portfolio built with React 19,
        Three.js, React Three Fiber, GSAP ScrollTrigger, Framer Motion, and the GitHub REST API.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <h4 className="font-display font-semibold text-slate-900 dark:text-white">
            3D WebGL Pipeline
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            PMREM RoomEnvironment reflections, dampened mouse parallax, and graceful WebGL /
            reduced-motion fallbacks.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <h4 className="font-display font-semibold text-slate-900 dark:text-white">
            Live GitHub Sync
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Fetches live repositories, language statistics, and recent activity directly for
            @smileyjackie21-code.
          </p>
        </div>
      </div>
      <div className="flex justify-end">
        <a
          href="#home"
          onClick={onClose}
          className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
        >
          Inspect 3D Hero Scene
        </a>
      </div>
    </div>
  );
}

export function ProjectDemoModal({ project, onClose }: ProjectDemoModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} interactive preview`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#081124]"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-cyan-400">
                  Interactive Live Preview
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close live preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {project.demoType === 'todo' && <TodoInteractiveDemo />}
            {project.demoType === 'student' && <StudentManagementDemo />}
            {project.demoType === 'portfolio' && <PortfolioArchitectureDemo onClose={onClose} />}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
