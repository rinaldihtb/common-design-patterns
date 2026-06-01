import Connection from "./Connection.ts";
import { DatabasePool } from "./DatabaseHelper.ts";

export class OrderService {
    save(): void {

        try {
            const connection: Connection = DatabasePool.getConnection()
            setTimeout(() => {
                DatabasePool.close(connection);
            }, Math.random() * 1000)

        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error("Connection Full", error.message)
            } else
                console.error(error)
        }
    }
}