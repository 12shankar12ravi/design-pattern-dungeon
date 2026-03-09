const UI = {

render(level,puzzle){

document.getElementById("roomTitle").innerText =
"Room "+level

document.getElementById("description").innerHTML =
"Code smell: <b>"+puzzle.smell+"</b><br>Fix using: <b>"+puzzle.pattern+"</b>"

document.getElementById("badCode").innerText =
puzzle.code

editor.setValue(puzzle.code)

},

result(msg){

document.getElementById("result").innerText = msg

},

stats(level,score){

document.getElementById("stats").innerText =
"Level: "+level+" | Score: "+score

}

}