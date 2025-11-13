function isSame(arr1, arr2) {
    if(!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }
    if(arr1.length !== arr2.length) {
        return false;
    }
    for(let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
        return false;
        }
    }
    return true;
}
const a1 = [1, 2, 3] ;
const b1 = [1, 2, 3] ;

const a2 =[1, undefined , 3] ;
const b2 = [1,null ,3];

const a3 = [1, 4, 35];
const b3 = [1, 4,5];

const a4 = [34 , 5 ,7 ,9 ];
const b4 = [ 34 , 5 , 7 ];
const a5 = [1, "4", 3];
const b5 = [1, 4, 3];
const a6 = {data: [1,2,3]};
const b6 = [1,2,3];
