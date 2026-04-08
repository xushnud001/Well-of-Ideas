function well(x){

    let count = 0
    for(let idea of x){
        if(idea === 'good'){
            count +=1
        }
    }
    if(count === 0){
        return 'Fail!'
    }
    if(count <= 2){
        return 'Publish!'
    }
    return 'I smell a series!'
}

console.log(well(['good', 'bad', 'bad', 'bad', 'bad', 'good', 'bad', 'bad', 'good']));
