
import SeparatedInput from"../SeparatedInput/SeparatedInput.js";import{assign}from"../../utils/general.js";import{registerComponent}from"../WebComponent.js";import{importStyle}from"../../utils/dom.js";const style=importStyle("./ipv4-input.css",import.meta.url);export default class Ipv4Input extends SeparatedInput{static get properties(){return{};}
get styles(){return[style];}
get separator(){return".";}
_inputOptions(){return new Array(4).fill().map(()=>({maxlength:3,inputmode:"numeric",pattern:"[0-9]*"}));}
_isSupportedChar(char){return/^\d$/.test(char);}
_computePastedValue(pasteValue,pasteInput){const inputs=this.$refs.inputs;let input=pasteInput;let inputIdx=inputs.indexOf(pasteInput);let value=pasteValue.split(this.separator);let part=0;while(input&&value[part]){input.value=value[part++];input=inputs[++inputIdx];}}
_getRules(){const rules=super._getRules();rules.push("ipv4Address");return rules;}
_getValidationErrors(){return assign({ipv4Address:"{?941:667?}"},super._getValidationErrors());}
_possibleRules(){return assign(super._possibleRules(),{ipv4Address:(value)=>{let isValid=true;value.split(".").forEach(part=>{let val=Number(part);if(!(val>=0&&val<=255)){isValid=false;}});return isValid;}});}
onMounted(){super.onMounted();this.classList.add("text-input--ipv4");}}
registerComponent("ipv4-input",Ipv4Input);