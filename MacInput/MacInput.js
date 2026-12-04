
import SeparatedInput from"../SeparatedInput/SeparatedInput.js";import{registerComponent}from"../WebComponent.js";import{importStyle}from"../../utils/dom.js";const style=importStyle("./mac-input.css",import.meta.url);export default class MacInput extends SeparatedInput{static get properties(){return{};}
get styles(){return[style];}
get separator(){return":";}
_inputOptions(){return new Array(6).fill().map(()=>({maxlength:2,pattern:"[a-fA-F0-9]*"}));}
_isSupportedChar(char){return/^[a-fA-F0-9]$/.test(char);}
_formatInputValue(input){return input.value.toUpperCase();}
onMounted(){super.onMounted();this.classList.add("text-input--mac");}}
registerComponent("mac-input",MacInput);