const tasks = [
  { id: 1, title: 'Design homepage', status: 'Completed' },
  { id: 2, title: 'Build login form', status: 'Pending' },
  { id: 3, title: 'Connect API', status: 'Pending' },
  { id: 4, title: 'Deploy to Vercel', status: 'Completed' },
]

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-8 text-blue-600">Task Manager</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tasks.map(task => (
          <div
            key={task.id}
            className="p-6 bg-white shadow rounded border-l-4 transition hover:shadow-lg
              border-blue-500"
          >
            <h2 className="text-xl font-semibold">{task.title}</h2>
            <span
              className={`inline-block mt-2 text-sm font-medium px-3 py-1 rounded-full
                ${
                  task.status === 'Completed'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
            >
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
