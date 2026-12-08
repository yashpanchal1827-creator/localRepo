// let arr=[10,20,20,40,50];
// let element=prompt("Enter Your Number:");
// let count=0;
// for(let i=0;i<arr.length;i++){
//     if(element==arr[i]){
//         console.log(`Index is ${i}`);
//         count++;
        
//     }
// }
// if(count===0){
//     console.log("Element Not found ");
// }
// let input=prompt("Enter arrey element:");
// let arr =input.split(",");
// console.log(arr);
// for(let i=0;i<arr.length;i++){
//     arr[i]=2*arr[i];
// }
// console.log(arr);
// let input1=prompt("Enter Your 1st Array:");
// let input2=prompt("Enter Your 2nd Array:");
// let arr1=input1.split(",");
// let arr2=input2.split(",");
// let arr3=arr1.concat(arr2);
// let result=new Set(arr3);
// console.log(result);
// let arr=[1,2,3,4,5];
// let indi1=Number(prompt("1st indises"));
// let indi2=Number(prompt("2st indises"));
// let x=arr[indi1];
// let y=arr[indi2];
// for(let i=0;i<arr.length;i++){
//     if(i===indi1||i===indi2){
//         arr[indi1]=y;
//         arr[indi2]=x;
//     }
// }
// console.log(arr);
// let input=prompt("Enter Your Array:");
// let arr=input.split(",").map(Number);
// console.log(arr);
// zero=[];
// let j=0;
// nonzero=[];
// for(let i=0;i<arr.length;i++){
//     if(arr[i]===0){
//         zero[i]=arr[i];
//     }
//     else{
//         nonzero[j]=arr[i];
//         j++;
//     }
// }
// let arr3=nonzero.concat(zero);

// console.log(arr3);
// let input=prompt("Enter Your Array:");
// let arr=input.split(",").map(Number);
// let Greatest=arr[0];
// let Smallest=arr[0];
// for(let i=0;i<arr.length;i++){
//     if(Greatest<arr[i]){
//         Greatest=arr[i];
//     }
//     if(Smallest>arr[i]){
//         Smallest=arr[i];
//     }
// }
// console.log(Greatest);
// console.log(Smallest);
// function addpara(){
// let divs=document.getElementById("Div");
// let para=document.createElement("p");
// para.innerText="Hi i am yash";
// divs.appendChild(para);
// }
// function hideElement(){
// let btn=document.getElementById("yash");
// let get=document.getElementById("yo");
// btn.addEventListener("click",()=>{
//     get.style.display="none";
// })
// }
// hideElement()
// let para=document.querySelector(".para");
// para.remove();
// function removeattribute(){
// let btn=document.getElementById("btn");
// btn.removeAttribute("disabled");
// }
// removeattribute();
// function array(ele){
// let arr=[];
// arr.push(ele);
// console.log(arr);
// console.log(arr.length);
// }
// array(67);
// let arr=[23,45,67,89,98];
// let poped=arr.pop();
// console.log(`Popped Element is ${poped}`);
// console.log(arr);
let we=document.getElementById("we");
we.innerText="Hi bye"
let div=document.createElement("div");
div.style.height="20px";
div.style.width="20px";
div.style.backgroundColor="Black";
document.body.appendChild(div);




