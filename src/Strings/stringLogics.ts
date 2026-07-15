
export function reverseString(str:string):string{
   
 let rev:string=""
   for (let i = str.length - 1; i >= 0; i--) {
      rev= rev+str[i]
}
 //console.log(rev)
 return rev
 }
export function checkstringPalindrome (str:string){
   let revv:string = reverseString(str)
   if(str==revv)
   {
   console.log("the given word " + str + " is palindrome")
    console.log("sucsssfully executed")
   }else{
      console.log("the given word " + str + " is not palindrome")
   }

 }
