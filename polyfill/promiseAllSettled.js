const promiseAllSettled = (promises) => {
    return new Promise((resolve, _reject) => {
        const result = [];
        let completed = 0;
        if(promises.length === 0) resolve(result)

        promises.forEach((promise, index) => {
            Promise.resolve(promise).then((res) => {
                result[index] = { status: 'fulfilled', value: res}
            }).catch((err) => {
                result[index] = {status: 'rejected', reason: err }
            }).finally(() => {
                completed++;
                if(completed === promises.length){
                    resolve(result);
                }
            })
        })
    })
}




const sleep = (ms, v, fail) =>
  new Promise((res, rej) => setTimeout(() => (fail ? rej(v) : res(v)), ms));

await promiseAllSettled([sleep(300, 'a'), 2, sleep(100, 'boom', true)]).then(console.log)
// [
//   { status: 'fulfilled', value: 'a' },
//   { status: 'fulfilled', value: 2 },
//   { status: 'rejected',  reason: 'boom' },
// ]
// resolves after ~300ms, when the slowest one finishes

await promiseAllSettled([]).then(console.log)
// []
