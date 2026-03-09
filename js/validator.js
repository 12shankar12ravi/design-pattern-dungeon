const Validator = {

strategy(code){

return /interface|implements/.test(code)

},

singleton(code){

let hasStatic = /static/.test(code)

let hasGetInstance = /getInstance/.test(code)

return hasStatic && hasGetInstance

},

factory(code){

return /Factory|create/.test(code)

},

validate(pattern,code){

switch(pattern){

case "Strategy":
return this.strategy(code)

case "Singleton":
return this.singleton(code)

case "Factory":
return this.factory(code)

}

return false

}

}