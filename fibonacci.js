function fibs(n) {
    const result = [];
    if (n == 0) return result;

    let fib1 = 0;
    let fib2 = 1;
    let idx = 0;

    while (idx < n) {
        if (idx === 0) {
            result.push(fib1);
            idx++;
        } else {
            result.push(fib2);
            const temp = fib1;
            fib1 = fib2;
            fib2 = temp + fib2;
            idx++;
        }
    }
    return result;
}