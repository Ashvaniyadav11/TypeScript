
//Datatypes
var sub:string = `React Ji`;

var msg:string = `welcome to ${sub}`;

console.log(msg);


//number

var decimal:number = 100;
var double:number = 100.12333;

var hexadecimal:number = 0x123ABC;
var octal:number = 0o123;
var binary:number  = 0b1010;

//console.table([decimal, double, hexadecimal, octal, binary]);


//boolean 
//true //false

var flag:boolean = true;

var flag1:boolean = false;

//console.table([flag,flag1]);

//union
var my_var:string | number = "Hello";
my_var = 100;


//console.log(my_var); //100

//number array
var arr1:number[] = [10,20,30,40,50];  // repesents number array

var arr2:Array<number> = [60,70,80,90,100];

//forEach()
//for...of()

arr1.forEach((element:number,index:number)=>{
    //console.log(element,arr2[index]);
    
})

var str1:string[] = [`Angular`,`reactjs`]

var str2:Array<string> = [`mysql`,`mydb`]


str1.forEach((element:string,index:number)=>{
    //console.log(element,str2[index]);
    
})

var data:any = "welcome to any datatypes"

//json javascript object notation

//the data of json any
//json is light weight
//json is use to transfer the data over network

//objects ----{}
//Arrays ------[]
//Data and value separarted by using ":"

var obj:any = {
    "name":"renaldu",
    "value":3,
    "varable":"MongoDb"
};
console.log(obj.name,obj.value,obj.varable);
