isHalwaAvailable = false;

function waitInQueue() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isHalwaAvailable) {
                resolve('Buy 1/2 kg of halwa');
            }
            else {
                reject('Halwa is not available');
            }
        }, 1000)
    });
}

async function buyHalwa() {
    // waitInQueue().then((message)=>{
    //     console.log(message);
    // })
    // .catch((error)=>{
    //     console.log(error);
    // })
    // .finally(()=>{
    //     console.log('byeeee');
    // });
    try {
        let result = await waitInQueue();
        console.log(result);
    }
    catch (error) {
        console.log('halwa over');
    }
    
}

buyHalwa();

// console.log('hello');