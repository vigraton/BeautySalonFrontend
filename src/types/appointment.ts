export interface AppointmentResponse {
  createdBooking: {
    id: string;
    user_id: string;
    schedule_id: string;
    stylist_id: string;
    service_id: string;
    service: {
      id: string;
      name: string;
      description: string;
      duration: string;
      price: number;
    };
    stylist: {
      id: string;
      name: string;
      specialistIn: string;
      description: string;
    };
    schedule: {
      id: string;
      day: string;
      time: string;
    };
    userDetails: {
      id: string;
      fullname: string;
      email: string;
      telephone: number;
      observations?: string;
    };
  };
}

// Interface para colocar no card do step4 - reuni as respostas do step1 ao step3
export interface PrevAppointment {
  stylist: {
    id: string;
    name: string;
    specialistIn: string;
  };
  service: {
    id: string;
    name: string;
    duration: string;
    price: number;
  };
  schedule: {
    day: string;
    time: string;
  };
}
