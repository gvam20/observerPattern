import { EventBroker } from "./core/event-broker.js";
import { EmailService } from "./Email/EmailService.js";
import { UserService } from "./User/UserService.js";
const broker = EventBroker.getInstance();
const emailService = new EmailService();
broker.subscribe(emailService);
const userService = new UserService();
userService.updateUser(1, { email: "asd@mail.com", name: "john doe" });
//# sourceMappingURL=main.js.map