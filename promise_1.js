const promiseOne = new Promise(function (resolve, reject) {
  setTimeout(function () {
    console.log("so this is promise");
    resolve();
  }, 1000);
});
promiseOne.then(function () {
  console.log("promise consumed");
});

new Promise(function (resolve, reject) {
  setTimeout(function () {
    console.log("Async task 2");
    resolve();
  }, 1000);
}).then(function () {
  console.log("Async 2 resolved");
});

new Promise(function (resolve, reject) {
  setTimeout(function () {
    resolve({ userName: "Adnan", mail: "Adnan@adnanSweb.com" });
  }, 1000);
}).then(function (user) {
  console.log(user);
});

const PromiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = false
        if(!error){
            resolve({ userName: "Adnan", password: "123" })
        } else {
            reject("Error ji!")
        }
    },1000)
})

PromiseFour.then((user)=>{
    console.log(user);
    return user.userName
    
}).then((userName)=>{
    console.log(userName);
    
}).catch((error)=>{
    console.log(error);
    
})
.finally(()=>{console.log("shit don't know what happened");})//jfhd gsbonm
