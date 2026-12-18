export type NotificationResponsible = {
  name: string;
  role: string;
  email: string;
  telephone: string;
};

/** Dados do pré-cadastro que vão no e-mail de aviso. */
export type PreCadastroNotification = {
  company: string;
  cnpj: string;
  principal: NotificationResponsible;
  additional?: NotificationResponsible;
  receiveEmail: boolean;
  receiveWhatsapp: boolean;
};
