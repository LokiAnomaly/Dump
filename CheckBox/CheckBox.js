
import WebComponent,{registerComponent}from"../WebComponent.js";import{h,importStyle}from"../../utils/dom.js";const style=importStyle("./check-box.css",import.meta.url);let index=0;export default class CheckBox extends WebComponent{static get properties(){return{id:{type:String,default:()=>"CheckBox"+index++},name:{type:String,required:true,update(value){this.$refs.input?.setAttribute("name",value);}},value:{default:"on",update(value){this.$refs.input?.setAttribute("value",String(value));}},offValue:{default:"off"},indeterminate:{type:Boolean,update(value){this.classList.toggle("check-box--indeterminate",value);if(this.$refs.input){value&&(this.$refs.input.checked=false);this.$refs.input.indeterminate=value;}
if(value&&this.checked){this.$props.checked=false;}}},checked:{type:Boolean,get(){return this.$refs.input?this.$refs.input.checked:this.$props.checked;},set(val){const value=!!val;this.$props.checked=value;if(this.$refs.input){this.$refs.input.checked=value;}
if(value&&this.indeterminate){this.indeterminate=false;}}},disabled:{type:Boolean,update(value){this.classList.toggle("check-box--disabled",!!value);this.$refs.input&&(this.$refs.input.disabled=!!value);}},label:{type:String,update(value){this.$refs.label&&(this.$refs.label.textContent=value);}},noWatch:{type:Boolean,update(value){this.$refs.input?.classList.toggle("no-watch",!!value);}}};}
get styles(){return[style];}
render(){return h("label",{class:"check-box__label"},[this._renderInputWrapper(),this._renderLabelText()]);}
_renderLabelText(){return(this.$refs.label=h("span",{class:"check-box__label-text"},this.label));}
_renderInputWrapper(){return h("div",{class:"check-box__wrapper"},[this._renderInputElement(),this._renderControl()]);}
_renderInputElement(){const input=(this.$refs.input=h("input",{class:{"check-box__input":true,"no-watch":this.noWatch},type:"checkbox",name:this.name,value:this.value,disabled:this.disabled,checked:this.$props.checked,onChange:(evt)=>{evt.stopPropagation();this.$props.checked=evt.currentTarget.checked;if(this.indeterminate){this.indeterminate=false;}
this.dispatchEvent(new Event("change"));}}));if(this.indeterminate&&!this.checked){input.indeterminate=true;}
return input;}
_renderControl(){return h("div",{class:"check-box__control"});}
onMounted(){this.classList.toggle("check-box--disabled",!!this.disabled);this.classList.toggle("check-box--indeterminate",!!this.indeterminate);}}
registerComponent("check-box",CheckBox);