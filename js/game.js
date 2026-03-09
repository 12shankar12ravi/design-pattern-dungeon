const Game = {

level:1,
score:0,
current:null,

nextRoom(){

this.current = Engine.generate()

UI.render(this.level,this.current)

UI.stats(this.level,this.score)

},

submit(){

let code = editor.getValue()

let success =
Validator.validate(this.current.pattern,code)

if(success){

this.score += 10
this.level++

UI.result("Door unlocked!")

setTimeout(()=>this.nextRoom(),1200)

}else{

UI.result("Pattern not detected")

}

UI.stats(this.level,this.score)

}

}

window.onload = ()=>Game.nextRoom()