export default function WhatsAppPlaceholder() {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-lg font-semibold text-gray-800">WhatsApp Integration</h3>
      <p className="text-sm text-gray-500">In development — this section shows API status and message templates preview.</p>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-md border p-4">
          <p className="text-sm font-semibold text-gray-800">Status</p>
          <p className="text-xs text-gray-500">Disconnected (demo)</p>
        </div>
        <div className="rounded-md border p-4">
          <p className="text-sm font-semibold text-gray-800">Message Templates</p>
          <ul className="mt-2 text-xs text-gray-600 list-disc list-inside">
            <li>Emergency Appeal (donor nearby)</li>
            <li>Follow-up Reminder</li>
          </ul>
        </div>
      </div>
    </div>
  );
}



