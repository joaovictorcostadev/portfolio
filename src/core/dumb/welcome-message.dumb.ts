import { WelcomeMessagesInterface } from "../interfaces/welcome-message.interface";

export class WelcomeMessagesDumb {

  static readonly welcomeMessages:WelcomeMessagesInterface[]= [
    { language: "Inglês", message: "Welcome" },
    { language: "Português (Brasil)", message: "Bem-vindo" },
    { language: "Francês", message: "Bienvenue" },
    { language: "Russo", message: "Добро пожаловать" },
    { language: "Alemão", message: "Willkommen" },
    { language: "Espanhol", message: "Bienvenido" },
    { language: "Japonês", message: "ようこそ" }
  ];

}
