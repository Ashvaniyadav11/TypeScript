"use strict";
//Datatypes
var sub = `React Ji`;
var msg = `welcome to ${sub}`;
console.log(msg);
//number
var decimal = 100;
var double = 100.12333;
var hexadecimal = 0x123ABC;
var octal = 0o123;
var binary = 0b1010;
//console.table([decimal, double, hexadecimal, octal, binary]);
//boolean 
//true //false
var flag = true;
var flag1 = false;
//console.table([flag,flag1]);
//union
var my_var = "Hello";
my_var = 100;
//console.log(my_var); //100
//number array
var arr1 = [10, 20, 30, 40, 50]; // repesents number array
var arr2 = [60, 70, 80, 90, 100];
//forEach()
//for...of()
arr1.forEach((element, index) => {
    //console.log(element,arr2[index]);
});
var str1 = [`Angular`, `reactjs`];
var str2 = [`mysql`, `mydb`];
str1.forEach((element, index) => {
    //console.log(element,str2[index]);
});
var data = "welcome to any datatypes";
//json javascript object notation
//the data of json any
//json is light weight
//json is use to transfer the data over network
//objects ----{}
//Arrays ------[]
//Data and value separarted by using ":"
var obj = {
    "name": "renaldu",
    "value": 3,
    "varable": "MongoDb"
};
console.log(obj.name, obj.value, obj.varable);
