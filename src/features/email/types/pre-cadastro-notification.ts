export type NotificationResponsible = {
  name: string;
  role: string;
  email: string;
  telephone: string;
};

export type PreCadastroNotification = {
  company: string;
  cnpj: string;
  principal: NotificationResponsible;
  additional?: NotificationResponsible;
  receiveEmail: boolean;
  receiveWhatsapp: boolean;
};
