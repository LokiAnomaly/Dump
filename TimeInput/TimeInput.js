
import TextInput from"../TextInput/TextInput.js";import{assign}from"../../utils/general.js";import{importStyle}from"../../utils/dom.js";import{registerComponent}from"../WebComponent.js";const style=importStyle("./time-input.css",import.meta.url);let index=0;function parseTime(val){return(val||"").split(":").map(Number).reduce((r,n,i)=>!isNaN(n)?r+(n*Math.pow(60,2-i)):r,0);}
export default class TimeInput extends TextInput{static get properties(){return{id:{type:String,default:()=>"TimerInput"+index++},min:{type:String,update(val){if(val){this.$refs.input?.setAttribute("min",val);}else{this.$refs.input?.removeAttribute("min");}
this.validate();}},max:{type:String,update(val){if(val){this.$refs.input?.setAttribute("max",val);}else{this.$refs.input?.removeAttribute("max");}
this.validate();}},validateOn:{type:String,default:"change"}};}
get styles(){return[style];}
_createInputOptions(){return assign(super._createInputOptions(),{type:"time",min:this.min,max:this.max,});}
_possibleRules(){return assign(super._possibleRules(),{min:(value)=>{const val=parseTime(value);const min=parseTime(this.min);if(this.max){const max=parseTime(this.max);if(min>max){return val<=min||val>=max;}}
return val>=min;},max:(value)=>{const val=parseTime(value);const max=parseTime(this.max);if(this.min){const min=parseTime(this.min);if(max<min){return val>=max||val<=min;}}
return val<=max;}});}
_getRules(){const rules=super._getRules();if(this.min){rules.push("min");}
if(this.max){rules.push("max");}
return rules;}
onMounted(){super.onMounted();this.classList.add("text-input--time");}}
registerComponent("time-input",TimeInput);