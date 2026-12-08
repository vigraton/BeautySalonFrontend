import type { AppointmentResponse } from "../types/appointment";
import type { NewStepThree } from "../schema/newAppointments";
import { useFormContext } from "react-hook-form";

export function BookingCard({ createdBooking }: AppointmentResponse) {
  const { getValues } = useFormContext<NewStepThree>();
  const settledTime = getValues("step3.time");
  const formattedTime = new Date(`${settledTime}T00:00:00`) ? settledTime : "";

  function formatDate(date: string): string {
    const settledDate = new Date(date);
    return settledDate.toLocaleString("default", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <div className="grid grid-cols-3 w-full gap-4" key={createdBooking.id}>
      <div
        className="bg-[#F7F2EA] text-left p-4 rounded-xl"
        key={createdBooking.service.id}>
        <p className="font-medium text-[#CE8E33]">SERVIÇO</p>
        <p>{createdBooking.service.name}</p>
      </div>
      <div
        className="bg-[#F7F2EA] text-left p-4 rounded-xl"
        key={createdBooking.stylist.id}>
        <p className="font-medium text-[#CE8E33]">PROFISSIONAL</p>
        <p>{createdBooking.stylist.name}</p>
      </div>
      <div
        className="bg-[#F7F2EA] text-left p-4 rounded-xl"
        key={createdBooking.schedule.id}>
        <p className="font-medium text-[#CE8E33]">HORÁRIO</p>
        <p>
          {formatDate(createdBooking.schedule.day)} às {formattedTime}
        </p>
      </div>
      <div
        className="bg-[#F7F2EA] text-left p-4 rounded-xl"
        key={createdBooking.service.id}>
        <p className="font-medium text-[#CE8E33]">PREÇO</p>
        <p>R$ {createdBooking.service.price}</p>
      </div>
      <div
        className="bg-[#F7F2EA] text-left p-4 rounded-xl"
        key={createdBooking.user_id}>
        <p className="font-medium text-[#CE8E33]">OBSERVAÇÕES</p>
        <p>{createdBooking.userDetails.observations}</p>
      </div>
    </div>
  );
}
