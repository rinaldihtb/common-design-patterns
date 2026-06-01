import { OrderService } from "./OrderService.ts";

const orderService: OrderService = new OrderService();

for (let i = 0; i < 500; i++) {
    setTimeout(() => {
        orderService.save()
    }, Math.random() * 40000)
}

