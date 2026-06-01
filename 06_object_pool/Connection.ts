export default class Connection {
    host: string;
    username: string;
    password: string;

    constructor(host: string, username: string, password: string) {
        this.host = host
        this.username = username
        this.password = password
    }

    sql(query: string): void { }
}