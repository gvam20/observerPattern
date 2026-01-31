import type { Observer } from "./observer.interface.js";
export interface Subject<T> {
    subscribe(observer: Observer<T>): void;
    unsubscribe(observer: Observer<T>): void;
    notify(event: string, data: T): void;
}
//# sourceMappingURL=subject.interface.d.ts.map