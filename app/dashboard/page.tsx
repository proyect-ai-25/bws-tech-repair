export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-700">
        Órdenes de Reparación de Teléfonos
      </h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-yellow-100 border border-yellow-200 rounded-xl p-4 shadow-sm">
          <p className="text-sm text-yellow-700">Pendientes</p>
          <h2 className="text-3xl font-bold text-yellow-800">8</h2>
        </div>

        <div className="bg-blue-100 border border-blue-200 rounded-xl p-4 shadow-sm">
          <p className="text-sm text-blue-700">En Proceso</p>
          <h2 className="text-3xl font-bold text-blue-800">5</h2>
        </div>

        <div className="bg-green-100 border border-green-200 rounded-xl p-4 shadow-sm">
          <p className="text-sm text-green-700">Completadas</p>
          <h2 className="text-3xl font-bold text-green-800">12</h2>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <table className="w-full text-sm">
          <thead className="text-gray-500 border-b">
            <tr>
              <th className="text-left py-2">No. Orden</th>
              <th className="text-left py-2">Cliente</th>
              <th className="text-left py-2">Modelo</th>
              <th className="text-left py-2">Estado</th>
              <th className="text-left py-2">Costo</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b hover:bg-gray-50">
              <td className="py-2">#1024</td>
              <td>Laura Gómez</td>
              <td>iPhone 12</td>
              <td>
                <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg text-xs">
                  Pendiente
                </span>
              </td>
              <td>$120</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}