let x=prompt("Validate specific letters :-");

 if(x>"A"){
    console.log("uppercase letter");
 }else{
    console.log("lowercase letter"); 
 }

let x=prompt("Validate specific letters :-").toLocaleLowerCase();
 if(x=="a" || x=="e" || x=="i" || x=="o" || x=="u"){
    console.log("vowels");
    
 }else{
    console.log("consonants");
    
 }

let x ="a"
let y = ["a", "b", "c"].includes(x) ? x : null;

console.log(y);



if (!x || !/[a,b,c]/){
    console.log(null);
    
    if([a-zA-Z]){
            console.log("smole");
        
        }else{
                console.log("big");
            
            }
            
            let x=prompt("Validate specific letters :-");
            if (x==x.toUpperCase()){
                console.log("UpperCase"); 
            }else{
                console.log("lowercase");
            }