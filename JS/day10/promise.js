function main(m,n){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(isNaN(m) || isNaN(n))
            {
                return reject();
            }
            for(let i=m;i<=n;i++){
               console.log(i);
             }
             return resolve();
    },3000)
    })
    .then(()=>{console.log("asyn is working properly")})
    .then(()=>{console.log(5+4)})
    .catch(()=>{console.log("error occured")})
}

main(1,"10a")

function sample(){
    console.log("no's printed");
}
sample();