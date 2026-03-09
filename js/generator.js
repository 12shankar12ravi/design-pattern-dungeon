const Generator = {

random(arr){
return arr[Math.floor(Math.random()*arr.length)]
},

generateStrategy(){

let domain = this.random(DOMAINS)

let conditions = ""

domain.types.forEach((t,i)=>{

if(i===0){

conditions += `
if(type.equals("${t}")){
System.out.println("${domain.method} using ${t}");
}`

}else{

conditions += `
else if(type.equals("${t}")){
System.out.println("${domain.method} using ${t}");
}`

}

})

return {

pattern:"Strategy",

smell:"Large conditional logic",

code:`
class ${domain.service} {

void ${domain.method}(String type){

${conditions}

}

}
`

}

},

generateSingleton(){

let classes = ["Logger","Database","CacheManager","ConfigManager"]

let cls = this.random(classes)

return {

pattern:"Singleton",

smell:"Multiple instances of shared resource",

code:`
class ${cls}{

public ${cls}(){
System.out.println("creating ${cls}");
}

}

class App{

void run(){

${cls} a = new ${cls}();
${cls} b = new ${cls}();

}

}
`

}

},

generateFactory(){

let objects = ["Car","Bike","Truck","Bus","Scooter"]

let lines = ""

objects.forEach(o=>{
lines += `${o} obj${o} = new ${o}();\n`
})

return {

pattern:"Factory",

smell:"Object creation scattered everywhere",

code:`
class App{

void start(){

${lines}

}

}
`

}

},

generatePuzzle(){

let patterns = ["Strategy","Singleton","Factory"]

let p = this.random(patterns)

if(p==="Strategy") return this.generateStrategy()
if(p==="Singleton") return this.generateSingleton()
if(p==="Factory") return this.generateFactory()

}

}