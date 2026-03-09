"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const steps = ["Cliente", "Dispositivo", "Diagnóstico", "Confirmación"] as const;

export function OrderWizard() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const close = () => { setOpen(false); setStep(0); };

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setStep(0); }}>
      <DialogTrigger asChild>
        <Button variant="outline">🧾 Orden Completa</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Orden Completa (Paso a paso)</DialogTitle>
        </DialogHeader>

        <div className="flex gap-2 flex-wrap">
          {steps.map((s, i) => (
            <Badge key={s} variant={i === step ? "default" : "secondary"}>
              {i + 1}. {s}
            </Badge>
          ))}
        </div>

        {step === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            <Input placeholder="Cliente" />
            <Input placeholder="Cédula/RUC (opcional)" />
            <Input placeholder="Teléfono" />
            <Input placeholder="Email (opcional)" />
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            <Input placeholder="Marca" />
            <Input placeholder="Modelo" />
            <Input placeholder="IMEI/Serial (opcional)" />
            <Input placeholder="Color (opcional)" />
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            <Input className="sm:col-span-2" placeholder="Problema reportado" />
            <Input placeholder="Costo estimado" />
            <Input placeholder="Depósito" />
            <Input className="sm:col-span-2" placeholder="Notas internas (opcional)" />
          </div>
        )}

        {step === 3 && (
          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <div className="p-3 rounded-lg bg-slate-50 border">
              Aquí muestras un resumen antes de guardar (cliente, equipo, costos, fechas).
            </div>
          </div>
        )}

        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={back} disabled={step === 0}>
            Regresar
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={close}>Cancelar</Button>
            {step < steps.length - 1 ? (
              <Button onClick={next}>Continuar</Button>
            ) : (
              <Button onClick={close}>Guardar Orden</Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}