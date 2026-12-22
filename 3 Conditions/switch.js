let alertType = '1'
switch(alertType){
case 1:
// number 1
console.log('number one');
break
default:
console.log('invalid alert')
}

console.log('---------------------')


let alertType1 = 'simple'
switch(alertType1){
case 'simple':
console.log('Am a simple alert');
// no break!
case 'confirm':
console.log('Am confirm alert');
break
default:
console.log('invalid alert')
}
