import type { Observer } from "../core/interfaces/observer.interface.js";



export class EmailService<T> implements Observer<T> {

    update(event: string, data: T): void {
        console.log(`Email service --> evento obtenido: ${event}`, data)
    }



}