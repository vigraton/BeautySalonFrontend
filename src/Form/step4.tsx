import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Separator } from "../components/ui/separator";
import { Sparkles, Calendar, User } from "lucide-react";
import type { NewStepFour } from "../schema/newAppointments";
import { useFormContext, useWatch } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../components/ui/form";
import { useServices } from "../hooks/useServices";
import { useEffect } from "react";
import { useStylists } from "../hooks/useStylists";

export function Step4() {
  const { control } = useFormContext<NewStepFour>();
  const { services, getServices } = useServices();
  const { stylists, getStylists } = useStylists();

  const service = useWatch({ name: "step1.id" });
  const stylist = useWatch({ name: "step2.id" });
  const day = useWatch({ name: "step3.day" });
  const time = useWatch({ name: "step3.time" });

  const serviceMapping = services.find((s) => s.id === service);
  const stylistMapping = stylists.find((s) => s.id === stylist);

  function formatDate(date: string): string {
    const selectedDate = new Date(date);
    return selectedDate.toLocaleString("default", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  useEffect(() => {
    getServices();
    getStylists();
  }, []);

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
            <div key={serviceMapping?.id}>
              <p>{serviceMapping?.name}</p>
              <p className="text-muted-foreground">
                {serviceMapping?.duration}
              </p>
            </div>
          </div>
          <div
            className="flex flex-row gap-2 items-start"
            key={stylistMapping?.id}>
            <User size={18} className="text-[#CE8E33]" />
            <div>
              <p>{stylistMapping?.name}</p>
              <p className="text-muted-foreground">
                {stylistMapping?.specialistIn}
              </p>{" "}
            </div>
          </div>
          <div className="flex flex-row gap-2 items-start">
            <Calendar size={18} className="text-[#CE8E33]" />
            <div>
              <p className="text-foreground text-nowrap">{formatDate(day)}</p>
              <p className="text-muted-foreground">{time}</p>
            </div>
          </div>
        </div>
        <Separator />
        <div
          className="flex flex-row justify-between mt-4 font-[IM-FELL-French-Canon] text-lg "
          key={serviceMapping?.id}>
          {" "}
          <p className="text-[#795B53]">Total</p>
          <p>R$ {serviceMapping?.price}</p>
        </div>
      </div>
    </div>
  );
}
