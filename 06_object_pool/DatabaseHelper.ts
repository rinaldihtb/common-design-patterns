import Connection from "./Connection.ts";

export class DatabasePool {
    private static pool: Array<Connection> = new Array();
    private static pool_slot = 10;

    static {
        for (let i: number = 0; i < this.pool_slot; i++) {
            const newConnection = new Connection("localhost", 'root', '');
            this.pool.push(newConnection)
        }
    }

    static getConnection(): Connection {
        if (this.pool.length === 0) {
            throw new Error("Run out of connection")
        }
        const connection: Connection = this.pool[0];
        this.pool.splice(0, 1);
        
        console.info("Connection Left ", this.pool.length)
        
        return connection
    }
    
    static close(connection: Connection) {
        this.pool.push(connection)
        console.info("Connection Returned ", this.pool.length)
    }
}