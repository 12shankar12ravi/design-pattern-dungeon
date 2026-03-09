let editor;

require.config({
paths: {
vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs"
}
});

require(["vs/editor/editor.main"], function () {

editor = monaco.editor.create(
document.getElementById("editor"),
{

value: "// Refactor the code using correct design pattern\n",

language: "java",

theme: "vs-dark",

automaticLayout: true,

fontSize: 14,

minimap: { enabled:false }

});

});

function getEditorCode(){

return editor.getValue()

}

function setEditorCode(code){

editor.setValue(code)

}