import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const demo = [
  { id: "#1024", cliente: "Laura Gómez", modelo: "iPhone 12", problema: "Pantalla rota", estado: "Pendiente", costo: 120 },
  { id: "#1023", cliente: "Mario Pérez", modelo: "Galaxy S21", problema: "No enciende", estado: "En Proceso", costo: 90 },
];

export function OrdersTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>No. Orden</TableHead>
          <TableHead>Cliente</TableHead>
          <TableHead>Modelo</TableHead>
          <TableHead>Problema</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead>Costo</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {demo.map((o) => (
          <TableRow key={o.id}>
            <TableCell className="font-medium">{o.id}</TableCell>
            <TableCell>{o.cliente}</TableCell>
            <TableCell>{o.modelo}</TableCell>
            <TableCell>{o.problema}</TableCell>
            <TableCell>
              <Badge variant={o.estado === "Pendiente" ? "secondary" : "default"}>{o.estado}</Badge>
            </TableCell>
            <TableCell>${o.costo}</TableCell>
            <TableCell className="text-right">
              <Button size="sm" variant="outline">Ver</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}