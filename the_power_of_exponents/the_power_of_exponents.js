function power(base, exponent) {
    if (exponent < 0) {
        return 1 / power(base, -exponent);
    } else if (exponent === 0) {
        return 1;
    } else {
        let result = 1;
        for (let i = 0; i < exponent; i++) {
            result *= base;
        }
        return result;
    }
}