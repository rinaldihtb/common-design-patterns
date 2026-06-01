import Connection from "./Connection";

class DatabaseHelper {
    private static connection: Connection;

    static getConnection(host: string, username: string, password: string): Connection {
        if (!this.connection) {
            this.connection = new Connection(host, username, password)
        }

        return this.connection
    }
}