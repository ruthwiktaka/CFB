export default function ContentTemplates() {
  const templates = [
    { id: "t1", title: "Blood Drive Poster", status: "Visible" },
    { id: "t2", title: "Urgent Appeal", status: "Hidden" },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-lg font-semibold text-gray-800">Modal Templates</h3>
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {templates.map((t) => (
          <div key={t.id} className="rounded-md border p-4">
            <p className="text-sm font-semibold text-gray-800">{t.title}</p>
            <p className="text-xs text-gray-500">Status: {t.status}</p>
            <div className="mt-3 space-x-2">
              <button className="px-3 py-1 rounded-md text-sm border">Preview</button>
              <button className="px-3 py-1 rounded-md text-sm border">Edit</button>
              <button className="px-3 py-1 rounded-md text-sm bg-gray-200">Toggle</button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <button className="px-3 py-2 rounded-md text-sm bg-red-600 text-white">Add Template</button>
      </div>
    </div>
  );
}



