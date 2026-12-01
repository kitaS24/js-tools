let uniqueIds=[];
function createUnique(){
    let randomHex;
    for(let i=0;i<400;i++){ 
        randomHex = Array.from({ length: 32 }, () => "0123456789ABCDEF".charAt(Math.floor(Math.random() * 16))).join('');
        if(!uniqueIds.includes(randomHex)){
            break;
        }
    }
    uniqueIds.push(randomHex);
    return randomHex;
  }
  const clamp = (num, min, max) => Math.min(Math.max(num, min), max)
  

window.parse = createUnique();
window.parse = clamp(num,min,max);