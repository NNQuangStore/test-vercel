// types.ts

export interface PrintSettings {
    activePrintVoidedTicket: boolean;
    printAfterCheckIn: boolean;
  }
  
  export interface AppointmentSettings {
    sendAppointmentReminder: boolean;
  }
  
  export interface CheckInSettings {
    showPriceCheckIn: boolean;
    showPointCustomerCheckIn: boolean;
    showChooseStaff: boolean;
  }
  
  export interface PaymentSettings {
    multiplePayCard: boolean;
  }
  
  export interface Settings {
    printSettings: PrintSettings;
    appointmentSettings: AppointmentSettings;
    checkInSettings: CheckInSettings;
    paymentSettings: PaymentSettings;
  }
  