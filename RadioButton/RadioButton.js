
import WebComponent,{registerComponent}from"../WebComponent.js";import{h,importStyle}from"../../utils/dom.js";const style=importStyle("./radio-button.css",import.meta.url);let index=0;const selectedRadios=new Map();function setSelectedRadio(element){const name=element.name;if(name){selectedRadios.set(name,element);}}
function removeSelectedRadio(element){const name=element.name;if(name){const radio=selectedRadios.get(name);if(radio===element){selectedRadios.delete(name);}}}
function emitRadioUnset(element){const name=element.name;if(name){const selection=selectedRadios.get(name);if(selection&&selection!==element){selection.unChecked();}
selectedRadios.set(name,element);}}
export default class RadioButton extends WebComponent{static get properties(){return{id:{type:String,default:()=>"RadioButton"+index++},name:{type:String,required:true,update(value){this.$refs.input?.setAttribute("name",value);}},value:{required:true,update(value){this.$refs.input?.setAttribute("value",String(value));}},checked:{type:Boolean,get(){return this.$refs.input?this.$refs.input.checked:this.$props.checked;},set(val){const value=!!val;this.$props.checked=value;if(this.$refs.input&&this.$refs.input.checked!==value){this.$refs.input.checked=value;value&&setSelectedRadio(this);}}},disabled:{type:Boolean,update(value){this.classList.toggle("radio-button--disabled",!!value);this.$refs.input&&(this.$refs.input.disabled=value);}},label:{type:String,update(value){this.$refs.label&&(this.$refs.label.textContent=value);}},noWatch:{type:Boolean,update(value){this.$refs.input?.classList.toggle("no-watch",!!value);}}};}
get styles(){return[style];}
render(){return h("label",{class:"radio-button__label"},[this._renderInputWrapper(),this._renderLabelText()]);}
_renderLabelText(){return(this.$refs.label=h("span",{class:"radio-button__label-text"},this.label));}
_renderInputWrapper(){return h("div",{class:"radio-button__wrapper"},[this._renderInputElement(),this._renderControl()]);}
_renderInputElement(){return(this.$refs.input=h("input",{class:{"radio-button__input":true,"no-watch":this.noWatch},type:"radio",name:this.name,value:this.value,disabled:this.disabled,checked:this.$props.checked,onChange:(evt)=>{evt.stopPropagation();this.$props.checked=evt.currentTarget.checked;emitRadioUnset(this);this.dispatchEvent(new Event("change"));}}));}
_renderControl(){return h("div",{class:"radio-button__control"});}
onMounted(){this.classList.add("radio-button");this.classList.toggle("radio-button--disabled",!!this.disabled);if(this.checked){setSelectedRadio(this);}}
onUnmounted(){removeSelectedRadio(this);}
unChecked(){if(this.$props.checked){this.checked=false;this.dispatchEvent(new CustomEvent("unchecked",{bubbles:true,cancelable:true,detail:this.value}));}}}
registerComponent("radio-button",RadioButton);