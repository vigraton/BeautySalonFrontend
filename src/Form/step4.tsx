import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Separator } from "../components/ui/separator";
import { Sparkles, Calendar, User } from "lucide-react";
import type { NewStepFour } from "../schema/newAppointments";
import type { PrevAppointment } from "../types/appointment";
import { useFormContext, useWatch } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../components/ui/form";

export function Step4({ ...props }: PrevAppointment) {
  const { control } = useFormContext<NewStepFour>();

  const watchedValue = useWatch({
    name: ["step1.id", "step2.id", "step3.day", "step3.time"],
  });

  function getMonthNumber(monthNumber: number): string {
    const date = new Date(0, monthNumber - 1);
    return date.toLocaleString("default", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
  
  const formattedDate = watchedValue[2] ? getMonthNumber(Number(props.schedule.day)) : ""
  console.log("DATA FORMATADA: ", formattedDate)

  return (
    <div className="flex flex-row w-full justify-between gap-12">
      <div className="flex flex-col gap-4 w-[50%]">
        <FormField
          name="step4.fullname"
          control={control}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Digite seu nome completo"
                  type="text"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          name="step4.email"
          control={control}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  placeholder="exemplo@gmail.com"
                  type="email"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          name="step4.telephone"
          control={control}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input {...field} placeholder="11 99999-9999" type="tel" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          name="step4.observations"
          control={control}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Algo mais que possamos fazer por você"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <div className="w-[40%] bg-[#F7F2EA] rounded-2xl p-6">
        <p className="text-[#CE8E33] font-medium">SEU AGENDAMENTO</p>
        <div className="flex flex-col gap-2 mt-4 mb-4">
          <div className="flex flex-row gap-2 items-start">
            <Sparkles size={18} className="text-[#CE8E33]" />
            <div key={watchedValue?.[0]}>
              <p>{props.service.name}</p> {/* Nome do serviço */}
              <p className="text-muted-foreground">
                {props.service.duration} {/* Duração do serviço */}
              </p>
            </div>
          </div>
          <div
            className="flex flex-row gap-2 items-start"
            key={watchedValue?.[1]}>
            <User size={18} className="text-[#CE8E33]" />
            <div>
              <p>{props.stylist.name}</p> {/* Nome do profissional */}
              <p className="text-muted-foreground">
                {String(props.stylist.specialistIn)}
              </p>{" "}
              {/* Especialidade do profissional */}
            </div>
          </div>
          <div className="flex flex-row gap-2 items-start">
            <Calendar size={18} className="text-[#CE8E33]" />
            <div>
              <p className="text-foreground">{formattedDate}</p>
              {/* Dia */}
              <p className="text-muted-foreground">{watchedValue?.[3]}</p>
              {/* Horário */}
            </div>
          </div>
        </div>
        <Separator />
        <div
          className="flex flex-row justify-between mt-4 font-[IM-FELL-French-Canon] text-lg "
          key={watchedValue?.[0]}>
          {" "}
          {/* ID do serviço */}
          <p className="text-[#795B53]">Total</p>
          <p>R$ {props.service.price}</p>
          {/* Preço do serviço */}
        </div>
      </div>
    </div>
  );
}
