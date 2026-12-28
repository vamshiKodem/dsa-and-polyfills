const retry = async (callback, { retries = 3, delay = 500 } = {}) => {
    for(let i = 0; i <= retries; i++){
        try {
            return await callback();
        } catch (err){
            if(i === retries) throw err;
            await new Promise((res) => {
                setTimeout(() => {
                    res()
                }, delay)
            })
        }
    }
};

const data = await retry(() => {
  console.log('attempt', Date.now());
  return fetch('https://jsonplaceholder.typicode.com/todos/1').then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
}, { retries: 3, delay: 500 });
