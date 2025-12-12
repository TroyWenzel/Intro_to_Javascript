function groupByCommas(n) {
    let str = Math.abs(n).toString();
    let result = '';
    let count = 0;
    
    for (let i = str.length - 1; i >= 0; i--) {
        if (count === 3) {
        result = ',' + result;
        count = 0;
        }
        result = str[i] + result;
        count++;
    }
    
    return n < 0 ? '-' + result : result;
}