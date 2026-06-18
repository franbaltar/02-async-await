const orderPizza = () => {
    return new Promise((resolve) => {
        console.log("Ordering pizza...");

        const pizzaReady = true;
        setTimeout(() => {
            console.log("Pizza ordered!");
            resolve();
        }, 3000);

    });
};

//simular uma api que entrega pizza depois de um tempo, usando setTimeout para simular o tempo de entrega

const deliverPizza = () => {
    return new Promise((resolve) => {
        console.log("Delivering pizza...");

        setTimeout(() => {
            console.log("Pizza delivered!");
            resolve();
        }, 3000);
    });
};

const makeOrder = async () => {
    const pizzaMessage = await orderPizza();
    console.log(pizzaMessage);
    
    const deliverPizzaMessage = await deliverPizza();
    console.log(deliverPizzaMessage);
};

makeOrder();