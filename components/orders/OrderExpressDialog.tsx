"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function OrderExpressDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>⚡ Orden Express</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Nueva Orden (Express)</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input placeholder="Cliente (Nombre)" />
          <Input placeholder="Teléfono" />
          <Input placeholder="Marca (Apple/Samsung...)" />
          <Input placeholder="Modelo (iPhone 12...)" />
          <Input className="sm:col-span-2" placeholder="Problema (Pantalla rota...)" />
          <Input placeholder="Costo estimado" />
          <Input placeholder="Depósito" />
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
          <Button onClick={() => setOpen(false)}>Crear Orden</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}