import{reverseString, checkstringPalindrome  } from './stringLogics'

let str:string="mom and dad"
 const str1: string[] =  str.split(" ");
 for(let i=0;i<=str1.length-1;i++){  
  checkstringPalindrome (str1[i])
 
 }
