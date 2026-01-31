import type { Observer } from "./interfaces/observer.interface.js";
import type { Subject } from "./interfaces/subject.interface.js";
export declare class EventBroker<T> implements Subject<T> {
    private static instance;
    private observers;
    private constructor();
    static getInstance<T>(): EventBroker<T>;
    subscribe(observer: Observer<T>): void;
    unsubscribe(observer: Observer<T>): void;
    notify(event: string, data: T): void;
}
//# sourceMappingURL=event-broker.d.ts.map