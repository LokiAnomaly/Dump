
import SeparatedInput from"../SeparatedInput/SeparatedInput.js";import{assign}from"../../utils/general.js";import{importStyle}from"../../utils/dom.js";import{registerComponent}from"../WebComponent.js";const style=importStyle("./period-input.css",import.meta.url);let index=0;function parsePeriod(val){return val.split(":").map(Number).reverse().reduce((r,n,i)=>!isNaN(n)?r+(n*Math.pow(60,i)):r,0);}
export default class PeriodInput extends SeparatedInput{static get properties(){return{id:{type:String,default:()=>"PeriodInput"+index++},min:{type:String,update(){this.validate();}},max:{type:String,update(){this.validate();}},format:{type:String,default:"00:00",update(){this.$refs.inputWrapper?.replaceWith(this._renderInput());}}};}
get styles(){return[style];}
get separator(){return":";}
_inputOptions(){return this.format.split(this.separator).map(f=>({maxlength:f.length,inputmode:"numeric",pattern:"[0-9]*"}));}
_isSupportedChar(char){return/^\d$/.test(char);}
_parseValue(val){const parts=val?.split(this.separator)||[];const partFormats=this.format?.split(this.separator);return partFormats?.map((f,i)=>{const part=parts[i]||"";return"0".repeat(f.length-part.length)+part;})||["00","00"];}
_formatInputValue(input){const len=input.maxLength;const val=input.value;return"0".repeat(len-val.length)+val;}
_possibleRules(){return assign(super._possibleRules(),{min:(value)=>{const val=parsePeriod(value);const min=parsePeriod(this.min);if(this.max){const max=parsePeriod(this.max);if(min>max){return val<=min||val>=max;}}
return val>=min;},max:(value)=>{const val=parsePeriod(value);const max=parsePeriod(this.max);if(this.min){const min=parsePeriod(this.min);if(max<min){return val>=max||val<=min;}}
return val<=max;}});}
_getRules(){const rules=super._getRules();if(this.min){rules.push("min");}
if(this.max){rules.push("max");}
return rules;}
onMounted(){super.onMounted();this.classList.add("text-input--period");}}
registerComponent("period-input",PeriodInput);