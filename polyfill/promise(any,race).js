const promiseAny = (promises) => {
    return new Promise((resolve, reject) => {
        const errors = new Array(promises.length);
        let counter = 0;

        if (promises.length === 0) {
            return reject(new AggregateError([], 'All promises were rejected'));
        }

        promises.forEach((promise, index) => {
            Promise.resolve(promise).then((res) => {
                resolve(res)
            }, (err) => {
                errors[index] = err;
                counter++;
                if (counter === promises.length) {
                    reject(new AggregateError(errors, 'All promises were rejected'));
                }
            });
        });
    });
};

const promiseRace = (promises) => {
    return new Promise((resolve, reject) => {
        promises.forEach((promise) => {
            Promise.resolve(promise).then(resolve, reject);
        });
    });
};
